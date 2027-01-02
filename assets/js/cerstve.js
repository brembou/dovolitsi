import { zpetZavre } from './lib/zpet';

// Pás „Čerstvě natrháno“ (partials/kd-cerstve.hbs). Otevření a zavření příběhu umí prohlížeč sám (atribut popover),
// tady je jen čas podle hodin čtenářky, listování albem, video a přechod na další příběh.

const DEN = 864e5;
const SCHOVAT_PO_DNECH = 21; // starší nejnovější příspěvek by blogu na svěžesti nepřidal
const V_TYDNU = ['v\u00a0neděli', 'v\u00a0pondělí', 'v\u00a0úterý', 've\u00a0středu', 've\u00a0čtvrtek', 'v\u00a0pátek', 'v\u00a0sobotu'];
const MINULE = ['minulou neděli', 'minulé pondělí', 'minulé úterý', 'minulou středu', 'minulý čtvrtek', 'minulý pátek', 'minulou sobotu'];

const pulnoc = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

function castDne(hodina) {
    if (hodina < 5) return 'v\u00a0noci';
    if (hodina < 9) return 'ráno';
    if (hodina < 12) return 'dopoledne';
    return hodina < 18 ? 'odpoledne' : 'večer';
}

// Kdy to bylo, lidsky. Prázdný řetězec = nechat datum, které je v HTML.
export function kdy(cas, ted) {
    const dni = Math.round((pulnoc(ted) - pulnoc(cas)) / DEN);
    if (dni < 0) return '';
    if (dni === 0) return ted - cas < 36e5 ? 'před chvílí' : `dnes ${castDne(cas.getHours())}`;
    if (dni === 1) return `včera ${castDne(cas.getHours())}`;
    if (dni === 2) return 'předevčírem';
    if (dni < 21 && cas.getMonth() === 11 && cas.getDate() === 24) return 'na Štědrý den';
    if (dni < 7) return V_TYDNU[cas.getDay()];
    if (dni < 14) return MINULE[cas.getDay()];
    return dni < 21 ? 'před dvěma týdny' : '';
}

// společné pro všechny příběhy: přechod na další příběh nechá okno otevřené
let zpet = null;
const otevreneOkno = () => document.querySelector('.kd-ig__okno:popover-open');

function initOkno(okno) {
    const fotky = okno.querySelector('.kd-ig__fotky');
    const pocet = okno.querySelector('.kd-ig__pocet');
    const videa = okno.querySelectorAll('video');
    const n = fotky.children.length;
    okno.setAttribute('role', 'dialog');
    okno.setAttribute('aria-label', 'Čerstvě natrháno');
    const kolikata = () => Math.round(fotky.scrollLeft / fotky.clientWidth);

    okno.addEventListener('toggle', (e) => {
        if (e.newState === 'open') {
            zpet.otevreno();
            okno.scrollTop = 0;
            fotky.scrollLeft = 0;
            // náhled videa až teď: atribut poster by se stahoval hned s článkem
            videa.forEach((v) => { v.poster = v.dataset.poster; });
        } else {
            videa.forEach((v) => v.pause());
            setTimeout(() => { if (!otevreneOkno()) zpet.zavreno(); }, 60);
        }
    });

    videa.forEach((video) => {
        const pustit = video.parentNode.querySelector('.kd-ig__pustit');
        pustit.addEventListener('click', () => {
            pustit.hidden = true;
            video.controls = true;
            video.play();
        });
    });

    const dalsi = okno.querySelector('.kd-ig__dalsi');
    if (dalsi) {
        dalsi.addEventListener('click', () => {
            // nejdřív zavřít: okno otevřené zevnitř jiného by zůstalo ležet na něm
            okno.hidePopover();
            const pristi = document.getElementById(dalsi.dataset.dalsi);
            pristi.showPopover();
            pristi.querySelector('.kd-ig__zavrit').focus({ preventScroll: true }); // klávesnice zůstane v příběhu
        });
    }

    // registrační okno Ghostu by se otevřelo pod příběhem
    okno.querySelectorAll('[data-portal]').forEach((b) => b.addEventListener('click', () => okno.hidePopover()));

    if (!pocet) return;
    let ukazana = 0;
    fotky.addEventListener('scroll', () => {
        if (kolikata() === ukazana) return; // otočení telefonu galerii jen dorovná, video má hrát dál
        ukazana = kolikata();
        pocet.textContent = `${ukazana + 1} / ${n}`;
        videa.forEach((v) => v.pause());
    }, { passive: true });
    const listuj = (krok) => fotky.scrollTo({
        left: ((kolikata() + krok + n) % n) * fotky.clientWidth,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
    okno.querySelector('.kd-ig__sipka--zpet').addEventListener('click', () => listuj(-1));
    okno.querySelector('.kd-ig__sipka--dal').addEventListener('click', () => listuj(1));
}

export function initCerstve() {
    // stránka v Ghostu je jen podklad pásu, ke čtení není
    if (document.body.classList.contains('page-cerstve-natrhano')) {
        location.replace('/');
        return;
    }
    const pas = document.querySelector('section.kd-ig');
    if (!pas) return;
    const casy = [...pas.querySelectorAll('time')];
    const ted = new Date();
    const nejnovejsi = Math.max(...casy.map((t) => new Date(t.dateTime)));
    // starý prohlížeč bez popoveru by příběhy vypsal celé pod sebe
    if (!casy.length || ted - nejnovejsi > SCHOVAT_PO_DNECH * DEN || !('popover' in HTMLElement.prototype)) {
        pas.remove();
        return;
    }
    casy.forEach((t) => {
        const text = kdy(new Date(t.dateTime), ted);
        if (text) t.textContent = text;
    });
    zpet = zpetZavre(() => { const okno = otevreneOkno(); if (okno) okno.hidePopover(); });
    pas.querySelectorAll('.kd-ig__okno').forEach(initOkno);
}
