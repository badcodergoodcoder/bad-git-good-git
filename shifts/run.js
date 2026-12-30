const $=s=>document.querySelector(s), key=location.hash.slice(1)||new URLSearchParams(location.search).get('id')
const scene=$('#scene'),nav=$('nav'),topRow=$('section')
function say(t,ok=false){$('output').className=ok?'ok':'';$('output').textContent=t}
function el(p,t,s='',c=''){let a=document.createElement(t);a.textContent=s;a.className=c;p.append(a);return a}
function btn(t,f,p=nav,c=''){let a=el(p,'button',t,c);a.onclick=f;return a}
function cards(rows){topRow.replaceChildren();for(let [k,v,on] of rows){let a=el(topRow,'article','',on?'chosen':'');el(a,'small',k);el(a,'b',v)}}
function graph(dots,path){
 scene.innerHTML='<svg viewBox="0 0 320 82" aria-hidden="true"><path pathLength="1" d="'+path+'"/>'+dots.map(([x,y,v])=>'<circle cx="'+x+'" cy="'+y+'" r="15"/><text x="'+x+'" y="'+(y+5)+'">'+v+'</text>').join('')+'</svg>'
}
if(key==='2.1'||key==='1.4'){
 let head=600,stage=650,file=700
 const paint=()=>cards([['HEAD',head],['Индекс',stage],['Файл',file]])
 paint()
 if(key==='2.1'){
 let picks=[]
 const names=['HEAD','Индекс','Файл']
 names.forEach((t,i)=>btn(t,e=>{
 if(picks.length===2){picks=[];nav.querySelectorAll('button').forEach(x=>x.className='')}
 if(picks.includes(i))return
 picks.push(i);e.target.className='active'
 if(picks.length===2){
 let [a,b]=picks.sort(),v=[head,stage,file]
 scene.replaceChildren();el(scene,'pre',(a===1?'git diff':b===1?'git diff --staged':'git diff HEAD')+'\n- Пепперони '+v[a]+'\n+ Пепперони '+v[b])
 say('Слева по схеме более ранняя копия в этой задаче. Выберите следующую пару.')
 }else say('Теперь выберите вторую копию.')
 }))
 say('Какие две цены хотите сравнить?')
 }else{
 btn('git commit',()=>{let same=head===stage;head=stage;paint();say(same?'Индекс совпадает с HEAD. Записывать нечего.':'Сохранено '+head+' ₽. В рабочем файле '+file+' ₽.',!same)})
 btn('git add menu.txt',()=>{stage=file;paint();say('Теперь в индекс попала цена из файла.')})
 btn('Сначала',()=>location.reload())
 say('Сколько запишет коммит, если пропустить повторный add?')
 }
}else if(key==='3.3'){
 cards([['main','650 · самовывоз'],['evening','520 · доставка']])
 let box=el(scene,'textarea');box.setAttribute('aria-label','menu.txt')
 box.value='<<<<<<< HEAD\nПицца 650\nСамовывоз\n=======\nПицца 520\nДоставка\n>>>>>>> evening'
 btn('Проверить меню',()=>{
 let x=box.value.trim().split(/\n/).map(t=>t.trim()).filter(Boolean)
 if(/<<<<<<<|=======|>>>>>>>/.test(box.value))return say('Остались служебные строки конфликта.')
 if(x.filter(t=>t==='Пицца 520').length!==1)return say('Лена согласовала одну строку «Пицца 520».')
 if(!x.includes('Самовывоз')||!x.includes('Доставка'))return say('Проверьте оба способа получения заказа.')
 if(x.length!==3)return say('В файле остались лишние строки. Проверьте старую цену.')
 say('Готово. Оба способа на месте. Теперь можно подготовить файл к коммиту.',true)
 },nav,'primary')
}else if(key==='5.3'){
 let items=['Цена','Время','Исправить цену'].map(t=>({t,op:'pick'}))
 function rows(){
 scene.replaceChildren()
 items.forEach((o,i)=>{
 let r=el(scene,'div','','row'),s=el(r,'select')
 s.setAttribute('aria-label','Действие · '+o.t)
 for(let t of ['pick','fixup','drop'])el(s,'option',t)
 s.value=o.op;s.onchange=()=>{o.op=s.value;say('Проверьте план ещё раз.')}
 el(r,'span',o.t)
 for(const d of [-1,1]){let a=btn(d<0?'↑':'↓',()=>{items.splice(i,1);items.splice(i+d,0,o);rows();say('Читаем план сверху вниз.')},r);a.disabled=!items[i+d];a.setAttribute('aria-label',o.t+(d<0?' выше':' ниже'))}
 })
 }
 rows()
 btn('Применить',()=>{
 if(items.some(o=>o.op==='drop'))return say('Вы потеряете правку. Нам нужны все три изменения.')
 let result=[]
 for(let {t,op} of items){if(op==='pick')result.push([t]);else if(!result.length)return say('В первой строке fixup не к чему присоединить.');else result.at(-1).push(t)}
 let ok=JSON.stringify(result)==='[["Цена","Исправить цену"],["Время"]]'
 say(result.map(x=>x.join(' + ')).join('   /   ')+(ok?'. Две записи. Часы отдельно.':'. Объедините только правки цены и оставьте часы последними.'),ok)
 },nav,'primary')
 say('Передвигайте строки стрелками. Выберите действие для каждой.')
}else if(key==='4.2'||key==='4.3'){
 let price=key==='4.2'?520:650,server=key==='4.2'?650:520,seen=650,anton=650
 function paint(){cards([[key==='4.3'?'Касса':'Вы',price],['Сервер',server],['Антон',anton]]);scene.replaceChildren();el(scene,'pre','У Антона · origin/main  '+seen+' ₽')}
 paint()
 if(key==='4.2')btn('Вы · push',()=>{server=price;paint();say('Антон ещё не запрашивал обновление.')})
 btn('Антон · fetch',()=>{seen=server;paint();say('У Антона обновилась отметка origin/main. Теперь сравните с его меню.')})
 btn('Антон · merge origin/main',()=>{anton=seen;paint();say(anton===520?'На кухне получили скидку.':server===520?'У Антона пока старая отметка.':'Скидка ещё у вас.',anton===520)})
 btn('Сначала',()=>location.reload())
 say(key==='4.2'?'Доставьте цену 520 ₽ от вас до Антона.':'Скидка уже на сервере. Обновите меню Антона.')
}else if(key==='5.2'||key==='3.2'){
 let start=[[32,62,'A'],[148,62,'B'],[148,18,'C']]
 const diverge=()=>graph(start,'M32 62H148 M32 62Q60 18 148 18')
 diverge()
 if(key==='3.2')btn('Без новой правки B',()=>{graph([[32,62,'A'],[148,62,'C']],'M32 62H148');say('main переходит с A на C. Нового коммита нет.')})
 btn('merge',()=>{graph([...start,[277,62,'M']],'M32 62H277 M32 62Q60 18 148 18Q220 18 277 62');say('У M два родителя. B и C остались в истории.')})
 if(key==='5.2')btn('rebase',()=>{graph([[32,62,'A'],[148,62,'B'],[277,62,'C′']],'M32 62H277');say('Ветка коллеги заканчивается на B. Ваша правка записана поверх B как C′.')})
 btn('Исходная история',()=>{diverge();say('Ветки разошлись после A.')})
 say('B меняет телефон, C меняет часы. Посмотрите, как собрать обе правки.')
}else if(key==='6.3'){
 let lo=1,hi=8,skip=new Set()
 const paint=()=>{nav.replaceChildren();cards([['Годная',lo],['С ошибкой',hi]])
 let available=[]
 for(let i=lo+1;i<hi;i++)if(!skip.has(i))available.push(i)
 for(let i of available)btn('№ '+i,()=>{if(i===4)skip.add(i);else if(i<5)lo=i;else hi=i;paint();if(nav.children.length>1)say(i===4?'Сборка 4 не запускается. Её пришлось пропустить.':'В сборке '+i+' доставка '+(i<5?150:1500)+' ₽.')})
 btn('Сначала',()=>location.reload())
 if(!available.length)say('Виновата сборка 4 или 5. Чтобы выбрать одну, понадобится запустить четвёртую.',true)
 }
 paint();say('Проверьте любую сборку между границами.')
}else if(key==='7.5'){
 const inps=['Чай 90','2 пиццы','Чай 0','скоро','   ']
 const test=re=>{scene.replaceChildren();el(scene,'pre',inps.map(t=>(re.test(t)?'✓  ':'×  ')+(t.trim()||'Пробелы')).join('\n'))}
 btn('Есть текст',()=>test(/\S/));btn('Есть цифра',()=>test(/\d/));btn('Цена в конце',()=>test(/\s[1-9]\d*$/))
 test(/\S/);say('Цена должна быть целой, без ведущих нулей и больше нуля.')
}else{
 let [title, ...entries]=cases[key]
 let seen=new Set()
 for(let [label,detail,why] of entries)btn(label,e=>{
 nav.querySelectorAll('button').forEach(b=>b.className='');e.target.className='active'
 seen.add(label);scene.replaceChildren();el(scene,'pre',detail)
 cards([[title,seen.size+' / '+entries.length,true]])
 say(why)
 })
 nav.firstChild.click()
}
