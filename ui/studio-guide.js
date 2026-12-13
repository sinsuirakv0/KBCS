import {copyText} from './src/shared/browser/clipboard.js';
import {serializeStudioFile} from './src/shared/ui/studio-files.js';
import {createCharacter,validateCharacter} from './src/features/character-studio/model.js';
import {createAssetProject,validateAssetTexts} from './src/features/asset-studio/project.js';
import {evaluateMotion} from './src/features/motion/motion-engine.js';

export function guideCharacterFile(texts){
  const {project}=createAssetProject(texts);
  const draft=createCharacter('ally');
  draft.name='作例：四角と棒';
  draft.assets=texts;
  draft.animationLength=project.motions.local.maxFrame+1;
  draft.attacks[0].frame=15;
  return serializeStudioFile('character',draft,value=>validateCharacter(value,validateAssetTexts));
}

// 作例と実際にコピーするデータを共用し、編集内容やファイルには触れない。
export function initializeGuide(article){
  if(article.dataset.guideReady)return;
  article.dataset.guideReady='true';
  const texts={};
  for(const code of article.querySelectorAll('code[data-guide-example]')){
    const example=code.closest('.guide-example'),button=example.querySelector('[data-guide-copy]');
    const status=example.querySelector('[role="status"]');
    texts[code.dataset.guideExample]=code.textContent;
    button.addEventListener('click',async()=>{
      status.textContent='';
      try{
        await copyText(code.textContent);
        status.textContent='コピーしました。';
      }catch{
        const range=document.createRange();
        range.selectNodeContents(code);
        const selection=window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        status.textContent='例を選択して手動でコピーしてください。';
      }
    });
  }

  const save=article.querySelector('[data-guide-save]');
  save.addEventListener('click',()=>{
    const status=save.parentElement.querySelector('[role="status"]');
    try{
      const blob=new Blob([guideCharacterFile(texts)],{type:'application/json'});
      const link=document.createElement('a');
      link.download='KBCS-character-guide.json';
      link.href=URL.createObjectURL(blob);
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),1000);
      status.textContent='作例JSONのダウンロードを開始しました。';
    }catch{
      status.textContent='作例を保存できませんでした。下の例を形式ごとにコピーしてください。';
    }
  });

  const demo=article.querySelector('.guide-demo');
  const {project}=createAssetProject(texts);
  const slider=demo.querySelector('input'),readout=demo.querySelector('output');
  const shapes=demo.querySelectorAll('polygon');
  slider.max=project.motions.local.maxFrame;
  function draw(){
    const parts=evaluateMotion(project,'local',slider.valueAsNumber,{loop:false});
    for(const part of parts){
      const points=part.vertices.map(({x,y})=>x+','+y);
      shapes[part.index].setAttribute('points',points.join(' '));
    }
    readout.value=slider.value+'F / '+parts[1].angle+'°';
    slider.setAttribute('aria-valuetext',readout.value);
  }
  slider.addEventListener('input',draw);
  for(const button of demo.querySelectorAll('[data-guide-frame]')){
    button.addEventListener('click',()=>{slider.value=button.dataset.guideFrame;draw();});
  }
  draw();
  demo.hidden=false;
}

if(globalThis.document?.body?.dataset.page==='studio-guide'){
  initializeGuide(document.querySelector('#studio-guide-content'));
  const links=document.querySelectorAll('#studio-guide-outline a[href^="#"]');
  function markLocation(){
    const hash=location.hash||'#quickstart';
    for(const link of links){
      if(link.hash===hash)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange',markLocation);
  markLocation();
}
