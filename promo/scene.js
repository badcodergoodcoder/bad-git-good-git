const root=document.querySelector('main'),kind=location.hash.slice(1)||new URLSearchParams(location.search).get('scene')||'hero'
const ink='#221f34',ivory='#fff3e6',orange='#ff5725',plum='#7458d4',white='#fff',gold='#ffc645'
const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const t=(x,y,v,size,c=ink,anchor='middle',attr='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" style="fill:'+c+';font-size:'+size+'px;'+attr+'">'+v+'</text>'
const line=(d,c,w,attrs='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+attrs+'/>'
const group=(pos,s,cl='')=>'<g transform="'+pos+'"><g class="'+cl+'">'+s+'</g></g>'
const grad=(id,colors)=>'<linearGradient id="'+id+'" x2=".4" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
const defs='<defs>'+grad('glass',['#ffcc8a','#ff5a21','#ad2409'])+grad('crust',['#fff2a3','#ffbb54','#d65b19'])+grad('cheese',['#fff6a7','#ffbf42'])+grad('meat',['#ff8051','#db310e','#b52108'])+grad('mint',['#a7ee85','#13825b'])+grad('paper',['white','#ffe9d2'])+grad('tape',['#fff0ad','#ff6325','#a32211'])+'<filter id="shadow" x="-40%" y="-40%" width="200%" height="220%"><feDropShadow dx="1" dy="7" stdDeviation="6" flood-color="#18070c" flood-opacity=".25"/></filter></defs>'
function pizza(){
let s=dot(0,6,102,'#8f2d0a')+dot(0,0,103,'url(#crust)')+dot(0,0,91,'#c84512')+dot(0,0,87,'url(#cheese)')
s+=series(57,i=>group('rotate('+i*137+')',dot(0,10+(i*43)%73,1+i%5,i%2?'#ffad30':'#ffed90')))
s+=series(46,i=>group('rotate('+i*360/46+')',dot(0,96,1+i%3,i%2?'#e18636':'#ffd67a')))
s+=series(8,i=>group('rotate('+i*45+')',line('M0 0V-99','#cf6925',1.6)))
s+=series(8,i=>group('rotate('+(i*45+22.5)+') translate(0 -64)',dot(0,2,17,'#d56b22')+dot(0,0,17,'url(#meat)')+dot(4,-6,3,'#ff9160')+dot(-6,3,2,'#f9662c')))
s+=series(4,i=>group('rotate('+(i*90+28)+') translate(0 -28)',dot(0,0,14,'url(#meat)')+dot(-5,2,2,'#ff8d59')))
s+=series(5,i=>group('rotate('+(i*72+5)+') translate(-8 -51)','<path d="M0 0Q-2 -22 21 -21Q22 1 0 0" fill="url(#mint)"/>'+line('M1 -1L15 -15','#b3ee89',1)))
return s}
function hero(){
const curve='M-55 222C125 345 208 204 314 140S528 4 716 93'
return series(85,i=>dot((i*139)%660,(i*i*19)%270,i%4===0?1.5:.75,'#f8e2cc40'))+line(curve,'#642119',25)+line(curve,'url(#tape)',18)+line('M-10 248C144 318 258 120 384 75S630 323 713 197','#ffbe895e',1.5)+
group('translate(475 140) rotate(-10) scale(.93)','<g filter="url(#shadow)">'+rect(-115,-113,230,231,31,'#af370f')+rect(-115,-119,230,230,31,'url(#paper)')+rect(-105,-109,210,210,26,'#ffcf95')+'</g>'+group('translate(0 -4)',pizza(),'spin'),'floating')+
group('translate(301 55) rotate(-15)',rect(-35,-31,70,71,17,'#8b270d')+rect(-35,-36,70,70,17,'url(#glass)')+line('M-12 -16V16M-12 2Q13 2 13 -14',ivory,5)+dot(-12,-17,7,ivory)+dot(-12,16,7,ivory)+dot(13,-15,7,ivory),'swing')+
group('translate(36 47)',t(0,0,'ПИЦЦЕРИЯ  «ВЕТКА»',15,'#ffb17f','start','letter-spacing:2px')+t(0,60,'Скидка',48,ivory,'start','font-weight:800;letter-spacing:-2px')+t(0,109,'раньше срока',34,ivory,'start','font-weight:800;letter-spacing:-2px'))+
group('translate(265 213) rotate(-6)',rect(-95,-26,190,53,14,'#dec7b2')+rect(-95,-30,190,52,14,'url(#paper)')+dot(-78,-4,5,'#be8562')+t(6,3,'Меню  650 ₽',22,ink),'floating')+
group('translate(564 199) rotate(9)',rect(-69,-22,138,53,14,'#ad2b0c')+rect(-69,-27,138,53,14,orange)+t(0,7,'Чек  520 ₽',21,white),'swing')
}
function demo(sale){
let c=sale?plum:orange,b=sale?'weekend':'main'
return rect(14,15,378,181,21,ink)+[orange,gold,'#68dfb7'].map((v,i)=>dot(40+i*19,40,5.8,v)).join('')+t(36,89,'$ git switch '+b,25,ivory,'start','font-family:monospace')+line('M49 151H339','#ff8260',5)+line('M147 151C196 151 177 118 233 118H339','#ad99ff',5)+[49,147,248,339].map(x=>dot(x,151,8,'#ff8260')).join('')+dot(339,118,8,'#ad99ff')+dot(339,sale?118:151,14,white)+dot(339,sale?118:151,9,c)+
group('translate(515 106)','<g filter="url(#shadow)">'+rect(-109,-91,218,182,20,white)+'</g>'+group('translate(0 -33) scale(.46)',pizza(),'spin')+t(0,37,'Пепперони',21)+t(0,76,sale?'520 ₽':'650 ₽',35,c))
}
function shop(x,c,name,h){
return group('translate('+x+' 0)',rect(-85,79,170,87,10,'#ffdfa6')+rect(-55,40,22,43,2,c)+group('translate(-44 28)',line('M0 6q-10 -6 0 -12','#ddbd9a',6),'steam')+rect(-94,65,188,29,8,c)+series(8,i=>rect(i*23-88,66,11,26,3,ivory))+rect(29,104,44,62,5,ink)+dot(39,135,3,gold)+rect(-73,105,93,49,7,'#ffbf48')+t(-26,137,h,23)+t(6,36,name,21))}
function town(){return line('M32 166H617','#deceb9',4)+shop(137,orange,'Садовая','10:00')+'<g class="lit">'+shop(512,plum,'Речная','11:00')+'</g>'+group('translate(234 166)',dot(0,16,14,ink)+dot(0,16,7,white)+dot(63,16,14,ink)+dot(63,16,7,white)+line('M0 14h46l12 -23',orange,12)+rect(-13,-17,35,25,5,'#ffb537')+line('M27 1l8 -24 14 12 10 -2',ink,8)+dot(35,-35,11,'#ffc58b')+rect(22,-47,28,12,6,orange),'ride')}
root.className=kind
const render=body=>root.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 '+(kind==='hero'?276:210)+'">'+defs+body+'</svg>'
if(kind==='hero')render(hero())
else if(kind==='town')render(town())
else{
let sale=false
render(demo(sale))
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{
 if(document.hidden)return
 sale=!sale;render(demo(sale))
 root.querySelector('svg>g').animate([{transform:'translate(515px,111px)',opacity:.5},{transform:'translate(515px,106px)',opacity:1}],{duration:270})
},3400)}
