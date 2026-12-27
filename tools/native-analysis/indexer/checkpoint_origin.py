"""New public-tool checkpoints only. Legacy imported inventory remains private."""
from dataclasses import dataclass
from datetime import datetime, timezone
import re

CHECKPOINT_NAME = re.compile(r'checkpoint-(\d+)-(\d+)-(\d+)\.tgz')
SHA256 = re.compile(r'sha256:[a-f0-9]{64}')
TIMESTAMP = re.compile(r'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?Z')

@dataclass(frozen=True)
class Candidate:
    name: str
    created_at: datetime
    ordinal: tuple
    problem: str | None = None

    @property
    def order(self):
        return (self.created_at, self.ordinal, self.name)

def _timestamp(value):
    if not isinstance(value, str) or not TIMESTAMP.fullmatch(value):
        raise ValueError('Invalid checkpoint timestamp')
    return datetime.fromisoformat(value.replace('Z', '+00:00'))

def _asset_shape(record):
    return (isinstance(record,dict) and type(record.get('size')) is int
            and 0 < record['size'] < 2*1024**3
            and isinstance(record.get('digest'),str) and SHA256.fullmatch(record['digest']))

def uploaded_assets(release):
    if not isinstance(release,dict) or not isinstance(release.get('assets'),list):
        raise ValueError('Invalid checkpoint release metadata')
    result={}
    for asset in release['assets']:
        if not isinstance(asset,dict): raise ValueError('Invalid asset')
        if asset.get('state')!='uploaded': continue
        name=asset.get('name')
        if not isinstance(name,str) or name in result: raise ValueError('Invalid asset name')
        result[name]=asset
    return result

def checkpoint_candidates(tag, assets):
    # A release is first verified to be created by the new tool and bound to
    # the exact plan digest (ci.release_state). Never replay imported releases.
    result=[]; unpaired=[]
    for name, record in assets.items():
        match=CHECKPOINT_NAME.fullmatch(name)
        if not match: continue
        mate=assets.get(name+'.json')
        if mate is None:
            # An incomplete newer pair must not be silently promoted.
            unpaired.append(name); continue
        created=_timestamp(record.get('created_at'))
        problem=None
        try:
            _timestamp(mate.get('created_at'))
            if not _asset_shape(record) or not _asset_shape(mate):
                problem='pair metadata invalid'
        except ValueError:
            problem='sidecar timestamp invalid'
        result.append(Candidate(name, created, tuple(map(int,match.groups())),problem))
    # A sidecar without archive is also incomplete and cannot be trusted.
    for name in assets:
        if name.endswith('.json') and CHECKPOINT_NAME.fullmatch(name[:-5]) and name[:-5] not in assets:
            unpaired.append(name[:-5])
    return sorted(result,key=lambda x:x.order,reverse=True), sorted(set(unpaired))
