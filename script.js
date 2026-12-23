{
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const play=v=>v.play().catch(()=>{});

/* drag: props stay where they are dropped, inside the page */
function drag(node,{move,drop}={}){let on=false,sx,sy,x=0,y=0,far=0;
  const set=(a,b)=>{x=a;y=b;node.style.setProperty('--x',a+'px');node.style.setProperty('--y',b+'px')};
  node.addEventListener('pointerdown',e=>{on=true;far=0;sx=e.clientX-x;sy=e.clientY-y;node.setPointerCapture(e.pointerId);node.classList.remove('back');node.classList.add('held');e.preventDefault()});
  node.addEventListener('pointermove',e=>{if(!on)return;const a=e.clientX-sx,b=e.clientY-sy;far+=Math.abs(a-x)+Math.abs(b-y);set(a,b);move&&move()});
  const end=()=>{if(!on)return;on=false;node.classList.remove('held');drop&&drop(far)};
  node.addEventListener('pointerup',end);node.addEventListener('pointercancel',end);
  return {set,get pos(){return[x,y]}}}
document.querySelectorAll('.prop').forEach(p=>drag(p));

/* no A in the name: the balloon always gets thrown out */
const word=$('word'),A=$('letterA'),line=$('heroLine');let tries=0,wait;
[...word.querySelectorAll('path')].forEach((b,i)=>b.style.setProperty('--i',i));
const SAY=['Nice try. We left the A out on purpose.','Still no A. You noticed us though, didn’t you?','That’s how you stand out.'];
const over=()=>{const a=A.getBoundingClientRect(),w=word.querySelector('.lt').getBoundingClientRect(),x=a.left+a.width/2,y=a.top+a.height/2;return x>w.left-20&&x<w.right+20&&y>w.top-30&&y<w.bottom+30};
const D=drag(A,{move(){word.classList.toggle('near',over())},drop(far){word.classList.remove('near');if(over()||far<6)refuse();else home()}});
function refuse(){word.classList.remove('kick');void word.getBoundingClientRect();word.classList.add('kick');A.classList.add('out');line.textContent=SAY[tries++%SAY.length];clearTimeout(wait);wait=setTimeout(home,calm?0:620)}
function home(){A.classList.remove('out');A.classList.add('back');D.set(0,0)}
A.addEventListener('click',e=>{if(e.detail===0)refuse()});

/* television */
const tv=$('tv'),screen=$('screen'),tvV=$('tvVideo'),noise=$('noise'),nx=noise.getContext('2d'),osd=$('osd');
let ch=0,tvSeen=false;
function snow(){const d=nx.createImageData(160,110);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}nx.putImageData(d,0,0)}
function tune(n){ch=(n+CHANNELS.length)%CHANNELS.length;osd.textContent=`CH ${ch+1}  ${CHANNELS[ch].name}`;screen.classList.add('zap');tvV.src=CHANNELS[ch].src;if(tvSeen)play(tvV);
  let k=0;const t=setInterval(()=>{snow();if(++k>9){clearInterval(t);screen.classList.remove('zap')}},45)}
