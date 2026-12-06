export function createLevelControl(input, label, {symbols=['◀◀','◀','▶','▶▶'], editableIn}={}) {
  const group = document.createElement('span');
  group.className = 'db-level-control';
  input.type = 'range'; input.step = '1'; input.setAttribute('aria-label', label);
  input.before(group);
  const output = document.createElement('output'); output.htmlFor = input.id;
  const notify=()=>input.dispatchEvent(new Event('input',{bubbles:true}));
  const buttons = [-10,-1,1,10].map((step,index) => {
    const button = document.createElement('button'); button.type = 'button';
    button.textContent = symbols[index];
    button.title = label+'を'+Math.abs(step)+(step<0?'下げる':'上げる');
    button.setAttribute('aria-label',button.title);
    button.addEventListener('click',()=>{input.stepUp(step);notify();});
    return {button,step};
  });
  group.append(buttons[0].button,buttons[1].button,input,buttons[2].button,buttons[3].button);
  let editor;
  if(editableIn){
    const field=document.createElement('label');
    field.className='db-level-value';
    editor=document.createElement('input');
    editor.type='number';editor.inputMode='numeric';editor.step='1';editor.setAttribute('aria-label',label+'を直接入力');
    field.append('Lv ',editor);
    editableIn.prepend(field);
    editor.addEventListener('blur',()=>{
      if(Number.isFinite(editor.valueAsNumber)){
        input.value=String(Math.round(editor.valueAsNumber));
        if(input.value!==output.value)notify();
      }
      sync();
    });
    editor.addEventListener('keydown',event=>{
      if(event.key!=='Enter'&&event.key!=='Escape')return;
      event.preventDefault();
      if(event.key==='Escape')sync();
      editor.blur();
    });
  }else group.append(output);
  function sync(maximum) {
    if(maximum!=null)input.max=String(maximum);
    output.value=input.value;
    if(editor){
      editor.min=input.min;editor.max=input.max;editor.value=input.value;editor.disabled=input.disabled;
    }
    for(const {button,step} of buttons)button.disabled=input.disabled||(step<0?Number(input.value)<=Number(input.min):Number(input.value)>=Number(input.max));
  }
  input.addEventListener('input',()=>sync());sync();
  return {sync,output};
}
