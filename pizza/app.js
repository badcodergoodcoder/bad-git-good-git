'use strict';
const $=s=>document.querySelector(s),el=(tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const scenes=[['Коммит','Новая цена'],['Ветки','Скидка на выходные'],['Слияние','Слияние веток'],['Конфликт','Две цены в одном меню']]
const actions=[
 ['git status','Проверить состояние файла и индекса'],
 ['git diff','Сравнить файл с тем, что уже в индексе'],
 ['git diff --staged','Посмотреть изменения для следующего коммита'],
 ['git add menu.txt','Подготовить текущую версию файла к коммиту'],
 ['git commit -m "Обновить цену"','Создать коммит из содержимого индекса'],
 ['git log --oneline','Показать историю текущей ветки'],
 ['git branch','Посмотреть список веток'],
 ['git switch -c weekend','Создать ветку и перейти в неё'],
 ['git switch main','Вернуться в основную ветку'],
 ['git switch weekend','Перейти к подготовленной скидке'],
 ['git merge weekend','Влить weekend в текущую ветку'],
 ['git merge --abort','Отменить незавершённое слияние'],
 ['git restore menu.txt','Вернуть в файл версию из индекса'],
 ['git restore --staged menu.txt','Взять версию из последнего коммита в индекс'],
 ['cat menu.txt','Прочитать файл']
]
let scene=0,repo,serial,selected,raw=false,history=[],pos=0,finished=new Set(),lastNode=null
const head=()=>repo.refs[repo.branch],current=()=>repo.commits[head()],money=p=>p+' ₽'
const menu=p=>'Пепперони\n'+money(p)
function write(msg,cls=''){let log=$('#output');log.append(el('div',cls,msg));log.scrollTop=log.scrollHeight}
function create(price,msg,parents=[],lane=0){
 let id=serial++,hash=((id*1357511+0xa61c3e)%16777216).toString(16).padStart(6,'0')
 repo.commits.push({price,msg,parents,lane,hash,id});lastNode=id;return id
}
function start(i){
 document.body.dataset.scene=i;$("#chapters").open=false;scene=i;serial=0;history=[];pos=0;selected=null;raw=false
 repo={branch:'main',commits:[],refs:{main:0},merging:null,conflict:false}
 const a=create(550,'Добавить пепперони')
 repo.refs.main=create(600,'Обновить меню',[a])
 if(i>0)repo.refs.main=create(650,'Обновить цену',[1])
 if(i>=2)repo.refs.weekend=create(520,'Скидка на выходные',[2],1)
 if(i===3)repo.refs.main=create(700,'Поднять цену до 700 ₽',[2])
 repo.work=repo.index=current().price
 $('h1').textContent=scenes[i][1]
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
 repo.work=p;raw=false;render();$('#task').scrollIntoView({block:'nearest'})
}
function drawMenu(){
 $('#front').hidden=raw;$('#back').hidden=!raw
 $('#preview').setAttribute('aria-pressed',!raw);$('#raw').setAttribute('aria-pressed',raw)
 const dirty=repo.work!==repo.index,staged=repo.index!==current().price
 const state=$('#state');state.textContent=repo.conflict?'Конфликт':dirty?'Изменён':staged?'В индексе':'В коммите'
 state.style.setProperty('--dot',repo.conflict?'#e5411c':dirty?'#f3a132':staged?'#6385ce':'#39a77b')
 $('#file').textContent=file()
 if(repo.conflict&&repo.work===null){
  $('#file').replaceChildren(...file().split('\n').map((line,i)=>el('span',i===2?'mine':i===4?'theirs':i===0?'':'marker',line)))
 }
 for(const target of [$('#prices'),$('#edit')]){
  target.replaceChildren()
  for(const p of [...new Set([...(scene===0?[600,650]:scene===3?[520,700]:[520,650]),...(repo.work?[repo.work]:[])])]){
   let btn=el('button','',money(p));btn.setAttribute('aria-pressed',p===repo.work);btn.onclick=()=>edit(p);target.append(btn)
  }
 }
}
function ancestors(id){let set=new Set();function walk(x){if(!set.has(x)){set.add(x);repo.commits[x].parents.forEach(walk)}}walk(id);return set}
function drawGraph(){
 const box=$('#canvas'),svg=$('#graph'),labels=$('#labels')
 const oldTags=new Map([...labels.querySelectorAll('.tag')].map(t=>[t.textContent,[t.offsetLeft,t.offsetTop]]))
 const count=repo.commits.length,w=Math.max(box.clientWidth,88+(count-1)*50),h=box.clientHeight
 const lanes=repo.commits.some(c=>c.lane),pts=repo.commits.map((c,i)=>[44+(w-88)*i/(count-1),lanes?(c.lane?h-36:38):h*.46])
 svg.style.width=labels.style.width=w+'px';svg.setAttribute('viewBox','0 0 '+w+' '+h)
 let paths=''
 const col=l=>l?'#5278ce':'#f35730'
 labels.replaceChildren()
 for(const c of repo.commits){
  const [x,y]=pts[c.id]
  for(const p of c.parents){
   const [px,py]=pts[p],mid=(x+px)/2
   paths+='<path class="'+(c.id===lastNode?'fresh':'')+'" d="M'+px+' '+py+' C'+mid+' '+py+' '+mid+' '+y+' '+x+' '+y+'" stroke="'+col(c.lane||repo.commits[p].lane)+'" stroke-width="4" fill="none" pathLength="1"/>'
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
 $('#refs').replaceChildren(el('small','','Вы в ветке'),el('span','',repo.branch))
 detail()
}
function detail(){
 let c=repo.commits[selected??head()]
 $('#detail').replaceChildren(el('strong','',c.hash),document.createTextNode(c.msg+' · '+money(c.price)))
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
 else if(cmd==='help'||cmd==='git help')guide()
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
 else fail('Такой команды в тренажёре нет. Введите help, чтобы посмотреть доступные варианты.')
 }catch(e){write(e.message,'error')}
 render()
}
function goal(){
 const r=repo,main=r.commits[r.refs.main],other=r.commits[r.refs.weekend],staged=current().price!==r.index,dirty=r.work!==r.index
 const done=t=>[0,t,'next']
 const reset=[0,'Вы изменили исходные условия задачи. Можно продолжить опыты или вернуть начальные цены.','reset']
 const undo=()=>dirty?[0,'В меню остались правки. Чтобы вернуть цену из индекса, отмените последнюю правку файла.','git restore menu.txt']:[0,'В индексе уже есть правка. Уберите её из индекса. Цена в файле пока сохранится.','git restore --staged menu.txt']
 if(r.merging&&scene!==3)return [0,'Для этой задачи слияние не нужно. Верните состояние до него.','git merge --abort']
 if(r.conflict&&r.work===null)return [2,'Git нашёл две цены для одной строки. Сверху цена из main, снизу из weekend. Нажмите 520 ₽ под файлом.','price',520]
 if(scene===1&&!other){
  if(main.price!==650)return [0,'Цена в main уже изменилась. Начните заново и создайте ветку weekend до первого коммита со скидкой.','reset']
  return [1,'Оставим основное меню в main. Команда git switch с флагом -c создаст ветку weekend и сразу переключит вас на неё.','git switch -c weekend']
 }
 if(scene===1&&(main.price!==650||r.merging))return reset
 if(r.branch!==(scene===1&&other?.price!==520?'weekend':'main')){
  if(r.merging)return reset
  if((dirty||staged)&&main.price!==other?.price)return undo()
  return [scene===1&&other?.price===520?5:1,scene===1&&other?.price===520?'Скидка сохранена в weekend. Как думаете, какая цена появится в меню, если перейти обратно в main? Проверьте через git switch.':'Перейдите в нужную ветку.','git switch '+(scene===1&&other?.price!==520?'weekend':'main')]
 }
 if(scene>=2&&!r.merging){
  if(ancestors(head()).has(r.refs.weekend)&&main.price===520&&!dirty&&!staged)return done(scene===2?'Метка main догнала weekend. Цена стала 520 ₽. Отдельный коммит слияния не понадобился, ведь в main за это время ничего не меняли.':'Оставили 520 ₽. К новой точке ведут две линии, потому что этот коммит объединил изменения из обеих веток.')
  if(dirty||staged)return undo()
  if(ancestors(head()).has(r.refs.weekend))return [0,'Ветки уже объединены, но в меню осталась другая цена. Повторите слияние с начальных условий.','reset']
  return [1,scene===2?'Сейчас мы в main. После git merge weekend сюда попадут изменения из weekend. Проследите за меткой main.':'На этот раз обе ветки меняли одну строку. Выполните git merge weekend и посмотрите, что покажет Git.','git merge weekend']
 }
 let price=scene===0?650:520,offset=scene===0?0:1
 if(!r.merging&&!dirty&&!staged&&current().price===price){

  if(scene===0)return done('Теперь во всех трёх местах по 650 ₽. В начале было 600 ₽. Теперь новая цена сохранена в истории.')
 }
 if(scene===1&&other.price===520&&r.branch==='main'&&!dirty&&!staged)return done('В main по-прежнему 650 ₽. Цена 520 ₽ сохранилась в weekend.')
 if(r.work!==price){
  let tip='Сейчас в файле '+money(r.work)+'. Нажмите '+money(price)+' под '+(raw?'файлом.':'пиццей.')
  if(scene===1&&!dirty&&!staged)tip='Вы в weekend. Пока у обеих веток одна история. Нажмите 520 ₽ под '+(raw?'файлом.':'пиццей.')
  if(dirty&&r.index===price)tip='В индексе уже '+money(price)+', а в файле '+money(r.work)+'. Чтобы обе цены совпали, выберите '+money(price)+' ещё раз.'
  return [offset+1,tip,'price',price]
 }
 if(r.index!==price||r.conflict){
   const tip=r.conflict?'В файле осталась одна цена. Выполните git add, чтобы Git запомнил ваш выбор и счёл конфликт решённым.':
    'В файле уже '+money(r.work)+', в индексе пока '+money(r.index)+'. Команда git add скопирует файл в индекс. Там Git собирает изменения для следующего коммита.'
   return [offset+2,tip,'git add menu.txt']
 }
 return [offset+3,r.merging?'Git принял ваш выбор. Завершите слияние коммитом. Обе версии останутся в истории.':'Теперь в индексе '+money(r.index)+'. Команда git commit сохранит эту версию в истории. В кавычках после -m напишите, что изменилось.',scene===0?'git commit -m "Новая цена"':scene===1?'git commit -m "Скидка"':'git commit -m "Цена на субботу"']
}
function insert(cmd){
 $("#console").open=true
 $('#line').value=cmd;if(innerWidth>715)$('#line').focus({preventScroll:true});updateAction();$('#shell').scrollIntoView({block:'nearest'});$('#task').scrollIntoView({block:'nearest'})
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
     value.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'translateY(-3px)',color:'#8ce5b7'},{transform:'translateY(0)'}],{duration:520})
   }
 })
}
function updateAction(){
 const cmd=goal()[2],btn=$('#action')
 if(!cmd.startsWith('git '))return
 btn.replaceChildren(el('span','',cmd));btn.title='Выполнить команду'
 btn.onclick=()=>{if($('#console').open&&$('#line').value.trim()&&$('#line').value.trim()!==cmd){insert(cmd);return}$('#line').value='';run(cmd)}

}
$('#line').oninput=updateAction
function render(){
 snapshot()
 drawMenu();if(scene)drawGraph()
 const [step,tip,act,value]=goal(),total=[3,5,1,4][scene]
 if(act==='next')finished.add(scene);else finished.delete(scene)
 $('#progress').textContent=step?step+' из '+total:act==='next'?'Готово':'Подсказка'
 const prompts={
 'git switch -c weekend':'Подготовьте скидку в отдельной ветке.',
 'git merge weekend':scene===3?'Сравните обе цены.':'Перенесите скидку в main.',
 'git switch main':'Проверьте цену в main.',
 'git add menu.txt':repo.conflict?'Подтвердите выбор.':'Подготовьте меню к коммиту.'
 }
 $('#tip').textContent=act==='next'?['Цена 650 ₽ сохранена.','В main осталось 650 ₽. В weekend теперь 520 ₽.','Теперь и в main цена 520 ₽.','Конфликт решён. Итоговая цена 520 ₽.'][scene]:
 act==='price'?'Выберите '+money(value)+'.':act.startsWith('git commit ')?'Сохраните '+money(repo.index)+' в истории.':prompts[act]||tip
 const btn=$('#action')
 btn.className='';btn.removeAttribute('title')
 btn.hidden=act==='price'
 if(act==='price'){btn.textContent='К меню';btn.onclick=()=>{const target=$(raw?'#edit button':'#prices button');target.scrollIntoView({block:'center'});target.focus();flash(raw?'#edit':'#prices')}}
 else if(act==='next'){btn.textContent=scene===3?'К началу':'Дальше';btn.onclick=()=>navigate((scene+1)%4)}
 else if(act==='reset'){btn.textContent='Сначала';btn.onclick=reset}
 else{btn.className='command';updateAction()}
 document.querySelectorAll('nav button').forEach((n,i)=>{n.setAttribute('aria-current',scene===i);n.classList.toggle('done',finished.has(i)&&i!==scene);n.firstChild.textContent=finished.has(i)&&i!==scene?'✓':i+1})
}
const saved=new Map()
function navigate(i){
 if(i===scene)return
 saved.set(scene,{repo,history,serial,raw,log:$('#output').innerHTML,input:$('#line').value})
 const prev=saved.get(i);start(i)
 if(prev){repo=prev.repo;serial=prev.serial;history=prev.history;pos=history.length;raw=prev.raw;$('#output').innerHTML=prev.log;$('#line').value=prev.input;render();$('#output').scrollTop=$('#output').scrollHeight}
 window.scrollTo(0,0)
}
function dialog(title){$('#dialogtitle').textContent=title;$('#content').replaceChildren();$('#modal').showModal();return $('#content')}
function guide(){
 const box=dialog('Команды Git')
 box.append(el('p','','Выберите команду, чтобы подставить её в терминал. В тренажёре один файл menu.txt и две возможные ветки, main и weekend.'))
 for(const [cmd,info] of actions){
  const b=el('button');b.append(el('code','',cmd),el('span','',info));b.onclick=()=>{$('#modal').close();insert(cmd)};box.append(b)
 }
}
function reset(){
 const box=dialog('Начать сцену заново?')
 box.append(el('p','','Изменения в этой сцене будут потеряны. Остальные сцены сохранятся.'))
 let b=el('button','accept','Начать заново')
 b.onclick=()=>{$('#modal').close();finished.delete(scene);saved.delete(scene);start(scene)}
 box.append(b)
}
scenes.forEach(([name],i)=>{const b=el('button');b.append(el('em','',i+1),name);b.onclick=()=>navigate(i);$('nav').append(b)})
$('#reset').onclick=reset;$('#guide').onclick=guide;$('#close').onclick=()=>$('#modal').close()
$('#clear').onclick=()=>{$('#output').replaceChildren();$('#line').focus()}
$('#line').onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();pos=Math.max(0,Math.min(history.length,pos+(e.key==='ArrowUp'?-1:1)));e.target.value=history[pos]??'';updateAction()}}
$('#shell').onsubmit=e=>{e.preventDefault();const t=$('#line').value;$('#line').value='';run(t);if(innerWidth<=715){$('#line').blur();const a=goal()[2];if(a==='price')$(raw?'#edit':'#prices').scrollIntoView({block:'center'});else $('#task').scrollIntoView({block:'nearest'})}else $('#line').focus({preventScroll:true})}
$('#preview').onclick=()=>{raw=false;drawMenu()}
$('#raw').onclick=()=>{raw=true;drawMenu()}
const initial=['commit','branch','merge','conflict'].indexOf(location.hash.slice(1))
start(Math.max(0,initial))
new ResizeObserver(()=>{if(scene)drawGraph();$('#action').hidden=goal()[2]==='price'}).observe($('#canvas'))