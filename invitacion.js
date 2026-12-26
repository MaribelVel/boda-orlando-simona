
const $=s=>document.querySelector(s),audio=$('audio'),nameGuest=new URLSearchParams(location.search).get('invitado')||"";
if(nameGuest)$('#guest').textContent='Para '+nameGuest;
function tick(){let t=Math.max(0,Math.ceil((Date.parse('2027-01-15T15:00:00-04:00')-Date.now())/1000));if(!t){$('#title').textContent='Orlando y Simona · 15.01.2027';$('#clock').hidden=true;$('#clock').innerHTML='';return}
$('#clock').innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((v,i)=>'<span><strong>'+String(v).padStart(2,'0')+'</strong>'+['días','horas','minutos','segundos'][i]+'</span>').join('')}
tick();setInterval(tick,1000);
function startAudio(){if(audio.paused)audio.play().catch(()=>{});}
const actions=['click','touchend','keydown'];
for(const action of actions)document.addEventListener(action,startAudio,true);
audio.addEventListener('playing',()=>{for(const action of actions)document.removeEventListener(action,startAudio,true)},{once:true});
startAudio();
let opening=false;
const autoOpen=setTimeout(()=>enter(),3000);
function enter(){if(opening)return;opening=true;clearTimeout(autoOpen);$('#cover').classList.add('open');setTimeout(()=>{$('#cover').hidden=true;$('#cover').style.display='none';$('main').hidden=false;scrollTo(0,0)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:750)}
