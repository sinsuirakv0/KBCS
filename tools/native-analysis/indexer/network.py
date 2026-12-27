"""Private operations are performed by the reviewed parent, never by the analyzer."""
import base64
import http.client
import json
import os
import re
import socket
import subprocess
import time
import urllib.error

ATTEMPTS = 3
TRANSIENT_STATUS = {408,429,500,502,503,504}
PUB = 'sinsuirakv0/KBC-rakv0-assets'
SOCKET = 'KBCS_PUBLIC_ANALYSIS_RPC'
MAX_RESPONSE = 6 * 1024**2

def tool_env():
    # Ghidra and APKTool get neither private RPC nor any GitHub credential.
    names={'PATH','HOME','USER','LANG','LC_ALL','TZ','TMPDIR','TMP','TEMP','JAVA_HOME'}
    return {k:v for k,v in os.environ.items() if k in names}

def http_status(error):
    if isinstance(error, urllib.error.HTTPError): return error.code
    if isinstance(error, subprocess.CalledProcessError):
        match=re.search(rb'\bHTTP (\d{3})\b',error.stderr or b'')
        if match:return int(match.group(1))
    return None

def transient(error):
    status=http_status(error)
    if status is not None:return status in TRANSIENT_STATUS
    if isinstance(error, urllib.error.URLError):return transient(error.reason)
    return isinstance(error,(TimeoutError,ConnectionError,http.client.IncompleteRead))

def retry(operation,description):
    for attempt in range(ATTEMPTS):
        try:return operation()
        except (subprocess.SubprocessError,OSError,http.client.HTTPException) as error:
            if not transient(error) or attempt+1==ATTEMPTS:raise
            time.sleep(2**(attempt+1))

def rpc(request,limit=90):
    sock=os.environ.get(SOCKET)
    if not sock:raise RuntimeError('Private publisher unavailable')
    data=json.dumps(request,separators=(',',':')).encode()+b'\n'
    if len(data)>8192:raise RuntimeError('Private operation request too large')
    try:
        with socket.socket(socket.AF_UNIX,socket.SOCK_STREAM) as client:
            deadline=time.monotonic()+limit+150
            client.settimeout(limit+150)
            client.connect(sock);client.sendall(data);client.shutdown(socket.SHUT_WR)
            out=bytearray()
            while True:
                remain=deadline-time.monotonic()
                if remain<=0:raise TimeoutError
                client.settimeout(remain)
                chunk=client.recv(min(65536,MAX_RESPONSE+1-len(out)))
                if not chunk:break
                out.extend(chunk)
                if len(out)>MAX_RESPONSE:raise ValueError
            if out.count(b'\n')!=1 or not out.endswith(b'\n'):raise ValueError
            reply=json.loads(out)
        if set(reply)=={'ok','data'} and reply['ok'] is True:
            return base64.b64decode(reply['data'],validate=True)
        if set(reply)=={'ok','status'} and reply['ok'] is False and type(reply['status']) is int and 400<=reply['status']<=599:
            raise subprocess.CalledProcessError(1,['private-operation'],stderr=f'HTTP {reply["status"]}'.encode())
        # Do not translate a lost/rejected private operation to a retryable transport exception.
        raise RuntimeError('Private operation failed or authorization unconfirmed')
    except (OSError,ValueError,TypeError,KeyError):
        raise RuntimeError('Private operation response unavailable; no automatic retry') from None

def bind_checkpoint(tag,plan_sha256):
    if rpc({'kind':'bind','tag':tag,'plan_sha256':plan_sha256}):
        raise RuntimeError('Invalid private checkpoint binder response')

def gh(*args,timeout=90):
    if (len(args)==2 and args[0]=='api' and
        re.fullmatch(r'repos/'+re.escape(PUB)+r'/(?:git/ref/heads/main|releases/latest|git/ref/tags/[A-Za-z0-9_.-]+|compare/[a-f0-9]{40}\.\.\.[a-f0-9]{40}\?page=2&per_page=1)',args[1])):
        env=tool_env()|{'GH_TOKEN':os.environ.get('KBCS_PUBLIC_READ_TOKEN',''),'GH_HOST':'github.com',
                        'GH_PROMPT_DISABLED':'1','GH_NO_UPDATE_NOTIFIER':'1',
                        'GH_CONFIG_DIR':os.environ['GH_CONFIG_DIR']}
        return subprocess.check_output(['/usr/bin/gh',*args],stderr=subprocess.PIPE,env=env,timeout=timeout)
    if len(args)>12 or not 1<=timeout<=900:raise RuntimeError('Private operation shape denied')
    if len(args)==2 and args[0]=='api':
        return rpc({'kind':'metadata','endpoint':args[1]},timeout)
    if len(args)>=5 and args[0]=='release':
        op,tag=args[1:3];rest=list(args[3:])
        if op=='download' and len(rest)==7 and rest[0::2]==['--repo','--pattern','--dir','--clobber']:
            return rpc({'kind':'download','tag':tag,'repo':rest[1],'name':rest[3],'directory':rest[5]},timeout)
        if op=='create' and len(rest)==10 and rest[:3]==['--repo','sinsuirakv0/KBCS-dev','--target']:
            return rpc({'kind':'create','tag':tag,'target':rest[3],'title':rest[7],'notes':rest[9]},timeout)
        if op=='upload' and len(rest) in (3,4) and rest[-2:]==['--repo','sinsuirakv0/KBCS-dev']:
            return rpc({'kind':'upload','tag':tag,'files':rest[:-2]},timeout)
    raise RuntimeError('Private operation shape denied')

def gh_json(endpoint):
    return json.loads(retry(lambda:gh('api',endpoint),'metadata'))

def download_asset(repository,tag,name,target):
    # Only read retries survive; parent denies pre-existing download targets.
    gh('release','download',tag,'--repo',repository,'--pattern',name,'--dir',str(target),'--clobber',timeout=900)
