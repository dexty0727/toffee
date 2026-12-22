'use strict';
/* Pretend games. Each one runs until it is finished or the child leaves the screen. */
BG.games='#FFA3C4';NAME.games='Games';
const GAMES=[['freeze','Freeze dance','🕺','#8344C9'],['lava','Hot lava','🌋','#E5322D'],['hide','Hide and seek','🙈','#2F8F4E'],['cafe','Puppy cafe','🍽️','#2478E5']];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const plenty=(f,n)=>`${NUM[n]} ${n===1?f[0]:f[1]}`;
const dots=(k,n)=>`<div class="bar">${Array.from({length:n},(_,i)=>`<i class="${i<=k?'on':''}"></i>`).join('')}</div>`;
/* draws a game screen and returns a check for "is it still showing?" */
function board(kind,html){view.innerHTML=`<div class="g ${kind}">${html}</div>`;const el=view.firstElementChild;return()=>el.isConnected&&!document.hidden}
async function finish(line,id){sfx.win();const next=await giveSticker(line,['games',id]);go(...next)}

SCREENS.games=id=>{
 if(id&&PLAY[id]){const g=GAMES.find(x=>x[0]===id);$('#title').textContent=g[1];PLAY[id]();return}
 view.innerHTML=`<div class="grid pick">${GAMES.map(g=>`<button data-go="games" data-arg="${g[0]}" style="background:${g[3]};color:#fff;font-size:20px"><span class="em" style="font-size:64px">${g[2]}</span>${g[1]}</button>`).join('')}</div>`+foot('<div class="bub">What shall we play?</div>');
 say(`What shall we play, ${who()}?`)};

