// Zahrada pod třešní: krajina, místa témat a drobnosti kolem textu, ve stejném jazyce jako lavička (ploché tvary, tři tóny, žádné obrysy).
//   node nastroje/zahrada.mjs   → assets/zahrada/*.svg
// Strom, lavičku a hrnky bere ze strom.mjs, aby na webu byl jen jeden druh stromu. Po změně kresby zvedni ?v= v assets/css/index.css.
import * as Z from './strom.mjs';
const { OBDOBI: OB, DREVO, KMEN, TRESEN, STOPKA, PTAK, listek, velkaTresen, kvitek, soubor } = Z;
const N = { // barvy krajiny; stejné hodnoty nebe a k3 má assets/css/index.css ([data-obdobi])
  jaro: { nebe: '#d9ecee', k1: '#c9dfc0', k2: '#b5d195', k3: '#a3c47c', kef: ['#8fb56b', '#f0b9c6'] },
  leto: { nebe: '#ffe6bb', k1: '#dfd9a0', k2: '#c3c77f', k3: '#a9b766', kef: ['#7d9866', '#5f7a4d'] },
  podzim: { nebe: '#fadfc6', k1: '#edc79c', k2: '#dfae74', k3: '#cf985c', kef: ['#d98432', '#b4552b'] },
  zima: { nebe: '#cddfe9', k1: '#dfebf2', k2: '#edf4f8', k3: '#ffffff', kef: ['#7f9a86', '#6a8873'] },
};
const svg = (vb, telo, extra = '') => soubor(telo, vb).replace('width="100%" height="100%"', `width="100%" height="100%" ${extra}`);

/* ---- krajina ---- */
/* Martinina chalupa podle fotky: dlouhá bílá, taškovou střechu má podélně, vlevo vrata s malými dvířky, nahoře řada okýnek.
   Počátek = levý dolní roh, 168 × 100. Je u tématu Rodina. */
const okno = (x, y, w, h, kridla = 1) => `<path d="M${x - 1.6} ${y - 1.6}h${w + 3.2}v${h + 3.2}h${-w - 3.2}z" fill="#8f5530"/><path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#ffd689"/>${kridla > 1 ? `<path d="M${x + w / 2} ${y}v${h}" stroke="#8f5530" stroke-width="1.6"/>` : ''}<path d="M${x - 3} ${y + h + 2.4}h${w + 6}" stroke="#aab3b8" stroke-width="1.6"/>`;
const CHALUPA = (o) => `<path d="M0-66H168V0H0z" fill="#fffaf2"/><path d="M0-66H168v9Q84-53 0-59z" fill="#e9dccb"/><path d="M163-66H168V0H163z" fill="#eadfce"/>`
  + `<path d="M-7-64L17-98H151L176-64z" fill="#c9532c"/><path d="M151-98L176-64H132z" fill="#b04523"/><g stroke="#a33d1e" stroke-width="1.5" opacity=".65" fill="none"><path d="M12-90.500H157M6-82H163M0-73H169"/><path d="M34-98l-9 34M54-98l-6 34M74-98l-3 34M94-98v34M114-98l4 34M134-98l8 34" opacity=".7"/></g><path d="M16-98H152" stroke="#dd6d43" stroke-width="3.5" stroke-linecap="round"/>`
  + (o === 'zima' ? '<path d="M-9-66L16-102H152L178-66Q172-60 165-66 158-74 150-69 141-63 133-73 126-81 117-75 107-68 98-77 90-85 81-77 72-69 62-76 53-83 44-75 35-67 26-73 17-79 10-69 1-59-9-66Z" fill="#fff"/>' : '')
  + `<path d="M-8-64H177" stroke="#87929a" stroke-width="3.6" stroke-linecap="round"/><path d="M3-62q0 6 4 8V0" fill="none" stroke="#98a3aa" stroke-width="2.6"/>`
  + [[16, -53.5], [56, -53.5], [85, -53.5], [127, -53.5], [148, -53.5]].map(([x, y]) => okno(x, y, 10, 5.5)).join('')
  + okno(86, -33, 8.5, 18) + okno(127, -33, 10.5, 18, 2) + okno(148, -33, 10.5, 18, 2)
  + `<path d="M14-41H60V0H14z" fill="#cf9042"/><path d="M19.500-41V0M25-41V0M30.500-41V0M43-41V0M48.500-41V0M54-41V0" stroke="#ab7129" stroke-width="1.400"/><path d="M37-41V0" stroke="#7d4f1c" stroke-width="1.800"/><path d="M38.500-26.500h14V0" fill="none" stroke="#7d4f1c" stroke-width="1.100"/><path d="M15-36h8M15-20h8M15-5h8M59-36h-8M59-5h-8" stroke="#33261d" stroke-width="1.700" stroke-linecap="round"/><circle cx="50" cy="-13" r="1" fill="#33261d"/>`;
