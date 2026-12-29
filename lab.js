const $=s=>document.querySelector(s),view=$('#view'),bar=$('#buttons'),msg=$('#message')
let mode=location.hash.slice(1),i=0
document.body.dataset.scene=mode
function button(label,fn,cls=''){let b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;return b}
function paint(html,text){
 view.innerHTML=html;msg.textContent=text;bar.replaceChildren();view.classList.remove('fresh');void view.offsetHeight;view.classList.add('fresh')
}
function options(items){items.forEach((name,j)=>bar.append(button(name,()=>{i=j;render()},j===i?'on':'')))}
const card=(a,b,c='')=>'<section class="'+c+'"><small>'+a+'</small><strong>'+b+'</strong></section>'
const row=(...v)=>v.join('<em>→</em>')
function sequence(labels,frames){paint(...frames[i]);options(labels)}
function graph(points,edges){
 return '<svg viewBox="0 0 530 148" aria-label="История слева направо"><defs><linearGradient id="g" x2=".3" y2="1"><stop stop-color="#ffbc81"/><stop offset="1" stop-color="#f05123"/></linearGradient></defs>'+edges.map(([a,b])=>{
 let [x,y]=points[a],[u,v]=points[b],h=(x+u)/2
 return '<path class="draw" pathLength="1" d="M'+x+' '+y+' C'+h+' '+y+' '+h+' '+v+' '+u+' '+v+'" stroke="'+(v>75?'#7162c9':'#fd7b41')+'" stroke-width="7" fill="none"/>'}).join('')+points.map(([x,y,n,t])=>'<g transform="translate('+x+' '+y+')"><circle r="21" fill="'+(y>75?'#6757bd':'url(#g)')+'"/><text fill="white" text-anchor="middle" font-weight="700" font-size="21" y="7">'+n+'</text><text text-anchor="middle" y="'+(y>75?42:-29)+'" font-size="18" font-weight="600" fill="#403958">'+(t||'')+'</text></g>').join('')+'</svg>'
}
const A=[50,50,'A'],B=[180,50,'B'],C=[320,50,'C','main'],D=[310,101,'D','menu']
const fork=graph([A,B,C,D],[[0,1],[1,2],[1,3]])
const cookbook=[
 ['Что изменилось в файле?','git diff','Правки, которые пока не попали в индекс.'],
 ['Что войдёт в коммит?','git diff --staged','Сравните индекс с последним коммитом.'],
 ['Где я сейчас?','git status','Текущая ветка и состояние файлов.'],
 ['Убрать файл из индекса','git restore --staged menu.txt','В рабочем файле правки сохранятся.'],
 ['Где мои коммиты?','git log --oneline --all --graph','Видим историю всех локально доступных ссылок.'],
 ['Новая ветка','git switch -c weekend','Создать ветку от текущего коммита и перейти в неё.'],
 ['Забрать ссылки с сервера','git fetch origin','Рабочие файлы останутся на месте.'],
 ['Перенести правку','git cherry-pick abc1234','Вместо abc1234 подставьте хеш нужного коммита.'],
 ['Выйти из конфликта merge','git merge --abort','Попытаться вернуться к состоянию перед слиянием.'],
 ['Найти прошлое положение HEAD','git reflog','История перемещений в этой локальной копии.']]
