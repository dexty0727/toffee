'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const view=$('#view'), over=$('#over');
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const an=w=>(/^[aeiou]/.test(w)?'an ':'a ')+w;

/* ---------- saved on this phone only ---------- */
const KEY='toffee.v1';
let S={name:'',sayAs:'',voice:'',rate:.9,choices:3,rest:20,stars:0,stickers:[],stats:{},scarf:'#E8336D',mic:'',pup:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const paint=()=>{$('#starN').textContent=S.stars;document.documentElement.style.setProperty('--scarf',S.scarf)};
const star=(n=1)=>{S.stars+=n;save();paint()};
const who=()=>S.sayAs||S.name;
const PLAIN={name:'Toffee',fur:'toffee',ears:'floppy',tail:'curl',marks:'plain',wear:'scarf',look:'toon'};
const mine=()=>({...PLAIN,...S.pup});
const pal=()=>mine().name;
const named=t=>t.replaceAll('Toffee',pal());

/* ---------- icons and Toffee ---------- */
const I={
 home:'<svg viewBox="0 0 24 24"><path d="M12 3 2 12h3v8a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-8h3z"/></svg>',
 note:'<svg viewBox="0 0 24 24"><path d="M20 3 8 6v10.200A3.800 3.800 0 1 0 10.500 19.700V10l7-1.800v5.900A3.800 3.800 0 1 0 20 17.600z"/></svg>',
 ask:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7l-6 5v-5H4a2 2 0 0 1-2-2V4c0-1.100.9-2 2-2zm4 6h2.600c0-2 3-2 3 0 0 1.500-2.700 1.500-2.700 4h2.500c0-1.500 2.800-2 2.800-4.300C16.200 3.300 8 3.300 8 8zm2.700 5.200v2.300h2.700v-2.300z"/></svg>',
 mic:'<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>',
 ear:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round"/></svg>',
 pen:'<svg viewBox="0 0 24 24"><path d="M3 21l1.500-6L16 3.500a2 2 0 0 1 3 0l1.500 1.500a2 2 0 0 1 0 3L9 19.500z" fill="#FFB800" stroke="#3B1F4A" stroke-width="1.600" stroke-linejoin="round"/><path d="M3 21l1.500-6L9 19.500z" fill="#3B1F4A"/></svg>',
 ball:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FFD21F"/><path d="M2 12a10 10 0 0 1 20 0q-10-6-20 0z" fill="#fff"/><path d="M12 2l3 6-3 4-3-4z" fill="#17A398"/></svg>',
 brush:'<svg viewBox="0 0 24 24"><path d="M20.500 3.500c-1.500-1.500-8 4-10.500 7l3.500 3.500c3-2.500 8.500-9 7-10.500z" fill="#FFB800"/><path d="M9 11.500c-4 0-3.500 5-7 6 3.500 4 10.500 2.500 10.500-2.500z" fill="#E8336D"/></svg>',
 prev:'<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg>'};
/* every puppy is drawn from parts: see PARTS in data.js for the choices */
const EARS={
 floppy:'<path d="M76 46C34 38 8 92 22 142 32 168 62 156 64 122 65 98 70 74 84 56z" fill="E1"/><path d="M164 46c42-8 68 46 54 96-10 26-40 14-42-20-1-24-6-48-20-66z" fill="E2"/>',
 round:'<circle cx="64" cy="44" r="27" fill="E1"/><circle cx="64" cy="46" r="14" fill="#FFC2B8"/><circle cx="176" cy="44" r="27" fill="E2"/><circle cx="176" cy="46" r="14" fill="#FFC2B8"/>',
 fold:'<path d="M60 74C48 40 52 18 64 12 82 18 96 32 102 44z" fill="E1"/><path d="M64 12C40 16 30 34 34 54 50 52 68 38 64 12z" fill="E2"/><path d="M180 74c12-34 8-56-4-62-18 6-32 20-38 32z" fill="E1"/><path d="M176 12c24 4 34 22 30 42-16-2-34-16-30-42z" fill="E2"/>',
 curly:'<g fill="E1"><circle cx="60" cy="62" r="20"/><circle cx="44" cy="84" r="20"/><circle cx="40" cy="110" r="21"/><circle cx="50" cy="134" r="19"/></g><g fill="E2"><circle cx="180" cy="62" r="20"/><circle cx="196" cy="84" r="20"/><circle cx="200" cy="110" r="21"/><circle cx="190" cy="134" r="19"/></g>'};
const TAILS={
 curl:'<path d="M162 214C206 220 226 188 208 168 192 152 172 170 187 182" fill="none" stroke="SH" stroke-width="17" stroke-linecap="round"/>',
 fluffy:'<path d="M160 216C186 224 196 206 194 188" fill="none" stroke="SH" stroke-width="16" stroke-linecap="round"/><g fill="SH"><circle cx="196" cy="186" r="17"/><circle cx="212" cy="170" r="17"/><circle cx="198" cy="156" r="16"/></g><circle cx="205" cy="160" r="13" fill="#FFF0D6"/>',
 bobble:'<circle cx="184" cy="210" r="19" fill="SH"/><circle cx="189" cy="204" r="8" fill="#FFF0D6" opacity=".7"/>',
 long:'<path d="M162 216C196 226 214 206 216 150" fill="none" stroke="SH" stroke-width="15" stroke-linecap="round"/><path d="M216 166V150" stroke="#FFF0D6" stroke-width="15" stroke-linecap="round"/>'};
const WEAR={
 scarf:'<path d="M68 150Q120 184 172 150L176 164Q120 202 64 164z" fill="var(--scarf)"/><path d="M92 176l-14 34 20-8 12 14 4-34z" fill="var(--scarf)"/><g fill="#fff" opacity=".85"><circle cx="86" cy="167" r="4"/><circle cx="108" cy="177" r="4"/><circle cx="134" cy="177" r="4"/><circle cx="156" cy="167" r="4"/><circle cx="96" cy="193" r="4"/></g>',
 bow:'<g fill="var(--scarf)" stroke="#3B1F4A" stroke-opacity=".25" stroke-width="2"><path d="M116 172 80 154q-8 18 0 36z"/><path d="M124 172l36-18q8 18 0 36z"/><circle cx="120" cy="172" r="10"/></g>',
 collar:'<path d="M68 152Q120 186 172 152L175 163Q120 199 65 163z" fill="var(--scarf)"/><circle cx="120" cy="190" r="12" fill="#FFC93C" stroke="#D98E00" stroke-width="2"/><path d="M120 182l2.500 5 5.500.6-4 3.800 1 5.500-5-2.800-5 2.800 1-5.500-4-3.800 5.500-.6z" fill="#fff"/>',
 cape:'<path d="M70 152Q120 182 170 152L172 162Q120 194 68 162z" fill="var(--scarf)"/><circle cx="120" cy="177" r="9" fill="#FFC93C" stroke="#D98E00" stroke-width="2"/>'};
/* the cartoon look: thick outlines, noodle legs, stitched patches, odd eyes and a cherry nose */
const O='#3B1F4A';
const noodle=(d,c,w=12)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="${w+9}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const puffs=(a,c)=>`<g fill="${O}">${a.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]+4.5}"/>`).join('')}</g><g fill="${c}">${a.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}"/>`).join('')}</g>`;
const patch=(x,y,w,h,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect width="${w}" height="${h}" rx="5" fill="${c}"/><rect x="3" y="3" width="${w-6}" height="${h-6}" rx="3" fill="none" stroke="#FFF0D6" stroke-width="2" stroke-dasharray="5 4"/></g>`;
function drawToon(p,[,,C,SH,E1,E2]){
 const line=`stroke="${O}" stroke-width="4.500" stroke-linejoin="round"`;
 const ears={floppy:`<path d="M72 44C34 16 2 52 9 98 14 128 42 126 50 100 55 84 60 74 68 64z" fill="${E1}" ${line}/><path d="M168 44C196 6 238 14 236 44 234 64 212 58 200 66 190 72 182 74 172 66z" fill="${E2}" ${line}/>`,
  round:`<g ${line}><circle cx="62" cy="40" r="27" fill="${E1}"/><circle cx="180" cy="36" r="24" fill="${E2}"/></g><circle cx="63" cy="42" r="13" fill="#FFC2B8"/><circle cx="179" cy="39" r="11" fill="#FFC2B8"/>`,
  fold:`<path d="M60 66C38 44 32 24 40 10 62 8 88 20 102 36z" fill="${E1}" ${line}/><path d="M40 10C20 20 14 40 22 56 40 52 52 34 40 10z" fill="${E2}" ${line}/><path d="M180 66c22-22 28-42 20-56-22-2-48 10-62 26z" fill="${E1}" ${line}/><path d="M200 10c20 10 26 30 18 46-18-4-30-22-18-46z" fill="${E2}" ${line}/>`,
  curly:puffs([[62,46,17],[44,64,18],[34,88,18],[40,112,16]],E1)+puffs([[178,46,17],[196,64,18],[206,88,18],[200,112,16]],E2)};
 const tails={curl:noodle('M150 200C202 210 216 176 198 160 184 150 170 166 184 176',SH),fluffy:noodle('M150 202Q184 206 194 184',SH)+puffs([[196,182,14],[211,167,15],[196,153,14]],SH),
  bobble:puffs([[168,200,15]],SH),long:noodle('M150 202C190 214 170 178 194 180 220 180 194 146 216 134',SH,10)};
 const star='<path d="M120 176l5.500 11 12 1.700-8.700 8.500 2 12-10.800-5.700-10.800 5.700 2-12-8.700-8.500 12-1.700z" fill="#FFB800"/>';
 return `<svg class="pup toon" viewBox="0 0 240 262" aria-hidden="true">
<ellipse cx="120" cy="256" rx="72" ry="6" fill="${O}" opacity=".18"/>
<g class="tail">${tails[p.tail]||tails.curl}</g>
${p.wear==='cape'?`<path d="M92 150Q46 200 42 240 58 232 74 242 92 232 120 240 148 232 166 242 182 232 198 240 194 200 148 150z" fill="var(--scarf)" ${line}/>`:''}
<g class="legL">${noodle('M102 208Q90 226 96 246',C)}<path d="M66 253q0-19 21-19 20 0 20 19z" fill="${C}" ${line}/></g>
<g class="legR">${noodle('M138 208Q150 226 144 246',SH)}<path d="M133 253q0-19 20-19 21 0 21 19z" fill="${SH}" ${line}/></g>
<g class="armL">${noodle('M92 170Q60 176 60 204',C)}<circle cx="60" cy="206" r="11" fill="#FFF0D6" ${line}/></g>
<path d="M120 138C150 138 160 172 157 198 153 224 87 224 83 198 80 172 90 138 120 138z" fill="${C}" ${line}/>
<ellipse cx="120" cy="192" rx="23" ry="21" fill="#FFF0D6"/>${patch(134,196,19,17,14,E1)}
${p.marks==='spots'?`<g fill="${E1}"><circle cx="94" cy="186" r="5"/><circle cx="146" cy="180" r="5"/><circle cx="98" cy="204" r="4"/></g>`:''}${p.marks==='star'?star:''}
<g class="armR">${noodle('M148 170Q180 176 180 204',SH)}<circle cx="180" cy="206" r="11" fill="#FFF0D6" ${line}/></g>
<g transform="translate(33.600 34) scale(.72)">${WEAR[p.wear]||WEAR.scarf}</g>
<g class="head"><g class="ears">${ears[p.ears]||ears.floppy}</g>
<path d="M98 32L92 8 110 20 118 1 130 19 148 7 144 32z" fill="${E1}" ${line}/>
<path d="M120 22C168 18 188 56 186 92 185 128 160 146 120 146 80 146 55 128 54 92 52 56 72 26 120 22z" fill="${C}" ${line}/>
${patch(68,42,26,20,-20,SH)}
${p.marks==='patch'?`<ellipse cx="149" cy="77" rx="29" ry="32" fill="${E1}"/>`:''}
${p.marks==='spots'?`<g fill="${E1}"><circle cx="166" cy="50" r="6"/><circle cx="154" cy="38" r="5"/><circle cx="173" cy="66" r="4"/><circle cx="66" cy="104" r="5"/></g>`:''}
<ellipse cx="68" cy="114" rx="10" ry="7" fill="#FF8A8A" opacity=".7"/><ellipse cx="172" cy="114" rx="10" ry="7" fill="#FF8A8A" opacity=".7"/>
<g class="mouth"><path d="M98 124h44q-2 27-22 27t-22-27z" fill="#8C1F3F" ${line}/><ellipse cx="120" cy="144" rx="11" ry="5" fill="#FF8A9B"/></g>
<path d="M112 128h15v11q-7 4-15 0z" fill="#fff" stroke="${O}" stroke-width="3"/>
<g fill="#FFF0D6" ${line}><path d="M120 106C112 94 84 98 84 116 84 134 110 136 120 126 130 136 156 134 156 116 156 98 128 94 120 106z"/></g>
<g fill="${SH}"><circle cx="96" cy="114" r="2.500"/><circle cx="101" cy="121" r="2.500"/><circle cx="144" cy="114" r="2.500"/><circle cx="139" cy="121" r="2.500"/></g>
<g class="eyes"><circle cx="97" cy="77" r="22" fill="#fff" ${line}/><circle cx="145" cy="79" r="17" fill="#fff" ${line}/><circle cx="101" cy="80" r="12" fill="#17A398"/><circle cx="142" cy="81" r="10" fill="#17A398"/><circle cx="101" cy="80" r="6.500" fill="${O}"/><circle cx="142" cy="81" r="5.500" fill="${O}"/><circle cx="105" cy="75" r="4" fill="#fff"/><circle cx="145" cy="77" r="3.300" fill="#fff"/></g>
<g class="shut" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"><path d="M80 80q17 13 34 0M132 81q13 10 26 0"/></g>
<g class="brows" fill="none" stroke="${O}" stroke-width="5.500" stroke-linecap="round"><path d="M78 50q14-12 30-4M136 52q12-8 24 2"/></g>
<ellipse cx="120" cy="102" rx="17" ry="13" fill="#E5322D" ${line}/><ellipse cx="114" cy="97" rx="5" ry="3" fill="#fff" opacity=".85"/></g></svg>`}
function drawPup(p){const f=PARTS.fur.find(x=>x[0]===p.fur)||PARTS.fur[0],[,,C,SH,E1,E2]=f,has=(o,k,d)=>o[k]||o[d];
 const tint=t=>t.replaceAll('"E1"',`"${E1}"`).replaceAll('"E2"',`"${E2}"`).replaceAll('"SH"',`"${SH}"`);
 if(p.look==='toon')return drawToon(p,f);
 return `<svg class="pup" viewBox="0 0 240 262" aria-hidden="true">
<ellipse cx="120" cy="254" rx="78" ry="8" fill="#3B1F4A" opacity=".18"/>
<g class="tail">${tint(has(TAILS,p.tail,'curl'))}</g>
${p.wear==='cape'?'<path d="M72 158Q30 206 34 246 60 238 78 248L162 248Q182 238 206 246 210 206 168 158z" fill="var(--scarf)"/><path d="M72 158Q30 206 34 246 44 242 54 242 52 204 84 170z" fill="#000" opacity=".12"/>':''}
<ellipse cx="120" cy="200" rx="58" ry="53" fill="${C}"/><path d="M160 162a58 53 0 0 1-72 85 70 66 0 0 0 72-85z" fill="${SH}" opacity=".55"/>
${p.marks==='spots'?`<g fill="${E1}" opacity=".85"><ellipse cx="78" cy="206" rx="9" ry="12"/><ellipse cx="160" cy="214" rx="10" ry="9"/><circle cx="86" cy="230" r="6"/></g>`:''}
<ellipse cx="117" cy="212" rx="33" ry="37" fill="#FFF0D6"/>
${p.marks==='star'?'<path d="M117 200l6 12 13 2-9.500 9 2.500 13-12-6-12 6 2.500-13-9.500-9 13-2z" fill="#FFB800"/>':''}
<ellipse cx="86" cy="246" rx="26" ry="13" fill="${C}"/><ellipse cx="154" cy="246" rx="26" ry="13" fill="${SH}"/>
<path d="M78 184Q58 204 72 222" fill="none" stroke="${C}" stroke-width="21" stroke-linecap="round"/>
<g class="armR"><path d="M163 184Q182 204 168 222" fill="none" stroke="${SH}" stroke-width="21" stroke-linecap="round"/></g>
${has(WEAR,p.wear,'scarf')}
<g class="head">${p.ears==='round'||p.ears==='fold'?`<g class="ears">${tint(EARS[p.ears])}</g>`:''}<ellipse cx="120" cy="95" rx="70" ry="63" fill="${C}"/>
<path d="M104 35Q100 16 114 20 112 8 126 14 140 14 134 36z" fill="${C}"/>
<path d="M120 36C104 58 103 78 104 96h32c1-18 0-38-16-60z" fill="#FFF0D6"/>
${p.marks==='patch'?`<ellipse cx="149" cy="85" rx="25" ry="28" fill="${E1}"/><ellipse cx="149" cy="87" rx="15" ry="18" fill="#FFF0D6"/>`:''}
${p.marks==='spots'?`<g fill="${E1}" opacity=".85"><ellipse cx="82" cy="60" rx="9" ry="7"/><circle cx="160" cy="58" r="7"/><circle cx="172" cy="72" r="4"/></g>`:''}
<ellipse cx="120" cy="118" rx="40" ry="29" fill="#FFF0D6"/>
${p.ears==='round'||p.ears==='fold'?'':`<g class="ears">${tint(has(EARS,p.ears,'floppy'))}</g>`}
<g class="eyes"><ellipse cx="91" cy="87" rx="11" ry="14" fill="#3B1F4A"/><ellipse cx="149" cy="87" rx="11" ry="14" fill="#3B1F4A"/><circle cx="95" cy="81" r="4.500" fill="#fff"/><circle cx="153" cy="81" r="4.500" fill="#fff"/><circle cx="88" cy="93" r="2" fill="#fff"/><circle cx="146" cy="93" r="2" fill="#fff"/></g>
<g class="shut" fill="none" stroke="#3B1F4A" stroke-width="5" stroke-linecap="round"><path d="M80 88q11 9 22 0M138 88q11 9 22 0"/></g>
<ellipse cx="74" cy="112" rx="10" ry="6" fill="#FF8A8A" opacity=".6"/><ellipse cx="166" cy="112" rx="10" ry="6" fill="#FF8A8A" opacity=".6"/>
<g class="mouth"><path d="M103 121h34q-1 23-17 23t-17-23z" fill="#8C1F3F"/><ellipse cx="120" cy="138" rx="9" ry="5" fill="#FF8A9B"/></g>
<path d="M100 119q10 10 20 0 10 10 20 0" fill="none" stroke="#3B1F4A" stroke-width="4" stroke-linecap="round"/>
<path d="M107 102q13-7 26 0 0 14-13 16-13-2-13-16z" fill="#3B1F4A"/><ellipse cx="115" cy="105" rx="4" ry="2" fill="#fff" opacity=".7"/></g></svg>`}
/* used inside templates: always the puppy as it is right now */
const PUP={toString:()=>drawPup(mine())};
const MOODS=['talk','happy','listen','dance','spin','sleep'];
const pup=m=>{document.body.classList.remove(...MOODS);if(m)document.body.classList.add(m)};

