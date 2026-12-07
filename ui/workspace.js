import {mountUnitSearchForm} from './src/features/units/search-controls.js';
const element=id=>document.getElementById(id);
const icons={left:'M3 3h18v18H3zM9 3v18',right:'M3 3h18v18H3zM15 3v18',bottom:'M3 3h18v18H3zM3 15h18',close:'m6 6 12 12M6 18 18 6'};
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const create=(tag,className,html='')=>{const node=document.createElement(tag);node.className=className;node.innerHTML=html;return node;};
const move=(selector,target)=>{const node=typeof selector==='string'?document.querySelector(selector):selector;if(node)target.append(node);return node;};

import {createSimulationSettings} from './simulation-settings.js';
import {openSiteSettings} from './src/shared/browser/game-settings.js';

export function initializeWorkspace(){
  const shell=document.querySelector('.site-shell'),main=element('main');
  if(!shell||!main)return;
  const header=shell.querySelector('.site-header');
  header.querySelector('.theme-switcher')?.remove();
  const favicon=document.querySelector('link[rel=icon]');if(favicon)favicon.href='/images/brand/app-icon.png';
  const navigation=header.querySelector('.site-nav');
  navigation.innerHTML='<a href="/">ホーム</a><button type="button" data-page-back aria-label="戻る" title="戻る">←</button><button type="button" data-page-forward aria-label="次へ" title="次へ">→</button><button type="button" data-page-reload aria-label="ページを再読み込み" title="ページを再読み込み">↻</button>';
  navigation.querySelector('[data-page-back]').addEventListener('click',()=>history.back());
  navigation.querySelector('[data-page-forward]').addEventListener('click',()=>history.forward());
  navigation.querySelector('[data-page-reload]').addEventListener('click',()=>location.reload());
  const page=location.pathname.split('/').filter(Boolean).at(-1)||'home';
  const titles={'settings':'設定','inventory':'持ち物','stage-sortie':'出撃準備','formation':'キャラクター編成','stage-play':'ステージ Play','unit-motion':'キャラモーション','enemy-motion':'敵モーション','effect-motion':'その他モーション','unit-search':'キャラ検索','unit-detail':'キャラ詳細','tunit-search':'敵検索','tunit-detail':'敵詳細','stage-search':'ステージ検索','stage-detail':'ステージ詳細','display-settings':'DBの表示設定',home:'ホーム'};
  const title=titles[page]||main.querySelector('h1')?.textContent||'KBCS';
  let saved={};
  try{saved=JSON.parse(localStorage.getItem('kbcs:workspace')||'{}')||{};}catch{}
  const boundedWidth=(value,fallback)=>Math.max(200,Math.min(440,Number(value)||fallback));
  const sides=['left','right'],defaultWidths={left:240,right:240};
  const state={left:saved.left!==false,right:saved.right??!['home','stage-detail','inventory'].includes(page),
    leftWidth:boundedWidth(saved.leftWidth,defaultWidths.left),rightWidth:boundedWidth(saved.rightWidth,defaultWidths.right)};
  let preferredSide='left',overlaySide=null,docked={left:0,right:0};
  const store=()=>{try{localStorage.setItem('kbcs:workspace',JSON.stringify(state));}catch{}};
  shell.classList.add('workspace');
  const body=create('div','workspace-body');body.id='workspace-body';
  const editor=create('section','workspace-editor');editor.setAttribute('aria-label',title);
  const viewbar=create('div','workspace-viewbar','<span class="workspace-tab">'+title+'</span>');
  editor.append(viewbar,main);
  const left=createPanel('left',page.endsWith('search')?'絞り込み':'このページ');
  const right=createPanel('right','計算・表示');
  const panels={left:left.panel,right:right.panel};
  const separators=sides.map(side=>{
    const separator=create('div','workspace-separator workspace-separator-'+side);
    separator.tabIndex=0;separator.setAttribute('role','separator');separator.setAttribute('aria-orientation','vertical');
    separator.setAttribute('aria-label',(side==='left'?'左':'右')+'パネルの幅');
    separator.setAttribute('aria-controls','workspace-'+side);
    return separator;
  });
  body.append(left.panel,separators[0],editor,separators[1],right.panel);shell.append(body);
  const bottom=create('details','workspace-bottom','<summary><span>情報</span><span id="workspace-status" role="status"></span><span id="workspace-version"></span></summary><div class="workspace-information"></div>');
  const information=bottom.querySelector('.workspace-information');editor.append(bottom);
  const controls=create('div','workspace-controls');
  const panelButton=side=>controls.querySelector('[data-workspace-toggle="'+side+'"]');
  for(const side of [...sides,'bottom']){
    const button=create('button','workspace-toggle',icon(side));button.type='button';button.dataset.workspaceToggle=side;
    button.setAttribute('aria-controls',side==='bottom'?'workspace-information':'workspace-'+side);
    controls.append(button);
    button.addEventListener('click',()=>{
      if(side==='bottom'){bottom.open=!bottom.open;apply();return;}
      if(panels[side].hidden){openPanel(side);return;}
      state[side]=false;
      if(overlaySide===side)overlaySide=null;
      store();apply();
    });
  }
  information.id='workspace-information';header.append(controls);
  const settingsGroup=create('div','workspace-settings');right.content.append(settingsGroup);

  // 要素は複製せず移動し、元WebのIDと状態をそのまま利用する。
  if(page==='settings'){
    left.panel.querySelector('h2').textContent='設定';move('#settings-navigation',left.content);
    right.panel.querySelector('h2').textContent='状態';move('#settings-context',right.content);
  }else if(page==='unit-search'){
    main.classList.add('workspace-search');
    mountUnitSearchForm();
    const form=move('#unit-search-form',left.content);
    // 形態・種類は検索側、Lv・時間・本能反映は計算側へ配置する。
    for(const id of ['unit-level','unit-time','unit-apply-talents'])moveLabel(id,settingsGroup);
    const calculation=move(element('unit-health-treasure')?.closest('details'),settingsGroup);if(calculation)calculation.hidden=true;
    const display=create('div','workspace-settings');right.content.append(sectionHeading('一覧の表示'),display);
    for(const id of ['unit-page-size','unit-show-properties'])moveLabel(id,display);
    associateForm(settingsGroup,form.id);
    const note=element('unit-search-calculation-note')?.closest('details');if(note)information.append(note);
    move('#unit-active-filters',information);
  }else if(page==='tunit-search'){
    main.classList.add('workspace-search');
    const form=move('#enemy-filters',left.content);
    const conditions=element('enemy-health')?.closest('fieldset');if(conditions)settingsGroup.append(conditions);
    const display=create('div','workspace-settings');right.content.append(sectionHeading('一覧の表示'),display);
    for(const id of ['enemy-page-size','enemy-show-properties'])moveLabel(id,display);
    associateForm(settingsGroup,form.id);
  }else if(page==='stage-search'){
    main.classList.add('workspace-search');
    move('#stage-filters',left.content);
    for(const id of ['stage-page-size','stage-show-enemies'])moveLabel(id,settingsGroup);
  }else if(page==='formation'){
    left.panel.querySelector('h2').textContent='絞り込み';
    right.panel.querySelector('h2').textContent='キャラ・城砲設定';
    mountUnitSearchForm(left.content);
    move('#formation-member',right.content);move('#formation-profile',right.content);
    right.content.classList.add('formation-options');
  }else if(page==='stage-sortie'){
    move('#sortie-stage-navigation',left.content);move('#sortie-details',right.content);move('#battle-controls',viewbar);
    move('#battle-actor-list',left.content);move('#battle-actor-detail',right.content);move('#sortie-load-info',information);move('#battle-details',information);
    right.panel.querySelector('h2').textContent='ステージ詳細';
    let previousBottom,aspectRatio=1422/640;
    function fitBattleView(){
      const active=body.classList.contains('workspace-battle'),shelf=active&&bottom.open;
      body.classList.toggle('workspace-battle-shelf',shelf);
      if(shelf){
        const available=editor.clientHeight-viewbar.offsetHeight,reserve=Math.min(260,Math.floor(available*.38));
        const height=Math.max(1,Math.floor(Math.min(aspectRatio?editor.clientWidth/aspectRatio:Infinity,available-reserve)));
        main.style.height=height+'px';
      }
      else main.style.removeProperty('height');
    }
    const battleObserver=new ResizeObserver(fitBattleView);battleObserver.observe(editor);battleObserver.observe(viewbar);
    bottom.addEventListener('toggle',fitBattleView);
    document.addEventListener('kbcs:battle-view',event=>{aspectRatio=event.detail.ratio;fitBattleView();});
    document.addEventListener('kbcs:battle-mode',event=>{
      const active=event.detail;body.classList.toggle('workspace-battle',active);
      if(active){previousBottom=bottom.open;bottom.open=true;}
      else if(previousBottom!==undefined){bottom.open=previousBottom;previousBottom=undefined;}
      element('battle-actor-list').hidden=!active;element('battle-actor-detail').hidden=!active;
      element('battle-details').hidden=!active;bottom.querySelector('summary > span').textContent=active?'戦闘詳細':'情報';
      left.panel.querySelector('h2').textContent=active?'敵':'このページ';
      right.panel.querySelector('h2').textContent=active?'味方':'ステージ詳細';
      for(const panel of [left.panel,right.panel]){const label=panel.querySelector('h2').textContent;panel.setAttribute('aria-label',label);panel.querySelector('.workspace-close').setAttribute('aria-label',label+'を閉じる');}
      viewbar.querySelector('.workspace-tab').textContent=active?'操作盤':'出撃準備';element('battle-controls').hidden=!active;for(const button of element('battle-controls').querySelectorAll('button'))button.disabled=active;viewbar.classList.toggle('battle-viewbar',active);
      fitBattleView();apply();
    });
  }else if(page==='stage-detail'){
    move('#stage-navigation',left.content);
    move('#stage-message',information);
  }else if(page==='unit-motion'||page==='enemy-motion'||page==='effect-motion'){
    left.panel.querySelector('h2').textContent='モーション';
    right.panel.querySelector('h2').textContent='パーツ詳細';
    move('#motion-explorer',left.content);move('#motion-inspector',right.content);
    move('#motion-message',information);
    main.classList.add('workspace-motion');
  }else if(page==='unit-detail'){
    move('#unit-form-tabs',left.content);
    const outline=create('nav','workspace-outline');outline.setAttribute('aria-label','キャラ詳細の項目');left.content.append(outline);
    for(const [id,label] of [['unit-action-panel','キャラクター解析'],['unit-growth-panel','成長'],['unit-form-comparison-panel','形態比較'],['unit-combo-section','にゃんコンボ'],['unit-source-panel','元データ']])addOutline(outline,id,label);
    move('#unit-detail-settings',settingsGroup);
    move('#unit-capture-status',information);
  }else if(page==='tunit-detail'){
    const outline=create('nav','workspace-outline');outline.setAttribute('aria-label','敵詳細の項目');left.content.append(outline);
    for(const [id,label] of [['enemy-sheet-output','ステータス'],['enemy-action-panel','キャラクター解析'],['enemy-growth-panel','倍率と体力・攻撃力'],['enemy-comparison','敵比較'],['enemy-source-panel','元データ']])addOutline(outline,id,label);
    move('#enemy-detail-settings',settingsGroup);
    move('#enemy-capture-status',information);
  }
  for(const panel of [left.panel,right.panel]){const label=panel.querySelector('h2').textContent;panel.setAttribute('aria-label',label);panel.querySelector('.workspace-close').setAttribute('aria-label',label+'を閉じる');}
  const profileEditor=page.endsWith('-motion')||['formation','stage-play','stage-sortie','inventory','settings'].includes(page)?null:createSimulationSettings(right.content);
  window.addEventListener('kbcs:open-simulation-settings',()=>{openPanel('right');profileEditor?.open();});
  if(!settingsGroup.childElementCount)settingsGroup.remove();
  if(!left.content.childElementCount){
    const outline=create('nav','workspace-outline');outline.setAttribute('aria-label','このページの項目');left.content.append(outline);
    for(const [index,target]of [...main.querySelectorAll('h1,h2,details>summary')].entries()){
      const anchor=target.tagName==='SUMMARY'?target.parentElement:target;
      if(!anchor.id)anchor.id='workspace-section-'+index;addOutline(outline,anchor.id,target.textContent);
    }
  }
  const displayButton=create('button','workspace-display-settings','表示設定');displayButton.type='button';displayButton.addEventListener('click',()=>openSiteSettings());right.content.append(displayButton);
  const centerWidth=640,handleWidth=5;
  const otherSide=side=>side==='left'?'right':'left';
  const separatorMaximum=side=>Math.min(440,Math.max(200,
    body.clientWidth-centerWidth-handleWidth-(docked[otherSide(side)]?docked[otherSide(side)]+handleWidth:0)));

  function openPanel(side){
    const wasHidden=panels[side].hidden;
    state[side]=true;preferredSide=side;overlaySide=side;
    store();apply();
    if(wasHidden&&overlaySide===side)panels[side].querySelector('.workspace-close').focus();
  }

  function apply(){
    let availableWidth=body.clientWidth-centerWidth;
    docked={left:0,right:0};
    // 倍率適用後の論理幅から計算し、一時的な退避では保存済み幅を変えない。
    for(const side of [preferredSide,otherSide(preferredSide)]){
      const width=Math.min(state[side+'Width'],availableWidth-handleWidth);
      if(state[side]&&width>=200){docked[side]=width;availableWidth-=width+handleWidth;}
    }
    if(overlaySide&&docked[overlaySide])overlaySide=null;
    sides.forEach((side,index)=>{
      const panel=panels[side],separator=separators[index],button=panelButton(side);
      const overlay=overlaySide===side,shown=Boolean(docked[side])||overlay;
      if(!shown&&(panel.contains(document.activeElement)||separator===document.activeElement))button.focus();
      panel.hidden=!shown;panel.classList.toggle('is-overlay',overlay);
      panel.style.inlineSize=overlay?state[side+'Width']+'px':'';
      separator.hidden=!docked[side];
      shell.style.setProperty('--workspace-'+side,docked[side]+'px');
      shell.style.setProperty('--workspace-'+side+'-handle',docked[side]?handleWidth+'px':'0px');
      separator.setAttribute('aria-valuemin','200');
      separator.setAttribute('aria-valuemax',String(separatorMaximum(side)));
      separator.setAttribute('aria-valuenow',String(docked[side]||state[side+'Width']));
      button.setAttribute('aria-expanded',String(shown));
      button.title=(side==='left'?'左パネル':'右パネル')+'を'+(shown?'閉じる':'開く');button.setAttribute('aria-label',button.title);
    });
    const button=panelButton('bottom');button.setAttribute('aria-expanded',String(bottom.open));button.title='情報パネルを'+(bottom.open?'閉じる':'開く');button.setAttribute('aria-label',button.title);
  }
  new ResizeObserver(apply).observe(body);
  body.addEventListener('keydown',event=>{
    if(event.defaultPrevented||event.key!=='Escape'||!overlaySide||!panels[overlaySide].contains(event.target))return;
    event.preventDefault();panelButton(overlaySide).click();
  });
  bottom.addEventListener('toggle',apply);
  for(const separator of separators){
    const side=separator.classList.contains('workspace-separator-left')?'left':'right';
    const resize=width=>{
      state[side+'Width']=Math.round(Math.min(separatorMaximum(side),Math.max(200,width)));apply();
    };
    separator.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      const start=event.clientX,width=docked[side],scale=Number(getComputedStyle(shell).zoom)||1;
      separator.setPointerCapture(event.pointerId);
      const drag=event=>resize(width+(event.clientX-start)*(side==='left'?1:-1)/scale);
      const stop=()=>{separator.removeEventListener('pointermove',drag);store();};
      separator.addEventListener('pointermove',drag);separator.addEventListener('lostpointercapture',stop,{once:true});
    });
    separator.addEventListener('keydown',event=>{
      const {key}=event;
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(key))return;
      event.preventDefault();
      if(key==='Home')resize(defaultWidths[side]);
      else if(key==='End')resize(separatorMaximum(side));
      else resize(docked[side]+(key==='ArrowRight'?10:-10)*(side==='left'?1:-1));
      store();
    });
  }
  const updateStatus=()=>{
    const count=element('unit-result-count')||element('enemy-count')||element('unit-summary')||element('stage-count')||element('data-state');
    const version=element('unit-data-version')||element('unit-detail-version')||element('enemy-version')||element('stage-version');
    element('workspace-status').textContent=count?.textContent||document.title.replace(/ \| KBCS?$/,'');
    element('workspace-version').textContent=version?.textContent||'';
    const ready=page==='unit-search'?!element('unit-search-form').inert:page==='tunit-search'?!element('enemy-filters').inert:page==='unit-detail'?!element('unit-detail-content').hidden:page==='tunit-detail'?!element('enemy-content').hidden:true;
    left.content.inert=!ready;right.content.inert=!ready;
    const current=page.endsWith('detail')?document.title.replace(/ \| KBCS?$/,''):title;
    viewbar.firstElementChild.textContent=current;
  };
  const observer=new MutationObserver(updateStatus);
  for(const id of ['unit-result-count','unit-data-version','unit-detail-version','unit-summary','enemy-count','enemy-version','stage-count','stage-version','data-state','unit-detail-content','enemy-content']){
    const node=element(id);if(node)observer.observe(node,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','disabled']});
  }
  for(const id of ['unit-search-form','enemy-filters']){
    const form=element(id);if(form)observer.observe(form,{attributes:true,attributeFilter:['inert']});
  }
  observer.observe(document.querySelector('title'),{childList:true});updateStatus();apply();
}