function render(){
 switch(mode){
 case 'time':{
 const r=[['Понедельник','550','Добавили пиццу'],['Среда','600','Сменили поставщика'],['Пятница','650','Обновили цену']]
 paint(card(r[i][0],r[i][1]+' ₽')+'<em>🍕</em>'+card('menu.txt',r[i][2]),'Версия '+(i+1)+' из 3. Остальные версии по-прежнему доступны.');options(r.map(x=>x[0]));break}
 case 'index':
 sequence(['Изменить','git add','Изменить ещё','git commit'],[[650,600,600,'Пока поменялся только файл.'],[650,650,600,'В индекс попала копия с ценой 650 ₽.'],[700,650,600,'В файле уже 700 ₽. Какую цену запомнит Git?'],[700,650,650,'В коммите 650 ₽. Новая правка осталась в файле.']].map(([x,y,z,t])=>[row(card('Файл',x+' ₽'),card('Индекс',y+' ₽'),card('Коммит',z+' ₽')),t]));break
 case 'diff':
 sequence(['git diff','git diff --staged','git diff HEAD'],[[650,700,'Индекс и рабочий файл'],[600,650,'Последний коммит и индекс'],[600,700,'Последний коммит и рабочий файл']].map(([a,b,m])=>['<pre>  Пепперони\n<s>− '+a+' ₽</s>\n<ins>+ '+b+' ₽</ins></pre>',m]));break
 case 'ignore':
 paint('<pre>menu.txt\n'+(i?'':'draft.log\n')+'README.md</pre>',i?'draft.log остался на диске. Git пропустил новый файл.':'Три новых файла в git status.');options(['Без правил','Добавить *.log']);break
 case 'stash':
 sequence(['Правки','git stash push','git stash pop'],[[row(card('Файл','700 ₽'),card('Коммит','650 ₽')),'Вы ещё не закончили менять цены.'],[row(card('Файл','650 ₽'),card('В запасе','700 ₽')),'Рабочая копия чистая. Можно переключаться.'],[row(card('Файл','700 ₽'),card('В запасе','Пусто')),'Правка применилась без конфликта. Запись удалена из списка stash.']]);break
 case 'remote':
 sequence(['Старт','git fetch','git merge --ff-only origin/main'],[['A','A'],['A','B'],['B','B']].map(([x,y],j)=>[row(card('main',x),card('origin/main',y),card('Сервер','B')),['Коллега отправил B на сервер.','Ссылка на серверную ветку обновилась. Локальная main пока на A.','Теперь main тоже указывает на B.'][j]]));break
 case 'review':
 sequence(['Открыть PR','Правка','Одобрение','Слияние'],['Нашли опечатку в цене.','Автор отправил исправление в ту же ветку.','Ревьюер проверил новую версию.','Изменение попало в main.'].map((t,n)=>[row(card('Ветка',n?'650 ₽':'6500 ₽'),card(n<3?'Проверка':'Готово',['?','…','✓','✓'][n]),card('main',n<3?'600 ₽':'650 ₽')),t]));break
 case 'objects':
 sequence(['commit','tree','blob'],[[card('commit','tree 9f2… · parent 54a…'),'Коммит ссылается на дерево проекта и родительский коммит.'],[card('tree','menu.txt → blob 0ac…'),'В дереве есть имя файла и ссылка на его содержимое.'],['<pre>Пепперони\n650 ₽</pre>','Само содержимое хранится в blob. Имя файла осталось в дереве.']]);break
 case 'rebase':sequence(['Сначала','Merge','Rebase'],[[fork,'Ветки разошлись после B. Работаем в menu.'],[graph([A,B,C,[310,101,'D'],[468,101,'M','menu']],[[0,1],[1,2],[1,3],[2,4],[3,4]]),'git merge main создаёт M с двумя родителями.'],[graph([A,B,C,[462,50,'D′','menu']],[[0,1],[1,2],[2,3]]),'git rebase main заново применяет правку D поверх C. У D′ другой родитель и другой хеш.']]);break
 case 'pick':
 sequence(['До переноса','git cherry-pick D'],[[graph([A,[200,50,'B','main'],[170,101,'C'],[316,101,'D'],[462,101,'E','menu']],[[0,1],[0,2],[2,3],[3,4]]),'В D исправили цену. Остальное пока не готово.'],[graph([A,[200,50,'B'],[170,101,'C'],[316,101,'D'],[462,101,'E','menu'],[395,50,'D′','main']],[[0,1],[0,2],[2,3],[3,4],[1,5]]),'В main появилась копия правки D. Коммиты C и E остались в menu.']]);break
 case 'reset':
 sequence(['Было','reset --soft','reset --mixed','revert'],[[700,700,700,'Коммит B поднял цену с 650 до 700 ₽.'],[700,700,650,'HEAD~1. Правка осталась в индексе.'],[700,650,650,'HEAD~1. Правка осталась только в рабочем файле.'],[650,650,650,'Новый коммит отменил B. Сам B остался в истории.']].map(([x,y,z,t])=>[row(card('Файл',x+' ₽'),card('Индекс',y+' ₽'),card('Коммит',z+' ₽')),t]));break
 case 'tag':sequence(['Выпуск','Ещё коммит'],[[graph([A,[223,50,'B'],[400,50,'C','main · v1.0']],[[0,1],[1,2]]),'Пометили состояние C.'],[graph([A,B,[320,50,'C','v1.0'],[468,50,'D','main']],[[0,1],[1,2],[2,3]]),'Ветка ушла вперёд. Метка осталась на C.']]);break
 case 'recover':sequence(['До удаления','Без ветки','Восстановить'],[[fork,'Сохранили D в ветке menu.'],[graph([A,B,C,[310,101,'D','reflog']],[[0,1],[1,2],[1,3]]),'Ветки menu нет. Запись о D ещё есть в локальном reflog HEAD.'],[graph([A,B,C,[310,101,'D','rescue']],[[0,1],[1,2],[1,3]]),'Новая ветка rescue снова указывает на D.']]);break
 case 'sub':sequence(['Сначала','Вышло B','Обновить ссылку'],[['A','A'],['B','A'],['B','B']].map(([x,y],n)=>[row(card('Библиотека',x),card('Проект хранит',y)),['Оба проекта используют версию A.','Библиотека обновилась. В проекте пока зафиксирована A.','После обновления подмодуля и коммита в основном проекте он указывает на B.'][n]]));break
 case 'flow':sequence(['GitHub Flow','Git Flow','Trunk-based'],[[row(card('Ветка','menu'),card('Ревью','PR'),card('Слияние','main')),'Короткая ветка на одну задачу.'],[row(card('Функции','develop'),card('Подготовка','release'),card('Выпуск','main')),'После релиза изменения также возвращают в develop.'],[card('Общая линия','A · B · C · D · E'),'Маленькие изменения часто попадают в общую ветку.']]);break
 case 'hook':case 'ci':{
 const local=mode==='hook'
 paint(row(card('menu.txt',i?'650 ₽':'Пусто'),card(local?'pre-commit':'Проверка',i?'✓':'×',i?'done':''),card(local?'Коммит':'Результат',i?'✓':'Стоп')),local?(i?'Хук вернул 0. Проверка разрешила коммит.':'Хук вернул 1. Новый коммит не создан.'):(i?'Проверка пройдена. Деплой в этом примере не настроен.':'Коммит уже на сервере. Проверка пустого файла не прошла.'))
 options(['Пустой файл','Вернуть цену']);break}
 case 'cheat':{
 paint(card('Команда','<code>'+cookbook[i][1]+'</code>'),cookbook[i][2])
 const s=document.createElement('select');s.setAttribute('aria-label','Задача');cookbook.forEach(([t],j)=>s.add(new Option(t,j,j===i,j===i)));s.onchange=()=>{i=+s.value;render()};bar.append(s);break}
 default:paint(card('Git','Пиццерия «Ветка»'),'')
 }
}
function bisect(lo=0,hi=7){
 view.className='grid';paint('',hi-lo===1?'Первая ошибка в версии '+(hi+1)+'.':'Версия '+(lo+1)+' работает, в '+(hi+1)+' ошибка. Проверьте середину.')
 const mid=Math.floor((lo+hi)/2)
 for(let n=0;n<8;n++){
 const b=button(n+1,()=>n<5?bisect(n,hi):bisect(lo,n),n<=lo?'good':n>=hi?'bad':n===mid?'on':'')
 b.disabled=n<=lo||n>=hi;view.append(b)
 }
 if(hi-lo===1)bar.append(button('Сначала',()=>bisect()))
}
const list=[['pick','A · Суббота'],['fixup','B · ой'],['pick','C · Воскресенье']]
function stack(){
 paint('<div id="stack"></div>','')
 list.forEach(([op,label],j)=>{
  const sel=document.createElement('select')
  sel.setAttribute('aria-label',label)
  for(let t of ['pick','fixup','squash','drop'])sel.add(new Option(t,t,t===op,t===op))
  sel.onchange=()=>{list[j][0]=sel.value;count()}
  const row=el(label,j);$('#stack').append(sel,row)
 })
 function el(label,j){
  const move=button('↑',()=>{[list[j],list[j-1]]=[list[j-1],list[j]];stack()})
  move.disabled=!j;move.style.visibility=j?'visible':'hidden';move.setAttribute('aria-label','Поднять '+label)
  const s=document.createElement('span');s.append(move,' ',label);return s
 }
 function count(){
 let r=[]
 for(const [op,t] of list){
 if(op==='drop')continue
 if(op==='pick')r.push(t[0])
 else if(!r.length){msg.textContent='Для '+op+' нужен предыдущий коммит.';return}
 else r[r.length-1]+='+'+t[0]
 }
 msg.textContent=r.length?'Группы после rebase   '+r.join('  →  '):'Все три коммита исключены.'
 }
 count()
}
if(mode==='bisect')bisect();else if(mode==='stack')stack();else render()