/* ---------- sound ---------- */
let AC;
const session=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};
const wake=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume()}catch{}};
addEventListener('pointerdown',wake,true);addEventListener('touchend',wake,true);
const SCALE=[261.6,293.7,329.6,349.2,392,440,493.9,523.3];
function tone(f,at=0,len=.35,type='sine',vol=.25){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();
 o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len+.05)}
const sfx={pop:()=>tone(520+Math.random()*160,0,.14,'triangle'),ding:()=>{tone(784,0,.2,'triangle');tone(1047,.1,.35,'triangle')},
 oops:()=>{tone(330,0,.2);tone(277,.15,.3)},win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.4,'triangle',.22)),
 key:i=>{tone(SCALE[i]*2,0,.7,'sine',.35);tone(SCALE[i]*4,0,.2,'triangle',.1)}};

/* ---------- Toffee's voice ---------- */
let turn=0, keep;
const synth=window.speechSynthesis;
const voices=()=>synth?synth.getVoices().filter(v=>/^en/i.test(v.lang)):[];
function voice(){const v=voices();return v.find(x=>x.voiceURI===S.voice)||['Samantha','Ava','Allison','Aria','Jenny','Google US English','Zira'].map(n=>v.find(x=>x.name.includes(n))).find(Boolean)||v.find(x=>x.lang==='en-US')||v[0]}
const hush=()=>{turn++;synth&&synth.cancel()};
/* resolves true when finished, false when something else interrupted it */
function say(text,o={}){
 hush();const my=turn;pup(o.mood||'talk');
 return new Promise(res=>{let fin=false,tm;
  const done=()=>{if(fin)return;fin=true;clearTimeout(tm);if(my===turn&&!o.hold)pup('');res(my===turn)};
  const guess=900+text.length*95/S.rate;let extra=0;
  const guard=()=>{if(synth&&synth.speaking&&my===turn&&extra++<4)tm=setTimeout(guard,1200);else done()};
  tm=setTimeout(guard,guess);
  if(!synth)return;
  const u=keep=new SpeechSynthesisUtterance(text);const v=voice();if(v){u.voice=v;u.lang=v.lang}else u.lang='en-US';
  u.rate=(o.rate||1)*S.rate;u.pitch=o.pitch||1.35;u.onend=done;u.onerror=e=>{if(e.error==='interrupted'||e.error==='canceled')done()};
  synth.speak(u)})}
