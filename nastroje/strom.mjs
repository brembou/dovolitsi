// Jediný zdroj všech kreseb stromu a lavičky na webu (Pepa 2. 1. 2027: „nechci mít víc druhů stromu na webu“).
//   node nastroje/strom.mjs               → assets/kudrlinky/{paticka,lavicka,prazdna,tresen}-<obdobi>.svg a mini.svg
//   node nastroje/strom.mjs --rastr <dir> → podklady pro logo, ikonu webu a záhlaví e-mailu, obrázky z nich dělá nastroje/rastr.py
// Krajinu, témata a drobnosti zahrady kreslí ze stejných tvarů nastroje/zahrada.mjs.
// Bez závislostí, při každém spuštění stejný výsledek. Pohyb je uvnitř každého souboru (POHYB dole), střídání období partials/obdobi.hbs.
// Větvička čtecí lišty a lístky při dočtení vznikají za běhu (assets/js/lib/kresba.js) ze stejných barev a tvarů.
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const nahoda = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mezi = (r, a, b) => +(a + r() * (b - a)).toFixed(1);
const DREVO = '#8a5a3c', KMEN = '#6a432c', TRESEN = '#a5243a', STOPKA = '#43592f';
const OBDOBI = ['jaro', 'leto', 'podzim', 'zima'];
/* na čem kresba leží: terakota = patička, bila = stránka a e-mail (bílý sníh, pára a lístky by na bílé zmizely) */
const PODKLAD = {
  terakota: { zem: { jaro: '#9a4528', leto: '#9a4528', podzim: '#9a4528', zima: '#9a4528' }, snih: '#fff', vlocka: '#fff', para: '#fff', platky: ['#fff', '#f3b9c6'], tmaveListi: '#8e3b20', hrnek: '#fff8f2', stin: '#e9d8cd' },
  bila: { zem: { jaro: '#b9cc8d', leto: '#d8c596', podzim: '#e0c08a', zima: '#dde8ef' }, snih: '#d3e1ea', vlocka: '#b9ccd9', para: '#a1836f', platky: ['#f3b9c6', '#eba3b5'], tmaveListi: '#b4552b', hrnek: '#fff', stin: '#f0dacd', obrys: '#cfa994' },
};

/* ---- strom ---- */
const VETVE = [
  ['M450 240C440 208 418 186 394 173', 17], ['M394 173C380 163 364 156 348 150', 10], ['M394 173C372 142 352 122 328 98', 8],
  ['M350 151C326 143 304 148 284 160', 6], ['M372 160C352 168 338 182 322 196', 5], ['M352 125C348 106 350 92 356 74', 4.5],
  ['M304 149C297 142 291 140 284 140', 3.5], ['M338 109C328 108 318 110 308 116', 3.5],
  ['M452 236C451 204 452 176 451 152', 17], ['M451 152C451 128 449 104 446 84', 10], ['M446 84C444 66 438 52 430 38', 5],
  ['M451 152C436 122 416 100 398 66', 8], ['M448 112C462 86 470 64 474 34', 7], ['M424 110C410 104 396 104 384 110', 4.5],
  ['M408 84C400 78 392 76 382 77', 3.5], ['M469 62C478 54 486 50 496 49', 3.5],
  ['M455 240C466 212 484 190 508 174', 17], ['M508 174C524 163 540 155 556 150', 10], ['M507 174C514 146 530 116 546 88', 8],
  ['M552 151C576 145 596 150 614 162', 6], ['M530 162C552 174 568 190 588 204', 5.5], ['M532 113C546 106 562 104 576 108', 4.5],
  ['M546 88C549 78 550 68 548 56', 4], ['M594 150C602 144 612 142 622 144', 3.5],
];
const vetve = (barva, k = 1, posun = '') => `<g fill="none" stroke="${barva}" stroke-linecap="round"${posun}>${VETVE.map(([d, w]) => `<path d="${d}" stroke-width="${+(w * k).toFixed(1)}"/>`).join('')}</g>`;

