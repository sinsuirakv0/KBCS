"""公開runnerの固定revから、非公開解析repoだけを扱う境界。"""
import os
import re
import subprocess
import urllib.request
import json

PUBLIC_REPO = 'sinsuirakv0/KBCS'
PUBLIC_ID = '1426264492'
PRIVATE_REPO = 'sinsuirakv0/KBCS-dev'
PRIVATE_ID = '1512243522'
WORKFLOW_REF = f'{PUBLIC_REPO}/.github/workflows/native-analysis.yml@refs/heads/main'
SHA = re.compile(r'[0-9a-f]{40}')


def require_split_context(env, *, write=False):
    if (env.get('GITHUB_ACTIONS') != 'true' or env.get('RUNNER_ENVIRONMENT') != 'github-hosted'
            or env.get('GITHUB_REPOSITORY') != PUBLIC_REPO or env.get('GITHUB_REPOSITORY_ID') != PUBLIC_ID
            or env.get('GITHUB_REF') != 'refs/heads/main' or env.get('GITHUB_WORKFLOW_REF') != WORKFLOW_REF
            or env.get('GITHUB_EVENT_NAME') not in ('workflow_dispatch', 'repository_dispatch')
            or not SHA.fullmatch(env.get('GITHUB_SHA', ''))
            or env.get('GITHUB_RUN_ATTEMPT') != '1'
              or (write and not SHA.fullmatch(env.get('KBCS_PRIVATE_RELEASE_TARGET_SHA', '')))):
        raise RuntimeError('Untrusted split analysis workflow')
    role = env.get('KBCS_SPLIT_ROLE')
    if role not in ('analysis-read', 'analysis-write') or (write and role != 'analysis-write'):
        raise RuntimeError('Insufficient private analysis capability')


def require_split(env, private_metadata, *, write=False):
    require_split_context(env, write=write)
    if (not isinstance(private_metadata, dict) or private_metadata.get('private') is not True or str(private_metadata.get('id')) != PRIVATE_ID
            or private_metadata.get('full_name') != PRIVATE_REPO):
        raise RuntimeError('Private analysis destination mismatch')


def source_revision(env=None):
    env = os.environ if env is None else env
    sha = env.get('KBCS_PRIVATE_RELEASE_TARGET_SHA', '')
    if not SHA.fullmatch(sha):
        raise RuntimeError('Private release target is not pinned')
    return sha


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise RuntimeError('Public metadata redirect denied')


def public_json(endpoint, *, token=None, open_url=None):
    # Only own public repo workflow metadata; never use private write auth.
    if not endpoint.startswith(f'repos/{PUBLIC_REPO}/'):
        raise RuntimeError('Unexpected public metadata endpoint')
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'KBCS-native-handoff'}
    token = os.environ.get('KBCS_PUBLIC_READ_TOKEN') if token is None else token
    if token:
        headers['Authorization'] = 'Bearer ' + token
    request = urllib.request.Request('https://api.github.com/' + endpoint, headers=headers)
    open_url = open_url or urllib.request.build_opener(NoRedirect()).open
    with open_url(request, timeout=30) as response:
        if response.geturl() != request.full_url:
            raise RuntimeError('Public metadata redirect denied')
        data = response.read(4 * 1024 ** 2 + 1)
    if len(data) > 4 * 1024 ** 2:
        raise RuntimeError('Public metadata exceeds size limit')
    return json.loads(data)
