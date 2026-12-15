"""固定mainと公開証跡を照合し、JP自動解析の再開可否を判断する。"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

from indexer import upstream
from indexer.ci import REPO, RESEARCH, public_only
from indexer.network import gh_json, http_status, retry
from indexer.store import LOCAL, read_json

WORKFLOW = 'native-analysis.yml'
WORKFLOW_REF = f'{REPO}/.github/workflows/{WORKFLOW}@refs/heads/main'
AUTO_TITLE = 'Native automatic JP handoff'
CHECKPOINT_JOB = 'Native automatic checkpoint'
CHECKPOINT_STEP = 'Confirm automatic checkpoint'
ZIP_PUBLISHER = (41898282, 'github-actions[bot]', 'Bot')
AUTO_EVENTS = ('workflow_dispatch', 'repository_dispatch', 'schedule')
SHA = r'[a-f0-9]{64}'
COMMIT = r'[a-f0-9]{40}'
TAG = r'integrated-jp-([1-9][0-9]{0,9})-[1-9][0-9]*-[1-9][0-9]*'
IDENTITY = ('sourceRegion', 'versionName', 'versionCode', 'datasetId', 'buildId')
MAX_BYTES = 2 * 1024 ** 2
AUTO_AGE = timedelta(days=3)
AUTO_ATTEMPTS = 2
HISTORY_LIMIT = 20


def require_main(env):
    if (env.get('GITHUB_REPOSITORY'), env.get('GITHUB_REF'), env.get('GITHUB_WORKFLOW_REF')) != (
            REPO, 'refs/heads/main', WORKFLOW_REF):
        raise ValueError('Automatic native handoff requires the fixed main workflow')
    sha = env.get('GITHUB_SHA', '')
    if not re.fullmatch(COMMIT, sha):
        raise ValueError('Invalid workflow revision')
    actual = gh_json(f'repos/{REPO}/git/ref/heads/main')['object']['sha']
    return sha == actual


def automatic_event(env, event):
    mode = env.get('AUTO_MODE')
    if mode not in ('verify', 'checkpoint') or env.get('GITHUB_RUN_ATTEMPT') != '1':
        return 'disabled', {}
    trigger = env.get('GITHUB_EVENT_NAME')
    sender = env.get('ASSETS_ACTOR_ID', '')
    if trigger == 'schedule':
        if mode == 'checkpoint' and not re.fullmatch(r'[1-9][0-9]{0,19}', sender):
            return 'untrusted-sender', {}
        return mode, {}
    if (trigger not in AUTO_EVENTS or not re.fullmatch(r'[1-9][0-9]{0,19}', sender)
            or env.get('GITHUB_ACTOR_ID') != sender or str(event.get('sender', {}).get('id')) != sender):
        return 'untrusted-sender', {}
    if trigger == 'workflow_dispatch':
        return mode, {'commit': env.get('ASSETS_COMMIT') or None, 'expected': env.get('EXPECTED_VERSION') or None}
    # レガシー通知に任意入力・公開指図を渡す経路は設けない。
    return 'legacy-notification', {}


def get_json_bytes(url):
    def fetch():
        request = urllib.request.Request(url, headers={'Accept': 'application/json'})
        with urllib.request.urlopen(request, timeout=15) as response:
            raw = response.read(MAX_BYTES + 1)
        if len(raw) > MAX_BYTES:
            raise ValueError('Public asset manifest exceeds the size limit')
        return raw

    return retry(fetch, 'Public asset manifest')


def object_json(raw):
    def unique(pairs):
        result = {}
        for key, value in pairs:
            if key in result:
                raise ValueError('Duplicate asset manifest key')
            result[key] = value
        return result

    data = json.loads(raw.decode('utf-8-sig'), object_pairs_hook=unique)
    if not isinstance(data, dict):
        raise ValueError('Expected an asset manifest object')
    return data


def timestamp(value):
    if not isinstance(value, str) or not re.fullmatch(r'[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z', value):
        raise ValueError('Expected a UTC publication timestamp')
    return datetime.fromisoformat(value)


def identity(document):
    return tuple(document[key] for key in IDENTITY)


def verified_generation(probe):
    commit = probe.commit
    current = upstream.assets_metadata(commit, 'current.json')
    version, code = upstream.version_identity(current)
    repo = upstream.ASSETS
    dataset = f'generated/jp/datasets/{code}'
    manifest_sha = current.get('manifestSha256', '')
    build = current.get('buildId', '')
    if (current.get('schemaVersion') != 1 or current.get('storageVersion') != 2
            or current.get('generatedPath') != dataset or not re.fullmatch(SHA, manifest_sha)
            or not re.fullmatch(re.escape(current['datasetId']) + r'-[a-f0-9]{16}', build)):
        raise ValueError('Unexpected JP dataset header')
    raw = get_json_bytes(f'https://raw.githubusercontent.com/{repo}/{commit}/{dataset}/manifest.json')
    if hashlib.sha256(raw).hexdigest() != manifest_sha:
        raise ValueError('JP generation manifest SHA-256 mismatch')
    header = object_json(raw)['header']
    if header.get('schemaVersion') != 1 or identity(current) != identity(header):
        raise ValueError('JP generation manifest header mismatch')
    proof = upstream.assets_metadata(commit, f'versions/{code}.proof.json')
    if upstream.source_input(current, proof) != probe.data or version != probe.observed:
        raise ValueError('JP APK source identity changed')
    return current, timestamp(proof['proof']['acquiredAt'])


def verified_zip(probe, current):
    repo = upstream.ASSETS
    try:
        release = gh_json(f'repos/{repo}/releases/latest')
    except subprocess.CalledProcessError as error:
        if http_status(error) == 404:
            return False
        raise
    tag = release.get('tag_name', '')
    match = re.fullmatch(TAG, tag)
    if (not match or int(match[1]) != current['versionCode'] or release.get('draft') is not False
            or release.get('prerelease') is not False):
        return False
    author = release.get('author', {})
    if tuple(author.get(field) for field in ('id', 'login', 'type')) != ZIP_PUBLISHER:
        raise ValueError('Integrated ZIP release did not come from the assets Actions publisher')
    revision = release.get('target_commitish', '')
    if not re.fullmatch(COMMIT, revision):
        raise ValueError('Integrated ZIP release revision is not pinned')
    ref = gh_json(f'repos/{repo}/git/ref/tags/{tag}')['object']
    if (ref['type'], ref['sha']) != ('commit', revision):
        raise ValueError('Integrated ZIP release tag does not match the published commit')
    if revision != probe.commit:
        # 公開後に関係のない変更が来ても、正規mainの祖先だけを認める。
        history = gh_json(f'repos/{repo}/compare/{revision}...{probe.commit}?page=2&per_page=1')
        if history['behind_by'] != 0 or history['merge_base_commit']['sha'] != revision:
            raise ValueError('Integrated ZIP release does not come from assets main')
    published = upstream.assets_metadata(revision, 'current.json')
    upstream.version_identity(published)
    if (identity(published) != identity(current) or published.get('manifestSha256') != current['manifestSha256']):
        return False
    if upstream.verified_input(revision, published) != probe.data:
        raise ValueError('Integrated ZIP publication and current APK source disagree')
    assets = {}
    for item in release['assets']:
        if item['name'] in assets:
            raise ValueError('Duplicate integrated ZIP release asset')
        assets[item['name']] = item
    meta = assets.get('manifest.json', {})
    digest = meta.get('digest', '')
    size = meta.get('size')
    if meta.get('state') != 'uploaded' or not re.fullmatch('sha256:' + SHA, digest) or type(size) is not int or not 0 < size <= MAX_BYTES:
        raise ValueError('Integrated ZIP release manifest has no valid GitHub digest')
    try:
        raw = get_json_bytes(f'https://github.com/{repo}/releases/download/{tag}/manifest.json')
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return False
        raise
    if len(raw) != size or 'sha256:' + hashlib.sha256(raw).hexdigest() != digest:
        raise ValueError('Integrated ZIP release manifest SHA-256 mismatch')
    manifest = object_json(raw)
    if ((manifest['schemaVersion'], manifest['repository'], manifest['tag'], manifest['revision']) !=
            (1, repo, tag, revision) or identity(manifest['header']) != identity(current)):
        raise ValueError('Integrated ZIP release manifest identity mismatch')
    archives = manifest.get('archives')
    if not isinstance(archives, dict) or not archives:
        raise ValueError('Integrated ZIP release inventory is missing')
    for group, archive in archives.items():
        if not re.fullmatch(r'[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}', group) or archive['file'] != group + '.zip':
            raise ValueError('Unexpected integrated ZIP inventory name')
        item = assets.get(archive['file'], {})
        expected = archive['sha256']
        if (not re.fullmatch(SHA, expected) or type(archive['size']) is not int or archive['size'] <= 0
                or (item.get('state'), item.get('size'), item.get('digest')) != ('uploaded', archive['size'], 'sha256:' + expected)):
            raise ValueError('Integrated ZIP inventory and GitHub digest disagree')
    return True


def checkpoint_key(data):
    # 配布ZIPの再作成や入力外の更新では同じAPKの再解析を増やさない。
    fields = (data['versionName'], data['versionCode'], data['archiveSha256'], data['baseApk']['sha256'],
              data['nativeApk']['sha256'])
    return hashlib.sha256(json.dumps(fields, separators=(',', ':')).encode('ascii')).hexdigest()


def retry_state(key, acquired, run_id):
    name = f'{CHECKPOINT_JOB} {key}'
    attempts = 0
    since = urllib.parse.quote('>=' + acquired.strftime('%Y-%m-%dT%H:%M:%SZ'), safe='')
    for event in ('workflow_dispatch', 'schedule'):
        result = gh_json(f'repos/{REPO}/actions/workflows/{WORKFLOW}/runs?branch=main&event={event}'
                         f'&created={since}&per_page={HISTORY_LIMIT}')
        runs = result['workflow_runs']
        if result['total_count'] > len(runs) or len(runs) > HISTORY_LIMIT:
            return 'history-limit'
        for run in runs:
            if str(run['id']) == run_id or run.get('display_title') != AUTO_TITLE:
                continue
            if run.get('status') == 'in_progress':
                return 'history-unsettled'
            if run.get('status') != 'completed':
                continue
            result = gh_json(f'repos/{REPO}/actions/runs/{int(run["id"])}/jobs?filter=all&per_page=10')
            jobs = result['jobs']
            if result['total_count'] > len(jobs):
                return 'history-limit'
            for job in jobs:
                if job['name'] != name or job['conclusion'] == 'skipped':
                    continue
                attempts += 1
                if any(step['name'] == CHECKPOINT_STEP and step['conclusion'] == 'success' for step in job.get('steps', [])):
                    return 'duplicate'
    return 'attempts-exhausted' if attempts >= AUTO_ATTEMPTS else 'ready'


def plan(env, event, now):
    mode, source = automatic_event(env, event)
    if mode not in ('verify', 'checkpoint'):
        return mode, {}
    if not require_main(env):
        return 'receiver-superseded', {}
    scheduled = env['GITHUB_EVENT_NAME'] == 'schedule'
    if not scheduled and not (source.get('commit') or source.get('expected')):
        raise ValueError('Missing native arrival hint')
    # 受信メッセージのcommitは検証済みの正規main以外を選べない。
    if source.get('commit'):
        if source.get('expected') or not re.fullmatch(COMMIT, source['commit']):
            raise ValueError('Expected a single assets-main commit')
        if source['commit'] != upstream.assets_head():
            return 'superseded', {}
    try:
        probe = upstream.probe(source.get('commit'), source.get('expected'))
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return 'proof-pending', {}
        raise
    if probe.state != 'ready':
        return probe.state, {}
    current, acquired = verified_generation(probe)
    if probe.commit != upstream.assets_head():
        return 'superseded', {}
    # 認証済み通知と日次救済の両方を同じ試行枠に収める。
    if not timedelta(0) <= now - acquired <= AUTO_AGE:
        return 'outside-window', {}
    # Native解析の原本は固定mainのAPK証跡。ZIP発行が遅れても救済する。
    # ただし現行ZIPが存在した場合は、壊れた証跡を未着扱いにしない。
    zip_state = ('verified' if verified_zip(probe, current) else 'not-yet') if scheduled else 'not-required'
    key = checkpoint_key(probe.data)
    meta = {'observed': probe.observed, 'assets_commit': probe.commit, 'manifest_sha': current['manifestSha256'],
            'checkpoint_key': key, 'zip_state': zip_state}
    if mode == 'verify':
        return 'verified', meta
    publication = upstream.matching_publication(probe.data, REPO, RESEARCH / 'inputs')
    if publication is not None:
        # 資料の再生成・比較の公開は、このcheckpoint入口の仕事ではない。
        return 'already-published', meta
    state = retry_state(key, acquired, env['GITHUB_RUN_ID'])
    return state, meta


def confirm(env, *, compare_staged_input=False):
    # 新しいrunnerの中でmainの世代とAPK SHAを独立に再照合する。
    if (env.get('AUTO_MODE') != 'checkpoint' or env.get('GITHUB_RUN_ATTEMPT') != '1'
            or not re.fullmatch(r'[1-9][0-9]{0,19}', env.get('ASSETS_ACTOR_ID', '')) or not require_main(env)):
        return False
    sha = env['RESOLVED_COMMIT']
    probe = upstream.probe(assets_commit=sha)
    if probe.state != 'ready' or probe.commit != upstream.assets_head():
        return False
    current, _ = verified_generation(probe)
    if env.get('GITHUB_EVENT_NAME') == 'schedule':
        verified_zip(probe, current)
    if (current['manifestSha256'], checkpoint_key(probe.data)) != (env['MANIFEST_SHA'], env['CHECKPOINT_KEY']):
        raise ValueError('Automatic handoff input changed')
    if compare_staged_input and (probe.data != read_json(LOCAL / 'ci-upstream.json')):
        raise ValueError('Automatic handoff staged APK identity changed')
    return probe.commit == upstream.assets_head()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--confirm', action='store_true')
    args = parser.parse_args()
    public_only()
    if args.confirm:
        state, meta = ('ready' if confirm(os.environ) else 'superseded'), {}
    else:
        event = read_json(Path(os.environ['GITHUB_EVENT_PATH']))
        state, meta = plan(os.environ, event, datetime.now(timezone.utc))
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as output:
        for key, value in ({'state': state} | meta).items():
            output.write(f'{key}={value}\n')
    if not args.confirm:
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as summary:
            summary.write(f'JP native handoff: {state}\n')
            if meta.get('observed'):
                summary.write(f"JP {meta['observed']} / assets {meta['assets_commit']} / ZIP {meta['zip_state']}\n")


if __name__ == '__main__':
    main()