// koruna = tři vrstvy elips [cx, cy, rx, ry] od nejtmavší po nejsvětlejší
const PLNA = [
  [[462, 150, 176, 92], [330, 170, 62, 62], [576, 190, 70, 70]],
  [[372, 120, 74, 74], [470, 84, 86, 86], [566, 128, 74, 74], [436, 172, 56, 56]],
  [[350, 92, 38, 38], [438, 52, 46, 46], [540, 92, 36, 36]],
];
const RIDKA = [
  [[340, 166, 46, 40], [586, 186, 46, 42], [470, 128, 92, 50]],
  [[366, 116, 50, 46], [462, 74, 66, 58], [562, 122, 54, 48]],
  [[346, 92, 26, 22], [446, 46, 34, 28], [546, 92, 26, 22]],
];
const koruna = (vrstvy, barvy) => vrstvy.map((v, i) => `<g fill="${barvy[i]}">${v.map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`).join('')}</g>`).join('');
// n lístků nebo květů rozházených kolem elips, od–do = vzdálenost od středu (1 = okraj)
const posyp = (r, vrstvy, n, co, barvy, od, doo, k = 1) => {
  const e = vrstvy.flat();
  return Array.from({ length: n }, (_, i) => {
    const [x, y, a, b] = e[i % e.length], uhel = r() * 6.283, q = mezi(r, od, doo);
    return `<use href="#${co}"${barvy ? ` fill="${barvy[i % barvy.length]}"` : ''} transform="translate(${Math.round(x + Math.cos(uhel) * a * q)} ${Math.round(y + Math.sin(uhel) * b * q)}) rotate(${Math.floor(r() * 360)}) scale(${+(k * mezi(r, 0.7, 1.15)).toFixed(2)})"/>`;
  }).join('');
};
const tresen = (x, y, r, zpozdeni) => `<g class="kdl-tresen" style="animation-delay:-${zpozdeni}s"><path d="M${x} ${y}q-4 ${Math.floor(r * 1.9)}-12 ${r * 3}M${x} ${y}q7 ${Math.floor(r * 1.7)} 14 ${Math.floor(r * 2.8)}" fill="none" stroke="${STOPKA}" stroke-width="2.4"/>`
  + `<circle cx="${x - 13}" cy="${y + r * 3.5}" r="${r}" fill="${TRESEN}"/><circle cx="${x + 15}" cy="${y + r * 3.3}" r="${r}" fill="#b92c44"/><g fill="#f0a6b0"><circle cx="${x - 16}" cy="${y + r * 3.1}" r="2.5"/><circle cx="${x + 12}" cy="${+(y + r * 2.9).toFixed(1)}" r="2.5"/></g></g>`;

const KORUNY = {
  jaro: (r) => koruna(PLNA, ['#e7a6b6', '#f4c6d0', '#fbe0e5']) + posyp(r, PLNA, 46, 'kdl-kvet', null, 0.3, 1.03, 1.15) + posyp(r, PLNA, 16, 'kdl-list', ['#8fae63', '#a9c47c'], 0.9, 1.08, 0.62),
  leto: (r) => koruna(PLNA, ['#4a633c', '#5f7a4d', '#7d9866']) + posyp(r, PLNA.slice(0, 2), 54, 'kdl-list', ['#4a633c', '#5f7a4d', '#6d8a59'], 0.9, 1.05) + posyp(r, PLNA.slice(1), 26, 'kdl-list', ['#7d9866', '#8ba873', '#557044'], 0.2, 0.8, 0.85)
    + tresen(352, 176, 10, 0) + tresen(430, 190, 10, 1.3) + tresen(528, 180, 10, 2.2) + tresen(396, 112, 8, 0.7) + tresen(492, 110, 8, 1.8) + tresen(590, 206, 9, 2.9),
  podzim: (r, p) => koruna(RIDKA, [p.tmaveListi, '#d98432', '#efb450']) + posyp(r, RIDKA, 104, 'kdl-list', ['#b4552b', '#d98432', '#efb450', '#9c3f25', '#e59a3c'], 0.55, 1.35, 1.05),
  zima: (r, p) => vetve(p.snih, p.vetve ? 0.35 : 0.5, ' transform="translate(-1 -4)"') + `<g fill="${TRESEN}"><circle cx="322" cy="204" r="5"/><circle cx="590" cy="213" r="5"/><circle cx="384" cy="117" r="4.5"/></g>`,
};
const strom = (o, r, p) => `<path d="M424 408C440 396 448 300 432 216L474 206C474 300 492 392 514 408Q468 418 424 408Z" fill="${KMEN}"/><path d="M462 210C464 300 480 392 500 410Q507 410 514 408C492 392 474 300 474 206Z" fill="#54331f"/><g class="kdl-koruna">${vetve(KMEN, p.vetve || 1)}${KORUNY[o](r, p)}</g>`;

/* ---- lavička a hrnky ---- */
/* hrnky jsou schválně větší, než odpovídá lavičce: v patičce na telefonu mají pár desítek bodů a musí být poznat na první pohled */
const HRNEK = 1.45, SEDAK = 356;
/* Pára je schválně jen náznak: dva tenké proužky nad hrnkem, které se na chvilku mihnou a zmizí. Nezvětšovat, velká vypadá jako kouř z komína.
   Do ztracena ji dělá přechod průhlednosti, barva je podle podkladu, proto má přechod vlastní jméno. transform a opacity u proužku platí,
   jen když se nehýbe (záhlaví e-mailu, obrázek bez stylů, vypnuté animace), jinak je přebije animace v index.css. */
const STOJI = [['translate(0 -2)', 0.5], ['translate(0 -9) scale(.9)', 0.35]];
const mlha = (p) => `<linearGradient id="kdl-mlha-${p.para.slice(1)}" x1="0" y1="0" x2="0" y2="1">${[[0, 0], [0.35, 0.8], [0.7, 1], [1, 0]].map(([o, k]) => `<stop offset="${o}" stop-color="${p.para}" stop-opacity="${k}"/>`).join('')}</linearGradient>`;
const kour = (x, zpozdeni, p) => `<g fill="url(#kdl-mlha-${p.para.slice(1)})">${[[-7, 0], [6, 3.1]].map(([dx, t], i) => `<g transform="translate(${x + dx} ${Math.round(SEDAK - 35 * HRNEK)}) scale(1.3)"><use href="#kdl-dym" class="kdl-para" transform="${STOJI[i][0]}" opacity="${STOJI[i][1]}" style="animation-delay:-${+(t + zpozdeni).toFixed(1)}s"/></g>`).join('')}</g>`;
const hrnek = (x, strana, obrazek, p) => {
  const ucho = `<path d="M${x + 17 * strana} 330h${7 * strana}q${9 * strana} 0 ${9 * strana} 8.5t${-9 * strana} 8.5h${-8 * strana}" fill="none"`;
  return `<g transform="translate(${+(x * (1 - HRNEK)).toFixed(1)} ${+(SEDAK * (1 - HRNEK)).toFixed(1)}) scale(${HRNEK})">${p.obrys ? `${ucho} stroke="${p.obrys}" stroke-width="7.4"/>` : ''}${ucho} stroke="${p.hrnek}" stroke-width="5"/><path d="M${x - 20} 321h40v26q0 9-9 9h-22q-9 0-9-9z" fill="${p.hrnek}"${p.obrys ? ` stroke="${p.obrys}" stroke-width="1.6"` : ''}/><path d="M${x + 11} 321h9v26q0 9-9 9h-5q5-4 5-10z" fill="${p.stin}"/><ellipse cx="${x}" cy="321" rx="20" ry="3.6" fill="#7a4a30"/>${obrazek(x)}</g>`;
};
const sTresnemi = (x) => `<path d="M${x - 2} 331q-1 4-4 7M${x - 2} 331q2 4 4 7" stroke="${STOPKA}" stroke-width="1.3" fill="none"/><g fill="${TRESEN}"><circle cx="${x - 6}" cy="341" r="3.6"/><circle cx="${x + 3}" cy="340" r="3.6"/></g>`;
const seSrdcem = (x) => `<path d="M${x - 3} 346c-9-6-7-13-3-12q2 0 3 3q1-3 3-3c4-1 6 6-3 12z" fill="${TRESEN}"/>`;
const DEKA = '<path d="M66 280h62l3 62q-5 5-11 0t-11 0-11 0-11 0-11 0-11 0z" fill="#a5303f"/><path d="M80 280l1 62M96 280l1 64M113 280l2 62M66 296h63M65 318h65" stroke="#f1d9c4" stroke-width="3" opacity=".75" fill="none"/>';
/* co si na lavičku donesly (jen když tam stojí hrnky) a co na ni napadalo */
const VECI = { jaro: '', leto: `<g fill="${TRESEN}"><circle cx="318" cy="334" r="8"/><circle cx="333" cy="331" r="8"/><circle cx="347" cy="335" r="8"/></g><path d="M333 324q3-12 12-15" stroke="${STOPKA}" stroke-width="2" fill="none"/><path d="M304 336h58q-2 20-20 20h-18q-18 0-20-20z" fill="#f6e3cf"/><path d="M304 336h58l-1 5h-56z" fill="#9d2235"/>`, podzim: DEKA, zima: DEKA };
const NA_LAVICCE = (p) => ({
  jaro: '<g fill="#f4c6d0"><use href="#kdl-platek" x="316" y="354"/><use href="#kdl-platek" x="344" y="355"/><use href="#kdl-platek" x="96" y="354"/></g>',
  leto: '',
  podzim: `<use href="#kdl-list" fill="#d98432" transform="translate(312 355)"/><use href="#kdl-list" fill="#b4552b" transform="translate(338 356) rotate(-8)"/>`,
  zima: `<g fill="${p.snih}"><path d="M200 285q2-7 9-6t12 0q7 0 8 6zM292 285q2-10 16-8t28 1 30 0q20-2 20 7z"/><path d="M40 358q0-9 14-8t26 1 30 0l8 7zM292 358q8-9 22-8t30 0 32 0q22-2 22 8z"/></g>`,
});
const PTAK = '<path d="M322 276v8M329 276v8" stroke="#5b4030" stroke-width="2"/><path d="M306 256q-16 2-26 10 14 6 28 4z" fill="#6f5a49"/><ellipse cx="324" cy="260" rx="19" ry="17" fill="#8a7360"/><path d="M326 245c14-4 20 8 16 20-3 9-12 12-18 10-8-10-6-22 2-30z" fill="#d1522f"/><path d="M306 254q12 2 13 16-10 3-16-4z" fill="#5f4c3d"/><circle cx="334" cy="249" r="2.4" fill="#1d1512"/><path d="M342 251l9 2-9 3z" fill="#3a2b22"/>';
const CERVENKA = `<g class="kdl-ptak">${PTAK}</g>`;
const MOTYL = '<g transform="translate(40 250)"><g class="kdl-motyl"><g fill="#fff" stroke="#c9687c" stroke-width="1.5"><path class="kdl-kridlo" d="M0 0c4-13 17-14 16-4s-10 8-16 4zM0 2c8 0 13 5 9 10s-9-3-9-10z"/><path class="kdl-kridlo kdl-kridlo--l" d="M0 0c-4-13-17-14-16-4s10 8 16 4zM0 2c-8 0-13 5-9 10s9-3 9-10z"/></g><path d="M0-4v13" stroke="#3a2420" stroke-width="2.4" stroke-linecap="round"/></g></g>';
/* jediná lavička na blogu; stejný tvar se bere i samotný (lavicka.svg) */
const LAVICKA = `<ellipse cx="220" cy="438" rx="190" ry="11" fill="#3c2416" opacity=".22"/><path d="M78 286h14v150H78zM346 286h14v150h-14zM66 366h22v70H66zM350 366h22v70h-22z" fill="${KMEN}"/><g fill="${DREVO}"><rect x="52" y="284" width="334" height="20" rx="4"/><rect x="52" y="314" width="334" height="20" rx="4"/><rect x="40" y="356" width="358" height="18" rx="4"/></g><path d="M44 370h350M56 300h326M56 330h326" stroke="${KMEN}" stroke-width="3" opacity=".5"/>`;
const lavicka = (o, p, hrnky) => LAVICKA
  + (hrnky === 'logo' ? '' : (hrnky ? VECI[o] : '') + NA_LAVICCE(p)[o] + (hrnky ? mlha(p) + kour(172, 0, p) + hrnek(172, 1, sTresnemi, p) + kour(262, 1.7, p) + hrnek(262, -1, seSrdcem, p) : '') + (o === 'zima' ? CERVENKA : ''));

/* ---- co padá ---- */
const pada = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const kus = (x, y, obsah) => `<g transform="translate(${x} ${y})">${obsah}</g>`;
const cesta = (x, y, d, zpozdeni) => `style="--x:${x}px;--y:${y}px;--d:${d}s;animation-delay:-${zpozdeni}s"`;
const PADA = {
  jaro: (r, p) => pada(13, (i) => kus(mezi(r, 300, 620), mezi(r, 120, 240), `<use href="#kdl-platek" class="kdl-pada" fill="${p.platky[i % 2]}" ${cesta(mezi(r, -280, -50), mezi(r, 190, 220), mezi(r, 8, 14), mezi(r, 0, 14))}/>`)) + MOTYL,
  leto: (r) => pada(3, (i) => kus(mezi(r, 330, 580), 210, `<use href="#kdl-list" class="kdl-pada" fill="#5f7a4d" ${cesta(mezi(r, -180, -60), 215, mezi(r, 13, 18), i * 5)}/>`)) + MOTYL,
  podzim: (r) => pada(13, (i) => kus(mezi(r, 310, 620), mezi(r, 110, 220), `<use href="#kdl-list" class="kdl-pada" fill="${['#b4552b', '#d98432', '#efb450'][i % 3]}" ${cesta(mezi(r, -300, -60), mezi(r, 210, 240), mezi(r, 6, 11), mezi(r, 0, 11))}/>`)),
  zima: (r, p) => pada(30, () => kus(mezi(r, 40, 640), mezi(r, -10, 90), `<circle class="kdl-snih" r="${mezi(r, 1.8, 4.2)}" fill="${p.vlocka}" ${cesta(mezi(r, -40, 24), mezi(r, 320, 350), mezi(r, 8, 16), mezi(r, 0, 16))}/>`)),
};

/* ---- složení: do souboru jen ty tvary, které období používá ---- */
const TVARY = {
  'kdl-list': '<path id="kdl-list" d="M0 0C4-9 15-11 23-5C17 5 6 7 0 0Z"/>',
  'kdl-platek': '<path id="kdl-platek" d="M0 0C2-7 9-8 12-3C10 4 4 5 0 0Z"/>',
  'kdl-kvet': '<g id="kdl-kvet"><g fill="#fff3f4"><circle cy="-5.5" r="4.6"/><circle cx="5.2" cy="-1.7" r="4.6"/><circle cx="3.2" cy="4.5" r="4.6"/><circle cx="-3.2" cy="4.5" r="4.6"/><circle cx="-5.2" cy="-1.7" r="4.6"/></g><circle r="2.5" fill="#d9687f"/></g>',
  'kdl-dym': '<path id="kdl-dym" d="M0 0C-7-8 5-14-1-23C-6-31 4-36 1-45C7-36-1-31 4-23C10-14-2-8 0 0Z"/>',
};
const soubor = (telo, viewBox) => {
  const defs = Object.entries(TVARY).filter(([id]) => telo.includes(`#${id}"`)).map(([, d]) => d).join('');
  return `<svg class="kdl" viewBox="${viewBox}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs ? `<defs>${defs}</defs>` : ''}${telo}</svg>\n`;
};
/* lavička pod třešní; hrnky: false = prázdná (ztracená stránka), 'logo' = holá lavička (v pár pixelech by z hrnků byly skvrny),
   padani: false = stojící obrázek; motýl na tmavé patičce vypadá jako smítko, proto jen na světlém podkladu */
