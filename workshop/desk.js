const $=s=>document.querySelector(s), key=location.hash.slice(1), lab=sessions[key]||sessions['1.2']
let at=0,pos=0,history=[]
const input=$('#cmd'),log=$('#log'),hint=$('#hint')
const put=(line,cls='')=>{let d=document.createElement('div');d.textContent=line;d.className=cls;log.append(d);log.scrollTop=log.scrollHeight}
const norm=s=>s.trim().replace(/^\$\s*/,'').replace(/[«»“”']/g,'"').replace(/\s+/g,' ')
function diagram(){
 const hot='#ed582f',violet='#6855bd',good='#158570',soft='#b7afd9'
 const svg=body=>'<svg class="mini" aria-hidden="true" viewBox="0 0 160 56">'+body+'</svg>'
 const line=(d,c=soft)=>'<path pathLength="1" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="'+c+'" stroke-width="3.5" d="'+d+'"/>'
 const point=(x,y,c=violet,r=7)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="2"/>'
 const fly=(x,y,dx,dy,body)=>'<g style="--x:'+dx+'px;--y:'+dy+'px" class="fly" transform="translate('+x+' '+y+')"><g>'+body+'</g></g>'
 const file=(x,y,c,dx=0,dy=0)=>fly(x,y,dx,dy,'<rect x="-14" y="-19" width="28" height="38" rx="5" fill="'+c+'"/>'+line('M-7 -9H6 M-7 -1H3 M-7 7H6','white'))
 const rail=(x,y)=>line('M'+x+' 28H'+y)
 const tag=(x,c)=>'<rect x="'+x+'" y="19" width="26" height="18" rx="6" fill="'+c+'"/>'
 const prev=lab.steps[at-1]?.cmd||''
 if(key==='3.1'||key==='3.2'){
  const current=key==='3.1'?(at===2||at===3?124:36):(at>=2?124:36)
  return svg(rail(36,124)+point(36,28)+point(124,28)+fly(current,28,prev.startsWith('git switch')||prev.startsWith('git merge')?(current===124?-88:88):0,0,point(0,0,hot,10))+ (key==='3.2'&&at>=3?'':line('M124 16V9',violet)))
 }
 if(key==='5.2'){
  const moved=at>=2
  return svg(line('M18 39H88')+point(18,39)+point(88,39)+
   (moved?line('M88 39H142',good)+fly(142,39,at===2?-54:0,at===2?-27:0,point(0,0,good,9)):line('M18 39C44 39 44 12 88 12',hot)+point(88,12,hot,9)))
 }
 if(key==='3.3'||key==='7.1'){
  const merge=key==='7.1'&&at>=2,conflict=key==='3.3'&&at>0&&at<3
  return svg(line('M12 28Q36 28 52 12H91 M12 28Q36 28 52 44H91')+
    (merge||conflict?line('M91 12Q115 12 138 28Q115 44 91 44',merge?good:hot):'')+
    point(12,28)+point(91,12)+point(91,44,hot)+(merge?point(138,28,good,9):conflict?line('M132 22L144 34 M144 22L132 34',hot):''))
 }
 if(lab.mode==='network'){
  const push=key!=='4.3',sent=push?at>=3:at>0
  return svg(rail(23,137)+tag(10,violet)+tag(124,sent?good:soft)+
   (sent?fly(push?137:23,28,prev.startsWith('git push')?-114:prev.startsWith('git fetch')?114:0,0,point(0,0,hot,6)):''))
 }
 if(key==='6.3'){
  let lo=at>=3?3:1,hi=at>=7?4:at>=5?5:6,focus=[0,3,3,5,5,4,4,4,4][at]
  return svg(rail(15,145)+Array.from({length:6},(_,j)=>point(15+j*26,28,j+1===lo?good:j+1===hi?hot:j+1<lo||j+1>hi?soft:violet,j+1===focus?10:6)).join(''))
 }
 if(key==='5.1')return svg(line('M14 28H40Q58 28 68 12H89Q110 12 128 28H146M40 28Q58 28 68 44H89Q110 44 128 28')+point(14,28)+point(83,12,hot)+point(83,44,hot)+point(146,28,good))
 if(key==='7.4')return svg(line('M25 28L130 '+(at>=3?12:44))+point(25,28)+point(130,12,good)+point(130,44,hot))
 if(key==='7.5')return svg(rail(22,138)+[22,80,138].map((x,i)=>at>=[1,2,4][i]?point(x,28,i?good:hot,12)+line(i?'M'+(x-6)+' 28l4 4 8 -8':'M16 22l12 12 M16 34l12 -12','white'):point(x,28,soft)).join(''))
 if(lab.mode==='identity')return svg('<rect x="31" y="5" width="98" height="46" rx="10" fill="#fff"/>'+point(54,20,violet,8)+line('M43 38Q54 25 65 38',violet)+line('M79 19H115 M79 29H106 M79 39H111',at?good:soft))
 if(lab.mode==='files'){
  let away=key==='3.4'&&at>=2&&at<4
  return svg(file(51,28,violet)+file(away?65:109,28,hot,at===2&&away?44:at===4?-44:0))
 }
 if(lab.mode==='review'||lab.mode==='receipt')return svg(file(65,28,violet,0,-14)+file(92,28,hot,0,12)+(at===lab.steps.length-1?point(115,37,good,11)+line('M110 37l4 4 7 -8','white'):''))
 if(key==='yesterday')return svg(rail(38,122)+point(38,28,at===3?hot:violet)+point(122,28,at===2?hot:violet))
 if(lab.mode==='history')return svg(rail(20,140)+[20,60,100,140].map((x,i)=>point(x,28,i===Math.min(at,3)?hot:violet)).join(''))
 return ''
}
function render(){
 const s=lab.steps[at],board=$('#board')
 document.body.className=lab.mode
 board.innerHTML=diagram()
 const pairs=s.board?s.board.split(';').map(a=>a.split('|')):s.values.map((v,i)=>[['Файл','Индекс','Коммит'][i],v])
 for(let [k,v] of pairs){
 let a=document.createElement('article'),t=document.createElement('small'),b=document.createElement('strong')
 t.textContent=k;b.textContent=v;a.append(t,b);board.append(a)
 }
 $('#track').innerHTML=lab.steps.slice(1).map((_,i)=>'<i class="'+(i<at?'past':'')+'"></i>').join('')
 $('#goal').textContent=s.prompt||lab.steps[at-1].why
 hint.textContent=s.prompt?'Подсказка':'Повторить'
}
function begin(){log.replaceChildren();at=0;input.value='';history=[];pos=0;put('~/'+key+'   '+lab.steps[0].branch,'info');render()}
hint.onclick=()=>{
 let s=lab.steps[at]
 if(!s.cmd){begin();return}
 input.value=s.cmd;input.focus()
}
input.onkeydown=e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();pos=Math.max(0,Math.min(history.length,pos+(e.key==='ArrowUp'?-1:1)));input.value=history[pos]||''}}
$('form').onsubmit=e=>{
 e.preventDefault()
 const cmd=norm(input.value),s=lab.steps[at]
 if(!cmd)return
 input.value='';history.push(cmd);pos=history.length;put('$ '+cmd,'prompt')
 if(cmd==='clear'){log.replaceChildren()}
 else if(cmd==='help'){put(Object.keys(s.tools).join('  ·  '),'info')}
 else if(s.cmd&&[s.cmd,...s.aliases].map(norm).includes(cmd)){
 if(key==='5.3'&&at===1&&!input.dataset.plan){
 const editor=document.createElement('div')
 editor.style.cssText='display:grid;gap:4px;grid-template-columns:auto 1fr;align-items:center'
 const picks=['Новая цена','ой','Часы'].map(title=>{
 let select=document.createElement('select')
 select.style.cssText='font:inherit;border-radius:6px;padding:3px'
 select.setAttribute('aria-label',title)
 for(let v of ['pick','fixup','drop'])select.add(new Option(v,v))
 let label=document.createElement('span');label.textContent=title;editor.append(select,label)
 return select
 })
 log.append(editor);log.scrollTop=log.scrollHeight
 const apply=document.createElement('button');apply.type='button';apply.textContent='Применить'
 const form=input.form;form.hidden=true;form.style.display='none';form.after(apply)
 hint.disabled=true
 $('#goal').textContent='Сохраните цену вместе с поправкой «ой». Часы оставьте отдельной записью.'
 apply.onclick=()=>{
 const [a,b,c]=picks.map(x=>x.value)
 if(a!=='pick'||b!=='fixup'||c!=='pick'){
 $('#goal').textContent=a!=='pick'?'Первая запись должна остаться. Перед ней нечего исправлять.':c!=='pick'?'Часы нужно сохранить отдельно.':b==='drop'?'Удаление потеряет исправление цены.':'Поправка всё ещё в отдельном коммите.'
 return
 }
 editor.remove();apply.remove();hint.disabled=false;form.hidden=false;form.style.display=''
 input.dataset.plan='yes';input.value=cmd;form.requestSubmit();delete input.dataset.plan
 }
 return
 }
 if(s.output)put(s.output);else if(s.cmd.startsWith('git show')||s.cmd.startsWith('git diff')||s.cmd==='git remote -v')put('∅','info')
 at++
 if(at<lab.steps.length-1)put(s.why,'ok')
 render()
 }else if(Object.hasOwn(s.tools,cmd)){put(s.tools[cmd]||'Нет вывода.','info')}
 else if(/^(git )?bisect (good|bad)$/.test(cmd)&&s.cmd?.startsWith('git bisect ')){put('Сравните сумму с 150. Если она выше, версия плохая.','error')}
 else if(/[а-яё]/i.test(cmd.split(' ')[0]))put('Проверьте раскладку. Команды вводятся латиницей.','error')
 else put('В этом упражнении команда не выполнена. Сверьте задание или наберите help.','error')
 input.focus()
}
begin()