$('chNext').onclick=()=>tune(ch+1);$('chPrev').onclick=()=>tune(ch-1);
$('tvSound').onclick=e=>{tvV.muted=!tvV.muted;e.target.textContent=tvV.muted?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',String(!tvV.muted))};
new IntersectionObserver(([e])=>{tvSeen=e.isIntersecting;if(tvSeen){if(!tvV.src)tune(0);else play(tvV)}else tvV.pause()},{threshold:.15}).observe(screen);

/* statement */
const big=$('big');const words=big.textContent.split(' ').map(w=>el('span','',w));big.replaceChildren(...words.flatMap(w=>[w,w.textContent==='business.'?el('br'):' ']));
const sticks=[...document.querySelectorAll('.stick')];

/* work */
const tabs=$('tabs'),deck=$('deck');let client=0,at=0,cards=[];
CLIENTS.forEach((c,i)=>{const b=el('button','',c.tab);b.type='button';b.id='tab'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel');b.style.cssText=`--c:${c.color};--k:${c.ink}`;b.onclick=()=>open(i);tabs.append(b)});
tabs.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(!s)return;open((client+s+CLIENTS.length)%CLIENTS.length);tabs.children[client].focus()});
function open(i){client=i;at=0;const c=CLIENTS[i];[...tabs.children].forEach((b,k)=>{b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1});$('panel').setAttribute('aria-labelledby','tab'+i);
  $('cName').textContent=c.name;$('cText').textContent=c.text;
  cards=c.films.map((f,k)=>{const b=el('button',f.wide?'card wide':'card');b.type='button';const im=el('img');im.src=`media/t/${f.id}.jpg`;im.alt='';im.loading='lazy';const s=el('span','',f.title);s.append(el('small','',f.note));b.append(im);if(f.wide){const g=im.cloneNode();g.className='full';b.append(g)}b.append(s);b.onclick=()=>{if(swiped)return;k===at?watch(f):go(k)};return b});
  deck.replaceChildren(...cards);go(0)}
let deckSeen=false,swiped=false;
function go(k){at=(k+cards.length)%cards.length;const f=CLIENTS[client].films[at];
  cards.forEach((c,i)=>{const n=cards.length;let o=i-at;if(n>2){if(o>n/2)o-=n;if(o<-n/2)o+=n;if(n===4&&o===2)o=-2}const d=Math.abs(o);c.style.setProperty('--o',o);c.style.setProperty('--d',Math.min(d,3));c.classList.toggle('far',d>2);c.tabIndex=d>2?-1:0;c.querySelector('video')?.remove();c.setAttribute('aria-label',(o?'Show ':'Play ')+CLIENTS[client].films[i].title)});
  $('count').textContent=`${at+1} of ${cards.length}`;if(deckSeen&&!calm){const v=el('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=`media/p/${f.id}.mp4`;cards[at].querySelector('span').before(v);play(v)}}
$('next').onclick=()=>go(at+1);$('prev').onclick=()=>go(at-1);
let px=null;deck.addEventListener('pointerdown',e=>{px=e.clientX;swiped=false});addEventListener('pointerup',e=>{if(px===null)return;const d=e.clientX-px;px=null;if(Math.abs(d)>45){swiped=true;go(at+(d<0?1:-1));setTimeout(()=>swiped=false,50)}});
new IntersectionObserver(([e])=>{if(e.isIntersecting!==deckSeen){deckSeen=e.isIntersecting;go(at)}},{threshold:.2}).observe(deck);
open(0);

/* player */
const dlg=$('player'),film=$('film');
function watch(f){tvV.pause();film.src=`media/v/${f.id}.mp4`;film.poster=`media/t/${f.id}.jpg`;$('filmTitle').textContent=`${f.title}, ${CLIENTS[client].name}`;dlg.showModal();play(film)}
$('close').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{film.pause();film.removeAttribute('src');film.load()});

/* services */
const seen=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!calm)play(v)}else v.pause()}),{threshold:.2});
SERVICES.forEach(s=>{const a=el('article','svc');a.style.cssText=`--c:${s.color};--k:${s.ink};--t:${s.tilt}deg`;const v=el('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';v.poster=`media/t/${s.clip}.jpg`;v.dataset.src=`media/p/${s.clip}.mp4`;const q=el('button','ask','Ask for this');q.type='button';q.setAttribute('aria-label','Ask for '+s.name);q.onclick=()=>begin(s.name);a.append(v,el('h3','',s.name),el('p','',s.text),q);$('cards').append(a);seen.observe(v)});

/* start a project */
const st=$('start'),msg=$('msg'),MAIL='stndoutmedia@gmail.com';let need='';
const ask1=n=>n?`I’d like help with ${n.toLowerCase().replace('ai ','AI ')}.`:'I’d like to start a project.';
const fresh=n=>`Hi Stndout Media,\n\n${ask1(n)}\n\nMy name:\nMy phone number:\nMy business:\nWhat I need:\nWhen I need it:\n\nThank you!`;
SERVICES.forEach(s=>{const l=el('label'),i=el('input');i.type='radio';i.name='need';i.value=s.name;i.onchange=()=>choose(s.name);l.append(i,el('span','',s.name));$('picks').append(l)});
/* phones have a mail app; on computers a mailto link often does nothing, so open Gmail there */
const phone=matchMedia('(pointer:coarse)').matches,tab=(a,on)=>{if(on){a.target='_blank';a.rel='noopener'}else a.removeAttribute('target')};
const mailApp=(s,t)=>`mailto:${MAIL}?subject=${s}&body=${t}`,gmail=(s,t)=>`https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${s}&body=${t}`;
function links(){const t=encodeURIComponent(msg.value.replace(/\r?\n/g,'\r\n')),s=encodeURIComponent('New project'+(need?': '+need:''));
  $('byMail').href=(phone?mailApp:gmail)(s,t);tab($('byMail'),!phone);$('byOther').href=(phone?gmail:mailApp)(s,t);tab($('byOther'),phone);$('byOther').textContent=phone?'Email with Gmail on the web':'Email with your mail app instead';
  $('byWa').href=`https://wa.me/919492876380?text=${encodeURIComponent(msg.value)}`}
if(!phone)document.querySelectorAll('.mail').forEach(a=>{a.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}`;tab(a,true)});
function choose(n){const old=ask1(need);need=n;msg.value=msg.value.includes(old)?msg.value.replace(old,ask1(n)):msg.value;links()}
function begin(n=''){if(!msg.value)msg.value=fresh('');choose(n||need);document.querySelectorAll('[name=need]').forEach(i=>i.checked=i.value===need);tvV.pause();st.showModal()}
msg.addEventListener('input',links);$('goStart').onclick=()=>begin();$('startX').onclick=()=>st.close();st.addEventListener('click',e=>{if(e.target===st)st.close()});
if(phone)document.querySelectorAll('a[href*="instagram.com/m/"]').forEach(a=>a.href='https://ig.me/m/stndout_media');
$('byInsta').addEventListener('click',()=>{const ok=()=>$('note').textContent='Message copied. Paste it in our Instagram chat.',no=()=>{msg.select();$('note').textContent='Copy your message above, then paste it in our Instagram chat.'};navigator.clipboard?navigator.clipboard.writeText(msg.value).then(ok,no):no()});

/* timeline */
const tl=$('timeline'),clips=STEPS.map(s=>{const d=el('div','clip');d.style.cssText=`--l:${s.at}%;--w:${s.len}%;--c:${s.color};--k:${s.ink}`;d.append(el('b','',s.name),el('p','',s.text));tl.append(d);return d});

/* scroll */
const nav=$('nav');let last=0,busy=false;
function frame(){busy=false;const h=innerHeight,y=scrollY;
  nav.classList.toggle('solid',y>40);if(Math.abs(y-last)>4){nav.classList.toggle('hide',y>last&&y>h*.6);last=y}
  const r=$('reel').getBoundingClientRect(),p=calm?1:clamp((h*.7-r.top)/(h*1.25),0,1),q=1-(1-p)**3;tv.style.setProperty('--s',.55+.45*q);tv.style.setProperty('--r',-8*(1-q)+'deg');
  const b=big.getBoundingClientRect(),w=calm?1:clamp((h*.78-b.top)/(b.height*.75+h*.18),0,1);words.forEach((s,i)=>s.classList.toggle('on',w*words.length>i+.3));sticks.forEach((s,i)=>s.classList.toggle('on',w>[.25,.55,.85][i]));
  const t=tl.getBoundingClientRect(),z=calm?1:clamp((h*.8-t.top)/(t.height+h*.25),0,1);$('head').style.setProperty('--p',z*100+'%');clips.forEach((c,i)=>c.classList.toggle('on',z*100>=STEPS[i].at))}
const ask4=()=>{if(!busy){busy=true;requestAnimationFrame(frame)}};addEventListener('scroll',ask4,{passive:true});addEventListener('resize',ask4);frame();
}