function createPanel(side,title){
  const panel=create('aside','workspace-panel workspace-'+side);panel.id='workspace-'+side;panel.setAttribute('aria-label',title);
  const heading=create('div','workspace-panel-heading','<h2>'+title+'</h2>');
  const close=create('button','workspace-close',icon('close'));close.type='button';close.setAttribute('aria-label',title+'を閉じる');
  close.addEventListener('click',()=>document.querySelector('[data-workspace-toggle="'+side+'"]').click());
  heading.append(close);const content=create('div','workspace-panel-content');panel.append(heading,content);
  return {panel,content};
}
function moveLabel(id,target){const label=element(id)?.closest('label');if(label)target.append(label);}
function associateForm(container,id){for(const control of container.querySelectorAll('input,select,textarea'))control.setAttribute('form',id);}
function sectionHeading(title){return create('h3','workspace-section-heading',title);}
function addOutline(container,id,label){
  const target=element(id);if(!target)return;
  const link=create('a','',label);link.href='#'+id;
  if(target.hidden){link.hidden=true;new MutationObserver(()=>{link.hidden=target.hidden;}).observe(target,{attributes:true,attributeFilter:['hidden']});}
  link.addEventListener('click',()=>{if(target.tagName==='DETAILS')target.open=true;});container.append(link);
}
