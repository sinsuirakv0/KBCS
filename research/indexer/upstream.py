import argparse
import json
import os
import re
import subprocess
import time
import urllib.request
from typing import Literal, NamedTuple

from indexer.apk import ASSETS, REPOSITORY, content, validate_split_source
from indexer.network import gh_json, http_status, retry
from indexer.store import LOCAL, read_json, write_json, reference_signature


PACKAGE = 'jp.co.ponos.battlecats'
ABI = 'arm64-v8a'
LIBRARY = 'libnative-lib.so'
TRACKING_POLICY = 'audited-interval-correspondence-v3'
SIGNER = 'baf876d554213331c6fe5f6bbf9ae9af2f95c20e82b14bc232b0ac3a77680cb1'
VERSION_PATTERN = r'[1-9][0-9]\.[0-9]{1,2}\.[0-9]{1,2}'


def version_identity(current):
    name, code = current['versionName'], current['versionCode']
    if (current.get('status'), current.get('sourceRegion')) != ('verified', 'jp'):
        raise ValueError('Assets current is not a verified JP publication')
    if not re.fullmatch(VERSION_PATTERN, name) or type(code) is not int or code <= 0:
        raise ValueError('Invalid assets version')
    if not re.fullmatch(rf'jp-{code}-[a-f0-9]{{16}}', current['datasetId']):
        raise ValueError('Invalid assets dataset identity')
    return name, code


def source_input(current, proof):
    name, code = version_identity(current)
    archive = proof['sourceArchive']
    if (archive['provider'], archive['repository'], archive['tag']) != (
            'github-release', REPOSITORY, 'source-' + current['datasetId']):
        raise ValueError('Assets proof points to an unexpected archive')
    verified = proof['proof']
    if proof.get('schemaVersion') != 1 or verified['source'] != 'google-play':
        raise ValueError('Unsupported APK proof')
    base = {'packageName': PACKAGE, 'versionCode': code, 'versionName': name, 'split': ''}
    if proof['manifest'] != base:
        raise ValueError('Assets current and APK proof disagree')
    data = {'schemaVersion': 2, 'packageName': PACKAGE, 'versionName': name, 'versionCode': code,
            'compactVersion': ''.join(f'{int(part):02d}' for part in name.split('.')),
            'archiveTag': archive['tag'], 'archiveBytes': archive['size'], 'archiveSha256': archive['sha256'],
            'architecture': ABI, 'library': LIBRARY, 'source': 'google-play', 'signingCertificateSha256': SIGNER}
    for key, split in (('baseApk', ''), ('nativeApk', 'config.arm64_v8a')):
        entries = [entry for entry in verified['splits'] if entry['manifest']['split'] == split]
        expected = base if not split else base | {'versionName': '', 'split': split}
        if len(entries) != 1 or entries[0]['manifest'] != expected:
            raise ValueError(f'Invalid {key} identity in assets proof')
        entry = entries[0]
        if entry['signatureVerified'] is not True or entry['certificateSha256'] != SIGNER:
            raise ValueError(f'Unexpected {key} signing proof')
        data[key] = {'member': './' + entry['name'], 'bytes': entry['size'], 'sha256': entry['sha256']}
        if split:
            data[key]['split'] = split
    validate_split_source(data)
    return data


def assets_metadata(commit, path):
    if not re.fullmatch('[a-f0-9]{40}', commit):
        raise ValueError('Invalid assets commit')
    url = f'https://raw.githubusercontent.com/{ASSETS}/{commit}/metadata/jp/{path}'

    def read():
        with urllib.request.urlopen(url, timeout=15) as response:
            raw = response.read(2 * 1024**2 + 1)
        if len(raw) > 2 * 1024**2:
            raise ValueError('Assets metadata exceeds the size limit')
        return json.loads(raw.decode('utf-8-sig'))

    return retry(read, f'Assets {path}')


def assets_head():
    return gh_json(f'repos/{ASSETS}/git/ref/heads/main')['object']['sha']