/* krajina za textem: jen tři měkké kopce a nebe, nic na nich (Pepa 2. 1. 2027: „jednoduché a klidné“).
   Opakují se zrcadlově (-800 až 2400), aby na širokém monitoru pokračovaly do stran a nemusely se zvětšovat;
   na švech jsou vodorovné (žádný zub) a dva body se překrývají (žádná vlasová linka). */
function krajina(o, vyska = 420) {
  const y = (v) => +(vyska - v).toFixed(1);
  const hreben = (K) => `M-2 ${y(K[0][1])}H0` + K.slice(1).map(([x, v], i) => `${i % 3 ? ' ' : 'C'}${x} ${y(v)}`).join('') + `H1602V${vyska}H-2Z`;
  const zadni = [[0, 228], [130, 228], [330, 294], [560, 232], [790, 170], [900, 330], [1130, 262], [1360, 194], [1470, 262], [1600, 262]];
  const prostredni = [[0, 158], [170, 158], [320, 214], [720, 168], [1120, 122], [1240, 196], [1600, 186]];
  const vlna = (x) => 104 + 24 * Math.cos((x / 1600) * Math.PI * 2) * Math.sin(0.9 + (x / 1600) * Math.PI * 2);
  const predni = `M-2 ${y(vlna(0))}H0` + Array.from({ length: 40 }, (_, i) => `L${(i + 1) * 40} ${y(vlna((i + 1) * 40))}`).join('') + `H1602V${vyska}H-2Z`;
  const kopce3 = [hreben(zadni), hreben(prostredni), predni].map((d, i) => `<path d="${d}" fill="${[N[o].k1, N[o].k2, N[o].k3][i]}"/>`).join('');
  return svg(`-800 0 3200 ${vyska}`, `<g id="k">${kopce3}</g><use href="#k" transform="scale(-1 1)"/><use href="#k" transform="translate(3200 0) scale(-1 1)"/>`, 'preserveAspectRatio="xMidYMax slice"');
}
/* úzký pruh kopců: hlavičky vnitřních stránek a přechod do patičky */
const kopce = (b1, b2) => `<svg viewBox="0 0 1600 120" width="100%" height="100%" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0 62C220 4 430 18 660 52S1120 96 1600 26V121H0Z" fill="${b1}"/><path d="M0 92C300 40 560 66 820 88S1320 104 1600 66V121H0Z" fill="${b2}"/></svg>`;
/* strom s lavičkou bez vlastního kousku země, stojí rovnou v krajině; hrnky podle volby */
function strom(o, hrnky = true, lav = true) {
  const r = Z.nahoda(77), p = { ...Z.PODKLAD.bila, vlocka: '#fff', snih: '#fff', para: '#fff', platky: ['#fff', '#eba3b5'] };
  return soubor(`<ellipse cx="470" cy="414" rx="92" ry="9" fill="#3c2416" opacity=".16"/>${Z.strom(o, r, p)}${lav ? Z.lavicka(o, p, hrnky) : ''}${Z.PADA[o](r, p)}`, '0 -18 674.35 470');
}

