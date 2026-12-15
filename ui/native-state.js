const isDetail=page=>page.endsWith('-detail');
const stateKey=(page,route)=>'kbcs:view:'+page+(isDetail(page)?':'+(route.get('id')||route.get('map')||'0'):'');
const persistentSearch=new Set(['unit-search','enemy-search']);

export function writePageParams(page,params,search=location.search){
  const key=stateKey(page,new URLSearchParams(search)),value=params.toString();
  if(persistentSearch.has(page))try{localStorage.setItem(key,value);return;}catch{}
  try{sessionStorage.setItem(key,value);}catch{}
}

// 遷移時に明示された面・冠だけを現在値に合わせ、再読み込みで元の条件へ巻き戻さない。
export function writeStageDetailParams(params,pattern){
  writePageParams('stage-detail',params);
  const route=new URLSearchParams(location.search),previous=route.toString();
  const stage=params.get('stage')||'all',changed=route.has('stage')&&route.get('stage')!==stage;
  if(changed)route.set('stage',stage);
  if(route.has('crown'))route.set('crown',params.get('crown'));
  if(route.has('pattern')){
    if(pattern)route.set('pattern',pattern);
    else route.delete('pattern');
  }
  if(route.toString()===previous)return;
  const hash=changed&&location.hash.startsWith('#stage-sheet-')?'':location.hash;
  history.replaceState(history.state,'',location.pathname+'?'+route+hash);
}

export function readPageParams(page){
  const route=new URLSearchParams(location.search);
  const key=stateKey(page,route);
  let saved;
  if(persistentSearch.has(page))try{saved=localStorage.getItem(key);}catch{}
  if(saved==null)try{saved=sessionStorage.getItem(key);}catch{}
  const params=new URLSearchParams(saved||'');
  const navigation=new URLSearchParams();
  if(page==='stage-search'){
    params.delete('play');if(route.get('play')==='1'){params.set('play','1');navigation.set('play','1');}
    if(route.has('q')){params.set('q',route.get('q'));params.delete('page');}
  }
  const enemyRates=['health','attack','nativeCrown'];
  if(page==='enemy-detail'&&enemyRates.every(key=>route.has(key))){
    for(const key of enemyRates)params.set(key,route.get(key));
    for(const key of ['nativeMode','nativeChapterRate']){
      if(route.has(key))params.set(key,route.get(key));
      else params.delete(key);
    }
    if(params.get('health')!==params.get('attack'))params.set('same','false');
    writePageParams(page,params);
  }
  if(isDetail(page))for(const key of (page==='stage-detail'?['map','stage','crown','id']:['id','form']))if(route.has(key)){
    params.set(key,route.get(key));navigation.set(key,route.get(key));
  }
  if(page==='stage-detail'&&route.has('stage')&&route.has('pattern')){
    params.set('pattern',route.get('pattern'));navigation.set('pattern',route.get('pattern'));
  }
  history.replaceState(null,'',location.pathname+(navigation.size?'?'+navigation:'')+location.hash);
  return params;
}

export function clearPageParams(page){
  const key=stateKey(page,new URLSearchParams(location.search));
  if(persistentSearch.has(page))try{localStorage.removeItem(key);}catch{}
  try{sessionStorage.removeItem(key);}catch{}
}

export function bindDetailNavigation(page,path,getParams){
  const save=event=>{
    const link=event.target.closest('a[href]');
    if(!link)return;
    const target=new URL(link.href,location.href);
    if(target.protocol===location.protocol&&target.host===location.host&&target.pathname===path)writePageParams(page,getParams(target,link),target.search);
  };
  document.addEventListener('click',save);
  document.addEventListener('auxclick',save);
}
