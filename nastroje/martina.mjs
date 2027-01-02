// Úvodní stránka: Martina sedí na své lavičce pod třešní, drží hrnek a druhý vedle ní čeká na čtenářku. Obléká se podle období.
//   node nastroje/martina.mjs   → assets/zahrada/uvod-*.svg
// Ploché tvary, tři tóny, žádné obrysy, stejný jazyk jako strom.mjs. Počátek postavy = místo, kde sedí (x střed, y sedák).
import * as Z from './strom.mjs';
const KUZE='#ecb78f', KUZE2='#d99b73', VLAS='#4a2a1b', VLAS2='#6b3f27', VLAS3='#8c5a38', TR='#a5243a', TR2='#7f1a2c';
const OBLEK={
  jaro:  { top:'#fffdf8', top2:'#efe1cf', sukne:TR, sukne2:TR2, bota:'#8a5a3c', bota2:'#6a432c', klobouk:'slama' },
  leto:  { top:'#fffdf8', top2:'#efe1cf', sukne:TR, sukne2:TR2, bota:'#c98a63', bota2:'#a86c48', klobouk:'slama', kratky:true },
  podzim:{ top:'#e3a13f', top2:'#c98428', sukne:'#4f7488', sukne2:'#3d5c6d', bota:'#7a3d1c', bota2:'#5c2d14', klobouk:'slama' },
  zima:  { top:'#fbf1e2', top2:'#e6d3ba', sukne:TR, sukne2:TR2, bota:'#6a432c', bota2:'#4d3020', klobouk:'kulich', sala:true },
};
const slama=`<g transform="rotate(-7 0 -196)"><path d="M-27-197C-31-236 31-238 28-197Z" fill="#e2b274"/><path d="M8-226C26-224 29-212 28-197H12C14-208 13-218 8-226Z" fill="#cd9452"/><path d="M-27-206Q0-198 28-206V-196H-27Z" fill="${TR}"/><path d="M-60-191C-46-203 46-204 62-194 54-182 30-187 0-187S-48-180-60-191Z" fill="#edc48a"/><path d="M-60-191C-40-189-24-193 0-193S44-192 62-194C54-182 30-187 0-187S-48-180-60-191Z" fill="#cd9452"/></g>`;
const kulich=`<g transform="rotate(-5 0 -196)"><circle cx="-1" cy="-232" r="10" fill="#fff6ea"/><path d="M-29-192C-32-234 32-234 29-192Z" fill="${TR}"/><path d="M8-222C26-218 30-206 29-192H14C17-204 15-214 8-222Z" fill="${TR2}"/><path d="M-32-199Q0-207 32-199V-186Q0-194-32-186Z" fill="#c9485c"/><path d="M-22-201v13M-11-203v13M0-204v13M11-203v13M22-201v13" stroke="${TR}" stroke-width="2"/></g>`;
export function martina(o){
  const b=OBLEK[o];
  const vlasyVzadu=`<path d="M-28-186C-42-162-44-120-40-88-34-76-18-80-14-92L14-92C18-78 36-74 42-86 47-122 44-164 30-188 26-206-24-206-28-186Z" fill="${VLAS}"/>`;
  const krk=`<path d="M-9-152H9V-122L0-108-9-122Z" fill="${KUZE2}"/>`;
  const trup=`<path d="M-13-130C-30-128-44-121-47-104L-41-16C-28-6 28-6 41-16L47-104C44-121 30-128 13-130L0-${b.sala?122:107}Z" fill="${b.top}"/><path d="M13-130C30-128 44-121 47-104L41-16C34-11 26-9 18-8 30-40 30-90 13-130Z" fill="${b.top2}"/>`
    +(b.sala?'':`<path d="M-13-130L0-107 13-130 9-131 0-114-9-131Z" fill="${b.top2}"/>`);
  const nohy=`<path d="M-27 50h17l1 24q0 4-4 4H-36q-4 0-3-4 2-6 10-9z" fill="${b.bota}"/><path d="M7 50h17l3 15q9 3 10 9 1 4-3 4H11q-4 0-4-4z" fill="${b.bota2}"/>`;
  const sukne=`<path d="M-41-20C-54-14-60-4-58 10-56 30-50 46-46 58-34 64-22 54-10 60S18 54 30 60 44 60 48 56C54 40 58 26 58 8 58-4 52-14 41-20 28-10-28-10-41-20Z" fill="${b.sukne}"/><path d="M41-20C52-14 58-4 58 8 58 26 54 40 48 56 44 60 38 62 30 60 40 34 38 0 41-20Z" fill="${b.sukne2}"/><path d="M-22 6Q-24 34-20 57M6 8Q6 34 10 57" stroke="${b.sukne2}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    +(o==='zima'?`<g stroke="#f6d9cf" stroke-width="2.4" fill="none" opacity=".75"><path d="M-57-2Q0 10 58-2M-57 16Q0 28 57 16M-52 36Q0 48 54 36"/><path d="M-38-16Q-42 20-34 58M-6-10Q-8 24-4 58M24-12Q28 22 22 58"/></g>`:'');
  const pr=(s)=>`M${s*40}-109C${s*57}-89 ${s*57}-64 ${s*45}-56L${s*18}-58`, tah=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ruka=(s)=>b.kratky
    ? tah(pr(s),s<0?KUZE:KUZE2,14)+tah(`M${s*39}-107Q${s*49}-96 ${s*52}-84`,b.top2,25)+tah(`M${s*38}-108Q${s*48}-97 ${s*51}-86`,s<0?b.top:b.top2,21)
    : tah(`M${s*40}-108C${s*58}-88 ${s*58}-62 ${s*46}-54L${s*17}-56`,b.top2,23)+tah(pr(s),s<0?b.top:b.top2,19);
  const hrnek=`<g transform="translate(0 -60)"><g fill="#fff" opacity=".85"><g transform="translate(-4 -18) scale(.7)"><use href="#kdl-dym" class="kdl-para"/></g></g><path d="M-16-16H16V6Q16 17 5 17H-5Q-16 17-16 6Z" fill="#fff"/><path d="M8-16H16V6Q16 17 5 17H0Q8 13 8 4Z" fill="#f0dacd"/><ellipse cy="-16" rx="16" ry="3.6" fill="#7a4a30"/><path d="M-3-2q-1 4-4 7M-3-2q2 4 4 6" stroke="#43592f" stroke-width="1.2" fill="none"/><circle cx="-7" cy="7" r="3.2" fill="${TR}"/><circle cx="1" cy="6" r="3.2" fill="${TR}"/></g>`;
  const dlane=`<path d="M-26-66c8-3 13 0 14 6s-3 14-11 15c-8 0-12-5-11-11s3-9 8-10z" fill="${KUZE}"/><path d="M26-66c-8-3-13 0-14 6s3 14 11 15c8 0 12-5 11-11s-3-9-8-10z" fill="${KUZE2}"/>`;
  const sala=b.sala?`<path d="M-24-140Q0-122 24-140 31-132 26-122 0-106-26-122-31-132-24-140Z" fill="${TR}"/><path d="M8-120Q20-114 22-118L30-76 14-72Z" fill="${TR2}"/><path d="M15-74l2 8M21-75l2 8M27-77l2 8" stroke="${TR2}" stroke-width="2.4"/>`:'';
  const oblicej=`<path d="M-24-182C-25-156-14-141 0-141S25-156 24-182C20-204-20-204-24-182Z" fill="${KUZE}"/><path d="M24-182C25-156 14-141 0-141 12-148 17-164 15-194 20-192 23-188 24-182Z" fill="${KUZE2}" opacity=".55"/>`
    +`<g fill="none" stroke="#3a2117" stroke-linecap="round"><path d="M-15-170q5 4.500 10 0M5-170q5 4.500 10 0" stroke-width="2"/><path d="M-16-178q6-3.500 11-.5M5-178.500q6-3 11 .5" stroke-width="1.700" opacity=".75"/></g><path d="M0-169q-3.500 6 1 7.500" fill="none" stroke="${KUZE2}" stroke-width="1.800" stroke-linecap="round"/><path d="M-9.500-157Q0-152.500 9.500-157 7.500-146 0-146T-9.500-157Z" fill="#a8433c"/><path d="M-8.200-156.300Q0-152.500 8.200-156.300 6.500-150.500 0-150.300T-8.200-156.300Z" fill="#fff"/><g fill="#e07f6a" opacity=".4"><circle cx="-15" cy="-160" r="4.500"/><circle cx="15" cy="-160" r="4.500"/></g>`;
  // prameny vpředu: rámují obličej a padají na ramena
  const vlasyVpredu=`<path d="M-3-198C-20-198-28-188-27-172-27-150-36-140-37-118-38-100-34-88-28-82-20-88-20-104-20-118-20-140-22-160-19-174-16-186-8-190-3-198Z" fill="${VLAS}"/><path d="M-30-150C-36-136-38-112-31-90-26-102-28-128-30-150Z" fill="${VLAS3}"/><path d="M-3-198C18-200 29-190 28-172 28-150 37-138 39-118 41-100 38-86 30-78 23-88 22-102 21-118 21-142 23-160 19-174 15-186 6-190-3-198Z" fill="${VLAS2}"/><path d="M31-148C38-130 40-108 32-84 27-100 29-126 31-148Z" fill="${VLAS3}"/>`;
  const nausnice=`<g><path d="M24-160q1 5-1 10M24-160q3 4 5 9" stroke="#43592f" stroke-width="1.300" fill="none"/><path d="M24-160q6-5 9 0-4 4-9 0z" fill="#6d9a4e"/><circle cx="22.500" cy="-147" r="4.200" fill="${TR}"/><circle cx="30" cy="-148.500" r="4.200" fill="#b92c44"/></g>`;
  const hlava=`<g class="zm-hlava"><g transform="rotate(-5 0 -140)">${oblicej}${vlasyVpredu}${nausnice}${b.klobouk==='kulich'?kulich:slama}</g></g>`;
  return `${vlasyVzadu}${nohy}${krk}${trup}${ruka(1)}${ruka(-1)}${sukne}${hrnek}${dlane}${sala}${hlava}`;
}
const VYREZ = '0 -18 674.35 470'; // stejný jako ostatní scény
// hlava se pomalu nakloní k volnému místu vedle
const STYL = '<style>.zm-hlava{transform-box:view-box;transform-origin:0 -140px;animation:zm-h 7s ease-in-out infinite alternate}@keyframes zm-h{0%,35%{transform:rotate(0)}65%,100%{transform:rotate(3deg)}}@media(prefers-reduced-motion:reduce){.zm-hlava{animation:none}}</style>';
for (const o of Z.OBDOBI) {
  const p = { ...Z.PODKLAD.bila, vlocka: '#fff', snih: '#fff', para: '#fff', platky: ['#fff', '#eba3b5'] };
  const lavicka = Z.lavicka(o, p, false).replace(/<g class="kdl-ptak">.*$/s, '');
  const proTebe = `<g transform="translate(150 356) scale(.64) translate(-150 -356)">${Z.mlha(p)}${Z.kour(150, 1.2, p)}${Z.hrnek(150, -1, Z.seSrdcem, p)}</g>`;
  // klidná scéna: z padajících vloček, lístků a květů jen každý třetí kus a žádný motýl
  const pada = Z.PADA[o](Z.nahoda(5), p).replace(Z.MOTYL, '').split(/(?=<g transform="translate\([^)]*\)">)/).filter((_, i) => i % 3 === 0).join('');
  const scena = Z.soubor(`<ellipse cx="470" cy="414" rx="92" ry="9" fill="#3c2416" opacity=".16"/>${Z.strom(o, Z.nahoda(77), p)}${lavicka}${pada}${proTebe}<g transform="translate(276 358) scale(1.04)">${martina(o)}</g>`, VYREZ);
  Z.uloz(`assets/zahrada/uvod-${o}.svg`, Z.samostatna(scena).replace(/<\/svg>\s*$/, STYL + '</svg>\n'));
}