/* ---- sedm míst na zahradě = sedm témat (120 × 120) ---- */
const stin = (x = 60, rx = 44) => `<ellipse cx="${x}" cy="108" rx="${rx}" ry="5" fill="#3c2416" opacity=".14"/>`;
const TEMA = {
  rodina: `${stin(60, 56)}<g transform="translate(7 108) scale(.63)">${CHALUPA('jaro')}</g>`,
  hranice: `${stin(60, 52)}<path d="M0 70h22M0 92h22M98 70h22M98 92h22" stroke="#a9684b" stroke-width="6"/><path d="M8 108V56h9v52zM104 108V56h9v52z" fill="#e0bb95"/><path d="M0 108V50h9v58zM15 108V50h7v58zM98 108V50h7v58zM111 108V50h9v58z" fill="#b8694a"/><path d="M22 106V40h9v66zM89 106V40h9v66z" fill="${DREVO}"/><path d="M19 40l7.500-9 7.500 9zM86 40l7.500-9 7.500 9z" fill="${KMEN}"/><path d="M31 54C44 44 56 46 68 58L74 104 31 100z" fill="#a5243a"/><path d="M42 52v48M53 53v50M64 59v44" stroke="#861a2e" stroke-width="2.500"/><circle cx="66" cy="80" r="3" fill="#ffcf73"/>`,
  deti: `${stin(60, 34)}<path d="M2 20C40 8 80 10 118 24" stroke="${KMEN}" stroke-width="8" stroke-linecap="round" fill="none"/>${listek(20, 14, -40, 0.9, '#7d9866')}${listek(96, 16, -10, 1, '#5f7a4d')}<g class="zh-houpe"><path d="M38 15L34 84M84 14l-4 70" stroke="#e7cfae" stroke-width="3"/><rect x="26" y="82" width="62" height="9" rx="3" fill="#a5243a"/><path d="M28 89h58" stroke="#7f1a2c" stroke-width="2.500"/><circle cx="57" cy="70" r="12" fill="#c99567"/><circle cx="49" cy="60" r="5" fill="#c99567"/><circle cx="65" cy="60" r="5" fill="#c99567"/><circle cx="53" cy="69" r="1.600" fill="#3a2319"/><circle cx="61" cy="69" r="1.600" fill="#3a2319"/><ellipse cx="57" cy="74" rx="4" ry="3" fill="#f0dcc2"/></g>`,
  klid: `${stin(60, 50)}<path d="M8 108V24h9v84zM103 108V24h9v84z" fill="${KMEN}"/><path d="M14 40C34 92 86 92 106 40L100 40C84 74 36 74 20 40z" fill="#c46442"/><path d="M14 40C34 92 86 92 106 40" fill="none" stroke="#9c4526" stroke-width="2"/><path d="M34 62l4 14M52 70l2 12M70 69l-3 13M88 60l-5 13" stroke="#ffe3cf" stroke-width="4"/><path d="M26 47q10-14 24-4l-2 20q-14-3-22-16z" fill="#f6e3cf"/>${listek(22, 26, -30, 0.9, '#7d9866')}${listek(14, 20, -120, 0.8, '#5f7a4d')}${listek(108, 22, -40, 0.9, '#7d9866')}`,
  'ze-zivota': `${stin(60, 50)}<path d="M9 108V20h6v88zM105 108V20h6v88z" fill="${KMEN}"/><path d="M12 28Q60 42 108 28" fill="none" stroke="#b08a64" stroke-width="2.500"/><g class="zh-vlaje"><path d="M22 32l9-2 5 5 6-4 9 3 3 13-7 2v27H29V47l-7 1z" fill="#a5243a"/><path d="M29 62h18" stroke="#ffe3cf" stroke-width="4"/></g><g class="zh-vlaje" style="animation-delay:-1s"><path d="M59 36h14v24q0 4 5 6l7 3q4 8-5 9-10 1-16-6-5-4-5-12z" fill="#efb450"/><path d="M59 42h14" stroke="#c46442" stroke-width="4"/></g><g class="zh-vlaje" style="animation-delay:-2s"><path d="M84 35l16-2 2 34H92l-1-16-2 17H79z" fill="#6f93a6"/></g><path d="M28 27v8M48 31v8M63 32v8M88 31v8M99 29v8" stroke="#e0b070" stroke-width="3.500" stroke-linecap="round"/>`,
  'v-sobe': `${stin(60, 22)}<path d="M55 108V74h10v34z" fill="${KMEN}"/><path d="M30 46h60v36q0 4-4 4H34q-4 0-4-4z" fill="#d98a5c"/><path d="M72 46h18v36q0 4-4 4H72z" fill="#c46442"/><path d="M20 50L60 16l40 34z" fill="#9d2235"/><path d="M60 16l40 34H84z" fill="#7f1a2c"/><circle cx="58" cy="63" r="13" fill="#4b2c1d"/><g transform="translate(-149 -116) scale(.68)"><ellipse cx="302" cy="264" rx="15" ry="14" fill="#8a7360"/><path d="M304 253c12-2 14 9 10 19-4 7-12 7-16 3-5-8-2-18 6-22z" fill="#d1522f"/><circle cx="308" cy="256" r="2.600" fill="#1d1512"/><path d="M315 258l9 2-9 3.500z" fill="#3a2b22"/></g><path d="M52 82h12" stroke="${KMEN}" stroke-width="5" stroke-linecap="round"/>`,
  vztah: `${stin(60, 50)}<g transform="translate(-194 -262) scale(1.06)">${Z.hrnek(216, 1, (x) => `<path d="M${x - 3} 346c-9-6-7-13-3-12q2 0 3 3 1-3 3-3c4-1 6 6-3 12z" fill="${TRESEN}"/>`, Z.PODKLAD.bila)}</g><g transform="translate(-10 0)"><path d="M84 52h38v38q0 15-15 15H99q-15 0-15-15z" fill="#a5243a"/><path d="M112 52h10v38q0 15-15 15h-5q10-4 10-15z" fill="#861a2e"/><ellipse cx="103" cy="52" rx="19" ry="4" fill="#7a4a30"/></g>`,
  'aha-momenty': `<circle cx="60" cy="66" r="46" fill="#ffe9b0" opacity=".65" class="zh-zari"/>${stin(60, 26)}<path d="M44 30a16 14 0 0 1 32 0" fill="none" stroke="${KMEN}" stroke-width="4"/><path d="M40 38L60 24l20 14z" fill="#9d2235"/><path d="M42 38h36l4 58H38z" fill="#fff3cf"/><path d="M42 38h36l4 58H38zM60 38v58" fill="none" stroke="${KMEN}" stroke-width="4"/><rect x="34" y="95" width="52" height="10" rx="3" fill="${KMEN}"/><path d="M54 95V80h12v15z" fill="#fffaf2"/><path d="M60 60c8 9 7 18 0 20-7-2-8-11 0-20z" fill="#f2a03d" class="zh-plamen"/><path d="M60 68c4 5 3 10 0 11-3-1-4-6 0-11z" fill="#ffe08a"/>`,
};

