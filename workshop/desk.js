const $=s=>document.querySelector(s), key=location.hash.slice(1), lab=sessions[key]||sessions['1.2']
let at=0,pos=0,history=[]
const input=$('#cmd'),log=$('#log'),hint=$('#hint')
const put=(line,cls='')=>{let d=document.createElement('div');d.textContent=line;d.className=cls;log.append(d);log.scrollTop=log.scrollHeight}
const norm=s=>s.trim().replace(/^\$\s*/,'').replace(/[«»“”']/g,'"').replace(/\s+/g,' ')
function diagram(){
 const paths={
 network:'M10 27H142',branches:'M10 36H142 M48 36C76 36 67 11 97 11H142',history:'M10 27H142',
 objects:'M12 28H40Q55 28 55 10H138 M40 28Q55 28 55 46H138',pipeline:'M10 27H142',conflict:'M8 28C54 28 48 9 80 9S100 28 144 28M8 28C54 28 48 46 80 46S100 28 144 28',
 bisect:'M10 27H142'
 }
 if(!paths[lab.mode])return ''
 let coords=({branches:[[10,36],[48,36],[97,11],[142,36]],objects:[[12,28],[96,10],[138,46]],conflict:[[8,28],[80,9],[80,46],[144,28]]})[lab.mode]||Array.from({length:lab.steps.length},(_,i)=>[10+132*i/(lab.steps.length-1),27])
 return '<svg aria-hidden="true" class="mini" viewBox="0 0 154 56"><path pathLength="1" fill="none" d="'+paths[lab.mode]+'" stroke="#b4b5eb" stroke-width="4"/>'+coords.map(([x,y],i)=>'<circle style="--delay:'+i*.08+'s" cx="'+x+'" cy="'+y+'" r="6" fill="'+(i<=at?'#ed582f':'#7368c3')+'" stroke="white" stroke-width="2"/>').join('')+'</svg>'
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
