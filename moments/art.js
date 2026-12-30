const id=location.hash.slice(1)||new URLSearchParams(location.search).get('scene')
const ink='#27283f',red='#e9471d',gold='#ffc45d',mint='#beefda',green='#107858',cream='#fff1de',blue='#e5edff',sky='#4766cf',lav='#eeeaff',purple='#7252c4',white='#fff'
const g=(c,d,s)=>'<g class="'+c+'" style="--d:'+d+'s">'+s+'</g>'
const box=(x,y,w,h,f,r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
const dot=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const path=(d,f,w=3,a='')=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" pathLength="1" '+a+'/>'
const t=(x,y,v,c=ink,size=15)=>'<text x="'+x+'" y="'+y+'" style="fill:'+c+';font-size:'+size+'px">'+v+'</text>'
const pane=(x,y,w,v,f=cream,c=ink)=>box(x-w/2,y-16,w,32,f,12)+t(x,y+5,v,c)
const tick=(x,y)=>dot(x,y,11,green)+path('M'+(x-5)+' '+y+'l4 4 7 -8',white,2.6)
const wire=(d,c=purple,delay=0)=>g('draw',delay,path(d,c,4))
const bill=(x,y,s)=>box(x,y,116,70,cream,5)+t(x+58,y+23,s)+path('M'+(x+14)+' '+(y+35)+'h88m-88 12h58','#edbe8e',4)
const file=(x,y,v,c)=>box(x-48,y-25,96,54,c,9)+t(x,y+7,v)
const row=(s,y,c)=>pane(230,y,180,s,c)
const pin=(x,y,c,d)=>g('in',d,dot(x,y,11,c)+dot(x,y,4,white))
const graph=(y,c)=>wire('M57 '+y+'H392',c)+[57,165,280,392].map((x,i)=>pin(x,y,c,.34*i)).join('')
let h=150,s=''
switch(id){
case 'intro':
s=wire('M65 52Q110 133 220 75T390 49',purple)+pin(65,52,red,0)+pin(220,75,green,.65)+g('fly',1.1,path('M363 52l54 -30 -17 52 -13 -18 -24 -4Z',sky,4)+path('M387 56l30 -34',sky))+t(64,27,'Stepik')+t(218,119,'Ветка');break
case 'linux':
s=[0,1,2].map((i)=>g('rise',.18*i,pane(76,26+49*i,130,['Антон','Катя','Вы'][i],[blue,lav,cream][i]))+wire('M146 '+(26+49*i)+' C230 '+(26+49*i)+' 208 75 302 75',[sky,purple,red][i],i*.2)).join('')+g('in',1,box(294,42,148,66,ink)+t(368,71,'Общая',white)+t(368,91,'история',gold));break
case 'version':
s=box(19,17,422,116,ink,17)+[red,gold,mint].map((c,i)=>dot(41+18*i,36,5,c)).join('')+t(202,41,'Терминал','#cccbe2',13)+g('rise',.15,t(123,73,'$ git --version',white,18))+g('rise',.85,t(145,110,'git version 2.45.1',mint,18))+g('roll',1.1,tick(389,93));break
case 'init':
s=box(32,12,129,48,gold)+box(32,39,392,94,'#ffe4a0',16)+t(91,32,'pizza')+g('rise',.55,file(136,82,'.git',lav))+g('rise',1.3,file(308,82,'menu.txt',white));break
case 'ignore':
s=box(30,12,400,126,lav)+t(126,41,'На диске')+t(329,41,'Индекс')+file(126,83,'old.log',white)+file(329,83,'old.log',white)+g('draw',.7,path('M292 94l76 -23',red,4))+g('in',1.5,tick(176,57));break
case 'restore':
s=pane(89,35,136,'Индекс',lav)+pane(367,35,142,'Файл',cream)+t(89,100,'650 ₽',purple,26)+t(367,100,'700 ₽',red,26)+wire('M155 89H288l-10 -9m10 9 -10 9',green)+g('fly',.93,box(309,62,118,55,mint)+t(367,100,'650 ₽',green,26));break
case 'morning':
s=g('roll',0,dot(92,75,59,ink)+dot(92,75,52,white)+path('M92 41V75l21 11',red,5)+dot(92,75,5,ink))+[0,1,2].map(i=>g('rise',.35+i*.27,pane(296,32+i*43,246,['Цена для гостей','Черновик Кати','Личная заметка'][i],[cream,lav,blue][i]))).join('');break
case 'stash':
s=t(120,26,'stash push')+t(343,26,'stash push -u')+box(26,101,186,39,ink)+box(249,101,186,39,ink)+t(119,127,'Изменения',white)+g('in',1, t(343,127,'Изменения',white))+g('rise',0,pane(119,61,154,'Новый файл',cream))+g('rise',.7,pane(343,82,154,'Новый файл',gold));break
case 'ssh':
s=box(22,16,180,118,cream,19)+box(257,16,180,118,blue,19)+t(112,119,'Ваш компьютер')+t(347,119,'GitHub')+path('M91 63V51a21 21 0 0 1 42 0V63',ink,7)+box(78,57,68,38,gold)+dot(112,74,6,ink)+g('fly',.3,dot(315,63,19,sky)+dot(315,63,8,blue)+path('M330 63H392m-10 0v12m-14 -12v9',sky,8))+g('rise',1.3,t(347,37,'Открытый ключ',sky,14));break
case 'clone':
s=row('origin',28,lav)+wire('M230 45V62H106V93',red)+wire('M230 45V62H353V93',sky,.28)+g('in',.65,pane(106,111,165,'pizza',cream))+g('in',1.14,pane(353,111,165,'pizza-anton',blue));break
case 'pull':
s=graph(81,sky)+t(390,43,'origin/main')+g('fly',1.1,pane(390,121,104,'main',cream));break
case 'reject':
s=wire('M45 77H132C207 77 180 32 258 32H378',sky)+wire('M132 77C193 77 187 117 258 117H378',red,.35)+pin(132,77,ink,0)+pin(378,32,sky,.7)+pin(378,117,red,.9)+t(289,21,'Адрес')+t(285,104,'Чай')+g('roll',1.4,dot(415,75,19,red)+path('M405 75h20',white,5));break
case 'entrance':
s=bill(22,41,'Садовая, 17А')+wire('M151 78H227V32H339V71',red)+g('rise',.85,box(309,61,60,72,ink)+dot(356,98,4,gold))+g('in',1.2,t(223,109,'Вход со двора'));break
case 'histories':
s=t(70,45,'merge')+t(70,122,'rebase')+wire('M125 42H425',red)+wire('M182 42C218 42 212 14 276 14S316 42 365 42',purple,.18)+wire('M125 117H425',sky,.55)+[141,182,365,425].map((x,i)=>pin(x,42,red,i*.27)+pin(x,117,i>1?purple:sky,.5+i*.27)).join('')+pin(276,14,purple,.48);break
case 'pick':
s=wire('M43 33H410',purple)+wire('M43 116H410',red)+pin(55,33,purple,0)+pin(55,116,red,0)+pane(181,33,129,'phone.txt',lav)+pane(357,33,104,'area.txt',lav)+wire('M181 53v37l-8 -8m8 8 8 -8',purple,.3)+g('in',1.06,pane(181,116,129,'phone.txt',cream));break
case 'kitchen':
s=[['Чай',cream],['Цена',lav],['Адрес',blue]].map(([v,c],i)=>g('rise',.37*i,box(17+148*i,25,130,103,c)+dot(82+148*i,27,5,ink)+t(82+148*i,70,v,ink,21)+path('M'+(45+148*i)+' 94h74',white,5))).join('');break
case 'reset':
s=['Файл','Индекс','HEAD'].map((v,i)=>t(82+i*148,39,v)+pane(82+i*148,86,136,i===2?'Исходная':'Черновик',i===2?blue:cream)).join('')+g('in',1,box(159,64,142,45,blue)+t(230,91,'Исходная',sky));break
case 'night':
s=box(22,10,416,129,ink,20)+dot(84,66,33,gold)+dot(97,54,31,ink)+wire('M150 96H396',purple)+pin(167,96,purple,.18)+pin(270,96,red,.6)+pin(395,96,purple,1)+g('rise',1.2,pane(270,47,134,'rescue · 480',cream));break
case 'bisect':
s=wire('M34 71H426',ink)+Array.from({length:8},(_,i)=>pin(34+i*56,71,i<5?green:red,.15*i)+t(34+i*56,117,i+1)).join('')+g('scan',0,path('M335 92l22 23',ink,6)+'<circle cx="314" cy="71" r="27" stroke="#29293d" stroke-width="5" fill="none"/>')+g('in',1.9,t(314,26,'1500',red,18));break
case 'tags':
s=t(64,26,'У вас')+t(393,26,'desk')+wire('M104 58H348',sky)+wire('M104 109H348',purple,1)+pane(66,58,98,'main',blue)+pane(66,109,98,'v1.1.0',lav)+g('fly',.55,pane(392,58,98,'main',blue))+g('fly',1.6,pane(392,109,98,'v1.1.0',lav));break
case 'guard':
s=bill(21,42,'650 ₽')+t(79,26,'Файл')+t(228,26,'Индекс')+box(171,42,116,70,lav)+t(228,82,'Пусто',purple)+wire('M291 75H368',red)+g('stamp',0,dot(394,75,32,red)+path('M383 64l22 22m0 -22 -22 22',white,6));break
case 'release':
s=graph(85,red)+g('rise',1.3,pane(162,43,109,'Проверка',mint))+g('in',1.6,tick(230,43))+g('roll',2,pane(362,43,119,'v1.1.0',cream))+t(165,126,'main')+t(385,126,'origin');break
case 'note':
s=box(86,18,288,117,lav,18)+path('M90 34l140 75L370 34',white,7)+g('rise',.4,box(130,5,200,85,cream)+t(230,34,'Садовая · Речная')+path('M156 51h148m-148 17h102',gold,6))+g('in',1.1,tick(337,100));break
case 'receipt':
h=207
s=box(11,14,213,26,ink,13)+box(23,24,188,8,'#0f1120',4)+dot(217,27,3,'#70edb2')+'<clipPath id="slot"><rect x="20" y="28" width="200" height="177"/></clipPath><g clip-path="url(#slot)">'+g('print',0,box(32,29,170,160,'#fff4df',4)+t(117,54,'Садовая, 17А')+t(117,83,'Пепперони   520 ₽')+t(117,107,'Чай     90 ₽')+path('M45 121H189','#d5b881',2,'stroke-dasharray="3 5"')+t(117,151,'610 ₽',ink,24)+path('M84 171h66',ink,4))+'</g>'+g('stamp',0,tick(183,155))+box(250,60,192,122,'#ffe5b9',12)+box(265,83,162,85,ink)+box(275,90,142,68,'#444360')+g('shut',0,box(265,83,162,85,'#f9b565')+[1,2,3,4,5].map(i=>path('M267 '+(86+13*i)+'h158','#df9240',2)).join(''))+box(242,46,208,30,red,9)+[0,1,2,3,4,5,6].map(i=>box(255+i*29,46,13,30,cream,2)).join('')+g('roll',2.7,pane(346,125,120,'Открыто',mint,green))+path('M243 182H449','#dac9bd',4)
}
document.querySelector('main').innerHTML='<svg viewBox="0 0 460 '+h+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>'
if('IntersectionObserver' in window){
const svg=document.querySelector('svg')
const motions=svg.getAnimations({subtree:true})
motions.forEach(m=>m.pause())
const observer=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){motions.forEach(m=>m.play());observer.disconnect()}
},{threshold:.2})
observer.observe(svg)
}
