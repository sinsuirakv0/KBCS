"""Synthetic checkpoint tests. No APK, native library, actual API or Ghidra."""
import contextlib,hashlib,io,json,os,tempfile,tarfile,unittest
from pathlib import Path
from unittest.mock import patch
from indexer import ci,network,checkpoint_origin
from verify_checkpoint import verify_pair,plan_check
import phase_state as phase
import checkpoint_run as lane

def sha(b):return hashlib.sha256(b).hexdigest()
def j(x):return json.dumps(x).encode()
class TestBoundary(unittest.TestCase):
    def fixture(self,root,extra=None):
        manifest={'implementation_sha256':{'indexer/ci.py':'1'*64}}
        expected={'versionName':'1.2.3','architecture':'arm64-v8a','versionCode':1}
        plan={'input':expected|{'librarySha256':'2'*64},'label':'ci-v1','java':'test',
          'tools':manifest['implementation_sha256'],'heap':'1024M','native_memory_limit_mb':4096,
          'function_timeout_seconds':900,'script_batch_seconds':1200,'schema':2,'tool_set':'public-analysis-v2'}
        digest=sha(json.dumps(plan,sort_keys=True).encode());plan|={'plan_sha256':digest,'revision':digest[:16]}
        ident={'analysis_revision':digest[:16],'version':'1.2.3','architecture':'arm64-v8a','sha256':'2'*64}
        files={'ci-plan.json':j(plan),'identity.json':j(ident),'index.jsonl':b'fixture\n',
               'cache.sqlite':b'fixture','analysis-complete.json':b'{}'}
        if extra:files.update(extra)
        archive=root/'checkpoint-1-1-0.tgz'
        with tarfile.open(archive,'w:gz') as tf:
            for name,b in files.items():
                t=tarfile.TarInfo(name);t.size=len(b);tf.addfile(t,io.BytesIO(b))
        side=archive.with_name(archive.name+'.json')
        side.write_bytes(j({'revision':digest[:16],'sha256':sha(archive.read_bytes()),
                    'files':[{'path':n,'bytes':len(b),'sha256':sha(b)} for n,b in files.items()]}))
        return archive,side,expected,manifest,digest,'1.2.3','arm64-v8a'
    def test_checkpoint_exact(self):
        with tempfile.TemporaryDirectory() as d:verify_pair(*self.fixture(Path(d)))
    def test_extra_member_denied(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(ValueError):verify_pair(*self.fixture(Path(d),{'raw.so':b'fixture'}))
    def test_digest_denied(self):
        with tempfile.TemporaryDirectory() as d:
            f=self.fixture(Path(d));f=(f[0],f[1],f[2],f[3],'f'*64,*f[5:])
            with self.assertRaises(ValueError):verify_pair(*f)
    def test_tool_env_no_private_rpc_or_keys(self):
        with patch.dict(os.environ,{'GH_TOKEN':'fixture','KBCS_PUBLIC_ANALYSIS_RPC':'fixture','KBCS_PUBLIC_APK_READ_PEM':'fixture'}):
            self.assertNotIn('GH_TOKEN',network.tool_env());self.assertNotIn(network.SOCKET,network.tool_env())
            self.assertNotIn('KBCS_PUBLIC_APK_READ_PEM',network.tool_env())
    def test_typed_upload_rpc(self):
        with patch('indexer.network.rpc',return_value=b'') as rpc:
            network.gh('release','upload','t','/fixture/a','/fixture/b','--repo','sinsuirakv0/KBCS-dev',timeout=300)
            self.assertEqual(rpc.call_args.args[0],{'kind':'upload','tag':'t','files':['/fixture/a','/fixture/b']})
    def test_retry_unknown_private_response_denied(self):
        with patch('indexer.network.rpc',side_effect=RuntimeError('unconfirmed')) as rpc:
            with self.assertRaises(RuntimeError):network.gh_json('repos/sinsuirakv0/KBCS-dev')
            self.assertEqual(rpc.call_count,1)
    def test_rank_preserves_complete_pairs(self):
        def asset(t):return {'created_at':t,'size':10,'digest':'sha256:'+'a'*64}
        t1='2026-01-01T00:00:00Z';t2='2026-01-02T00:00:00Z'
        assets={'checkpoint-1-1-0.tgz':asset(t1),'checkpoint-1-1-0.tgz.json':asset(t1),
                'checkpoint-2-1-0.tgz':asset(t2),'checkpoint-2-1-0.tgz.json':asset(t2),
                'checkpoint-3-1-0.tgz':asset(t2)}
        rows,unpaired=checkpoint_origin.checkpoint_candidates('synthetic',assets)
        self.assertEqual([x.name for x in rows],['checkpoint-2-1-0.tgz','checkpoint-1-1-0.tgz'])
        self.assertEqual(unpaired,['checkpoint-3-1-0.tgz'])
    def test_single_checkpoint_mutation_no_retry(self):
        with tempfile.TemporaryDirectory() as d:
            r=Path(d);a=r/'checkpoint-1-1-0.tgz';s=r/(a.name+'.json');a.write_bytes(b'a');s.write_bytes(b'b')
            with patch('indexer.ci.release_state',side_effect=[{'assets':[]},{'assets':[]}]),patch('indexer.ci.gh',side_effect=RuntimeError('ambiguous')) as g:
                with self.assertRaises(RuntimeError):ci.upload_checkpoint('tag',a,s,sha(b'a'))
                self.assertEqual(g.call_count,1);self.assertTrue(a.exists());self.assertTrue(s.exists())
    def test_single_checkpoint_readback_success(self):
        with tempfile.TemporaryDirectory() as d:
            r=Path(d);a=r/'checkpoint-1-1-0.tgz';s=r/(a.name+'.json');a.write_bytes(b'a');s.write_bytes(b'b')
            assets=[{'name':p.name,'state':'uploaded','size':1,'digest':'sha256:'+sha(p.read_bytes())} for p in (a,s)]
            with patch('indexer.ci.release_state',side_effect=[{'assets':[]},{'assets':assets}]),patch('indexer.ci.gh',return_value=b'') as g:
                ci.upload_checkpoint('tag',a,s,sha(b'a'));self.assertEqual(g.call_count,1);self.assertFalse(a.exists())

class TestSlicedState(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name).resolve()
        self.addCleanup(self.tmp.cleanup)
        self.ident={k:'fixture' for k in ('GITHUB_RUN_ID','GITHUB_RUN_ATTEMPT','GITHUB_SHA',
          'KBCS_EXPECTED_BUILD_ID','RESOLVED_COMMIT','MANIFEST_SHA','CHECKPOINT_KEY','boot_id')}
        for m in (patch.object(phase,'LOCAL',self.root),patch.object(phase,'ident',return_value=self.ident)):
            m.start();self.addCleanup(m.stop)
    def test_distinct_receipt_commit_only_after_revoke(self):
        initial=phase.initialize();self.assertEqual(phase.load()['phase'],'prepared')
        phase.intended(initial,'acquire-receipt.json','acquired');self.assertEqual(phase.load(),initial)
        with self.assertRaises((ValueError,OSError)):phase.intended(initial,'acquire-receipt.json','acquired')
        result=phase.commit('acquire-receipt.json',{'acquired'});self.assertEqual(result['phase'],'acquired')
        self.assertFalse((self.root/'acquire-receipt.json').exists())
        with self.assertRaises(ValueError):phase.commit('acquire-receipt.json',{'acquired'})
    def test_run_identity_and_state_replay_rejected(self):
        s=phase.initialize()
        with patch.object(phase,'ident',return_value=self.ident|{'GITHUB_RUN_ID':'other'}):
            with self.assertRaises(ValueError):phase.load()
        with self.assertRaises(ValueError):phase.move(s,'complete')
        with self.assertRaises((ValueError,OSError)):phase.initialize()
    def test_pending_archive_integrity_and_path(self):
        a=self.root/'a';b=self.root/'b';a.write_bytes(b'fixture');b.write_bytes(b'fixture sidecar')
        record=phase.pending_record([a,b],'checkpoint',False)
        self.assertEqual(phase.pending_files(record),[a,b])
        for bad in ('../escape','/absolute'):
            rows=[record['files'][0]|{'relative':bad},record['files'][1]]
            with self.assertRaises(ValueError):phase.pending_files(record|{'files':rows})
        b.write_bytes(b'tampered')
        with self.assertRaises(ValueError):phase.pending_files(record)
    def test_deadline_monotonic_analysis_and_job_margin(self):
        s=phase.initialize();self.assertGreater(phase.time_left(s),310*60)
        s['analysis_deadline_ns']=0
        self.assertLess(phase.time_left(s,analysis=True),0)
        self.assertLess(phase.time_left(s,margin=316*60),0)
    def test_keyless_worker_denies_inherited_credentials(self):
        # Mock only namespace metadata itself, no real network data.
        def read(p):
            if str(p).endswith('/net/dev'):return 'head\nhead\nlo: synthetic\n'
            return 'header\n'
        with patch.object(lane.os,'readlink',return_value='new-net'),patch.object(Path,'read_text',read):
            with patch.dict(os.environ,{'KBCS_PARENT_NETNS':'old-net'},clear=True):
                lane.isolated(True)
                for forbidden in ('GH_TOKEN','KBCS_PUBLIC_READ_TOKEN','KBCS_PUBLIC_APK_READ_PEM','KBCS_PUBLIC_DEV_WRITE_PEM',network.SOCKET):
                    with patch.dict(os.environ,{forbidden:'fixture'}):
                        with self.assertRaises(ValueError):lane.isolated(True)
                with self.assertRaises(ValueError):lane.isolated(False)
    def test_staging_creates_pair_without_any_remote_call(self):
        r=self.root/'cache';r.mkdir()
        (r/'ci-plan.json').write_text(json.dumps({'revision':'a'*16}))
        (r/'identity.json').write_text('{}')
        env={'GITHUB_RUN_ID':'123','GITHUB_RUN_ATTEMPT':'1'}
        with patch.object(ci,'LOCAL',self.root),patch.dict(os.environ,env),patch.object(ci,'gh') as gh,patch.object(ci,'api') as api:
            paths=ci.stage_checkpoint(r,'fixture',0)
            self.assertTrue(all(p.is_file() for p in paths));gh.assert_not_called();api.assert_not_called()
            with self.assertRaises(ValueError):ci.stage_checkpoint(r,'fixture',0)
    def test_three_keyless_compute_and_separate_publish_commits(self):
        data={'versionName':'1.2.3','architecture':'arm64-v8a','librarySha256':'a'*64}
        plan={'input':data,'plan_sha256':'b'*64,'revision':'b'*16}
        tag='fixture';root=self.root/'cache'/'fixture';binary=self.root/'fixture.bin';binary.write_bytes(b'fixture')
        initial=phase.initialize();phase.move(phase.move(initial,'acquired'),'planned')
        (self.root/'checkpoint-plan.json').write_text(json.dumps(plan))
        def index(r,b,p,deadline):
            (r/'project').mkdir();(r/'project/cache.gpr').write_text('fixture')
            (r/'identity.json').write_text('{}')
            for n in ('index.jsonl','cache.sqlite','analysis-complete.json'):(r/n).write_text('fixture')
            (r/'ci-status.json').write_text('{"complete":false}')
        def structure(r,b,d,identity,destination,config):
            destination.mkdir(exist_ok=True);p=destination/'native-structure-fixture.tar';p.write_bytes(b'fixture');return p
        def decompile(r,b,p,deadline):
            (r/'ci-status.json').write_text('{"complete":true}');return True,True
        output=self.root/'out';env={'GITHUB_RUN_ID':'123','GITHUB_RUN_ATTEMPT':'1','GITHUB_OUTPUT':str(output)}
        with contextlib.ExitStack() as st:
            for m in [patch.dict(os.environ,env),patch.object(lane,'LOCAL',self.root),patch.object(ci,'LOCAL',self.root),
                      patch.object(lane,'runtime_env'),patch.object(lane,'isolated'),patch.object(lane,'context',return_value=(plan,binary,root,tag)),
                      patch.object(lane,'bind_checkpoint'),patch.object(ci,'restore'),patch.object(ci,'public_only'),
                      patch.object(ci,'initialize_index',side_effect=index),patch.object(ci,'analysis_config',return_value={}),
                      patch.object(ci,'compute_decompile_slice',side_effect=decompile),
                      patch.object(lane.ci_structure,'stage_structure',side_effect=structure),patch.object(ci,'ensure_release')]:st.enter_context(m)
            upload=st.enter_context(patch.object(ci,'upload_checkpoint'));deliver=st.enter_context(patch.object(lane.ci_structure,'deliver_asset'))
            lane.main('restore');self.assertEqual(phase.load()['phase'],'planned')
            lane.main('commit-restore');self.assertEqual(phase.load()['phase'],'ready')
            for seq,kind in enumerate(('checkpoint','structure','checkpoint')):
                lane.main('compute')
                state=phase.load();self.assertEqual(state['phase'],'pending');self.assertEqual(state['pending']['kind'],kind)
                self.assertEqual(state['sequence'],seq)
                lane.main('publish');self.assertEqual(phase.load()['phase'],'pending')
                lane.main('commit-publish')
                self.assertEqual(phase.load()['sequence'],seq+1)
            self.assertEqual(phase.load()['phase'],'complete')
            lane.main('finish');self.assertEqual(output.read_text().splitlines()[-1],'state=checkpoint')
            self.assertEqual(upload.call_count,2);self.assertEqual(deliver.call_count,1)
    def test_finalize_only_complete_state(self):
        initial=phase.initialize()
        with patch.object(lane,'emit') as emit:
            with self.assertRaises(ValueError):lane.main('finish')
            emit.assert_not_called()
            phase.move(phase.move(phase.move(initial,'acquired'),'planned'),'complete')
            lane.main('finish');emit.assert_called_once_with('checkpoint')
if __name__=='__main__':unittest.main()