const pause=ms=>{const my=turn;return new Promise(r=>setTimeout(()=>r(my===turn),ms))};

/* ---------- listening ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
const canHear=()=>!!SR;
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=t}}return d[b.length]}
function heardWord(text,w){text=norm(text);w=norm(w);if((' '+text+' ').includes(' '+w+' '))return true;
 if(w.length<4)return false;const k=w.length>6?2:1,n=w.split(' ').length,t=text.split(' ');
 return t.some((_,i)=>{const x=t.slice(i,i+n).join(' ');return x[0]===w[0]&&lev(x,w)<=k})}
/* opts:[{t,ok}] -> index of the option that was said, or -1. The right answer wins ties: small voices are hard to hear. */
function match(texts,opts){const said=o=>[o.t,o.t+'s',...(HEAR[o.t.toLowerCase()]||[])].some(w=>texts.some(t=>heardWord(t,w)));
 const ok=opts.findIndex(o=>o.ok&&said(o));return ok>=0?ok:opts.findIndex(o=>!o.off&&said(o))}
const stopEars=()=>{if(rec){const r=rec;rec=null;try{r.abort()}catch{}}};
function listen(opts){stopEars();hush();session('play-and-record');pup('listen');tone(880,0,.12);
 return new Promise(res=>{let fin=false,heard='';const r=rec=new SR();r.lang='en-US';r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
  const end=v=>{if(fin)return;fin=true;clearTimeout(tm);if(rec===r)rec=null;try{r.abort()}catch{}session('playback');pup('');res(v)};
  let tm=setTimeout(()=>end({i:-1,why:'dead'}),15000);
  r.onstart=()=>{clearTimeout(tm);S.mic='ok';save();tm=setTimeout(()=>end({i:-1,why:'quiet',heard}),8000)};
  r.onresult=e=>{const all=[];for(const x of e.results)for(const a of x)all.push(a.transcript);heard=all[0]||'';const i=match(all,opts);const last=e.results[e.results.length-1].isFinal;
   if(i>=0&&(opts[i].ok||last))end({i,heard});else if(last)end({i:-1,why:'unsure',heard})};
  r.onerror=e=>{if(e.error==='aborted'&&rec!==r)return end({i:-1,why:'stop'});
   const bad=/not-allowed|audio-capture|language/.test(e.error);if(bad){S.mic=e.error;save()}end({i:-1,why:bad?'dead':e.error==='network'?'net':'quiet',heard})};
  r.onend=()=>end({i:-1,why:rec===r?'quiet':'stop',heard});
  try{r.start()}catch{end({i:-1,why:'dead'})}})}
const micSay={dead:'My ears are sleepy. Tap your answer instead!',net:'My ears need the internet. Tap your answer!',quiet:"I didn't hear you. Tap the button and say it loud!",unsure:'Hmm, say it one more time, or tap your answer!'};
const micBtn=t=>canHear()?`<button class="mic" id="mic">${I.mic}<span>${t}</span></button>`:'';
function micOn(b,on){if(!b)return;b.classList.toggle('on',on);const l=b.lastElementChild;b.dataset.t=b.dataset.t||l.textContent;l.textContent=on?(b.classList.contains('btn')?'Speak!':'I am listening'):b.dataset.t}

