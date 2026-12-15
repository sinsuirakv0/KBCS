import contextlib
import ast
import re
import hashlib
import io
import json
import os
import tempfile
import unittest
import urllib.error
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import patch

from indexer import arrival, ci, upstream


class ArrivalTests(unittest.TestCase):
    main_commit = 'a' * 40
    assets_commit = 'b' * 40
    older_commit = 'c' * 40
    now = datetime(2026, 12, 15, 5, 17, tzinfo=timezone.utc)
    acquired = now - timedelta(days=1)
    actor_id = '1234'

    @staticmethod
    def publication():
        expected = ci.load_input(ci.RESEARCH / 'inputs/jp-1507040.json')
        identity = {key: expected[key] for key in ('packageName', 'versionName', 'versionCode')} | {'split': ''}
        current = {key: expected[key] for key in ('versionName', 'versionCode')} | {
            'status': 'verified', 'sourceRegion': 'jp', 'datasetId': expected['archiveTag'].removeprefix('source-')}
        splits = []
        for entry in (expected['baseApk'], expected['nativeApk']):
            split = entry.get('split', '')
            manifest = identity if not split else identity | {'split': split, 'versionName': ''}
            splits.append({'manifest': manifest, 'name': entry['member'].removeprefix('./'), 'size': entry['bytes'],
                           'sha256': entry['sha256'], 'signatureVerified': True, 'certificateSha256': upstream.SIGNER})
        proof = {'schemaVersion': 1, 'manifest': identity, 'proof': {'source': 'google-play', 'splits': splits},
                 'sourceArchive': {'provider': 'github-release', 'repository': upstream.REPOSITORY,
                                   'tag': expected['archiveTag'], 'size': expected['archiveBytes'],
                                   'sha256': expected['archiveSha256']}}
        return current, proof, expected

    def setUp(self):
        self.current, self.proof, _ = self.publication()
        self.current |= {
            'schemaVersion': 1, 'storageVersion': 2, 'buildId': self.current['datasetId'] + '-' + 'f' * 16,
            'generatedPath': f"generated/jp/datasets/{self.current['versionCode']}",
        }
        self.proof['proof']['acquiredAt'] = self.acquired.strftime('%Y-%m-%dT%H:%M:%SZ')
        header = {k: self.current[k] for k in arrival.IDENTITY} | {'schemaVersion': 1}
        self.generation = self.json_bytes({'header': header, 'artifacts': {}})
        self.current['manifestSha256'] = hashlib.sha256(self.generation).hexdigest()
        self.data = upstream.source_input(self.current, self.proof)
        self.probe = upstream.PublicationProbe('ready', self.assets_commit, self.current['versionName'], self.data)
        zip_sha = 'd' * 64
        tag = f"integrated-jp-{self.current['versionCode']}-1-1"
        self.manifest = {
            'schemaVersion': 1, 'repository': upstream.ASSETS, 'tag': tag, 'revision': self.assets_commit,
            'header': header, 'archives': {'DataLocal': {'file': 'DataLocal.zip', 'size': 10, 'sha256': zip_sha}},
        }
        self.zip_manifest = self.json_bytes(self.manifest)
        self.release = {
            'draft': False, 'prerelease': False, 'tag_name': tag, 'target_commitish': self.assets_commit,
            'author': dict(zip(('id', 'login', 'type'), arrival.ZIP_PUBLISHER)),
            'assets': [
                {'name': 'manifest.json', 'state': 'uploaded', 'size': len(self.zip_manifest),
                 'digest': 'sha256:' + hashlib.sha256(self.zip_manifest).hexdigest()},
                {'name': 'DataLocal.zip', 'state': 'uploaded', 'size': 10, 'digest': 'sha256:' + zip_sha},
            ],
        }
        self.env = {
            'AUTO_MODE': 'checkpoint', 'ASSETS_ACTOR_ID': self.actor_id, 'GITHUB_ACTOR_ID': self.actor_id,
            'GITHUB_REPOSITORY': arrival.REPO, 'GITHUB_REF': 'refs/heads/main',
            'GITHUB_WORKFLOW_REF': arrival.WORKFLOW_REF, 'GITHUB_SHA': self.main_commit, 'GITHUB_RUN_ID': '99',
            'GITHUB_EVENT_NAME': 'workflow_dispatch', 'GITHUB_RUN_ATTEMPT': '1', 'ASSETS_COMMIT': self.assets_commit,
        }
        self.event = {'sender': {'id': int(self.actor_id)}}

    @staticmethod
    def json_bytes(data):
        return json.dumps(data, separators=(',', ':')).encode()

    def metadata(self, commit, path):
        if commit not in (self.assets_commit, self.older_commit):
            raise AssertionError((commit, path))
        if path == 'current.json':
            return self.current
        if path == f"versions/{self.current['versionCode']}.proof.json":
            return self.proof
        raise AssertionError(path)

    def output(self, data):
        return {'total_count': len(data), 'workflow_runs': data}

    def test_sender_and_receiver_gates_do_not_touch_sources(self):
        with patch.object(arrival, 'gh_json') as gh, patch.object(upstream, 'probe') as probe:
            for change, state in (
                ({'AUTO_MODE': ''}, 'disabled'), ({'AUTO_MODE': 'true'}, 'disabled'),
                ({'GITHUB_RUN_ATTEMPT': '2'}, 'disabled'), ({'ASSETS_ACTOR_ID': ''}, 'untrusted-sender'),
                ({'GITHUB_ACTOR_ID': '999'}, 'untrusted-sender'), ({'GITHUB_EVENT_NAME': 'pull_request'}, 'untrusted-sender'),
                ({'GITHUB_EVENT_NAME': 'repository_dispatch'}, 'legacy-notification'),
            ):
                with self.subTest(state=state):
                    self.assertEqual(arrival.plan(self.env | change, self.event, self.now), (state, {}))
            self.assertEqual(arrival.plan(self.env, {'sender': {'id': 111}}, self.now), ('untrusted-sender', {}))
            for change in ({'GITHUB_REF': 'refs/heads/test'}, {'GITHUB_WORKFLOW_REF': arrival.WORKFLOW_REF + 'x'},
                           {'GITHUB_REPOSITORY': 'other/KBCS'}, {'GITHUB_SHA': 'main'}):
                with self.assertRaises(ValueError):
                    arrival.plan(self.env | change, self.event, self.now)
            gh.assert_not_called()
            probe.assert_not_called()

    def test_current_generation_sha_header_and_source(self):
        with (patch.object(upstream, 'assets_metadata', side_effect=self.metadata),
              patch.object(arrival, 'get_json_bytes', return_value=self.generation) as body):
            self.assertEqual(arrival.verified_generation(self.probe), (self.current, self.acquired))
            self.assertTrue(body.call_args.args[0].endswith(f"/{self.current['generatedPath']}/manifest.json"))
            body.return_value = b'{}'
            with self.assertRaisesRegex(ValueError, 'SHA-256'):
                arrival.verified_generation(self.probe)
            body.return_value = self.json_bytes({'header': self.current | {'buildId': 'x'}})
            self.current['manifestSha256'] = hashlib.sha256(body.return_value).hexdigest()
            with self.assertRaisesRegex(ValueError, 'header mismatch'):
                arrival.verified_generation(self.probe)
            self.proof['sourceArchive']['sha256'] = 'f' * 64
            with self.assertRaisesRegex(ValueError, 'APK source identity'):
                body.return_value = self.generation
                self.current['manifestSha256'] = hashlib.sha256(self.generation).hexdigest()
                arrival.verified_generation(self.probe)

    def test_zip_receipt_checks_publication_manifest_and_archives(self):
        with (patch.object(upstream, 'assets_metadata', side_effect=self.metadata),
              patch.object(arrival, 'get_json_bytes', return_value=self.zip_manifest) as body,
              patch.object(arrival, 'gh_json', return_value=self.release) as gh):
            tag = {'object': {'type': 'commit', 'sha': self.assets_commit}}
            def api(path):
                return tag if '/git/ref/tags/' in path else gh.return_value
            gh.side_effect = api
            self.assertTrue(arrival.verified_zip(self.probe, self.current))
            body.assert_called_with(f'https://github.com/{upstream.ASSETS}/releases/download/{self.release["tag_name"]}/manifest.json')
            gh.return_value = self.release | {'draft': True}
            self.assertFalse(arrival.verified_zip(self.probe, self.current))
            gh.return_value = self.release | {'tag_name': 'integrated-jp-1900000-1-1'}
            self.assertFalse(arrival.verified_zip(self.probe, self.current))
            gh.return_value = self.release | {'author': {'id': 1234, 'login': 'other', 'type': 'User'}}
            with self.assertRaisesRegex(ValueError, 'Actions publisher'):
                arrival.verified_zip(self.probe, self.current)
            gh.return_value = self.release | {'target_commitish': 'main'}
            with self.assertRaisesRegex(ValueError, 'revision is not pinned'):
                arrival.verified_zip(self.probe, self.current)
            gh.return_value = self.release
            tag['object']['sha'] = self.older_commit
            with self.assertRaisesRegex(ValueError, 'tag does not match'):
                arrival.verified_zip(self.probe, self.current)
            tag['object']['sha'] = self.assets_commit
            body.return_value = self.zip_manifest + b' '
            with self.assertRaisesRegex(ValueError, 'manifest SHA-256'):
                arrival.verified_zip(self.probe, self.current)
            body.return_value = self.zip_manifest
            missing = urllib.error.HTTPError(body.call_args.args[0], 404, 'Not Found', {}, None)
            with patch.object(arrival, 'get_json_bytes', side_effect=missing):
                self.assertFalse(arrival.verified_zip(self.probe, self.current))
            self.release['assets'][1]['digest'] = 'sha256:' + 'a' * 64
            with self.assertRaisesRegex(ValueError, 'inventory and GitHub digest'):
                arrival.verified_zip(self.probe, self.current)

    def test_zip_receipt_must_be_an_ancestor_and_have_the_same_apk(self):
        older = self.release | {'target_commitish': self.older_commit}
        self.manifest['revision'] = self.older_commit
        body = self.json_bytes(self.manifest)
        older['assets'][0] |= {'size': len(body), 'digest': 'sha256:' + hashlib.sha256(body).hexdigest()}
        tag = {'object': {'type': 'commit', 'sha': self.older_commit}}
        with (patch.object(upstream, 'assets_metadata', side_effect=self.metadata),
              patch.object(arrival, 'get_json_bytes', return_value=body),
              patch.object(arrival, 'gh_json') as gh):
            gh.side_effect = [older, tag, {'behind_by': 0, 'merge_base_commit': {'sha': self.older_commit}}]
            self.assertTrue(arrival.verified_zip(self.probe, self.current))
            gh.side_effect = [older, tag, {'behind_by': 1, 'merge_base_commit': {'sha': self.main_commit}}]
            with self.assertRaisesRegex(ValueError, 'does not come from assets main'):
                arrival.verified_zip(self.probe, self.current)
            self.proof['proof']['splits'][0]['sha256'] = 'a' * 64
            gh.side_effect = [older, tag, {'behind_by': 0, 'merge_base_commit': {'sha': self.older_commit}}]
            with self.assertRaisesRegex(ValueError, 'APK source disagree'):
                arrival.verified_zip(self.probe, self.current)

    def test_lost_delivery_uses_one_daily_probe_and_defers_missing_data(self):
        scheduled = self.env | {'GITHUB_EVENT_NAME': 'schedule'}
        with (patch.object(arrival, 'require_main', return_value=True),
              patch.object(upstream, 'assets_head', return_value=self.assets_commit),
              patch.object(upstream, 'probe', return_value=self.probe) as probe,
              patch.object(arrival, 'verified_generation', return_value=(self.current, self.acquired)) as manifest,
              patch.object(arrival, 'verified_zip', return_value=False) as zip_check,
              patch.object(upstream, 'matching_publication', return_value=None) as published,
              patch.object(arrival, 'retry_state', return_value='ready') as ledger):
            state, pending = arrival.plan(scheduled, {}, self.now)
            self.assertEqual((state, pending['zip_state']), ('ready', 'not-yet'))
            probe.assert_called_once_with(None, None)
            published.assert_called_once()
            ledger.reset_mock()
            self.assertEqual(arrival.plan(scheduled | {'ASSETS_ACTOR_ID': ''}, {}, self.now), ('untrusted-sender', {}))
            zip_check.return_value = True
            state, meta = arrival.plan(scheduled, {}, self.now)
            self.assertEqual(state, 'ready')
            self.assertEqual(meta['checkpoint_key'], arrival.checkpoint_key(self.data))
            self.assertEqual(meta['manifest_sha'], self.current['manifestSha256'])
            self.assertEqual(meta['zip_state'], 'verified')
            zip_check.assert_called_with(self.probe, self.current)
            ledger.assert_called_once_with(meta['checkpoint_key'], self.acquired, '99')
            self.assertEqual(arrival.plan(scheduled | {'AUTO_MODE': 'verify'}, {}, self.now)[0], 'verified')
            self.assertEqual(ledger.call_count, 1)
            manifest.return_value = self.current, self.acquired - timedelta(days=3)
            self.assertEqual(arrival.plan(scheduled, {}, self.now), ('outside-window', {}))
            published.return_value = {'published': True}
            manifest.return_value = self.current, self.acquired
            self.assertEqual(arrival.plan(scheduled, {}, self.now)[0], 'already-published')

    def test_early_hint_and_stale_notification_cannot_start_analysis(self):
        early = self.env | {'ASSETS_COMMIT': '', 'EXPECTED_VERSION': '16.0.0'}
        with (patch.object(arrival, 'require_main', return_value=True) as main,
              patch.object(upstream, 'assets_head', return_value=self.assets_commit),
              patch.object(upstream, 'probe', return_value=self.probe._replace(state='deferred', data=None)) as probe,
              patch.object(arrival, 'verified_generation', return_value=(self.current, self.acquired)) as manifest,
              patch.object(arrival, 'verified_zip') as zip_check,
              patch.object(arrival, 'retry_state', return_value='ready') as ledger):
            self.assertEqual(arrival.plan(self.env | {'ASSETS_COMMIT': self.older_commit}, self.event, self.now), ('superseded', {}))
            probe.assert_not_called()
            self.assertEqual(arrival.plan(early, self.event, self.now), ('deferred', {}))
            manifest.assert_not_called()
            probe.side_effect = urllib.error.HTTPError('https://example.invalid/proof', 404, 'Not Found', {}, None)
            self.assertEqual(arrival.plan(early, self.event, self.now), ('proof-pending', {}))
            probe.side_effect = None
            probe.return_value = self.probe
            self.assertEqual(arrival.plan(early | {'AUTO_MODE': 'verify'}, self.event, self.now)[0], 'verified')
            zip_check.assert_not_called()
            ledger.assert_not_called()
            with patch.object(upstream, 'matching_publication', return_value=None):
                self.assertEqual(arrival.plan(early, self.event, self.now)[0], 'ready')
            main.return_value = False
            self.assertEqual(arrival.plan(self.env, self.event, self.now), ('receiver-superseded', {}))
            main.return_value = True
            with patch.object(upstream, 'matching_publication', return_value=None):
                self.assertEqual(arrival.plan(self.env, self.event, self.now)[0], 'ready')
            zip_check.assert_not_called()

    def test_retry_limit_duplicate_and_action_history_cap(self):
        key = arrival.checkpoint_key(self.data)
        run = {'id': 1, 'status': 'completed', 'display_title': arrival.AUTO_TITLE}
        other = run | {'id': 2}
        job = {'name': f'{arrival.CHECKPOINT_JOB} {key}', 'conclusion': 'failure', 'steps': []}
        jobs = {'total_count': 1, 'jobs': [job]}
        empty = self.output([])
        with patch.object(arrival, 'gh_json') as api:
            api.side_effect = [self.output([run]), jobs, empty]
            self.assertEqual(arrival.retry_state(key, self.acquired, '99'), 'ready')
            api.side_effect = [self.output([run]), jobs, self.output([other]), jobs]
            self.assertEqual(arrival.retry_state(key, self.acquired, '99'), 'attempts-exhausted')
            api.side_effect = [self.output([run]), jobs | {'jobs': [job | {'conclusion': 'success',
                'steps': [{'name': arrival.CHECKPOINT_STEP, 'conclusion': 'success'}]}]}, empty]
            self.assertEqual(arrival.retry_state(key, self.acquired, '99'), 'duplicate')
            api.side_effect = [self.output([run | {'status': 'in_progress'}])]
            self.assertEqual(arrival.retry_state(key, self.acquired, '99'), 'history-unsettled')
            api.side_effect = [self.output([run]) | {'total_count': arrival.HISTORY_LIMIT + 1}]
            self.assertEqual(arrival.retry_state(key, self.acquired, '99'), 'history-limit')
            api.side_effect = [self.output([run | {'id': 99, 'status': 'in_progress'}, other]), jobs, empty]
            self.assertEqual(arrival.retry_state(key, self.acquired, '99'), 'ready')

    def test_before_analysis_rechecks_digest_and_exact_apk_input(self):
        env = self.env | {'RESOLVED_COMMIT': self.assets_commit, 'MANIFEST_SHA': self.current['manifestSha256'],
                          'CHECKPOINT_KEY': arrival.checkpoint_key(self.data)}
        with (patch.object(arrival, 'require_main', return_value=True),
              patch.object(upstream, 'assets_head', return_value=self.assets_commit) as head,
              patch.object(upstream, 'probe', return_value=self.probe),
              patch.object(arrival, 'verified_generation', return_value=(self.current, self.acquired)),
              patch.object(arrival, 'read_json', return_value=self.data) as read):
            self.assertTrue(arrival.confirm(env, compare_staged_input=True))
            with self.assertRaisesRegex(ValueError, 'input changed'):
                arrival.confirm(env | {'MANIFEST_SHA': 'e' * 64})
            read.return_value = self.data | {'archiveSha256': 'f' * 64}
            with self.assertRaisesRegex(ValueError, 'staged APK identity'):
                arrival.confirm(env, compare_staged_input=True)
            head.return_value = self.older_commit
            self.assertFalse(arrival.confirm(env))
            self.assertFalse(arrival.confirm(env | {'AUTO_MODE': 'verify'}))
            head.return_value = self.assets_commit
            self.assertFalse(arrival.confirm(env | {'GITHUB_RUN_ATTEMPT': '2'}))

    def test_receiver_cli_outputs_only_runner_metadata(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            event = root / 'event.json'
            event.write_text(json.dumps(self.event), encoding='utf-8')
            env = self.env | {'GITHUB_EVENT_PATH': str(event), 'GITHUB_OUTPUT': str(root / 'out'),
                              'GITHUB_STEP_SUMMARY': str(root / 'summary')}
            with (patch.dict(os.environ, env, clear=True), patch.object(arrival, 'public_only'),
                  patch.object(arrival, 'plan', return_value=('verified', {'observed': self.probe.observed,
                    'assets_commit': self.assets_commit, 'checkpoint_key': arrival.checkpoint_key(self.data), 'zip_state': 'verified'})) as plan,
                  patch('sys.argv', ['arrival']), contextlib.redirect_stdout(io.StringIO())):
                arrival.main()
            self.assertEqual(plan.call_args.args[1], self.event)
            self.assertIn('state=verified\n', (root / 'out').read_text())
            self.assertIn('JP native handoff: verified\n', (root / 'summary').read_text())
            self.assertEqual(sorted(p.name for p in root.iterdir()), ['event.json', 'out', 'summary'])

    def test_workflow_compatibility_and_cutover(self):
        workflow = (arrival.RESEARCH.parent / '.github/workflows/native-analysis.yml').read_text(encoding='utf-8-sig')
        common = {
            'github.repository': arrival.REPO, 'github.event.repository.private': False,
            'github.ref': 'refs/heads/main', 'github.run_attempt': '1', 'github.actor_id': '77',
            'vars.KBCS_NATIVE_HANDOFF_V2_MODE': '', 'vars.KBCS_NATIVE_HANDOFF_V2_ASSETS_ACTOR_ID': '77',
            'github.event_name': 'workflow_dispatch', 'inputs.check_only': False, 'inputs.assets_commit': self.assets_commit,
            'inputs.expected_version': '', 'needs.arrival.outputs.state': '', 'cancelled()': False,
        }
        def jobs(change):
            flags = common | change
            outputs = []
            for name in ('arrival', 'analyze'):
                block = workflow.split(f'\n  {name}:\n', 1)[1].split('    runs-on:', 1)[0]
                exp = ' '.join(line.strip() for line in block.split('    if: >-', 1)[1].splitlines())
                r = '|'.join(re.escape(k) for k in sorted(flags, key=len, reverse=True))
                exp = re.sub(r, lambda m: repr(flags[m.group(0)]), exp)
                exp = re.sub(r'!(?!=)', 'not ', exp.replace('&&', ' and ').replace('||', ' or ')).strip()
                parsed = ast.parse(re.sub(r'\bfalse\b', 'False', exp), mode='eval')
                allowed = (ast.Expression, ast.BoolOp, ast.UnaryOp, ast.Compare, ast.Constant,
                           ast.Not, ast.And, ast.Or, ast.Eq, ast.NotEq)
                self.assertTrue(all(isinstance(node, allowed) for node in ast.walk(parsed)))
                outputs.append(bool(eval(compile(parsed, '<workflow-fixture>', 'eval'), {'__builtins__': {}})))
            return tuple(outputs)

        mode = 'vars.KBCS_NATIVE_HANDOFF_V2_MODE'
        actor = 'vars.KBCS_NATIVE_HANDOFF_V2_ASSETS_ACTOR_ID'
        self.assertEqual(jobs({}), (False, True))
        self.assertEqual(jobs({mode: 'off'}), (False, True))
        self.assertEqual(jobs({mode: 'verify'}), (True, True))
        self.assertEqual(jobs({mode: 'verify', 'github.event_name': 'schedule'}), (True, False))
        self.assertEqual(jobs({mode: 'checkpoint', actor: ''}), (False, True))
        self.assertEqual(jobs({mode: 'checkpoint'}), (True, False))
        self.assertEqual(jobs({mode: 'checkpoint', 'needs.arrival.outputs.state': 'ready'}), (True, True))
        self.assertEqual(jobs({mode: 'checkpoint', 'github.actor_id': '88'}), (False, False))
        self.assertEqual(jobs({mode: 'checkpoint', 'inputs.check_only': True}), (False, True))
        self.assertEqual(jobs({mode: 'checkpoint', 'inputs.assets_commit': ''}), (False, True))
        self.assertEqual(jobs({mode: 'checkpoint', 'github.event_name': 'schedule'}), (True, False))
        self.assertEqual(jobs({'github.event_name': 'schedule'}), (False, False))
        self.assertEqual(jobs({'github.event_name': 'repository_dispatch'}), (False, True))
        self.assertEqual(jobs({mode: 'checkpoint', 'github.event_name': 'repository_dispatch'}), (True, False))
        self.assertEqual(jobs({mode: 'checkpoint', 'needs.arrival.outputs.state': 'ready', 'github.run_attempt': '2'}),
                         (False, False))


if __name__ == '__main__':
    unittest.main()
