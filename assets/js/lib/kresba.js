/* Kresba za běhu: větvička místo čtecí lišty (závisí na šířce okna) a lístky při dočtení. Tvary a barvy jsou stejné jako
   v nastroje/strom.mjs, který vyrábí všechny ostatní kresby stromu do assets/kudrlinky/. Při změně stromu uprav obojí. */
const DREVO = '#8a5a3c', KMEN = '#6a432c', STOPKA = '#43592f', TRESEN = '#a5243a';
const LIST = 'M0 0C4-9 15-11 23-5C17 5 6 7 0 0Z', PLATEK = 'M0 0C2-7 9-8 12-3C10 4 4 5 0 0Z';
const LISTI = { jaro: ['#8fae63', '#a9c47c'], leto: ['#5f7a4d', '#7d9866'], podzim: ['#d98432', '#b4552b', '#efb450'] };
const PADA = { jaro: ['#f3b9c6', '#eba3b5', '#fff3f4'], leto: ['#5f7a4d', '#7d9866'], podzim: ['#d98432', '#b4552b', '#efb450'], zima: ['#b9ccd9', '#fff'] };
const f = (n) => Math.round(n * 100) / 100;
const mezi = (a, b) => a + (b - a) * Math.random();

const list = (x, y, uhel, k, barva) => `<path d="${LIST}" fill="${barva}" transform="translate(${f(x)} ${f(y)}) rotate(${uhel}) scale(${k})"/>`;
const kvet = (x, y) => `<g transform="translate(${f(x)} ${f(y)}) scale(.42)"><g fill="#fbd9df" stroke="#eba3b5">${[[0, -5.5], [5.2, -1.7], [3.2, 4.5], [-3.2, 4.5], [-5.2, -1.7]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.6"/>`).join('')}</g><circle r="2.5" fill="#d9687f"/></g>`;
const tresen = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${TRESEN}"/><circle cx="${f(x - r * 0.35)}" cy="${f(y - r * 0.35)}" r="${f(r * 0.22)}" fill="#f0a6b0"/>`;
const sklada = (podil, origin, obsah) => `<g data-tw="${f(podil)}" style="opacity:0;transform:scale(.2);transform-box:fill-box;transform-origin:${origin};transition:opacity .35s ease,transform .6s cubic-bezier(.2,.9,.3,1.4)">${obsah}</g>`;