/* ---------- rewards ---------- */
const shut=()=>{over.hidden=true;over.className='';over.innerHTML='';over.onclick=null;over.style.removeProperty('--o')};
const confetti=()=>Array.from({length:46},()=>`<i class="conf" style="left:${Math.random()*100}%;background:${rnd(['#E8336D','#17A398','#2478E5','#FF7A59','#8344C9','#fff'])};--x:${Math.random()*120-60}px;--r:${Math.random()*900}deg;animation-duration:${1.6+Math.random()*1.600}s;animation-delay:${Math.random()*.5}s"></i>`).join('');
const PRAISE=['Amazing, #!','Amazing, #! You did it!','Amazing, #! High five!','Amazing, #! You are a superstar!','Amazing, #! That was so clever!','Amazing, #! Woof woof, hooray!'];
async function cheer(extra=''){star();sfx.win();const p=rnd(PRAISE);
 over.style.setProperty('--o',rnd(['#FFC93C','#7ED6C9','#FFB3CB','#FFA98F']));over.innerHTML=confetti()+`<h2 class="pop">Amazing, ${esc(S.name)}!</h2>${PUP}<p>${esc(extra)}</p>`;over.hidden=false;
 let skip;const tapped=new Promise(r=>skip=r);const t0=Date.now();over.onclick=()=>{if(Date.now()-t0>900)skip()};
 await Promise.race([tapped,Promise.all([say(p.replace('#',who())+' '+extra,{mood:'happy',pitch:1.5}),new Promise(r=>setTimeout(r,2200))])]);
 hush();pup('');shut()}
async function giveSticker(why='You finished the quiz!',again=['quiz']){
 over.style.setProperty('--o','#FFB3CB');over.innerHTML=`<h2>A present for you!</h2><button class="gift" id="gift" aria-label="Open the present">🎁</button><p>Tap to open it</p>`;over.hidden=false;
 say(`Amazing, ${who()}! ${why} I have a present for you. Tap to open it!`,{mood:'happy'});
 await new Promise(r=>$('#gift').onclick=r);
 const left=STICKERS.filter(s=>!S.stickers.includes(s[0])),s=rnd(left.length?left:STICKERS);if(left.length)S.stickers.push(s[0]);save();sfx.win();
 over.innerHTML=confetti()+`<h2 class="pop">${left.length?'New sticker!':'Hooray!'}</h2><div class="gift pop">${s[1]}</div><p>${cap(s[0])}</p><button class="btn dark" id="again">Play again</button><button class="btn" id="book">My stickers</button>`;
 say(`Wow! ${cap(an(s[0]))}! It is in your sticker book.`,{mood:'happy'});
 return new Promise(r=>{$('#again').onclick=()=>{shut();r(again)};$('#book').onclick=()=>{shut();r(['stickers'])}})}

/* ---------- moving between screens ---------- */
const TABS=[['home','Home',I.home],['abc','ABC','<b>Aa</b>'],['num','123','<b>12</b>'],['rhymes','Rhymes',I.note],['quiz','Quiz',I.ask]];
$('#tabs').innerHTML=TABS.map(t=>`<button data-go="${t[0]}">${t[2]}${t[1]}</button>`).join('');
const BG={home:'#FFC93C',abc:'#FF8F6E',num:'#5CCBBE',rhymes:'#B79BEA',quiz:'#FF8FB3',colours:'#FFE08A',shapes:'#9CC9FF',animals:'#B9DE7C',trace:'#FFB86B',music:'#7C5CC4',stickers:'#FFA98F',build:'#7ED6C9'};
const NAME={home:'Toffee',abc:'Letters',num:'Numbers',rhymes:'Rhymes',quiz:'Quiz',colours:'Colours',shapes:'Shapes',animals:'Animals',trace:'Trace',music:'Music',stickers:'My stickers',build:'My puppy'};
let here='home';
function go(id,arg){stopEars();hush();pup('');here=id;setBg(BG[id]);$('#title').textContent=named(NAME[id]);
 $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.go===id));view.scrollTop=0;SCREENS[id](arg)}
function setBg(c){document.documentElement.style.setProperty('--bg',c);$('meta[name=theme-color]').content=c}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){sfx.pop();go(b.dataset.go,b.dataset.arg)}});
const boing=el=>{if(!el)return;el.classList.remove('boing');void el.offsetWidth;el.classList.add('boing')};
const foot=x=>`<div class="foot">${PUP}${x}</div>`;