function scena(o, podklad, { hrnky = true, padani = true } = {}) {
  // v logu má strom na výšku jen pár desítek bodů, proto silnější větve
  const r = nahoda(77), p = hrnky === 'logo' ? { ...PODKLAD[podklad], vetve: 1.55 } : PODKLAD[podklad];
  return soubor(`<path d="M-10 430C60 402 170 400 320 402S600 400 670 430C560 452 90 452-10 430Z" fill="${p.zem[o]}"/>${strom(o, r, p)}${lavicka(o, p, hrnky)}${padani ? (podklad === 'terakota' ? PADA[o](r, p).replace(MOTYL, '') : PADA[o](r, p)) : ''}`, '0 -18 674.35 470');
}

/* ---- větvička mezi články a pod článkem (viewBox 160 × 134) ---- */
const VETVICKA = `<path d="M4 45C34 33 70 27 104 31C126 33 142 40 157 39C142 45 124 41 103 38C70 34 36 41 5 50Z" fill="${DREVO}"/><path d="M52 34C56 24 62 18 71 13C67 21 62 28 59 34ZM112 34C120 27 127 25 136 25C129 29 123 33 119 36Z" fill="${DREVO}"/><path d="M5 50C36 41 70 34 103 38C124 41 142 45 157 39C142 43 124 38 103 35.500C70 32 36 38 5 50Z" fill="${KMEN}"/>`;
const listek = (x, y, uhel, k, barva) => `<use href="#kdl-list" fill="${barva}" transform="translate(${x} ${y}) rotate(${uhel}) scale(${k})"/>`;
const kvitek = (x, y, k) => `<use href="#kdl-kvet" transform="translate(${x} ${y}) scale(${k})"/>`;
const velkaTresen = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a1a2e"/><circle cx="${x - r * 0.09}" cy="${y - r * 0.09}" r="${r * 0.88}" fill="${TRESEN}"/><ellipse cx="${x - r * 0.38}" cy="${y - r * 0.4}" rx="${r * 0.24}" ry="${r * 0.16}" transform="rotate(-38 ${x - r * 0.38} ${y - r * 0.4})" fill="#f0a6b0"/>`;
const DVE = (x, y) => `<g class="kdl-tresen"><path d="M${x} ${y}C${x - 4} ${y + 22} ${x - 12} ${y + 36} ${x - 17} ${y + 50}M${x} ${y}C${x + 5} ${y + 24} ${x + 13} ${y + 40} ${x + 18} ${y + 56}" fill="none" stroke="${STOPKA}" stroke-width="3" stroke-linecap="round"/>${velkaTresen(x - 18, y + 62, 14)}${velkaTresen(x + 19, y + 68, 14)}</g>`;
const TRESNE = {
  jaro: () => VETVICKA + listek(70, 14, -30, 1, '#8fae63') + listek(136, 26, -8, 0.9, '#a9c47c') + listek(20, 44, 150, 0.9, '#a9c47c')
    + `<g stroke="#eba3b5" stroke-width=".7">${kvitek(36, 36, 1.5)}${kvitek(60, 22, 1.7)}${kvitek(84, 36, 2)}${kvitek(110, 27, 1.6)}${kvitek(128, 44, 1.5)}${kvitek(66, 48, 1.3)}</g>`
    + pada(4, (i) => kus(40 + i * 26, 50, `<use href="#kdl-platek" class="kdl-pada" fill="${['#f3b9c6', '#eba3b5'][i % 2]}" ${cesta(-14 + i * 6, 66, 7 + i * 1.6, i * 2.3)}/>`)),
  leto: () => VETVICKA + listek(70, 14, -24, 1.2, '#7d9866') + listek(82, 33, -28, 1.9, '#5f7a4d') + listek(78, 33, 205, 1.4, '#6d8a59') + listek(135, 26, 2, 1, '#7d9866') + DVE(80, 34),
  podzim: () => VETVICKA + listek(70, 14, -20, 1.3, '#efb450') + listek(34, 41, 70, 1.5, '#d98432') + listek(62, 36, 105, 1.7, '#b4552b') + listek(92, 35, 62, 1.9, '#efb450') + listek(120, 38, 98, 1.5, '#d98432') + listek(135, 26, 8, 1.2, '#9c3f25')
    + pada(3, (i) => kus(48 + i * 32, 62, `<use href="#kdl-list" class="kdl-pada" fill="${['#d98432', '#b4552b', '#efb450'][i]}" ${cesta(12 - i * 14, 58, 6 + i * 1.7, i * 2.6)}/>`)),
  zima: () => VETVICKA + `<path d="M6 44C36 32 70 25.5 104 29.500C126 31.5 142 38 155 37.500C146 33 128 27 105 24C70 21 34 30 6 44Z" fill="${PODKLAD.bila.snih}"/><g fill="${TRESEN}"><circle cx="48" cy="50" r="5"/><circle cx="58" cy="54" r="5"/><circle cx="126" cy="50" r="4.5"/></g><path d="M50 38l-2 8M52 37l5 12M124 40l2 6" stroke="${STOPKA}" stroke-width="1.8" stroke-linecap="round"/>`
    + `<g transform="translate(-122.5 -169) scale(.68)">${PTAK}</g>` + pada(7, (i) => kus(14 + i * 21, 52 + (i * 37) % 22, `<circle class="kdl-snih" r="${1.8 + (i % 3) * 0.6}" fill="${PODKLAD.bila.vlocka}" ${cesta(i % 2 ? 6 : -6, 54, 6 + (i * 1.3) % 5, i * 1.7)}/>`)),
};
/* dvě třešně u „Děkuju, že sis přisedla.“ a u pozvánky po reakci */
const MINI = soubor(listek(42, 18, -14, 1.5, '#5f7a4d') + DVE(42, 18), '0 0 84 104');
/* ikona webu (Ghost → Publication icon): tytéž třešně, jen mohutnější, aby byly čitelné i v 16 px na kartě prohlížeče */
const IKONA = soubor(`<circle cx="50" cy="50" r="50" fill="#fbf0ec"/><path d="M52 20C48 36 38 46 31 58M52 20C56 38 64 50 69 62" fill="none" stroke="${STOPKA}" stroke-width="5" stroke-linecap="round"/>${listek(51, 22, -10, 1.55, '#5f7a4d')}${velkaTresen(30, 66, 19)}${velkaTresen(69, 69, 19)}`, '0 0 100 100');