def wait_for_version(expected, wait_seconds):
    if not re.fullmatch(VERSION_PATTERN, expected):
        raise ValueError('Invalid expected JP version')
    deadline = time.monotonic() + wait_seconds
    target = tuple(map(int, expected.split('.')))
    while True:
        commit = assets_head()
        current = assets_metadata(commit, 'current.json')
        version, _ = version_identity(current)
        if version == expected:
            return current, commit
        if tuple(map(int, version.split('.'))) > target:
            print(f'Expected assets {expected} was superseded by {version}', flush=True)
            return None, commit
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise TimeoutError(f'Waiting for assets {expected} timed out (current: {version})')
        print(f'Waiting for verified assets {expected} (current: {version})', flush=True)
        time.sleep(min(15, remaining))


def snapshot(assets_commit=None, expected_version=None, *, wait_seconds=15 * 60):
    if expected_version:
        if assets_commit:
            raise ValueError('Select a commit or an expected version')
        current, commit = wait_for_version(expected_version, wait_seconds)
        if current is None:
            return None, commit
    else:
        latest = assets_head()
        commit = assets_commit or latest
        current = assets_metadata(commit, 'current.json')
        if commit != latest:
            canonical = assets_metadata(latest, 'current.json')
            if (current['versionName'], current['datasetId']) != (canonical['versionName'], canonical['datasetId']):
                print(f'Assets event {commit} was superseded by {latest}', flush=True)
                return None, commit
    _, code = version_identity(current)
    proof = assets_metadata(commit, f'versions/{code}.proof.json')
    return source_input(current, proof), commit


class PublicationProbe(NamedTuple):
    state: Literal['deferred', 'superseded', 'ready']
    commit: str
    observed: str
    data: dict | None = None


def verified_input(commit, current):
    _, code = version_identity(current)
    return source_input(current, assets_metadata(commit, f'versions/{code}.proof.json'))


def probe(assets_commit=None, expected_version=None):
    """未着時は準備タグを残し、既存の公開通知に処理を引き継ぐ。"""
    if expected_version is not None:
        if assets_commit is not None or not re.fullmatch(VERSION_PATTERN, expected_version):
            raise ValueError('Expected one valid JP version without a commit')
    if assets_commit is not None and not re.fullmatch('[a-f0-9]{40}', assets_commit):
        raise ValueError('Invalid assets commit')
    latest = assets_head()
    current = assets_metadata(latest, 'current.json')
    version, _ = version_identity(current)
    if expected_version and version != expected_version:
        actual = tuple(map(int, version.split('.')))
        expected = tuple(map(int, expected_version.split('.')))
        if actual == expected:
            raise ValueError('Ambiguous JP version spelling')
        return PublicationProbe('deferred' if actual < expected else 'superseded', latest, version)

    # 遅延した通知は現行版との同一性を証明できた場合にのみ使用する。
    commit = assets_commit or latest
    if commit != latest:
        event = assets_metadata(commit, 'current.json')
        event_version, event_code = version_identity(event)
        if event_code > current['versionCode']:
            raise ValueError('Assets main is behind the publication event')
        if event_version != version or event['datasetId'] != current['datasetId']:
            return PublicationProbe('superseded', latest, version)
        data = verified_input(latest, current)
        if verified_input(commit, event) != data:
            raise ValueError('Published source changed under the same dataset identity')
    else:
        data = verified_input(commit, current)
    return PublicationProbe('ready', commit, version, data)


def reference_at(repository, ref, version, architecture, library):
    root = f'research/reference/{version}/{architecture}'
    try:
        dirs = gh_json(f'repos/{repository}/contents/{root}?ref={ref}')
    except subprocess.CalledProcessError as error:
        if http_status(error) == 404:
            return None
        raise
    if len(dirs) != 1 or dirs[0]['type'] != 'dir' or not re.fullmatch('[a-f0-9]{64}', dirs[0]['name']):
        raise ValueError('Unexpected published reference layout')
    sha = dirs[0]['name']
    manifest = content(repository, f'{root}/{sha}/manifest.json?ref={ref}')
    if manifest['format'] != 2 or (manifest['version'], manifest['architecture'], manifest['sha256'], manifest['library']) != (
            version, architecture, sha, library):
        raise ValueError('Published reference identity mismatch')
    return manifest