const SCREENS={
 home(){
  const T=[['colours','Colours','<circle cx="15" cy="15" r="11" fill="#E5322D"/><circle cx="33" cy="15" r="11" fill="#2478E5"/><circle cx="24" cy="29" r="11" fill="#FFD21F"/>'],
   ['shapes','Shapes','<path d="M14 4l12 20H2z" fill="#17A398"/><rect x="26" y="4" width="18" height="18" rx="2" fill="#E8336D"/><circle cx="25" cy="31" r="9" fill="#8344C9"/>'],
   ['animals','Animals','<g fill="#8A5230"><ellipse cx="24" cy="27" rx="12" ry="10"/><ellipse cx="9" cy="17" rx="5" ry="6"/><ellipse cx="19" cy="8" rx="5" ry="6"/><ellipse cx="30" cy="8" rx="5" ry="6"/><ellipse cx="39" cy="17" rx="5" ry="6"/></g>'],
   ['trace','Trace','<path d="M6 36 9 25 32 3l9 9L18 34z" fill="#FFB800"/><path d="M6 36 9 25l9 9z" fill="#3B1F4A"/><path d="M27 8l9 9" stroke="#3B1F4A" stroke-width="3"/>'],
   ['music','Music','<rect x="4" y="4" width="8" height="32" rx="3" fill="#E5322D"/><rect x="15" y="7" width="8" height="26" rx="3" fill="#FF8A1F"/><rect x="26" y="10" width="8" height="20" rx="3" fill="#2FA84F"/><rect x="37" y="13" width="8" height="14" rx="3" fill="#2478E5"/>'],
   ['stickers','Stickers','<path d="M24 2l6 13 14 2-10 10 3 13-13-7-13 7 3-13L4 17l14-2z" fill="#FFB800" stroke="#D98E00" stroke-width="1.500"/>']];
  view.innerHTML=`<div class="scene"><svg class="land" viewBox="0 0 400 320" preserveAspectRatio="xMidYMax slice"><circle cx="330" cy="70" r="44" fill="#FFF3C4"/><circle cx="330" cy="70" r="62" fill="#FFF3C4" opacity=".4"/>
   <g class="cloud" fill="#fff" opacity=".9"><ellipse cx="70" cy="110" rx="36" ry="16"/><ellipse cx="88" cy="99" rx="24" ry="17"/><ellipse cx="300" cy="150" rx="30" ry="12"/><ellipse cx="288" cy="141" rx="18" ry="13"/></g>
   <path d="M-20 240Q80 160 200 220T420 190V330H-20z" fill="#A9D86E"/><path d="M-20 262Q120 210 240 250T420 240V330H-20z" fill="#7CC66A"/>
   <g><rect x="46" y="190" width="12" height="54" rx="4" fill="#8A5230"/><circle cx="52" cy="172" r="32" fill="#3E9A52"/><path d="M52 140a32 32 0 0 1 0 64 40 40 0 0 0 0-64z" fill="#2f7a3d"/><circle cx="40" cy="166" r="5" fill="#E5322D"/><circle cx="58" cy="184" r="5" fill="#E5322D"/><circle cx="60" cy="158" r="5" fill="#E5322D"/></g>
   <g><path d="M318 262v-46l34-26 34 26v46z" fill="#E8336D"/><path d="M310 220l42-34 42 34-6 8-36-29-36 29z" fill="#8C1F3F"/><path d="M338 262v-22a14 14 0 0 1 28 0v22z" fill="#3B1F4A"/></g>
   <path d="M-20 288Q100 262 220 280T420 272V330H-20z" fill="#4FA85B"/></svg>
   <div class="bub" id="bub" aria-live="polite">Tap me, ${esc(S.name)}!</div><button class="big" id="toffee" aria-label="Play with your puppy">${PUP}</button><button class="dress play" data-go="games">${I.ball}Games</button><button class="dress" data-go="build" aria-label="Change my puppy">${I.brush}Puppy</button></div>
   <div class="tiles">${T.map(t=>`<button data-go="${t[0]}"><svg viewBox="0 0 48 42">${t[2]}</svg>${t[1]}</button>`).join('')}</div>`;
  const L=[['Hee hee! That tickles!','happy'],['Watch me spin!','spin'],["Let's dance!",'dance'],['Can you hop like a bunny?','happy'],['Can you roar like a lion?','talk'],['Can you touch your toes?','talk'],
   ['Can you flap like a bird?','dance'],['Can you clap three times?','happy'],['You are my best friend, #!','happy'],['Give me a high five, #!','happy'],['Can you stand on one leg?','dance'],['What did you eat today? I like bones!','talk']];
  let q=mix(L),n=0;$('#toffee').onclick=()=>{const [t,m]=q[n++%q.length];sfx.ding();$('#bub').textContent=t.replace('#',S.name);if(m==='spin'){say(t,{mood:'spin'})}else say(t.replace('#',who()),{mood:m})}},

 abc(i=0){i=(+i+26)%26;const [L,w,p]=ABC[i],line=L==='X'?'X! X is at the end of fox.':`${L}! ${L} is for ${w}.`;
  const at=w.toLowerCase().indexOf(L.toLowerCase());
  view.innerHTML=strip(ABC.map(a=>a[0]),i,'abc')+`<div class="card" id="card"><button class="ltr" id="ltr">${L}${L.toLowerCase()}</button><button class="pic" id="pic" aria-label="${w}">${p}</button>
   <div class="word">${w.slice(0,at)}<b>${w[at]}</b>${w.slice(at+1)}</div>${arrows('abc',i,26)}</div>`+foot(`<div><button class="btn" data-go="trace" data-arg="${L}">${I.pen}Trace</button>${canHear()?`<button class="btn dark" id="mic">${I.mic}<span>Say it</span></button>`:`<button class="btn dark" id="hear">${I.ear}Hear it</button>`}</div>`);
  const talk=()=>{boing($('#pic'));say(line,{rate:.92})};$('#ltr').onclick=()=>{boing($('#ltr'));say(L+'!')};$('#pic').onclick=()=>{sfx.pop();talk()};
  if($('#hear'))$('#hear').onclick=talk;if($('#mic'))$('#mic').onclick=()=>practise(w);swipe($('#card'),d=>go('abc',i+d));talk()},

 num(n=1){n=(+n+19)%20+1;const [e,one,many]=COUNT[(n-1)%10];const col=n<=4?Math.min(n,2):n<=9?3:n<=12?4:5;
  view.innerHTML=strip(NUM.slice(1).map((_,i)=>i+1),n-1,'num',1)+`<div class="card" id="card"><div class="ltr">${n}</div><div class="word">${NUM[n]}</div>
   <div class="dots" style="grid-template-columns:repeat(${col},auto);--s:min(${n<=4?88:n<=9?52:n<=12?42:36}px,${n<=4?11:n<=9?7:n<=12?6:5}vh)">${Array(n).fill(`<button aria-label="${one}">${e}</button>`).join('')}</div>${arrows('num',n,20)}</div>`+foot('<div class="bub" id="bub">Tap and count with me!</div>');
  let c=0;$$('.dots button').forEach(b=>b.onclick=async()=>{if(b.classList.contains('got'))return boing(b);b.classList.add('got');c++;const k=c;b.insertAdjacentHTML('beforeend',`<i>${k}</i>`);boing(b);tone(SCALE[(k-1)%8]*2,0,.3,'triangle');$('#bub').textContent=cap(NUM[k])+'!';
   const ok=await say(NUM[k]+'!');if(k===n&&ok&&here==='num'){await cheer(`${cap(NUM[n])} ${n===1?one:many}!`);if(here==='num'&&n<20)go('num',n+1)}});
  swipe($('#card'),d=>go('num',n+d));say(`This is number ${NUM[n]}. Tap ${n===1?'the '+one:'the '+many} and count with me!`)},

 rhymes(i){
  if(i==null){view.innerHTML=`<div class="grid pick">${RHYMES.map((r,k)=>`<button data-go="rhymes" data-arg="${k}" style="background:${r.c};color:#fff;font-size:19px"><span class="em">${r.p}</span>${esc(named(r.t))}</button>`).join('')}</div>`+foot('<div class="bub">Pick a rhyme and dance with me!</div>');say('Pick a rhyme, and dance with me!');return}
  const R=RHYMES[i],r={...R,t:named(R.t),l:R.l.map(x=>[x[0],named(x[1])])};setBg(r.c);$('#title').textContent=r.t;
  view.innerHTML=`<div class="rh"><div class="act" id="act">${r.p}</div><p id="line">${esc(r.t)}</p>${PUP}<div class="bar">${r.l.map(()=>'<i></i>').join('')}</div></div>
   <div class="foot"><div><button class="btn" data-go="rhymes">All rhymes</button><button class="btn dark" data-go="rhymes" data-arg="${i}">${I.ear}Again</button></div></div>`;
  (async()=>{const alive=()=>here==='rhymes';let b=0;const beat=()=>{if(!alive()||!view.querySelector('#line')||view.dataset.r!==id)return clearInterval(t);const f=SCALE[r.n[b%8]];tone(f,0,.4,'triangle',.07);if(b%2===0)tone(f/2,0,.5,'sine',.09);b++};
   const id=view.dataset.r=String(Math.random());let t;
   if(!await say(r.t+'!'))return;t=setInterval(beat,420);
   for(let k=0;k<r.l.length;k++){$('#act').textContent=r.l[k][0];boing($('#act'));$('#line').textContent=r.l[k][1];$$('.bar i')[k].className='on';
    const from=Date.now();if(!await say(r.l[k][1],{mood:'dance',hold:true,rate:.88})||!await pause(Math.max(420,2600-(Date.now()-from))))return clearInterval(t)}
   clearInterval(t);say(`Lovely dancing, ${who()}! Shall we do it again?`,{mood:'happy'})})()},

 colours(){
  view.innerHTML=`<div class="grid c5">${COLOURS.map((c,i)=>`<button data-i="${i}" style="background:${c[1]};color:${['white','yellow','pink','orange'].includes(c[0])?'#3B1F4A':'#fff'};font-size:20px">${cap(c[0])}</button>`).join('')}</div>`+foot(`<div class="bub" id="bub">Tap a colour to paint my ${mine().wear}!</div>`);
  say(`Tap a colour, and paint my ${mine().wear}!`);$$('.grid button').forEach(b=>b.onclick=()=>{const c=COLOURS[b.dataset.i];S.scarf=c[1];save();paint();sfx.pop();boing(b);$('#bub').innerHTML=`${cap(c[0])}, like ${c[2]} <span style="font-size:30px">${c[3]}</span>`;say(`${c[0]}! ${c[0]}, like ${c[2]}.`)})},

 shapes(){const C=['#E5322D','#2478E5','#17A398','#8344C9','#FFB800','#E8336D','#FF8A1F','#2FA84F'];
  view.innerHTML=`<div class="grid c4">${SHAPES.map((s,i)=>`<button data-i="${i}"><svg viewBox="0 0 100 100" fill="${C[i]}">${s[2]}</svg>${cap(s[0])}</button>`).join('')}</div>`+foot('<div class="bub" id="bub">Tap a shape!</div>');
  say('Tap a shape!');$$('.grid button').forEach(b=>b.onclick=()=>{const s=SHAPES[b.dataset.i];sfx.pop();boing(b.firstElementChild);$('#bub').textContent=s[1];say(`${s[0]}! ${s[1]}`)})},

 animals(){
  view.innerHTML=`<div class="grid c3">${ANIMALS.map((a,i)=>`<button data-i="${i}"><span class="em">${a[2]}</span>${cap(a[0])}</button>`).join('')}</div>`+foot('<div class="bub" id="bub">Who says what? Tap and hear!</div>');
  say('Tap an animal, and hear what it says!');$$('.grid button').forEach(b=>b.onclick=()=>{const a=ANIMALS[b.dataset.i];sfx.pop();boing(b.firstElementChild);$('#bub').textContent=cap(a[1])+'!';say(`The ${a[0]} says, ${a[1]}! Can you do it too?`)})},

 trace(ch='A'){const all=[...ABC.map(a=>a[0]),...'123456789'],i=all.indexOf(String(ch)),nx=all[(i+1)%all.length];
  view.innerHTML=strip(all,i,'trace',0,1)+`<div id="pad"><canvas id="cv"></canvas></div>`+foot(`<div><button class="btn" data-go="trace" data-arg="${ch}">Clean</button><button class="btn dark" data-go="trace" data-arg="${nx}">Next</button></div>`);
  const cv=$('#cv'),g=cv.getContext('2d'),R=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),W=R.width,H=R.height;cv.width=W*d;cv.height=H*d;g.scale(d,d);
  const size=Math.min(H*1.02,W*1.05);g.font=`900 ${size}px ui-rounded,"SF Pro Rounded","Arial Rounded MT Bold",Arial,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';
  const m=g.measureText(ch);g.fillStyle='#E9DFEF';g.fillText(ch,W/2,H/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
  const px=g.getImageData(0,0,cv.width,cv.height).data;let dots=[];const st=10;for(let y=st/2;y<H;y+=st)for(let x=st/2;x<W;x+=st)if(px[(Math.floor(y*d)*cv.width+Math.floor(x*d))*4+3]>200)dots.push([x,y]);
  const total=dots.length,br=size*.095;let last=null,hue=340,done=false;g.globalCompositeOperation='source-atop';g.lineCap=g.lineJoin='round';g.lineWidth=br*2;
  const at=e=>[e.clientX-R.left,e.clientY-R.top];
  const draw=async e=>{if(!last||done)return;e.preventDefault();const p=at(e),n=Math.ceil(Math.hypot(p[0]-last[0],p[1]-last[1])/6)||1;hue+=2;g.strokeStyle=`hsl(${hue} 85% 55%)`;g.beginPath();g.moveTo(...last);g.lineTo(p[0]+.01,p[1]);g.stroke();
   for(let k=0;k<=n;k++){const x=last[0]+(p[0]-last[0])*k/n,y=last[1]+(p[1]-last[1])*k/n;dots=dots.filter(q=>Math.hypot(q[0]-x,q[1]-y)>br)}last=p;
   if(total&&dots.length/total<.1){done=true;await cheer(`You made ${/\d/.test(ch)?'number '+NUM[ch]:'the letter '+ch}!`);if(here==='trace')go('trace',nx)}};
  cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch{}last=at(e);draw(e)};cv.onpointermove=draw;cv.onpointerup=cv.onpointercancel=()=>last=null;
  say(`Paint ${/\d/.test(ch)?'number '+NUM[ch]:'the letter '+ch} with your finger!`)},

 music(){const C=['#E5322D','#FF8A1F','#FFD21F','#2FA84F','#17A398','#2478E5','#8344C9','#FF7FB5'];
  view.innerHTML=`<div class="xy">${C.map((c,i)=>`<button data-i="${i}" aria-label="Note ${i+1}" style="background:${c};height:${100-i*6}%"></button>`).join('')}</div>`+foot(`<div>${TUNES.map((t,i)=>`<button class="btn" data-t="${i}" style="font-size:16px;padding:0 8px">${t[0]}</button>`).join('')}</div>`);
  let tune=null,k=0;const bars=$$('.xy button'),lit=()=>bars.forEach((b,i)=>b.classList.toggle('lit',!!tune&&tune[1][k]===i));
  bars.forEach((b,i)=>b.onpointerdown=async e=>{e.preventDefault();wake();if(synth.speaking)hush(),pup('');sfx.key(i);b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),130);
   if(tune&&tune[1][k]===i){k++;if(k===tune[1].length){tune=null;lit();await pause(600);if(here==='music')cheer('What lovely music!')}else lit()}});
  $$('[data-t]').forEach(b=>b.onclick=()=>{tune=TUNES[b.dataset.t];k=0;lit();say('Tap the shiny bars!')});say('Make some music! Or pick a song, and follow the shiny bars.')},

 stickers(){
  view.innerHTML=`<div class="grid c3" style="grid-template-columns:repeat(4,1fr)">${STICKERS.map((s,i)=>S.stickers.includes(s[0])?`<button data-i="${i}" aria-label="${s[0]}"><span class="em">${s[1]}</span></button>`:`<button class="locked" aria-label="Not found yet"><span class="em">${s[1]}</span></button>`).join('')}</div>`+foot(`<div class="bub" id="bub">${S.stickers.length} of ${STICKERS.length} stickers</div>`);
  const n=S.stickers.length;say(n?`You have ${NUM[n]||n} ${n===1?'sticker':'stickers'}, ${who()}!`:'Play the quiz to win your first sticker!');
  $$('.grid button').forEach(b=>b.onclick=()=>{boing(b);if(b.dataset.i){sfx.ding();const s=STICKERS[b.dataset.i][0];$('#bub').textContent=cap(s)+'!';say(cap(s)+'!',{mood:'happy'})}else say('Play the quiz to win this one!')})},

 quiz(t){
  if(!t){const P=[['mix','Mix it up','🎲'],['colour','Colours','🎨'],['name','What is it?','🔍'],['letter','Letters','🔤'],['count','Counting','🔢'],['shape','Shapes','🔷'],['animal','Animals','🐮'],['fact','Think!','💡']];
   view.innerHTML=`<div class="grid pick">${P.map(p=>`<button data-go="quiz" data-arg="${p[0]}" style="font-size:18px"><span class="em">${p[2]}</span>${p[1]}</button>`).join('')}</div>`+foot('<div class="bub">Pick a quiz!</div>');say(`Pick a quiz, ${who()}!`);return}
  round(t)}
};
function strip(a,i,id,base=0,self=0){setTimeout(()=>{const s=$('.strip'),o=s&&s.querySelector('.on');if(o)s.scrollLeft=o.offsetLeft-s.clientWidth/2+23});return `<div class="strip">${a.map((x,k)=>`<button data-go="${id}" data-arg="${self?x:k+base}" class="${k===i?'on':''}">${x}</button>`).join('')}</div>`}
const arrows=(id,i)=>`<button class="arrow prev" data-go="${id}" data-arg="${i-1}" aria-label="Back">${I.prev}</button><button class="arrow next" data-go="${id}" data-arg="${i+1}" aria-label="Next">${I.next}</button>`;
function swipe(el,f){let x=null,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{if(x==null)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;x=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.500)f(dx<0?1:-1)})}
async function practise(w){const b=$('#mic');if(b.classList.contains('on'))return stopEars();micOn(b,true);const r=await listen([{t:w,ok:true}]);if(!b.isConnected)return;micOn(b,false);
 if(r.i===0)return cheer(`You said ${w}!`);if(r.why==='stop')return;say(r.why==='dead'||r.why==='net'?`My ears are sleepy. Say it with me. ${w}!`:`Good try! Say it with me. ${w}!`)}

/* ---------- build a puppy ---------- */
SCREENS.build=(part='fur')=>{
 if(!S.pup){S.pup={...PLAIN};save();say(`Hello ${who()}! Let's make your very own puppy! What colour shall I be?`,{mood:'happy'})}
 else say(PARTS.ask[part]);
 const TAB=[['look','Look'],['fur','Fur'],['ears','Ears'],['tail','Tail'],['marks','Spots'],['wear','Wear']];
 view.innerHTML=`<div class="stage" id="stage">${PUP}</div><div class="parts">${TAB.map(t=>`<button data-go="build" data-arg="${t[0]}" class="${t[0]===part?'on':''}">${t[1]}</button>`).join('')}</div>
  <div class="picks"></div><div class="foot"><div><button class="btn" id="dice">Surprise!</button><button class="btn dark" id="named">Name me</button></div></div>`;
 const list=()=>{const m=mine();$('.picks').innerHTML=PARTS[part].map(o=>`<button data-v="${o[0]}" aria-label="${o[1]}" class="${m[part]===o[0]?'on':''}">${drawPup({...m,[part]:o[0]})}</button>`).join('')
   +(part==='wear'?COLOURS.filter(c=>['red','yellow','green','purple'].includes(c[0])).map(c=>`<button class="dab ${S.scarf===c[1]?'on':''}" data-c="${c[1]}" aria-label="${c[0]}"><i style="background:${c[1]}"></i></button>`).join(''):'')};
 const show=()=>{$('#stage').innerHTML=String(PUP);boing($('#stage').firstElementChild);list()};list();
 $('.picks').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx.pop();if(b.dataset.c){S.scarf=b.dataset.c;save();paint();show();say(`${cap(b.getAttribute('aria-label'))}! I love it!`,{mood:'happy'});return}
  S.pup={...mine(),[part]:b.dataset.v};save();show();say(`${b.getAttribute('aria-label')}! ${rnd(['I love it!','So cool!','Woof woof!','Look at me!','Hee hee!'])}`,{mood:'happy'})};
 $('#dice').onclick=()=>{sfx.ding();const p=mine();for(const k of ['fur','ears','tail','marks','wear'])p[k]=rnd(PARTS[k])[0];S.pup=p;S.scarf=rnd(COLOURS.slice(0,7))[1];save();paint();show();say('Ta da! Look at me now!',{mood:'dance'})};
 $('#named').onclick=()=>{sfx.pop();namePup()}};