/* ---- oddělovače mezi články, pokaždé jiný (180 × 120) ---- */
const trs = (x, o) => o === 'zima' ? `<path d="M${x - 62} 108q20-12 62-12t62 12z" fill="#e3edf3"/>` : `<path d="M${x - 62} 108q20-9 62-9t62 9z" fill="${N[o].k2}"/>`;
const ODDEL = {
  konev: (o) => `${trs(90, o)}<path d="M62 58h50l5 46H57z" fill="#6f93a6"/><path d="M96 58h16l5 46H99z" fill="#587b8e"/><path d="M62 58a25 9 0 0 1 50 0z" fill="#87a9ba"/><path d="M59 84L30 60l5-5 27 14z" fill="#587b8e"/><path d="M24 57l14-10 4 6-13 10z" fill="#87a9ba"/><path d="M112 66c22-6 26 26 3 30" fill="none" stroke="#587b8e" stroke-width="5"/>${o === 'zima' ? `<path d="M76 56C74 40 70 34 66 26M88 56V22M98 56c2-14 8-20 12-28" stroke="${STOPKA}" stroke-width="2.500" fill="none"/><g fill="${TRESEN}"><circle cx="66" cy="26" r="5"/><circle cx="74" cy="38" r="4"/><circle cx="88" cy="20" r="5"/><circle cx="110" cy="27" r="5"/><circle cx="102" cy="40" r="4"/></g>${listek(84, 34, 200, 0.9, '#5f7a4d')}${listek(92, 40, -10, 0.9, '#6a8873')}` : `<path d="M76 56C74 42 68 36 64 30M88 56V24M98 56c2-14 8-18 14-26" stroke="${STOPKA}" stroke-width="2.500" fill="none"/>${o === 'podzim' ? '<g fill="#d98432"><circle cx="64" cy="28" r="9"/><circle cx="88" cy="20" r="10"/><circle cx="113" cy="28" r="9"/></g><g fill="#7a3d1c"><circle cx="64" cy="28" r="3.500"/><circle cx="88" cy="20" r="4"/><circle cx="113" cy="28" r="3.500"/></g>' : `<g fill="${o === 'jaro' ? '#f3a9ba' : '#fff'}">${[[64, 28], [88, 20], [113, 28]].map(([x, y]) => [0, 72, 144, 216, 288].map((a) => `<circle cx="${(x + 6 * Math.cos(a / 57.3)).toFixed(1)}" cy="${(y + 6 * Math.sin(a / 57.3)).toFixed(1)}" r="5"/>`).join('')).join('')}</g><g fill="#efb450"><circle cx="64" cy="28" r="3.500"/><circle cx="88" cy="20" r="3.500"/><circle cx="113" cy="28" r="3.500"/></g>`}${listek(90, 44, -14, 0.9, '#7d9866')}${listek(84, 46, 205, 0.8, '#5f7a4d')}`}`,
  jezek: (o) => `${trs(90, o)}<g class="zh-jezek"><path d="M52 100C44 66 74 48 100 54c22 5 34 26 32 46z" fill="#7a5a45"/><path d="${[[58, 74], [64, 66], [72, 59], [82, 54], [93, 52], [104, 54], [114, 59], [122, 67], [128, 77], [70, 76], [82, 68], [96, 66], [108, 72], [116, 84], [78, 88], [92, 82], [104, 88]].map(([x, y]) => `M${x - 4} ${y + 5}l${((x - 90) / 9).toFixed(1)}-13 5 12z`).join('')}" fill="#5b4030"/><path d="M58 80c-10 2-20 10-24 17 8 6 22 5 32 3z" fill="#e5c7a4"/><circle cx="34" cy="96" r="3.600" fill="#2b1a12"/><circle cx="50" cy="89" r="2.300" fill="#2b1a12"/><path d="M62 101h10M104 101h10" stroke="#c9a57f" stroke-width="5" stroke-linecap="round"/></g>${o === 'leto' ? velkaTresen(98, 46, 8) : listek(84, 52, -20, 1.300, o === 'zima' ? '#b4552b' : N[o].kef[0])}`,
  holinky: (o) => `${trs(90, o)}<path d="M54 34h24v42l14 8q8 5 8 20H54z" fill="#a5243a"/><path d="M54 34h24v9H54z" fill="#c9485c"/><path d="M52 100h50v6H52z" fill="#6d1526"/><path d="M90 40h24v38l14 7q9 5 9 19H90z" fill="#b92c44" transform="rotate(7 110 90)"/><path d="M90 40h24v9H90z" fill="#d86a7c" transform="rotate(7 110 90)"/><path d="M89 100h51v6H89z" fill="#7f1a2c" transform="rotate(3 110 100)"/>${o === 'zima' ? '<path d="M52 34q13-9 28 0v3H52z" fill="#fff"/>' : `<path d="M64 34C62 22 58 18 54 12M70 34c0-12 4-16 8-22" stroke="${STOPKA}" stroke-width="2.500" fill="none"/>${listek(54, 14, -120, 0.8, '#7d9866')}<circle cx="78" cy="11" r="6" fill="#efb450"/><circle cx="53" cy="11" r="6" fill="#fff" stroke="#eba3b5"/>`}`,
  knizka: (o) => `${trs(90, o)}<path d="M50 106V80h80v26z" fill="#9a6a47"/><ellipse cx="90" cy="80" rx="40" ry="11" fill="#d9b48c"/><ellipse cx="90" cy="80" rx="25" ry="6.500" fill="none" stroke="#b9895f" stroke-width="2"/><path d="M56 104V86M72 106V93M108 106V92M122 104V86" stroke="#7d5236" stroke-width="2.500"/>${o === 'zima' ? '' : ''}<path d="M60 72l34-7 8 9-34 8z" fill="#9d2235"/><path d="M68 82l34-8v5l-34 8z" fill="#fff6e8"/><path d="M60 72l8 10v5l-8-10z" fill="#7f1a2c"/><path d="M92 50h26v17q0 8-8 8h-10q-8 0-8-8z" fill="#fff" stroke="#cfa994" stroke-width="1.500"/><path d="M118 54h5q7 0 7 6.500t-7 6.500h-5" fill="none" stroke="#cfa994" stroke-width="4"/><ellipse cx="105" cy="50" rx="13" ry="2.800" fill="#7a4a30"/><path d="M105 68c-7-5-6-10-2.500-9.500q1.700 0 2.500 2.500.8-2.500 2.500-2.500c3.500-.5 4.500 4.500-2.500 9.500z" fill="${TRESEN}"/>`,
  kosik: (o) => `${trs(90, o)}<path d="M48 62C50 14 130 14 132 62" fill="none" stroke="${DREVO}" stroke-width="6"/><g>${[[62, 60], [76, 54], [90, 52], [104, 55], [118, 60], [70, 66], [84, 62], [98, 63], [110, 66]].map(([x, y]) => velkaTresen(x, y, 9)).join('')}</g><path d="M76 46q-2-8 4-14M104 46q2-8-3-12" stroke="${STOPKA}" stroke-width="2.200" fill="none"/>${listek(80, 32, -20, 0.9, '#5f7a4d')}<path d="M42 64h96l-10 42H52z" fill="#c08a5c"/><path d="M44 74h92M47 86h86M50 98h80" stroke="#9a6a47" stroke-width="3"/><path d="M58 65l5 40M74 65l2 40M90 65v40M106 65l-2 40M122 65l-5 40" stroke="#dcae80" stroke-width="3"/><rect x="38" y="60" width="104" height="9" rx="4.500" fill="${DREVO}"/>`,
};

