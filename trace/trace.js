const $=s=>document.querySelector(s),k=location.hash.slice(1)||new URLSearchParams(location.search).get('id'),rows=demos[k]
let idx=0
$('input').max=rows.length
function show(i){
 idx=i
 const [cmd,note,dir,branch,file,work,stage,head,log,out]=rows[i],old=rows[i-1]||[]
 const yaml=k==='7.5.2.0',hook=k==='7.3.1.1'&&i<9,script=k==='7.5.1.0'&&i>=1&&i<=5
 $('#line').textContent=cmd
 $('#line').className=yaml||hook||script||k==='6.3.3.0'&&i>=3&&i<=10?'script':''
 $('#cwd').textContent=yaml?'menu.yml':hook?'hooks/pre-commit':script?'check.sh':dir
 $('#branch').textContent=yaml?'GitHub Actions':branch
 $('#note').textContent=note
 $('input').value=i+1
 $('output').textContent=(i+1)+' / '+rows.length
 $('#prev').disabled=!i
 $('#next').textContent=i===rows.length-1?'Сначала':'Дальше'
 $('section').replaceChildren()
 function card(title,t,change=true){
 const el=document.createElement('article'),label=document.createElement('small')
 label.textContent=title;el.append(label,t);if(change)el.className='change'
 $('section').append(el)
 }
 if(cmd.startsWith("git init"))card("Создан репозиторий",out||dir+" · main")
 else if(yaml||hook||script){
 card(yaml?'Уровень вложенности':'Ввод файла',yaml?('Пробелов слева · '+cmd.match(/^ */)[0].length):out)
 }else if(out&&out.includes('100644 blob')){
 for(let row of out.split('\n')){let [a,b,c,d]=row.split(/\s+/);card(d,'blob '+c.slice(0,8))}
 }else if(out&&out.includes('opens:'))card('Изменение списка','+ Речная, 8 · выдача с 11')
 else if(out&&out.includes('Submodule'))card('Подмодуль assets',out.split('\n').slice(-1)[0])
 else if(out)card(cmd.startsWith('git log')?'История от новых к старым':'Результат',out.replaceAll('\t',' '))
 else if(cmd.startsWith('git branch '))card('Ещё одно имя для этой записи',cmd.split(' ').at(-1)+' · '+log.split('\n')[0])
 else if(cmd.startsWith('git push'))card('Общий репозиторий',branch+' · '+log.split('\n')[0])
 else if(cmd.startsWith('git clone'))card('Новая копия','vetka-anton · Садовая')
 else if(cmd.startsWith('git tag'))card('Метка v1.0.0',log.split('\n')[0])
 else if(cmd.startsWith('git remote'))card('origin','../vetka-hub.git')
 else if(cmd.startsWith('git fetch'))card('Новая ссылка','origin/river')
 else if(cmd.startsWith('git config'))card('core.hooksPath','hooks')
 else if(cmd.startsWith('mkdir'))card('Создана папка',cmd.split(' ').at(-1))
 else if(cmd.startsWith('cd '))card('Рабочая папка',dir==='studio'?dir:'studio/'+dir)
 else if(k==='7.4.3.0')card('Библиотека и сайт',['brand · Две Ветки','brand · новый коммит','assets · Ветка','assets · получена origin/main','assets · Две Ветки','Ссылка изменена'][i])
 else if(k==='7.1.3.0'&&i>=10&&i<=12)card('bonus.txt',['В папке','В индексе','В истории develop'][i-10])
 else if(k==='7.3.1.1')card('hooks/pre-commit',out)
 else if(k==='6.3.3.0'&&i===10)card('История','8 сборок · доставка 1500')
 else{
 card(file,work,work!==old[5]);card('Индекс',stage,stage!==old[6]);card(log?'HEAD · '+log.slice(0,7):'Коммит',head,log!==old[8])
 }
}
$('#next').onclick=()=>show((idx+1)%rows.length)
$('#prev').onclick=()=>show(Math.max(0,idx-1))
$('input').oninput=e=>show(+e.target.value-1)
show(0)
