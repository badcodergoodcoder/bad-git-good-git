'use strict';
const $=s=>document.querySelector(s),el=(tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
let scene=0,repo,serial,selected,raw=false,history=[],pos=0,lastNode=null
const head=()=>repo.refs[repo.branch],current=()=>repo.commits[head()],money=p=>p+' ₽'
const menu=p=>'Пепперони\n'+money(p)
function write(msg,cls=''){let log=$('#output');log.append(el('div',cls,msg));log.scrollTop=log.scrollHeight}
function create(price,msg,parents=[],lane=0){
 let id=serial++,hash=((id*1357511+0xa61c3e)%16777216).toString(16).padStart(6,'0')
 repo.commits.push({price,msg,parents,lane,hash,id});lastNode=id;return id
}
function start(i){
 document.body.dataset.scene=i;scene=i;serial=0;history=[];pos=0;selected=null;raw=false
 repo={branch:'main',commits:[],refs:{main:0},merging:null,conflict:false}
 const a=create(550,'Добавить пепперони')
 repo.refs.main=create(600,'Обновить меню',[a])
 if(i>0)repo.refs.main=create(650,'Обновить цену',[1])
 if(i>=2)repo.refs.weekend=create(520,'Скидка на выходные',[2],1)
 if(i===3)repo.refs.main=create(700,'Поднять цену до 700 ₽',[2])
 repo.work=repo.index=current().price
 $('#output').replaceChildren();$('#line').value=''
 render()
}
function status(){
 const r=repo
 write('Текущая ветка '+r.branch)
 if(r.conflict){write('Конфликт в menu.txt. Выберите цену и выполните git add menu.txt.','error');return}
 if(r.merging)write('Осталось завершить слияние коммитом.')
 if(r.index!==current().price)write('В индексе    menu.txt   '+money(r.index),'plus')
 if(r.work!==r.index)write('Вне индекса  menu.txt   '+money(r.work),'error')
 if(!r.merging&&r.work===r.index&&r.index===current().price)write('Изменений нет.')
}
function file(){
 if(repo.conflict&&repo.work===null)return 'Пепперони\n<<<<<<< HEAD\n'+money(current().price)+'\n=======\n'+money(repo.commits[repo.merging.id].price)+'\n>>>>>>> '+repo.merging.name
 return menu(repo.work)
}
function edit(p){
 if(repo.work===p)return
 repo.work=p;raw=false;toggleTerminal(false)
}
function drawMenu(){
 const state=$('#state')
 state.textContent=repo.conflict?'Конфликт':scene===0?'':money(repo.work)
 $('#file').hidden=!raw
 $('.history').hidden=raw
 if(raw){
  $('#file').replaceChildren(...file().split('\n').map((line,i)=>el('span',i===2?'mine':i===4?'theirs':'',line)))
 }
 const prices=$('#prices')
 prices.replaceChildren()
 for(const p of scene===0?[600,650]:scene===3?[520,700]:[520,650]){
  const btn=el('button','',money(p));btn.setAttribute('aria-pressed',p===repo.work);btn.onclick=()=>edit(p);prices.append(btn)
 }
}
function ancestors(id){let set=new Set();function walk(x){if(!set.has(x)){set.add(x);repo.commits[x].parents.forEach(walk)}}walk(id);return set}
function drawGraph(){
 const box=$('#canvas'),svg=$('#graph'),labels=$('#labels')
 const oldTags=new Map([...labels.querySelectorAll('.tag')].map(t=>[t.textContent,[t.offsetLeft,t.offsetTop]]))
 const count=repo.commits.length,w=Math.max(box.clientWidth,80+(count-1)*35),h=box.clientHeight
 const lanes=repo.commits.some(c=>c.lane),pts=repo.commits.map((c,i)=>[44+(w-88)*i/(count-1),lanes?(c.lane?h-20:40):h*.54])
 svg.style.width=labels.style.width=w+'px';svg.setAttribute('viewBox','0 0 '+w+' '+h)
 let paths=''
 const col=l=>l?'#ff7139':'#007aff'
 labels.replaceChildren()
 for(const c of repo.commits){
  const [x,y]=pts[c.id]
  for(const p of c.parents){
   const [px,py]=pts[p],mid=(x+px)/2
   paths+='<path class="'+(c.id===lastNode?'fresh':'')+'" d="M'+px+' '+py+' C'+mid+' '+py+' '+mid+' '+y+' '+x+' '+y+'" stroke="'+col(c.lane||repo.commits[p].lane)+'" stroke-width="3" fill="none" pathLength="1"/>'
  }
  const btn=el('button','node'+(head()===c.id?' current':'')+(selected===c.id?' selected':''))
  btn.style.cssText='left:'+x+'px;top:'+y+'px;--c:'+col(c.lane);btn.dataset.short=c.hash.slice(0,5)
  btn.title=c.msg;btn.setAttribute('aria-label',c.msg+' '+c.hash)
  btn.onclick=()=>{selected=c.id;detail();labels.querySelectorAll('.node').forEach(n=>n.classList.toggle('selected',n===btn))}
  labels.append(btn)
  if(lastNode===c.id&&!matchMedia('(prefers-reduced-motion:reduce)').matches)btn.animate([{opacity:0,scale:'.8'},{opacity:1,scale:'1'}],{duration:380})
 }
 svg.innerHTML=paths
 for(const [name,id] of Object.entries(repo.refs)){
  let [x,y]=pts[id],t=el('span','tag'+(repo.branch===name?'':' other'),name)
  t.style.left=x+'px';t.style.top=(y-(lanes?25:32))+'px'
  if(repo.refs.main===repo.refs.weekend){
   const anchor=Math.min(w-75,Math.max(75,x))
   t.style.left=(anchor+(name==='weekend'?-27:37))+'px'
  }
  labels.append(t)
  const prev=oldTags.get(name)
  if(prev&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&(prev[0]!==t.offsetLeft||prev[1]!==t.offsetTop)){
   t.animate([{translate:(prev[0]-t.offsetLeft)+'px '+(prev[1]-t.offsetTop)+'px'},{translate:'0 0'}],{duration:500,easing:'cubic-bezier(.25,.8,.25,1)'})
  }
 }
 if(lastNode!==null)box.scrollLeft=Math.max(0,w-box.clientWidth)
 lastNode=null
 
 detail()
}
function detail(){
 let c=repo.commits[selected??head()]
 $('#detail').replaceChildren(document.createTextNode(c.msg+' · '+money(c.price)))
}
function fail(t){throw new Error(t)}
function clean(){if(repo.merging||repo.work!==repo.index||repo.index!==current().price)fail('Сначала завершите работу с menu.txt или начните сцену заново.')}
function go(name,make=false){
 if(!(name==='main'||name==='weekend'))fail('В этой сцене доступны имена main и weekend.')
 if(make&&name in repo.refs)fail('Ветка уже есть. Перейдите в неё через git switch '+name+'.')
 if(!make&&!(name in repo.refs))fail('Такой ветки пока нет. Создайте её через git switch -c '+name+'.')
 if(repo.merging)fail('Сначала завершите слияние.')
 if(!make&&head()!==repo.refs[name]&&current().price!==repo.commits[repo.refs[name]].price)clean()
 if(make)repo.refs[name]=head()
 repo.branch=name
 write((make?'Создана ветка ':'Текущая ветка ')+name+'.')
 if(make)write('Обе ветки указывают на коммит '+current().hash+'.')
 
}
function switchTo(name,make){
 const previous=current().price
 go(name,make)
 if(previous!==current().price){repo.work=repo.index=current().price;write('В меню '+money(repo.work)+'.')}
}
function commit(msg){
 if(!msg?.trim())fail('Добавьте сообщение в кавычках после -m.')
 if(repo.conflict)fail('Выберите цену и добавьте файл через git add menu.txt.')
 if(!repo.merging&&repo.index===current().price)fail(repo.work!==repo.index?'В индексе пока старая цена. Выполните git add menu.txt.':'Нет изменений для коммита.')
 const parents=[head()]
 if(repo.merging)parents.push(repo.merging.id)
 repo.refs[repo.branch]=create(repo.index,msg,parents,repo.branch==='main'?0:1)
 repo.merging=null
 write('['+repo.branch+' '+current().hash+'] '+msg,'plus')
 if(repo.work!==repo.index)write('В коммите '+money(repo.index)+', а в файле '+money(repo.work)+'. Чтобы сохранить новую цену, снова выполните git add menu.txt.')
}
function merge(name){
 if(!Object.hasOwn(repo.refs,name))fail('Нет такой ветки. Посмотрите список через git branch.')
 clean()
 const from=repo.refs[name],mine=ancestors(head()),theirs=ancestors(from)
 if(mine.has(from)){write('Все коммиты этой ветки уже здесь.');return}
 if(theirs.has(head())){
  repo.refs[repo.branch]=from;repo.work=repo.index=current().price
  write('Fast-forward. Ветка '+repo.branch+' теперь указывает на '+current().hash+'.','plus');return
 }
 const common=[...mine].filter(id=>theirs.has(id)).sort((a,b)=>b-a)[0]
 const base=repo.commits[common].price,price=repo.commits[from].price
 repo.merging={name,id:from}
 if(price!==base&&current().price!==base&&price!==current().price){
  repo.conflict=true;repo.work=null;raw=true;write('Конфликт в menu.txt. Цена изменилась в обеих ветках.','error');return
 }
 if(current().price===base)repo.work=repo.index=price
 commit('Слияние '+name+' с '+repo.branch)
}
function flash(sel){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 $(sel).animate([{transform:'translateY(0)'},{transform:'translateY(-4px)',color:'#24734e'},{transform:'translateY(0)'}],{duration:520})
}
function run(text){
 const t=text.trim()
 if(!t)return
 history.push(t);pos=history.length;selected=null;write(t,'cmd')
 const cmd=t.replace(/\s+/g,' '),r=repo
 let m
 try{
 if(cmd==='clear')$('#output').replaceChildren()
 else if(cmd==='help'||cmd==='git help')write('Попробуйте git status.')
 else if(cmd==='cat menu.txt')write(file())
 else if(cmd==='ls')write('menu.txt')
 else if(cmd==='git status')status()
 else if(/^git diff( --staged| --cached)?( menu\.txt)?$/.test(cmd)){
  if(r.conflict)write(file())
  else{const idx=cmd.includes('--'),a=idx?current().price:r.index,b=idx?r.index:r.work
  if(a!==b){write('− '+money(a),'error');write('+ '+money(b),'plus')}else write('Нет различий.')}
 }
 else if(/^git add (menu\.txt|\.|-A)$/.test(cmd)){
  if(r.work===null)fail('Сначала выберите цену в menu.txt.')
  r.index=r.work;r.conflict=false;flash('#state');write('В индексе menu.txt с ценой '+money(r.index)+'.','plus')
 }
 else if((m=t.match(/^git\s+commit\s+-m\s+(?:"([^"]*)"|'([^']*)'|(\S+))$/)))commit(m[1]??m[2]??m[3])
 else if(cmd==='git commit'&&r.merging)commit('Объединить цены')
 else if(/^git commit( |$)/.test(cmd))fail('Укажите сообщение. Например, git commit -m "Обновить цену"')
 else if(cmd==='git branch')write(Object.keys(r.refs).map(n=>(n===r.branch?'* ':'  ')+n).join('\n'))
 else if((m=cmd.match(/^git branch (\S+)$/))){
  if(m[1]!=='weekend'||'weekend' in r.refs)fail('Для новой ветки используйте свободное имя weekend.')
  r.refs.weekend=head();write('Ветка weekend создана. Вы остались в main.')
 }
 else if((m=cmd.match(/^git (?:switch -c|checkout -b) (\S+)$/)))switchTo(m[1],true)
 else if((m=cmd.match(/^git (?:switch|checkout) (\S+)$/)))switchTo(m[1],false)
 else if(cmd==='git merge --abort'){
  if(!r.merging)fail('Нет незавершённого слияния.')
  r.merging=null;r.work=r.index=current().price;r.conflict=false;raw=false;write('Слияние отменено.')
 }
 else if((m=cmd.match(/^git merge (\S+)$/)))merge(m[1])
 else if(/^git log( --oneline)?$/.test(cmd))write([...ancestors(head())].sort((a,b)=>b-a).map(i=>r.commits[i].hash+' '+r.commits[i].msg).join('\n'))
 else if(/^git restore( --staged)? (menu\.txt|\.)$/.test(cmd)){
  if(r.merging)fail('Чтобы отменить слияние, выполните git merge --abort.')
  if(cmd.includes('--staged'))r.index=current().price;else r.work=r.index;status()
 }
 else fail('Такой команды в упражнении нет.')
 }catch(e){write(e.message,'error')}
 render()
}
function goal(){
 const r=repo,main=r.commits[r.refs.main],other=r.commits[r.refs.weekend],staged=current().price!==r.index,dirty=r.work!==r.index
 const done=[0,['Цена 650 ₽ сохранена.','В main осталось 650 ₽. В weekend теперь 520 ₽.','Теперь и в main цена 520 ₽.','Конфликт решён. Итоговая цена 520 ₽.'][scene],'next']
 const reset=[0,'Обновите страницу, чтобы вернуть исходные цены.','reset']
 const undo=dirty?[0,'Отмените правку файла.','git restore menu.txt']:[0,'Уберите правку из индекса.','git restore --staged menu.txt']
 if(r.merging&&scene!==3)return [0,'Отмените слияние.','git merge --abort']
 if(r.conflict&&r.work===null)return [2,'Выберите 520 ₽.','price']
 if(scene===1){
  if(main.price!==650||r.merging)return reset
  if(!other)return [1,'Подготовьте скидку в отдельной ветке.','git switch -c weekend']
 }
 const toWeekend=scene===1&&other.price!==520
 if(r.branch!==(toWeekend?'weekend':'main')){
  if(r.merging)return reset
  if((dirty||staged)&&main.price!==other?.price)return undo
  return toWeekend?[1,'Перейдите в weekend.','git switch weekend']:[scene===1?5:1,'Проверьте цену в main.','git switch main']
 }
 if(scene>=2&&!r.merging){
  if(dirty||staged)return undo
  if(ancestors(head()).has(r.refs.weekend))return main.price===520?done:reset
  return [1,scene===3?'Сравните обе цены.':'Перенесите скидку в main.','git merge weekend']
 }
 const price=scene===0?650:520,offset=scene===0?0:1
 if(!r.merging&&!dirty&&!staged&&(scene===0?main.price===650:!toWeekend))return done
 if(r.work!==price)return [offset+1,'Выберите '+money(price)+'.','price']
 if(r.index!==price||r.conflict)return [offset+2,r.conflict?'Подтвердите выбор.':'Подготовьте меню к коммиту.','git add menu.txt']
 return [offset+3,'Сохраните '+money(price)+' в истории.',scene===0?'git commit -m "Новая цена"':scene===1?'git commit -m "Скидка"':'git commit -m "Цена на субботу"']
}
function snapshot(){
 const strip=$('#snapshots')
 const before=[...strip.querySelectorAll('b')].map(n=>n.textContent)
 strip.replaceChildren()
 const values=[repo.work,repo.conflict?null:repo.index,current().price]
 ;['Файл','Индекс','Коммит'].forEach((name,i)=>{
   const v=values[i],text=v===null?'?':money(v)
   const item=el('div',i<2&&v!==values[i+1]?'diff':'',name)
   const value=el('b','',text)
   if(i)strip.append(el('span','','→'))
   item.append(value);strip.append(item)
   if(before[i]&&before[i]!==text&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     value.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'translateY(-3px)',color:'#0071e3'},{transform:'translateY(0)'}],{duration:520})
   }
 })
}
function render(){
 snapshot()
 drawMenu()
 if(scene&&!raw&&$('#console').hidden)drawGraph()
 const [,tip,act]=goal()
 $('#tip').textContent=tip
 const price=act==='price'
 $('#prices').hidden=!price
 const btn=$('#action')
 btn.hidden=!act.startsWith('git ')
 btn.textContent=btn.hidden?'':act
 btn.onclick=()=>{if(!$('#console').hidden)toggleTerminal(false);run(act)}
}
function toggleTerminal(open){
 $('#console').hidden=!open
 $('#visual').hidden=open
 $('#mode').textContent=open?'К упражнению':'Терминал'
 $('#mode').setAttribute('aria-expanded',open)
 if(open){$('#line').focus({preventScroll:true});$('#output').scrollTop=$('#output').scrollHeight}
 else render()
}
$('#mode').onclick=()=>toggleTerminal($('#console').hidden)
$('#line').onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();pos=Math.max(0,Math.min(history.length,pos+(e.key==='ArrowUp'?-1:1)));e.target.value=history[pos]??''}}
$('#shell').onsubmit=e=>{e.preventDefault();const t=$('#line').value;$('#line').value='';run(t);if(raw)toggleTerminal(false)}
const initial=['commit','branch','merge','conflict'].indexOf(location.hash.slice(1))
start(Math.max(0,initial))
new ResizeObserver(()=>{if(scene&&!raw&&$('#canvas').clientWidth)drawGraph()}).observe($('#canvas'))