/* Pohyb je přímo v souboru kresby, takže se hýbe i jako obyčejný <img> nebo pozadí, bez skriptu. Mimo obraz ho zastaví prohlížeč sám.
   transform-box: fill-box jen u prvků, které se hýbou: posunul by i nehybné tvary otočené atributem transform. */
const FB = 'transform-box:fill-box;';
const POHYB = {
  'kdl-koruna': ['.kdl-koruna{transform-box:view-box;transform-origin:452px 235px;animation:kdl-houpe 7s ease-in-out infinite alternate}', 'kdl-houpe'],
  'kdl-tresen': [`.kdl-tresen{${FB}transform-origin:50% 0;animation:kdl-kyve 3.4s ease-in-out infinite alternate}`, 'kdl-kyve'],
  'kdl-para': [`.kdl-para{${FB}transform-origin:50% 100%;opacity:0;animation:kdl-para 6.2s ease-in-out infinite}`, 'kdl-para'],
  'kdl-pada': [`.kdl-pada{${FB}transform-origin:center;opacity:0;animation:kdl-pada var(--d) linear infinite}`, 'kdl-pada'],
  'kdl-snih': [`.kdl-snih{${FB}opacity:0;animation:kdl-snih var(--d) linear infinite}`, 'kdl-snih'],
  'kdl-motyl': [`.kdl-motyl{${FB}animation:kdl-motyl 15s ease-in-out infinite}`, 'kdl-motyl'],
  'kdl-kridlo': [`.kdl-kridlo{${FB}transform-origin:0 50%;animation:kdl-kridlo .28s ease-in-out infinite alternate}.kdl-kridlo--l{transform-origin:100% 50%}`, 'kdl-kridlo'],
  'kdl-ptak': [`.kdl-ptak{${FB}transform-origin:50% 100%;animation:kdl-ptak 9s ease-in-out infinite}`, 'kdl-ptak'],
  'zh-houpe': ['.zh-houpe{transform-origin:60px 14px;animation:zh-houpe 3.6s ease-in-out infinite alternate}', 'zh-houpe'],
  'zh-vlaje': [`.zh-vlaje{${FB}transform-origin:50% 0;animation:zh-vlaje 3s ease-in-out infinite alternate}`, 'zh-vlaje'],
  'zh-plamen': [`.zh-plamen{${FB}transform-origin:50% 100%;animation:zh-plamen 1.3s ease-in-out infinite alternate}`, 'zh-plamen'],
  'zh-zari': ['.zh-zari{animation:zh-zari 3s ease-in-out infinite alternate}', 'zh-zari'],
};
const KROKY = {
  'kdl-houpe': '@keyframes kdl-houpe{from{transform:rotate(-.7deg)}to{transform:rotate(.9deg)}}',
  'kdl-kyve': '@keyframes kdl-kyve{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}',
  'kdl-para': '@keyframes kdl-para{0%{opacity:0;transform:translateY(3px) scale(.8,.6)}20%{opacity:.7}38%{opacity:.5}60%,100%{opacity:0;transform:translateY(-15px) scale(1.25,1.1) skewX(-5deg)}}',
  'kdl-pada': '@keyframes kdl-pada{0%{opacity:0;transform:none}7%{opacity:1}30%{transform:translate(calc(var(--x) * .2),calc(var(--y) * .3)) rotate(90deg)}55%{transform:translate(calc(var(--x) * .72),calc(var(--y) * .55)) rotate(170deg)}90%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(330deg)}}',
  'kdl-snih': '@keyframes kdl-snih{0%{opacity:0;transform:none}8%{opacity:.95}50%{transform:translate(calc(var(--x) * -.6),calc(var(--y) * .5))}92%{opacity:.95}100%{opacity:0;transform:translate(var(--x),var(--y))}}',
  'kdl-motyl': '@keyframes kdl-motyl{0%,100%{transform:none}20%{transform:translate(70px,-52px)}42%{transform:translate(168px,-14px)}60%{transform:translate(214px,-82px)}80%{transform:translate(92px,-98px)}}',
  'kdl-kridlo': '@keyframes kdl-kridlo{from{transform:scaleX(1)}to{transform:scaleX(.25)}}',
  'kdl-ptak': '@keyframes kdl-ptak{0%,60%,72%,100%{transform:none}63%{transform:translate(9px,-15px) rotate(-5deg)}66%{transform:translate(18px,0)}69%{transform:translate(9px,-13px) rotate(5deg)}}',
  'zh-houpe': '@keyframes zh-houpe{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}',
  'zh-vlaje': '@keyframes zh-vlaje{from{transform:rotate(-3deg)}to{transform:rotate(4deg) skewX(3deg)}}',
  'zh-plamen': '@keyframes zh-plamen{from{transform:scale(1,.92)}to{transform:scale(.9,1.08) skewX(4deg)}}',
  'zh-zari': '@keyframes zh-zari{from{opacity:.4}to{opacity:.75}}',
};
/* klidná verze (prefers-reduced-motion): nic se neposouvá, pára jen stojí, padající prvky zmizí */
const KLID = '@media(prefers-reduced-motion:reduce){*{animation:none!important}.kdl-para{opacity:.4}.kdl-pada,.kdl-snih{display:none}}';
const samostatna = (svg) => {
  const tridy = Object.keys(POHYB).filter((c) => new RegExp(`class="[^"]*\\b${c}\\b`).test(svg));
  const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number).map((n, i, v) => v[i]);
  return svg.replace('width="100%" height="100%"', `width="${w}" height="${h}"`)
    .replace(/(<svg[^>]*>)/, tridy.length ? `$1<style>${tridy.map((c) => POHYB[c][0]).join('')}${tridy.map((c) => KROKY[POHYB[c][1]]).join('')}${KLID}</style>` : '$1');
};
const uloz = (cesta, svg) => { const s = svg.replace(/(\.\d*?[1-9])0+(?=\D)/g, '$1').replace(/\d+\.\d{3,}/g, (n) => String(+(+n).toFixed(2))); writeFileSync(cesta, s); console.log(`${cesta.split('/').pop()}  ${(s.length / 1024).toFixed(0)} kB, gzip ${(gzipSync(s).length / 1024).toFixed(1)} kB`); };

