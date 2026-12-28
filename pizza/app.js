'use strict';
const $=s=>document.querySelector(s),el=(tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const icons={
book:'M12 6Q8 3 2 5V20Q7 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
reset:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10',close:'M5 5L19 19M5 19L19 5',
term:'M4 6L10 12L4 18M12 18H20',clear:'M3 6H21M9 6V3H15V6M6 7L7 21H17L18 7M10 11V17M14 11V17',
branch:'M6 3V15M6 15C6 8 18 15 18 8M3 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
eye:'M2 12Q12 -3 22 12Q12 27 2 12M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
file:'M5 2H14L19 7V22H5ZM13 2V8H19M8 12H16M8 16H14',
enter:'M20 5V15H4L10 9M4 15L10 21'};
function icon(name){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
$('#guide').setAttribute('aria-label','Команды Git');
function pizza(){
 let seed=87;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const dots=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const pt=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
 function round(r,k){return 'M'+dots(100,i=>pt(r+k*(.6*Math.sin(i*.44)+.4*Math.cos(i*.69)+.14*rand()),i*Math.PI/50).join(',')+' ')+'Z'}
 function speck(n,r,palette,size){return dots(n,()=>{const [x,y]=pt(Math.sqrt(rand())*r,rand()*6.28);return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(.3+rand()*size)+'" ry="'+(.4+rand()*size*.75)+'" fill="'+palette[Math.floor(rand()*palette.length)]+'"/>'})}
 function at(id,x,y,a,s=1){return '<use href="#'+id+'" transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')"/>'}
 const crust=round(109,3.2);
 $('#art').innerHTML=`<svg viewBox="0 0 374 260" aria-label="Пицца пепперони" role="img">
 <defs>
 <radialGradient id="bread" cx=".48" cy=".45" r=".55"><stop offset=".65" stop-color="#e77f21"/><stop offset=".83" stop-color="#ffb146"/><stop offset=".91" stop-color="#ffcc73"/><stop offset="1" stop-color="#cc6218"/></radialGradient>
 <linearGradient id="cheese" x2=".6" y2="1"><stop stop-color="#fff097"/><stop offset="1" stop-color="#ffb73f"/></linearGradient>
 <linearGradient id="sausage" x2=".5" y2="1"><stop stop-color="#ff7144"/><stop offset="1" stop-color="#cf2213"/></linearGradient>
 <linearGradient id="basil" x2=".2" y2="1"><stop stop-color="#9abf39"/><stop offset="1" stop-color="#197338"/></linearGradient>
 <g id="green"><path d="M-18 0Q-3 -22 19 0Q-1 18 -18 0" fill="#65411e" opacity=".26" transform="translate(0 3)"/><path d="M-18 0Q-3 -22 19 0Q-1 18 -18 0" fill="url(#basil)"/><path d="M-18 0Q-3 -22 19 0Q-1 -4 -18 0" fill="#b6d451" opacity=".45"/><path d="M-20 1Q-2 -4 13 0M-6 -1L0 -7M1 -1L7 4" fill="none" stroke="#d7e580" stroke-width="1"/></g>
 <g id="salami"><circle r="18" cy="3" fill="#ae3c0d" opacity=".45"/><circle r="17" cy="1.8" fill="#992518"/><circle r="17" fill="url(#sausage)" stroke="#bc3216" stroke-width="1.1"/><circle r="15" fill="none" stroke="#fc8044" stroke-width=".7"/>${speck(23,14,['#ffb364','#ff8053','#be351c','#e64221'],1.4)}</g>
 <filter id="soft" x="-50%" width="200%" y="-100%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>
 <g fill="none" stroke="#eb743f" stroke-width="3.5" stroke-linecap="round"><path d="M47 86l12 7M62 72l7 12M42 106l11 1M308 180l12 2M302 191l10 9"/></g>
 <ellipse cx="187" cy="203" rx="102" ry="27" fill="#b75517" opacity=".23" filter="url(#soft)"/>
 <g id="pie"><g transform="translate(187 120) rotate(-12) scale(1.06 .89)">
 <path d="${crust}" transform="translate(-3 11)" fill="#b9531c"/><path d="${crust}" transform="translate(-1 7)" fill="#da7523"/>
 <path d="${crust}" fill="url(#bread)"/>
 ${dots(95,i=>{let [x,y]=pt(96+rand()*10,i*.33);return '<ellipse transform="translate('+x+' '+y+') rotate('+i*19+')" rx="'+(.6+rand()*3)+'" ry="1.25" opacity=".6" fill="'+(i%2?'#aa4917':'#ffe48c')+'"/>'})}
 <path d="${round(94,4)}" fill="#da4119"/><path d="${round(90,5)}" fill="url(#cheese)"/>
 ${speck(175,86,['#ff9828','#ffdf6e','#fff5ad','#f27c19'],4)}
 ${dots(8,i=>'<path transform="rotate('+i*45+')" d="M0 0L0 108" stroke="#ad441b" stroke-width="1.4" opacity=".47"/>')}
 ${dots(8,i=>at('salami',...pt(71,i*.7854+.39),i*39,1+rand()*.13))}
 ${dots(4,i=>at('salami',...pt(35,i*1.571+.44),i*57,.96))}
 ${dots(8,i=>at('green',...pt(53+rand()*13,i*.7854),i*42+20,.55+rand()*.21))}
 ${at('green',0,-2,120,.82)}${at('green',10,8,31,.6)}
 </g></g><g id="leaf">${at('green',50,183,-47,1.03)}${at('green',72,189,-18,.64)}${at('green',312,43,144,.87)}${at('green',333,56,37,.53)}</g>
 <g id="discount" transform="translate(284 62) rotate(11)" visibility="hidden"><path d="${round(33,3)}" fill="#e74c27" stroke="#fff" stroke-width="3"/><text y="6" font-size="17" fill="white" font-weight="800" text-anchor="middle">−20%</text></g></svg>`
}
pizza()
const scenes=[
 ['Коммит','Новая цена в меню','Сыр подорожал. Нажмите 650 ₽ под пиццей, чтобы изменить цену в файле menu.txt. Потом сохраним эту версию меню в истории проекта.'],
 ['Ветки','Скидка на выходные','Сегодня пепперони стоит 650 ₽, а завтра будет стоить 520 ₽. Как подготовить субботнее меню, чтобы сегодня покупатели всё ещё видели старую цену?'],
 ['Слияние','Суббота, пиццерия открылась','Уже суббота, а в основном меню по-прежнему 650 ₽. В ветке weekend цена уже правильная. Давайте перенесём её в main, не редактируя файл ещё раз.'],
 ['Конфликт','Одна пицца, две цены','А если бы в пятницу коллега успел поднять цену до 700 ₽ в main? А мы уже пообещали покупателям пиццу за 520 ₽ в субботу. Попробуйте объединить ветки и оставить обещанную цену.']
]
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
 scene=i;serial=0;history=[];pos=0;selected=null;raw=false
 repo={branch:'main',commits:[],refs:{main:0},merging:null,conflict:false}
 const a=create(550,'Добавить пепперони')
 repo.refs.main=create(600,'Обновить меню',[a])
 if(i>0)repo.refs.main=create(650,'Обновить цену',[1])
 if(i>=2)repo.refs.weekend=create(520,'Скидка на выходные',[2],1)
 if(i===3)repo.refs.main=create(700,'Поднять цену до 700 ₽',[2])
 repo.work=repo.index=current().price
 $('h1').textContent=scenes[i][1];$('#story').textContent=scenes[i][2]
 $('#output').replaceChildren();$('#line').value=''
 write('git status','cmd');status();render()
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
 repo.work=p;raw=false;render();$('#price').classList.add('popping');$('#task').scrollIntoView({block:'nearest'})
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
 $('#price').textContent=repo.work===null?'?':money(repo.work)
 $('#price').classList.remove('popping');void $('#price').offsetWidth
 $('#discount').setAttribute('visibility',repo.work===520&&scene!==3?'visible':'hidden')
 for(const target of [$('#prices'),$('#edit')]){
  target.replaceChildren()
  if(target.id==='edit'&&repo.conflict)target.append(el('p','',repo.work===null?'Выберите цену, которая останется в меню.':'Сохраните выбранный вариант в индексе.'))
  for(const p of [520,600,650,700]){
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

  if(scene===0)return done('Теперь во всех трёх местах по 650 ₽. Нажмите на предыдущую точку в истории, чтобы увидеть старую цену.')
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
 const ready=$('#line').value.trim()===cmd
 const label=ready?'Выполнить ↵':'Вставить в терминал'
 btn.replaceChildren(el('span','',cmd),el('small','',label))
 btn.title=label
 btn.onclick=()=>ready?$('#shell').requestSubmit():insert(cmd)
}
$('#line').oninput=updateAction
$('#why').onclick=()=>{
 const box=dialog('Как это работает?')
 const info=[
 ['Файл, индекс и коммит','Файл показывает цену, которую вы сейчас редактируете. В индексе лежит копия для следующего коммита. Коммит сохраняет подготовленный снимок проекта в истории.','Попробуйте после git add изменить цену ещё раз. Из трёх чисел поменяется только первое. Чтобы подготовить новую цену, снова выполните git add.'],
 ['Зачем две ветки','Ветка указывает на конкретный коммит. Сразу после создания weekend обе метки стоят у одной точки. Когда вы сделаете коммит в weekend, вперёд переместится только её метка.','Команда git switch main вернёт в файл версию из main. Чтобы снова увидеть скидку, выполните git switch weekend.'],
 ['Что такое Fast-forward','В main нет новых коммитов с тех пор, как появилась ветка weekend. Поэтому Git может просто передвинуть main вперёд по той же истории.','Перед слиянием проверьте, в какой вы ветке. В команду git merge вписывают имя той ветки, откуда берут изменения.'],
 ['Как прочитать конфликт','HEAD обозначает текущую версию. Между <<<<<<< HEAD и ======= записана цена из main. Между ======= и >>>>>>> weekend находится цена из weekend.','В настоящем файле нужно оставить нужную цену и убрать служебные строки. Здесь это делает кнопка с ценой. Затем выполните git add и git commit.']
 ][scene]
 box.append(el('b','',info[0]),el('p','',info[1]),el('p','',info[2]),el('p','','Команду можно напечатать или вставить из подсказки. Для запуска нажмите Enter или оранжевую кнопку со стрелкой.'))
}
function render(){
 snapshot()
 drawMenu();drawGraph()
 const [step,tip,act,value]=goal(),total=[3,5,1,4][scene]
 if(act==='next')finished.add(scene);else finished.delete(scene)
 $('#progress').textContent=step?step+' из '+total:act==='next'?'Готово':'Подсказка'
 $('#tip').textContent=tip
 const btn=$('#action')
 btn.className='';btn.removeAttribute('title')
 btn.hidden=act==='price'&&innerWidth>715
 if(act==='price'){btn.textContent='К меню';btn.onclick=()=>{const target=$(raw?'#edit button':'#prices button');target.scrollIntoView({block:'center'});target.focus();flash(raw?'#edit':'#prices')}}
 else if(act==='next'){btn.textContent=scene===3?'К началу':'Дальше →';btn.onclick=()=>navigate((scene+1)%4)}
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
 $('nav').scrollIntoView({block:'nearest'})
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
new ResizeObserver(()=>{drawGraph();$('#action').hidden=goal()[2]==='price'&&innerWidth>715}).observe($('#canvas'))
