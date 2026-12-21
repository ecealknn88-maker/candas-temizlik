const $=s=>document.querySelector(s),d=$('dialog'),date=$('[type=date]'),nav=$('nav');
const services=[
['Ev Temizliği','Evinizin oda sayısını ve özellikle temizlenmesini istediğiniz alanları belirtebilirsiniz.'],
['İnşaat Temizliği','Tadilat sonrası temizlik için alanın büyüklüğünü ve mevcut durumunu paylaşabilirsiniz.'],
['Boş Daire Temizliği','Taşınmadan önce dairenizin oda sayısını ve büyüklüğünü iletebilirsiniz.'],
['Ofis ve İşyeri Temizliği','Çalışma alanınızın büyüklüğünü ve size uygun saatleri paylaşabilirsiniz.'],
['Düzenli Temizlik','Haftada bir veya iki haftada bir temizlik istediğinizi belirtebilirsiniz.']];
const descriptions=['Mutfak, banyo ve odalar için önceliklerinize göre temizlik.','Tadilat sonrası toz ve kalıntılar için detaylı temizlik.','Taşınma öncesi veya evi teslim etmeden önce kapsamlı temizlik.','Çalışma alanları ve ortak kullanım alanları için temizlik.'];
const town=$('#town'),note=$('#note');
for(const district of ['Düzce Merkez','Akçakoca','Kaynaşlı','Gölyaka','Cumayeri','Çilimli','Gümüşova','Yığılca']){
 town.add(new Option(district,district));
 const button=document.createElement('button');button.textContent=district;
 button.onclick=()=>book(0,district);$('.towns').append(button)
}
$('.request').onclick=()=>book(0);
const included=[
 ['Mobilyaların tozunun alınması, yerlerin süpürülüp silinmesi','Mutfak tezgâhı, ocak ve dolapların dış yüzeylerinin temizlenmesi','Banyo ve tuvaletin temizlenip dezenfekte edilmesi'],
 ['İnşaat tozunun tüm yüzeylerden alınması','Boya, alçı ve bant kalıntılarının temizlenmesi','Cam, çerçeve ve kapıların silinmesi'],
 ['Dolapların iç ve dış yüzeylerinin silinmesi','Mutfak ve banyoda derinlemesine temizlik','Cam, kapı, priz ve süpürgeliklerin temizlenmesi'],
 ['Masaların ve ortak alanların silinmesi','Zemin ve lavaboların temizlenmesi','Çöplerin toplanması'],
 ['Haftada bir veya iki haftada bir ziyaret','Toz alma, zemin, mutfak ve banyo temizliği','İsteğe bağlı ek işler (cam, fırın içi ve buzdolabı içi temizliği)']
];
services.forEach(([name],i)=>{
 const label=document.createElement('label'),box=document.createElement('input');
 box.type='checkbox';box.name='service';box.value=name;
 label.append(box,name);$('#choice').append(label);
 const card=document.createElement('article'),panel=document.createElement('div');
 card.className='service'+(i===4?' recurring':'');
 card.style.order=i*2;
 card.innerHTML=i===4?'<button class="regular"><strong>Düzenli Temizlik</strong><b>Bilgi Al →</b></button>':'<button><img src="'+i+'.webp" alt=""><strong>'+name+'</strong><small>'+descriptions[i]+'</small><b>Fiyat Al →</b></button>';
 card.firstChild.onclick=()=>book(i);
 panel.id='scope-'+i;panel.className='scope';panel.hidden=true;
 panel.innerHTML='<h3>'+name+'</h3><ul>'+included[i].map(line=>'<li>'+line+'</li>').join('')+'</ul>';
 const toggle=document.createElement('button');
 toggle.className='included';toggle.innerHTML='Neler dahil? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
 toggle.setAttribute('aria-label',name+' – Neler dahil?');
 toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-expanded','false');
 toggle.onclick=()=>{
   const opening=panel.hidden;
   card.parentElement.querySelectorAll('.service').forEach(other=>{
     if(other.offsetTop===card.offsetTop){
       const control=other.querySelector('.included');
       control.setAttribute('aria-expanded','false');
       document.getElementById(control.getAttribute('aria-controls')).hidden=true;
     }
   });
   panel.hidden=!opening;toggle.setAttribute('aria-expanded',String(opening));
   placeQuick();
 };
 card.append(toggle);$('#cards').append(card,panel);
});
const form=$('#plan'),checks=[...document.querySelectorAll('#choice input')],next=$('#next');
town.add(new Option('Diğer','Diğer'));
function update(){
 const names=checks.filter(box=>box.checked).map(box=>box.value);
 next.disabled=!names.length;
 const area=[town.value,$('#district').value.trim()].filter(Boolean).join(' / ');
 $('#summary').textContent=names.join(', ')+(town.value?' · '+town.value:'');
 const rows=['Merhaba, temizlik için fiyat ve uygunluk bilgisi alabilir miyim?',names.join(', '),area,date.value&&date.value.split('-').reverse().join('.'),$('#slot').value,$('#size').value&&$('#size').value+' m²',note.value.trim()];
 $('#send').href='https://wa.me/905344516381?text='+encodeURIComponent(rows.filter(Boolean).join('\n'))
}
function step(second){
 $('#first').hidden=second;$('#second').hidden=!second;update();d.scrollTop=0;
 if(d.open)(second?$('#prev'):checks[0]).focus({preventScroll:true})
}
function book(i,area=''){
 form.reset();if(i!=null)checks[i].checked=true;town.value=area;
 date.min=new Date().toLocaleDateString('sv-SE');step(false);d.showModal();d.scrollTop=0
}
form.oninput=form.onchange=update;form.onsubmit=e=>e.preventDefault();
next.onclick=()=>step(true);$('#prev').onclick=()=>step(false);
$('#service').onclick=()=>book(null);
$('#book').onclick=()=>book(0);
$('#close').onclick=()=>d.close();
d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
$('#send').onclick=e=>{if(!form.reportValidity())e.preventDefault();else update()};
$('.slider input').oninput=e=>$('.slider').style.setProperty('--x',e.target.value+'%');
function toggle(open){nav.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>toggle(!nav.classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)});
document.onkeydown=e=>{if(e.key=='Escape')toggle(false)};
const links=[...nav.children];function active(){let i=0;links.forEach((a,j)=>{if($(a.hash).getBoundingClientRect().top<innerHeight*.4)i=j});if(scrollY+innerHeight>=document.body.scrollHeight-3)i=links.length-1;links.forEach((a,j)=>a.classList.toggle('active',j==i))}
window.addEventListener('scroll',active,{passive:true});active();
const observer=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 45px'});document.querySelectorAll('.block').forEach(b=>observer.observe(b));
[[2,15,54],[34,8,29],[45,23,65],[51,61,32],[3,72,37],[39,77,52],[91,12,40],[94,46,70],[56,30,20],[23,84,23]].forEach(([x,y,w],i)=>{let el=document.createElement('i');el.style.cssText='left:'+x+'%;top:'+y+'%;width:min('+w+'px,'+w/7+'vw);aspect-ratio:1;animation-delay:-'+i*.8+'s';$('.bubbles').append(el)})
const quick=$('aside'),contact=$('#iletisim');
const readable=document.querySelectorAll('#cards strong,#cards small,#cards b,.included,.scope,.regular,.towns button,#sss details,.steps li,.area p,.area h2,.request,.slider,.story>div,#neden,#yolculuk .wrap');
function placeQuick(){
 const r=quick.getBoundingClientRect();
 const blocked=innerWidth<=820 && Array.from(readable).some(node=>{
   const b=node.getBoundingClientRect();
   return b.height>0 && b.bottom>r.top-5 && b.top<r.bottom+5 && b.right>r.left-5
 });
 quick.classList.toggle('hidden',blocked||contact.getBoundingClientRect().top<innerHeight);
}
window.addEventListener('scroll',placeQuick,{passive:true});
window.addEventListener('resize',placeQuick);
new ResizeObserver(placeQuick).observe(document.body);
placeQuick();
const rooms=[...document.querySelectorAll('.rooms button')];
rooms.forEach((button,i)=>button.onclick=()=>{
 rooms.forEach((item,j)=>{
 item.setAttribute('aria-pressed',String(i===j));
 $('#oda').children[j].hidden=i!==j;
 });
 placeQuick();
});