/* kreslí jen při přímém spuštění; nastroje/zahrada.mjs si odsud bere tvary */
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const kam = process.argv.indexOf('--rastr') > 0 ? process.argv[process.argv.indexOf('--rastr') + 1] : null;
  for (const o of OBDOBI) {
    if (kam) {
      uloz(`${kam}/logo-${o}.svg`, scena(o, 'bila', { hrnky: 'logo', padani: false }));
      uloz(`${kam}/zahlavi-${o}.svg`, scena(o, 'bila', { padani: false }));
    } else {
      uloz(`assets/kudrlinky/paticka-${o}.svg`, samostatna(scena(o, 'terakota')));
      uloz(`assets/kudrlinky/lavicka-${o}.svg`, samostatna(scena(o, 'bila')));
      uloz(`assets/kudrlinky/prazdna-${o}.svg`, samostatna(scena(o, 'bila', { hrnky: false })));
      uloz(`assets/kudrlinky/tresen-${o}.svg`, samostatna(soubor(`<g transform="translate(9 19) scale(.88)">${TRESNE[o]()}</g>`, '0 0 160 134')));
    }
  }
  if (kam) uloz(`${kam}/ikona.svg`, IKONA);
  else {
    uloz('assets/kudrlinky/mini.svg', samostatna(MINI));
    uloz('assets/kudrlinky/lavicka.svg', samostatna(soubor(LAVICKA, '30 280 378 170')));
  }
}

export { OBDOBI, PODKLAD, PADA, PTAK, MOTYL, DREVO, KMEN, TRESEN, STOPKA, nahoda, mezi, soubor, samostatna, uloz, strom, lavicka, hrnek, mlha, kour, seSrdcem, listek, kvitek, velkaTresen };