/* větev přes šířku sloupce (obsah článku, dlouhý citát), podle období */
const VET = '<path d="M2 16C120 6 240 22 360 13S560 8 638 15" fill="none" stroke="' + DREVO + '" stroke-width="5" stroke-linecap="round"/>';
const naVetvi = (n, f) => Array.from({ length: n }, (_, i) => f(20 + i * 62, 13 + 3 * Math.sin(i * 1.7), i)).join('');
const listi = (barvy) => naVetvi(10, (x, y, i) => listek(x, y, i % 2 ? 42 : -38, 0.8 + (i % 3) * 0.14, barvy[i % barvy.length]));
const VETEV = {
  jaro: VET + naVetvi(10, (x, y, i) => i % 3 === 1 ? listek(x, y, -38, 0.85, '#8fae63') : `<g stroke="#eba3b5" stroke-width=".8">${kvitek(x, y + (i % 2 ? 2 : -2), 0.95)}</g>`),
  leto: VET + listi(['#5f7a4d', '#7d9866', '#8fae63']),
  podzim: VET + listi(['#d98432', '#b4552b', '#efb450']),
  zima: VET + '<path d="M30 11C110 5 170 8 214 13M300 12C360 7 420 6 470 7M530 6q40-1 74 3" fill="none" stroke="#c6d9e4" stroke-width="4.5" stroke-linecap="round"/>' + [[250, 17], [262, 19], [500, 12], [84, 15]].map(([x, y]) => `<path d="M${x} ${y}v6" stroke="${STOPKA}" stroke-width="1.6"/><circle cx="${x}" cy="${y + 8}" r="3.6" fill="${TRESEN}"/>`).join(''),
};
const PECET = soubor(`<circle cx="50" cy="50" r="46" fill="#9d2235"/><circle cx="50" cy="50" r="46" fill="none" stroke="#c9485c" stroke-width="3" stroke-dasharray="5 6"/><path d="M52 24C48 40 40 48 35 56M52 24c3 15 9 24 13 32" stroke="#ffe3cf" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="34" cy="64" r="10" fill="#ffe3cf"/><circle cx="66" cy="65" r="10" fill="#ffe3cf"/>`, '0 0 100 100');
const SCHRANKA = soubor(`<ellipse cx="110" cy="292" rx="52" ry="7" fill="#3c2416" opacity=".16"/><path d="M100 150h20v142h-20z" fill="${KMEN}"/><path d="M108 150h12v142h-12z" fill="#54331f"/><path d="M44 104C44 72 66 62 84 62h72v92H44z" fill="#c46442"/><path d="M84 62h56c22 0 34 16 34 42v50H118v-50C118 78 104 62 84 62z" fill="#a84e30"/><path d="M50 108C50 82 66 70 82 70s30 12 30 38v40H50z" fill="#54331f"/><g transform="rotate(-9 84 110)"><rect x="52" y="86" width="74" height="48" rx="3" fill="#fffaf2"/><path d="M52 88l37 26 37-26" fill="none" stroke="#e5cfb8" stroke-width="3"/><path d="M89 120c-9-6-7-13-3-12q2 0 3 3 1-3 3-3c4-1 6 6-3 12z" fill="${TRESEN}"/></g><path d="M152 84V34h7v50z" fill="${KMEN}"/><path d="M159 34h26l-7 9 7 9h-26z" fill="#9d2235"/><path d="M40 152h138v8H40z" fill="#7d3a22"/><g transform="translate(-226 -222) ">${PTAK}</g>`, '0 0 220 300');
const SKLENICE = soubor(`<ellipse cx="60" cy="146" rx="42" ry="4" fill="#3c2416" opacity=".15"/><rect x="18" y="34" width="84" height="112" rx="15" fill="#e9eef0"/><path d="M20 46h80v85q0 15-15 15H35q-15 0-15-15z" fill="#8f1b30"/><g>${[[34, 74], [54, 70], [74, 73], [90, 78], [30, 130], [48, 136], [70, 135], [88, 130]].map(([x, y]) => velkaTresen(x, y, 9)).join('')}</g><path d="M26 42v92" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/><path d="M14 34C18 20 30 12 60 12s42 8 46 22l6 12-12-5-9 6-10-6-10 6-11-6-11 6-10-6-10 6-9-6-12 5z" fill="#a5303f"/><path d="M34 16l-9 26M52 12l-4 34M70 12l4 34M88 17l9 25M17 28q43-10 87 0" stroke="#f1d9c4" stroke-width="2.600" opacity=".8" fill="none"/><path d="M15 35q45 9 90 0" stroke="#e7cfae" stroke-width="4" fill="none"/>`, '0 0 120 152');

/* ---- soubory ---- */
const uloz = (jmeno, s) => Z.uloz(`assets/zahrada/${jmeno}.svg`, Z.samostatna(s));
for (const o of OB) {
  uloz(`krajina-${o}`, krajina(o));
  uloz(`strom-${o}`, strom(o));
  uloz(`vetev-${o}`, soubor(VETEV[o], '0 0 640 30'));
  uloz(`dum-${o}`, soubor(TEMA.rodina.replace(CHALUPA('jaro'), CHALUPA(o)), '0 0 120 114'));
  for (const [n, f] of Object.entries(ODDEL)) uloz(`${n}-${o}`, soubor(f(o), '0 0 180 112'));
}
for (const [n, telo] of Object.entries(TEMA)) uloz(`tema-${n}`, soubor(telo, '0 0 120 114'));
uloz('kopce-paticka', kopce('#cf7d52', '#b95a39'));
uloz('pecet', PECET);
uloz('schranka', SCHRANKA);
uloz('sklenice', SKLENICE);