/* 3 · větvička místo čtecí lišty: dřevo se kreslí s čtením, lístky, květy nebo sníh přibývají (data-tw = kde na šířce) */
function twigBar(sirka, obdobi) {
  const W = Math.max(200, Math.round(sirka));
  const yAt = (x) => 6 + Math.sin(x / 61) * 1.3 + Math.sin(x / 19 + 1) * 0.45;
  let d = '';
  for (let x = -2; x <= W + 2; x += 10) d += `${d ? 'L' : 'M'}${x} ${f(yAt(x))}`;
  const cara = (barva, w, posun) => `<path data-tw-line="" d="${d}"${posun ? ` transform="translate(0 ${posun})"` : ''} pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" fill="none" stroke="${barva}" stroke-width="${w}" stroke-linejoin="round"/>`;
  let s = `<path d="${d}" fill="none" stroke="#e5e7eb" stroke-width="1"/>${cara(KMEN, 2.4, 0.5)}${cara(DREVO, 1.8, 0)}`;
  const krok = W < 600 ? 34 : 46;
  for (let x = krok * 0.7, i = 0; x < W - 34; x += krok * (0.85 + ((i * 7) % 5) * 0.08), i++) {
    const nahoru = i % 2 === 0, y = yAt(x) + (nahoru ? -0.6 : 0.9);
    let kus;
    if (obdobi === 'zima') kus = i % 3 === 2 ? `<path d="M${f(x)} ${f(yAt(x))}v3" stroke="${STOPKA}" stroke-width=".8"/>${tresen(x, yAt(x) + 4.4, 1.9)}` : `<path d="M${f(x - 7)} ${f(yAt(x) - 0.7)}q7-4.5 14 0z" fill="#a9c1d1"/>`;
    else if (obdobi === 'jaro' && i % 4 !== 1) kus = kvet(x, nahoru ? y - 1.6 : y + 1.8);
    else if (obdobi === 'leto' && i % 4 === 3) kus = `<path d="M${f(x)} ${f(yAt(x))}l-1.6 4M${f(x)} ${f(yAt(x))}l2 4.4" stroke="${STOPKA}" stroke-width=".7"/>${tresen(x - 2, yAt(x) + 5.6, 1.9)}${tresen(x + 2.3, yAt(x) + 6.2, 1.9)}`;
    else kus = list(x, y, nahoru ? -38 : 48, 0.46, LISTI[obdobi][i % LISTI[obdobi].length]);
    s += sklada(x / W, nahoru ? '0% 100%' : '0% 0%', kus);
  }
  const ex = W - 16, ey = yAt(ex); // na konci článku dozrají dvě třešně
  s += sklada(1, '50% 0%', `${list(ex, ey, -30, 0.36, LISTI.leto[0])}<path d="M${ex} ${f(ey)}q-3 2.5-5 6M${ex} ${f(ey)}q2.6 3 4 6.5" fill="none" stroke="${STOPKA}" stroke-width=".8"/>${tresen(ex - 5, ey + 7.6, 2.5)}${tresen(ex + 4, ey + 8.2, 2.6)}`);
  return `<svg width="${W}" height="16" viewBox="0 0 ${W} 16" style="display:block;overflow:visible" aria-hidden="true">${s}</svg>`;
}

/* 2 · lístky při dočtení: to, co v dnešním období padá ze stromu */
function kousek(obdobi, i, velikost, uhel) {
  const barva = PADA[obdobi][i % PADA[obdobi].length];
  const tvar = obdobi === 'zima' ? `<circle cx="10" cy="10" r="5" fill="${barva}"/>` : `<path d="${obdobi === 'jaro' ? PLATEK : LIST}" fill="${barva}" transform="translate(1 11) scale(${obdobi === 'jaro' ? 1.4 : 0.8})"/>`;
  return `<svg width="${f(velikost)}" height="${f(velikost)}" viewBox="0 0 20 20" style="display:block;overflow:visible;transform:rotate(${f(uhel)}deg)">${tvar}</svg>`;
}
function petals(obdobi, W, H) {
  let h = '';
  for (let i = 0; i < (W < 500 ? 7 : 10); i++) {
    const x = i % 2 ? mezi(W * 0.74, W * 0.95) : mezi(W * 0.03, W * 0.26), zpozdeni = mezi(0, 1.4), doba = mezi(3.8, 5.2), kmit = mezi(0.9, 1.4);
    h += `<div data-anim="" data-anim-hide="" style="position:absolute;left:${f(x)}px;top:-18px;--dx:${f(mezi(-36, 36))}px;--fy:${f(H)}px;animation:kd-fall ${f(doba)}s cubic-bezier(.35,.1,.6,1) ${f(zpozdeni)}s both"><div data-anim="" style="animation:kd-flutter ${f(kmit)}s ease-in-out ${f(zpozdeni)}s ${Math.ceil(doba / kmit)} alternate both">${kousek(obdobi, i, mezi(12, 17), mezi(0, 360))}</div></div>`;
  }
  return h;
}
function petalsStatic(obdobi, W) {
  return [[0.08, 8, 30], [0.15, 14, -40], [0.88, 10, 120]].map(([x, y, uhel], i) => `<div style="position:absolute;left:${f(W * x)}px;top:${y}px">${kousek(obdobi, i, 16, uhel)}</div>`).join('');
}

export { twigBar, petals, petalsStatic };
