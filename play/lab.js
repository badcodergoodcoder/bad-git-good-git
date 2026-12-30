'use strict'
const el=s=>document.querySelector(s), board=el('#board'), log=el('#log'), line=el('input')
const shell=location.search.includes('shell'), folders=new Map([['/studio',new Map()]])
let cwd='/studio'
function terminal(c){
 const f=folders.get(cwd), path=s=>cwd+'/'+s
 if(c==='pwd')return cwd
 if(c==='ls')return [...f.keys()].join('  ')
 if(c==='cd ..'){cwd=cwd.slice(0,cwd.lastIndexOf('/'))||'/studio';return ''}
 let m=c.match(/^(cd|mkdir|cat) ([\wа-яё.-]+)$/i)
 if(m){
 const [,op,n]=m
 if(n==='.'||n==='..')return 'Попробуйте другое имя'
 if(op==='mkdir'){if(f.has(n))return 'File exists · Войдите в папку через cd'
 folders.set(path(n),new Map());f.set(n,null);return ''}
 if(!f.has(n))return 'No such file or directory · Сверьте имя через ls и путь через pwd'
 if(op==='cd'){if(f.get(n)!==null)return 'Not a directory';cwd=path(n);return ''}
 return f.get(n)??'Is a directory'
 }
 m=c.match(/^echo\s+"([^"]*)"\s*(>>?)\s*([\w.-]+)$/)
 if(m){const [,t,op,n]=m;if(f.get(n)===null)return 'Is a directory'
 f.set(n,(op==='>>'?f.get(n)||'':'')+t+'\n');return ''}
 return 'pwd   ls   mkdir cafe   cd cafe   cd ..\necho "Чай 90" > menu.txt\necho "Кофе 140" >> menu.txt\ncat menu.txt'
}
let nodes=[],branch='main',file=650,index=650
function node(value,title,parent,other){const id=(0xa117+nodes.length*53).toString(16);const n={value,title,id,parent,other};nodes.push(n);return n}
let server=node(650,'Первое меню'),seen=server
const refs=new Map([['main',server]]),head=()=>refs.get(branch)
function contains(a,b){const todo=[a],visited=new Set();while(todo.length){const x=todo.pop();if(!x||visited.has(x))continue;if(x===b)return true;visited.add(x);todo.push(x.parent,x.other)}return false}
function checkout(n){refs.set(branch,n);file=index=n.value}
const help='cat menu.txt   echo "520" > menu.txt\ngit status   git diff   git diff --staged\ngit add menu.txt   git commit -m "Цена"\ngit restore [--staged] menu.txt   git log --oneline\ngit switch -c sale   git switch main   git branch\ngit merge sale   git fetch   git merge origin/main\ngit push origin main'
const diff=(a,b)=>a===b?'':('-'+a+'\n+'+b)
function run(c){
 const h=head(),dirty=file!==index||index!==h.value
 if(c==='cat menu.txt')return file
 let m=c.match(/^echo "?([1-9]\d{0,3})"?\s*>\s*menu\.txt$/)
 if(m){file=+m[1];return ''}
 if(c==='git status')return 'On branch '+branch+'\n'+(!dirty?'nothing to commit, working tree clean':(index!==h.value?'Changes to be committed · menu.txt\n':'')+(file!==index?'Changes not staged for commit · menu.txt':''))
 if(c==='git diff')return diff(index,file)
 if(['git diff --cached','git diff --staged'].includes(c))return diff(h.value,index)
 if(['git add .','git add menu.txt'].includes(c)){index=file;return ''}
 if(c==='git restore --staged menu.txt'){index=h.value;return ''}
 if(c==='git restore menu.txt'){file=index;return ''}
 if(c==='git branch')return [...refs.keys()].map(x=>(x===branch?'* ':'  ')+x).join('\n')
 if(['git log','git log --oneline'].includes(c))return nodes.filter(n=>contains(h,n)).reverse().map(n=>n.id+' '+n.title).join('\n')
 m=c.match(/^git commit -([a]?)m (["'])(.+)\2$/)
 if(m){if(m[1])index=file;if(index===h.value)return 'Нет подготовленных правок. Посмотрите git status'
 const n=node(index,m[3],h);refs.set(branch,n);return '['+branch+' '+n.id+'] '+n.title}
 if(c==='git fetch'||c==='git fetch origin'){seen=server;return 'origin/main → '+seen.id}
 if(c==='git push origin main'||(c==='git push'&&branch==='main')){
 const main=refs.get('main')
 if(!contains(main,server))return 'rejected · non-fast-forward. Выполните git fetch и сравните ветки'
 server=seen=main;return 'main → '+server.id+' · учебный сервер'}
 m=c.match(/^git (switch|merge) (-c )?([a-zA-Z][\w-]{0,15}|origin\/main)$/)
 if(m){
 const [,op,create,n]=m,target=n==='origin/main'?seen:refs.get(n)
 if(dirty)return 'Для этого опыта сначала сохраните правки. Проверьте git status'
 if(op==='switch'&&n==='origin/main')return 'Выберите локальную ветку'
 if(create&&target)return 'Ветка уже существует'
 if(create&&op==='switch')refs.set(n,h)
 else if(!target||create)return 'Проверьте имя через git branch'
 if(op==='switch'){branch=n;checkout(refs.get(n));return 'Switched to branch '+n}
 if(contains(h,target))return 'Already up to date'
 if(contains(target,h)){checkout(target);return 'Fast-forward'}
 const base=nodes.slice().reverse().find(x=>contains(h,x)&&contains(target,x))
 if(h.value!==target.value&&h.value!==base.value&&target.value!==base.value)return 'Обе стороны меняют цену. В этой модели слияние остановлено до записи. Разрешение конфликта есть в уроке 3.3'
 checkout(node(h.value===base.value?target.value:h.value,'Merge '+n,h,target));return 'Merge'
 }
 return c==='help'?help:'Команда вне модели. Введите help'
}
function draw(){
 if(shell){
 board.innerHTML='<b></b><div style="overflow-wrap:anywhere;max-height:55px;overflow:auto"></div>'
 board.firstChild.style.overflowWrap='anywhere';board.firstChild.textContent=cwd
 board.lastChild.textContent=[...folders.get(cwd)].map(([k,v])=>k+(v===null?'/':'')).join('   ')||'Папка пуста'
 return}
 board.innerHTML='<header><b></b><footer><button>520 ₽</button><button>650 ₽</button></footer></header><svg aria-label="Последние коммиты"></svg><section></section>'
 el('b').textContent='HEAD → '+branch
 board.querySelectorAll('button').forEach(btn=>btn.onclick=()=>submit('echo "'+parseInt(btn.textContent)+'" > menu.txt'))
 const svg=el('svg'),w=svg.clientWidth,visible=nodes.slice(-Math.max(3,Math.floor(w/66))),x=i=>30+i*(w-60)/Math.max(1,visible.length-1),y=n=>contains(refs.get('main'),n)?15:43
 let paths='',dots=''
 visible.forEach((n,i)=>{
 for(const parent of [n.parent,n.other])if(parent){const j=visible.indexOf(parent);paths+='<path stroke="#ad9be9" stroke-width="3" fill="none" d="M'+(j<0?-3:x(j))+' '+y(parent)+' L'+x(i)+' '+y(n)+'"/>'}
 dots+='<g transform="translate('+x(i)+' '+y(n)+')"><circle r="8" fill="'+(head()===n?'#d23e13':'#6046c5')+'"/><text y="21" text-anchor="middle" font-family="monospace" font-size="12">'+n.id+'</text></g>'
 })
 svg.innerHTML=paths+dots
 el('section').innerHTML=['menu.txt','Индекс','HEAD · '+head().id,'Сервер · '+server.id].map((t,i)=>'<div>'+t+'<strong>'+[file,index,head().value,server.value][i]+' ₽</strong></div>').join('')
}
function print(s,color){const d=document.createElement('div');d.textContent=s;d.style.color=color;log.append(d);log.scrollTop=log.scrollHeight}
function submit(c){if(!c)return;print('$ '+c,'#ffb793');const result=shell?terminal(c):run(c);if(result!=='')print(String(result).trimEnd(),'#ccf8ed');line.value='';draw()}
el('form').onsubmit=e=>{e.preventDefault();submit(line.value.trim());line.focus()}
window.onresize=draw;draw();print(shell?'$ pwd\n/studio':'$ git status\nOn branch main\nnothing to commit, working tree clean','#ccf8ed')