const PLAY={
 /* dance while the music plays, then catch the puppy when it wiggles */
 async freeze(){const N=4,moves=mix(MOVES);let timer;
  const RIFF=[0,4,2,4,5,4,2,1,0,2,4,6,5,4,1,2];
  for(let k=0;k<N;k++){
   setBg(rnd(['#FFC93C','#FF9DBB','#B79BEA','#8FE0B0']));
   const on=board('dancing',`${dots(k,N)}<div class="sign" id="sign">Dance!</div><button class="floor" id="floor" aria-label="Your puppy">${PUP}</button><div class="bub" id="bub">${moves[k]}</div>`);
   let b=0;clearInterval(timer);timer=setInterval(()=>{if(!on())return clearInterval(timer);tone(SCALE[RIFF[b%16]]*(b%32>15?2:1),0,.22,'triangle',.13);if(b%2===0)tone(b%8<4?98:131,0,.16,'square',.05);if(b%4===2)tone(1900,0,.04,'square',.025);b++},210);
   say(moves[k],{mood:'dance',hold:true});await wait(4500+Math.random()*3000);clearInterval(timer);if(!on())return;
   setBg('#BFE6FF');view.firstElementChild.classList.add('ice');$('#sign').textContent='Freeze!';$('#bub').textContent='Stand still! If I wiggle, tap me!';tone(1200,0,.5,'sine',.2);
   await say(k?'Freeze!':'Freeze! Stand very still. If I wiggle, tap me!',{mood:'still'});if(!on())return;pup('');
   await wait(900+Math.random()*2200);if(!on())return;
   $('#floor').classList.add('wiggle');tone(300,0,.1);tone(420,.1,.1);tone(300,.2,.1);
   const got=await Promise.race([new Promise(r=>$('#floor').onclick=()=>r(true)),wait(5000).then(()=>false)]);if(!on())return;
   $('#floor').classList.remove('wiggle');got?sfx.ding():0;const t=got?rnd(['You caught me!','Oh no, you saw me!','You have super eyes!']):'Hee hee! I wiggled, and nobody saw!';
   $('#sign').textContent=got?'Got me!':'Hee hee!';$('#bub').textContent=t;await say(t,{mood:'happy'});if(!on())return}
  finish('What a great dancer!','freeze')},

 /* hop across by finding the right stone */
 async lava(){const N=6;setBg('#FFB45E');const kinds=mix(['colour','letter','number','shape','colour','number']);
  const COL=COLOURS.filter(c=>['yellow','green','blue','purple','pink','white'].includes(c[0]));
  const ask={colour(){const a=mix(COL).slice(0,3);return{t:`the ${a[0][0]} stone`,o:a.map(c=>({s:c[1],h:'',n:c[0]}))}},
   letter(){const a=mix(ABC).slice(0,3);return{t:`the letter ${a[0][0]}`,o:a.map(c=>({h:c[0],n:c[0]}))}},
   number(){const a=mix([1,2,3,4,5,6,7,8,9,10]).slice(0,3);return{t:`number ${NUM[a[0]]}`,o:a.map(c=>({h:c,n:NUM[c]}))}},
   shape(){const a=mix(SHAPES.filter(s=>s[0]!=='oval')).slice(0,3);return{t:`the ${a[0][0]}`,o:a.map(c=>({h:`<svg viewBox="0 0 100 100" fill="#E8336D">${c[2]}</svg>`,n:c[0]}))}}};
  for(let k=0;k<N;k++){const q=ask[kinds[k]](),good=q.o[0],o=mix(q.o),line=`Jump to ${q.t}!`;
   const on=board('lava',`${dots(k,N)}<button class="bub" id="bub">${line}</button><div class="stones">${o.map((x,i)=>`<button data-i="${i}" aria-label="${x.n}" ${x.s?`style="background:${x.s}"`:''}>${x.h}</button>`).join('')}</div>
    <svg class="waves" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M-40 40Q0 10 40 40T120 40 200 40 280 40 360 40 440 40V210H-40z" fill="#FF7A2F"/><path d="M-40 80Q0 54 40 80T120 80 200 80 280 80 360 80 440 80V210H-40z" fill="#E5322D" style="animation-direction:alternate-reverse"/><path d="M-40 130Q0 108 40 130T120 130 200 130 280 130 360 130 440 130V210H-40z" fill="#B81F2C"/></svg>
    <div class="hop" id="hop">${PUP}</div><div class="rock"></div>`);
   $('#bub').onclick=()=>say(line);say(k?line:`Oh no, the floor is hot lava! Let's hop across. ${line}`);
   const hit=await new Promise(res=>{const gone=setInterval(()=>{if(!view.contains($('#hop'))||here!=='games'){clearInterval(gone);res(null)}},300);
    $$('.stones button').forEach((b,i)=>b.onclick=()=>{if(b.classList.contains('sunk'))return;if(o[i]===good){clearInterval(gone);return res(b)}
     b.classList.add('sunk');sfx.oops();say(`Ooh, hot hot! That is ${o[i].s?o[i].n:q.t.startsWith('the letter')||q.t.startsWith('number')?o[i].n:an(o[i].n)}. ${line}`)})});
   if(!hit||!on())return;
   const h=$('#hop'),A=h.getBoundingClientRect(),B=hit.getBoundingClientRect();[392,523,784].forEach((f,i)=>tone(f,i*.09,.2,'triangle'));
   h.style.transform=`translate(${B.left+B.width/2-A.left-A.width/2}px,${B.top+B.height/2-A.bottom}px) scale(.62)`;
   await say(rnd(['Boing! Jump with me!','Boing! Good jump!','Wheee! You did it!']),{mood:'happy'});await wait(250);if(!on())return}
  finish('We hopped over all the hot lava!','lava')},

 /* count together, then look for the puppy */
 async hide(){const N=3;
  for(let k=0;k<N;k++){setBg('#B79BEA');
   let on=board('counting',`${dots(k,N)}<div class="bub" id="bub">Close your eyes and count!</div><div class="floor" style="place-items:center"><div class="count" id="count">🙈</div></div>`);
   await say(k?'Again! Close your eyes, and count with me!':`I am going to hide, ${who()}! Close your eyes, and count with me!`);if(!on())return;
   for(let i=1;i<=5;i++){$('#count').textContent=i;boing($('#count'));tone(SCALE[i-1]*2,0,.25,'triangle',.18);await Promise.all([say(NUM[i]+'!'),wait(850)]);if(!on())return}
   setBg('#B9DE7C');const n=k?6:4,s=mix(SPOTS).slice(0,n),me=Math.floor(Math.random()*n),clue=`I am hiding with ${s[me][2]}.`,opts=s.map((x,i)=>({t:x[0],ok:i===me}));
   on=board('seek',`${dots(k,N)}<button class="bub" id="bub">Where am I?</button><div class="spots ${n===6?'six':''}">${s.map((x,i)=>`<button data-i="${i}"><span class="em">${x[1]}</span>${cap(x[0])}</button>`).join('')}</div>${micBtn('Say where')}`);
   const B=$$('.spots button'),silly=mix(ANIMALS);
   say(`Ready or not, come and find me! ${clue}`);$('#bub').textContent=cap(clue);$('#bub').onclick=()=>say(clue);
   const psst=setInterval(()=>{if(!on())return clearInterval(psst);const b=B[me];b.classList.remove('psst');void b.offsetWidth;b.classList.add('psst');tone(700,0,.06);tone(900,.08,.06)},6000);
   const ok=await new Promise(res=>{const gone=setInterval(()=>{if(!B[0].isConnected){clearInterval(gone);res(false)}},300);
    const look=i=>{const b=B[i];if(opts[i].off)return;stopEars();if(i===me){clearInterval(gone);b.insertAdjacentHTML('beforeend',String(PUP));return res(true)}
     opts[i].off=true;const a=silly.pop();b.querySelector('.em').className='who';b.querySelector('.who').textContent=a[2];boing(b.firstElementChild);sfx.pop();say(`${cap(a[1])}! That is ${an(a[0])}, not me! ${clue}`)};
    B.forEach((b,i)=>b.onclick=()=>look(i));const m=$('#mic');if(m)m.onclick=async()=>{if(m.classList.contains('on'))return stopEars();micOn(m,true);const r=await listen(opts);if(!m.isConnected)return;micOn(m,false);if(r.i>=0)look(r.i);else if(r.why!=='stop')say(r.why==='dead'||r.why==='net'?'My ears are sleepy. Tap where I am!':'Say it one more time, or tap where I am!')}});
   clearInterval(psst);if(!ok||!on())return;sfx.ding();$('#bub').textContent='You found me!';await say(`You found me! I was hiding with the ${s[me][0]}!`,{mood:'happy'});await wait(300);if(!on())return}
  finish('You are the best finder!','hide')},

 /* put the right number of things on the plate */
 async cafe(){const N=4,guests=mix(GUESTS);setBg('#FFD98A');
  for(let k=0;k<N;k++){const shelf=mix(FOOD).slice(0,4),two=k>1,want=[[shelf[0],1+Math.floor(Math.random()*(two?3:4))]];if(two)want.push([shelf[1],1+Math.floor(Math.random()*3)]);
   const [who1,face]=guests[k],order=want.map(w=>plenty(w[0],w[1])).join(' and '),show=mix(shelf);
   const on=board('cafe',`${dots(k,N)}<div class="guest"><span class="em">${face}</span><button class="bub" id="bub">${who1}<b>${want.map(w=>`${w[1]} ${w[0][2]}`).join(' + ')}</b></button></div>
    <div class="table">${PUP}<div class="plate" id="plate" aria-label="Plate"></div></div><div class="shelf">${show.map((f,i)=>`<button data-i="${i}" aria-label="${f[0]}">${f[2]}</button>`).join('')}</div><button class="btn dark" id="serve">Ding! Serve it</button>`);
   const hello=()=>say(`${k||hello.done?'':'Welcome to our cafe! Tap the food to fill the plate. '}${who1} wants ${order}, please!`);await 0;hello();hello.done=true;$('#bub').onclick=hello;
   let plate=[];const draw=()=>{$('#plate').innerHTML=plate.map((f,i)=>`<button data-p="${i}" aria-label="Take back ${f[0]}">${f[2]}</button>`).join('')};
   const have=f=>plate.filter(x=>x===f).length;
   $$('.shelf button').forEach((b,i)=>b.onclick=()=>{const f=show[i];if(plate.length>=10){sfx.oops();return say('The plate is full! Tap food on the plate to take it back.')}plate.push(f);draw();boing($('#plate').lastElementChild);const n=have(f);tone(SCALE[(n-1)%8]*2,0,.2,'triangle');say(`${plenty(f,n)}!`)});
   $('#plate').onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=plate.splice(+b.dataset.p,1)[0];draw();sfx.pop();say(have(f)?`${plenty(f,have(f))} left.`:`No more ${f[1]}.`)};
   const ok=await new Promise(res=>{const root=$('#serve'),gone=setInterval(()=>{if(!root.isConnected){clearInterval(gone);res(false)}},300);
    root.onclick=()=>{tone(1568,0,.6,'sine',.25);if(!plate.length)return say(`The plate is empty! ${who1} wants ${order}.`);
     const odd=plate.find(f=>!want.some(w=>w[0]===f)),off=want.find(w=>have(w[0])!==w[1]);
     if(odd){sfx.oops();return say(`Oops! ${who1} did not ask for ${odd[1]}. Tap it to take it back.`)}
     if(off){sfx.oops();const n=have(off[0]);return say(`Almost! There ${n===1?'is':'are'} ${n?plenty(off[0],n):'no '+off[0][1]}. ${who1} wants ${NUM[off[1]]}.`)}
     clearInterval(gone);res(true)}});
   if(!ok||!on())return;sfx.ding();$('#bub').innerHTML=`${who1}<b>Yum yum!</b>`;$('#plate').innerHTML='✨';boing(view.querySelector('.guest .em'));
   await say(rnd(['Yum yum yum! Thank you!','Delicious! Munch munch munch!','Mmm, my favourite! Thank you!']),{mood:'happy'});await wait(200);if(!on())return}
  finish('You are a super chef!','cafe')}
};
/* a locked phone stops a game, so offer the games again when the child comes back */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&here==='games'&&over.hidden)go('games')});