def matching_publication(data, repository, inputs):
    ref = gh_json(f'repos/{repository}/git/ref/heads/main')['object']['sha']
    manifest = reference_at(repository, ref, data['versionName'], data['architecture'], data['library'])
    if manifest is None:
        return None
    if 'source_archive_sha256' in manifest:
        if (manifest['source_archive_sha256'], manifest['source_version_code']) == (data['archiveSha256'], data['versionCode']):
            return manifest
        return None
    # 既存の公開版は固定台帳とSOの組で照合する。
    for path in inputs.glob('jp-*.json'):
        previous = read_json(path)
        if (previous['versionCode'], previous['archiveSha256'], previous['librarySha256']) == (
                data['versionCode'], data['archiveSha256'], manifest['sha256']):
            return manifest
    return None


def adjacent_references(data, repository, limit, *, following=False, ref=None):
    def version_key(name):
        return tuple(map(int, name.split('.')))

    ref = ref or gh_json(f'repos/{repository}/git/ref/heads/main')['object']['sha']
    current = version_key(data['versionName'])
    entries = gh_json(f'repos/{repository}/contents/research/reference?ref={ref}')
    versions = [entry['name'] for entry in entries if entry['type'] == 'dir'
                and re.fullmatch(r'\d+\.\d+\.\d+', entry['name'])
                and (version_key(entry['name']) > current if following else version_key(entry['name']) < current)]
    result = []
    for version in sorted(versions, key=version_key, reverse=not following):
        previous = reference_at(repository, ref, version, data['architecture'], data['library'])
        if previous:
            result.append(previous)
            if len(result) == limit:
                break
    return result if following else list(reversed(result))


def previous_references(data, repository, limit=2):
    return adjacent_references(data, repository, limit)


def tracking_sources(versions):
    return [{key: version[key] for key in ('version', 'architecture', 'sha256', 'analysis_revision')}
            for version in versions]


def publication_state(data, manifest, repository):
    if manifest is None:
        return 'new'
    if (manifest.get('reference_policy') != 'native-reference-v1'
            or manifest.get('generator_signature') != reference_signature()):
        return 'references_pending'
    state = manifest.get('comparison_state', 'pending')
    if state in ('complete', 'no_baseline') and (
            manifest.get('tracking_format') == 3 and manifest.get('tracking_policy') == TRACKING_POLICY
            and manifest.get('tracking_navigation_format') == 2 and manifest.get('validation_state') == 'validated'):
        expected = tracking_sources([*previous_references(data, repository), manifest])
        if manifest.get('tracking_sources') == expected:
            return state
    return 'pending'


def main():
    from indexer.ci import REPO, RESEARCH, public_only

    parser = argparse.ArgumentParser()
    parser.add_argument('--check-only', action='store_true')
    parser.add_argument('--assets-commit')
    parser.add_argument('--expected-version')
    args = parser.parse_args()
    public_only()
    data, commit = snapshot(args.assets_commit, args.expected_version, wait_seconds=0 if args.check_only else 15 * 60)
    if data is None:
        return
    manifest = matching_publication(data, REPO, RESEARCH / 'inputs')
    state = publication_state(data, manifest, REPO)
    print(f"Assets {data['versionName']} / {data['versionCode']} at {commit}; state: {state}", flush=True)
    if args.check_only:
        return
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as output:
        if state == 'new':
            write_json(LOCAL / 'ci-upstream.json', data)
            output.write('needed=true\n')
        elif state in ('pending', 'references_pending'):
            revision = manifest['analysis_revision']
            if not re.fullmatch('[a-f0-9]{16}', revision):
                raise ValueError('Invalid published revision')
            output.write(f"checkpoint=native-analysis-{data['versionName']}-{data['architecture']}-{revision}\n")
            if state == 'pending':
                output.write('match_only=true\n')


if __name__ == '__main__':
    main()