function namePup(){hush();pup('');view.innerHTML=`<div class="stage small">${PUP}</div><div class="names">${PARTS.names.map(n=>`<button class="${n===pal()?'on':''}">${n}</button>`).join('')}</div>
  <div class="own"><input id="ownName" maxlength="14" autocomplete="off" autocapitalize="words" placeholder="Or type a name" aria-label="Type a puppy name"><button class="btn dark" id="useName">OK</button></div>
  <div class="foot"><div><button class="btn" data-go="build">Back</button>${canHear()?`<button class="btn dark" id="mic">${I.mic}<span>Say a name</span></button>`:''}</div></div>`;
 say(`What is my name, ${who()}?`);
 const pick=async n=>{n=n.replace(/[^\p{L}\p{N} '-]/gu,'').trim().slice(0,14);if(!n)return;S.pup={...mine(),name:cap(n)};save();await cheer(`Hello! I am ${cap(n)}!`);if(here==='build'){go('home');say(`I am ${pal()}! Let's play, ${who()}!`,{mood:'dance'})}};
 $$('.names button').forEach(b=>b.onclick=()=>pick(b.textContent));$('#useName').onclick=()=>pick($('#ownName').value);$('#ownName').onkeydown=e=>{if(e.key==='Enter')pick(e.target.value)};
 const m=$('#mic');if(m)m.onclick=async()=>{if(m.classList.contains('on'))return stopEars();micOn(m,true);const r=await listen(PARTS.names.map(t=>({t})));if(!m.isConnected)return;micOn(m,false);
  if(r.why==='stop')return;const n=r.i>=0?PARTS.names[r.i]:r.why==='unsure'?r.heard.trim().split(/\s+/).slice(-1)[0]:'';if(!n)return say(r.why==='dead'||r.why==='net'?'My ears are sleepy. Tap a name!':"I didn't hear you. Say my name, nice and loud!");
  $('#ownName').value=cap(n).slice(0,14);say(`${cap(n)}! Is that my name? Tap OK, or say it again!`)}}

/* ---------- quiz ---------- */
const others=(pool,not,n)=>mix(pool.filter(x=>!not(x))).slice(0,n);
const numAll=n=>({t:NUM[n],num:n});
const MAKE={
 colour(n){const c=rnd(COLOURS),s=`<svg viewBox="0 0 100 100"><path d="M52 6c18-3 24 12 34 20s8 26 4 38-20 28-38 30-34-4-42-20S8 40 18 26 36 9 52 6z" fill="${c[1]}" stroke="#3B1F4A" stroke-width="${c[0]==='white'?3:0}"/><ellipse cx="36" cy="32" rx="9" ry="6" fill="#fff" opacity=".5"/></svg>`;
  return{ask:'What colour is this?',show:s,o:[{t:c[0],ok:1},...others(COLOURS,x=>x===c,n-1).map(x=>({t:x[0]}))],tell:`It is ${c[0]}!`}},
 name(n){const c=rnd(THINGS);return{ask:'What is this?',show:c[1],o:[{t:c[0],ok:1},...others(THINGS,x=>x===c,n-1).map(x=>({t:x[0]}))],tell:`It is ${an(c[0])}!`}},
 letter(n){const c=rnd(ABC.filter(x=>x[0]!=='X'));if(Math.random()<.5)return{ask:`What starts with ${c[0]}?`,show:`<span class="ltr">${c[0]}</span>`,o:[{t:c[1],pic:c[2],ok:1},...others(ABC,x=>x===c||x[0]==='X',n-1).map(x=>({t:x[1],pic:x[2]}))],tell:`${c[0]} is for ${c[1]}!`};
  return{ask:`What letter does ${c[1]} start with?`,show:c[2],o:[{t:c[0],num:c[0],ok:1},...others(ABC,x=>x===c||(c[0]==='C'&&x[0]==='K')||(c[0]==='K'&&x[0]==='C'),n-1).map(x=>({t:x[0],num:x[0]}))],tell:`${cap(c[1])} starts with ${c[0]}!`}},
 count(n){if(Math.random()<.3){const a=1+Math.floor(Math.random()*7);return{ask:'What number comes next?',say:`${NUM[a]}, ${NUM[a+1]}, what comes next?`,show:`<span class="ltr">${a} ${a+1} ?</span>`,o:[{...numAll(a+2),ok:1},...others([1,2,3,4,5,6,7,8,9,10],x=>x===a+2,n-1).map(numAll)],tell:`${cap(NUM[a])}, ${NUM[a+1]}, ${NUM[a+2]}!`}}
  const k=1+Math.floor(Math.random()*9),c=rnd(COUNT);return{ask:`How many ${c[2]}?`,show:`<div class="many">${c[0].repeat(k)}</div>`,o:[{...numAll(k),ok:1},...others([1,2,3,4,5,6,7,8,9,10],x=>x===k||Math.abs(x-k)>4,n-1).map(numAll)],tell:`${cap(NUM[k])} ${k===1?c[1]:c[2]}!`}},
 shape(n){const c=rnd(SHAPES);return{ask:'What shape is this?',show:`<svg viewBox="0 0 100 100" fill="${rnd(['#E8336D','#2478E5','#17A398','#8344C9','#FF8A1F'])}">${c[2]}</svg>`,o:[{t:c[0],ok:1},...others(SHAPES,x=>x===c||(c[0]==='circle'&&x[0]==='oval')||(c[0]==='oval'&&x[0]==='circle'),n-1).map(x=>({t:x[0]}))],tell:`It is ${an(c[0])}!`}},
 animal(n){const c=rnd(ANIMALS);return{ask:`Who says ${c[1]}?`,show:'<span>❓</span>',o:[{t:c[0],pic:c[2],ok:1},...others(ANIMALS,x=>x===c,n-1).map(x=>({t:x[0],pic:x[2]}))],tell:`The ${c[0]} says ${c[1]}!`}},
 fact(n){const c=rnd(FACTS),a=rnd(c[1]);return{ask:c[0],show:'<span>🤔</span>',o:[{t:a[0],pic:a[1],ok:1},...mix(c[2]).slice(0,n-1).map(x=>({t:x[0],pic:x[1]}))],tell:`${cap(a[0])}! That is right!`}}};
const ROUND=6;
async function round(topic){
 const kinds=topic==='mix'?mix(Object.keys(MAKE)).slice(0,ROUND):Array(ROUND).fill(topic),seen=new Set();
 for(let k=0;k<ROUND;k++){let q,tries=0;do q=MAKE[kinds[k]](S.choices);while(seen.has(q.ask+q.tell)&&tries++<25);seen.add(q.ask+q.tell);q.o=mix(q.o);
  if(!await question(q,kinds[k],k))return}
 if(here!=='quiz')return;go(...await giveSticker())}
function question(q,kind,k){return new Promise(res=>{
 view.innerHTML=`<div class="q"><div class="bar">${Array.from({length:ROUND},(_,i)=>`<i class="${i<=k?'on':''}"></i>`).join('')}</div>
  <div class="ask"><h2>${esc(q.ask)}</h2><div class="show">${q.show}</div></div>
  <div class="opts ${q.o.length===4?'four':''}">${q.o.map((o,i)=>`<button data-i="${i}">${o.pic?`<span class="em">${o.pic}</span>`:''}${o.num!=null?`<span class="num">${o.num}</span>`:cap(o.t)}</button>`).join('')}</div>
  <div class="talkrow">${PUP}${micBtn('Say it')}<button class="round" id="rep" aria-label="Hear it again">${I.ear}</button></div></div>`;
 const root=view.firstElementChild,B=$$('.opts button');let miss=0,busy=false;
 const alive=()=>root.isConnected&&here==='quiz';
 const gone=new MutationObserver(()=>{if(!root.isConnected){gone.disconnect();res(false)}});gone.observe(view,{childList:true});
 const unlit=()=>B.forEach(b=>b.classList.remove('lit'));
 const read=async()=>{unlit();if(!await say(q.say||q.ask))return;for(let i=0;i<B.length;i++){if(q.o[i].off)continue;unlit();B[i].classList.add('lit');const last=i===B.length-1&&i>0;if(!await say((last?'or ':'')+q.o[i].t+(last?'?':','),{rate:.95}))return unlit()}unlit()};
 const choose=async i=>{if(busy||q.o[i].off)return;stopEars();unlit();
  if(q.o[i].ok){busy=true;hush();B[i].classList.add('yes');const st=S.stats[kind]=S.stats[kind]||[0,0];st[1]++;if(!miss)st[0]++;save();await cheer(q.tell);gone.disconnect();res(alive())}
  else{miss++;q.o[i].off=true;B[i].classList.add('no');sfx.oops();
   const only=miss>=2||q.o.filter(o=>!o.off).length===1;
   if(!await say(`Good try! That is ${q.o[i].num!=null||kind==='colour'?q.o[i].t:kind==='fact'&&/s$/.test(q.o[i].t)?'the '+q.o[i].t:an(q.o[i].t)}.`))return;
   if(only){const j=q.o.findIndex(o=>o.ok);B[j].classList.add('lit');say(`Look! This one is ${q.o[j].t}. Can you tap it?`)}else say('Try again! You can do it!')}};
 B.forEach((b,i)=>b.onclick=()=>choose(i));$('#rep').onclick=read;
 const m=$('#mic');if(m)m.onclick=async()=>{if(busy)return;if(m.classList.contains('on'))return stopEars();unlit();micOn(m,true);const r=await listen(q.o);if(!alive()||busy)return;micOn(m,false);
  if(r.i>=0)choose(r.i);else if(r.why!=='stop')say(micSay[r.why]||micSay.quiet)};
 read()})}

/* ---------- grown-ups ---------- */
function grown(first){stopEars();hush();const st=Object.entries(S.stats),L={colour:'Colours',name:'Things',letter:'Letters',count:'Counting',shape:'Shapes',animal:'Animals',fact:'Thinking'};
 over.className='form';over.innerHTML=first?`<div style="text-align:center">${PUP}</div><h2>Hi, I'm Toffee!</h2><p>A grown-up can type the name that I should cheer for. It stays on this phone.</p>
  <label>Child's first name<input id="fName" autocomplete="off" autocapitalize="words" maxlength="20"></label><button class="btn dark" id="ok">Start playing</button>`
 :`<h2>For grown-ups</h2><div class="two"><label>Child's name<input id="fName" maxlength="20" autocomplete="off" value="${esc(S.name)}"></label><label>Say it like<input id="fSay" maxlength="40" autocomplete="off" placeholder="Spell the sound" value="${esc(S.sayAs)}"></label></div>
  <label>Puppy's name<input id="fPup" maxlength="14" autocomplete="off" value="${esc(pal())}"></label><label>Puppy's voice<select id="fVoice"><option value="">Automatic</option>${voices().map(v=>`<option value="${esc(v.voiceURI)}" ${v.voiceURI===S.voice?'selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>
  <div class="two"><label>Talking speed<select id="fRate">${[[.75,'Slow'],[.9,'Normal'],[1.05,'Fast']].map(r=>`<option value="${r[0]}" ${r[0]===S.rate?'selected':''}>${r[1]}</option>`).join('')}</select></label>
  <label>Quiz choices<select id="fCh">${[2,3,4].map(r=>`<option ${r===S.choices?'selected':''}>${r}</option>`).join('')}</select></label></div>
  <label>Break time after<select id="fRest">${[[10,'10 minutes'],[20,'20 minutes'],[30,'30 minutes'],[0,'Never']].map(r=>`<option value="${r[0]}" ${r[0]===S.rest?'selected':''}>${r[1]}</option>`).join('')}</select></label>
  <button class="btn" id="test">${I.ear}Test the voice</button>
  <h3>Right first time</h3>${st.length?`<div class="prog">${st.map(([k,v])=>`<span>${L[k]}</span><div><i style="width:${v[0]/v[1]*100}%"></i></div><span>${v[0]} of ${v[1]}</span>`).join('')}</div>`:'<p>Play a quiz and the results show up here.</p>'}
  <h3>Spoken answers</h3><p>${!SR?'This browser cannot listen, so the quiz uses tapping only.':S.mic&&S.mic!=='ok'?'The microphone was blocked. Open this page in Safari, tap Say it, and allow the microphone and speech recognition. If it stops in the home screen app, close the app fully and open it again.':'Tap Say it in the quiz, then speak. Allow the microphone and speech recognition when the phone asks.'} The phone's own speech service turns the voice into text, and it may send the sound to its maker to do that. This app keeps no recordings.</p>
  <button class="btn dark" id="ok">Done</button><button class="btn" id="wipe" style="background:none;text-decoration:underline">Start over: clear stars and stickers</button>`;
 over.hidden=false;over.scrollTop=0;
 const take=()=>{S.name=$('#fName').value.trim()||S.name||'Superstar';if(!first){S.pup={...mine(),name:$('#fPup').value.trim()||pal()};S.sayAs=$('#fSay').value.trim();S.voice=$('#fVoice').value;S.rate=+$('#fRate').value;S.choices=+$('#fCh').value;S.rest=+$('#fRest').value}save()};
 $('#ok').onclick=()=>{take();shut();if(!S.pup)return go('build');go('home');say(`Hello ${who()}! I am ${pal()}. Let's play!`,{mood:'happy'})};
 if(first)return;$('#test').onclick=()=>{take();say(`Amazing, ${who()}! I am ${pal()}.`)};
 $('#wipe').onclick=e=>{if(e.target.dataset.sure){S.stars=0;S.stickers=[];S.stats={};save();paint();grown()}else{e.target.dataset.sure=1;e.target.textContent='Tap again to clear everything'}}}
function hold(b,f){let t;const off=()=>{clearTimeout(t);b.classList.remove('hold')};b.addEventListener('pointerdown',()=>{b.classList.add('hold');t=setTimeout(()=>{off();f()},1500)});['pointerup','pointerleave','pointercancel'].forEach(x=>b.addEventListener(x,off));b.addEventListener('contextmenu',e=>e.preventDefault())}
hold($('#gear'),()=>grown());$('#gear').addEventListener('click',()=>{if(over.hidden)$('#title').textContent='Hold the lock'});
$('#stars').onclick=()=>{sfx.pop();go('stickers')};

/* gentle break reminder, counted only while the app is on screen */
let played=0;setInterval(()=>{if(document.hidden||!over.hidden)return;played+=5;if(S.rest&&played>=S.rest*60){played=0;nap()}},5000);
function nap(){stopEars();go('home');over.style.setProperty('--o','#8E7CC3');over.innerHTML=`<h2>${esc(pal())} is sleepy</h2>${PUP}<p>Time for a break. Have a stretch and a drink of water!</p><button class="btn" id="more">Grown-ups: hold to play more</button>`;over.hidden=false;
 say(`I am sleepy, ${who()}. Let's have a little rest. See you soon!`,{hold:true}).then(()=>{if($('#more'))pup('sleep')});hold($('#more'),()=>{shut();go('home')})}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopEars();hush();pup('')}});

/* ---------- start ---------- */
paint();session('playback');if(synth){synth.getVoices();synth.onvoiceschanged=()=>{}}
if(!S.name)grown(true);
else{setBg(BG.home);over.innerHTML=`<h2>Hello, ${esc(S.name)}!</h2>${PUP}<button class="btn dark" id="ok">Tap to play</button>`;over.hidden=false;over.onclick=()=>{shut();if(!S.pup)return go('build');go('home');say(`Hello ${who()}! Let's play!`,{mood:'happy'})}}
if('serviceWorker'in navigator&&location.protocol==='https:'){const old=navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(old&&!over.hidden&&$('#ok')&&!$('#fName'))location.reload()});navigator.serviceWorker.register('sw.js').catch(()=>{})}
