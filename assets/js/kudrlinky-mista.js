/* Lavička pod třešní podle ročního období na dalších místech webu (kresby vyrábí nastroje/strom.mjs).
   Patička a výzva u článků pro odběratelky. Oddělovače na úvodní stránce řeší jen CSS.
   Pravidla: místo na kresbu je rezervované v šabloně (aspect-ratio), kresba se stahuje až těsně před tím, než ji čtenářka
   uvidí, a vkládá se až po události load – nikdy nesoupeří s hlavní fotkou. Klidná verze: [data-anim] v index.css.
   Spouští se z assets/js/index.js (všechny stránky). */
function afterLoad(fn) {
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 200));
    document.readyState === 'complete' ? idle() : window.addEventListener('load', idle, { once: true });
}

function draw(box) {
    const url = box.dataset.kdSrc; // kresbu pro dnešní období vybírá šablona (partials/obdobi.hbs)
    let svg = null;
    let seen = false;
    let done = false;
    const put = () => { if (svg && seen && !done) { done = true; box.innerHTML = svg; } };
    const near = new IntersectionObserver((e) => {
        if (!e.some((x) => x.isIntersecting)) return;
        near.disconnect();
        fetch(url).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
            .then((t) => { svg = t; put(); })
            .catch((err) => { box.classList.add('kd-chyba'); console.warn('kudrlinky: ' + url, err); });
    }, { rootMargin: box.dataset.kdNear || '400px 0px' });
    // kreslit se začne, až je místo ze 40 % vidět – jednou, při dalším posouvání už jen stojí
    const vis = new IntersectionObserver((e) => {
        if (!e.some((x) => x.isIntersecting)) return;
        vis.disconnect();
        seen = true;
        put();
    }, { threshold: 0.4 });
    near.observe(box);
    vis.observe(box);
}

/* Lavička se hýbe pořád, proto se mimo obraz zastaví (.kd-mimo v index.css). */
function zastavMimoObraz(box) {
    new IntersectionObserver((e) => box.classList.toggle('kd-mimo', !e[e.length - 1].isIntersecting)).observe(box);
}

/* Původní logo vložené v textu stránek ukazuje CSS jako stojící kresbu na pozadí (index.css, 1b). Tady se vymění za živou;
   adresu pro dnešní období i s verzí si vezme z toho pozadí, místo má stejný rozměr, takže nic neposkočí. */
function ozivObrazekVTextu() {
    document.querySelectorAll('.gh-content img[src*="dovolit-si-logo-newsletter"]').forEach((img) => {
        const url = (getComputedStyle(img).backgroundImage.match(/url\("?([^")]+)"?\)/) || [])[1];
        if (!url) return;
        const box = document.createElement('span');
        box.className = 'kd-misto kd-text';
        box.setAttribute('aria-hidden', 'true');
        box.dataset.kdSrc = url;
        box.style.setProperty('--kd-zaloha', `url("${url}")`); // když se kresba nenačte, zůstane stojící
        img.replaceWith(box);
    });
}

export function initKudrlinkyMista() {
    if (!('IntersectionObserver' in window) || !('fetch' in window)) return;
    ozivObrazekVTextu();
    const boxes = document.querySelectorAll('[data-kd-src].kd-misto');
    if (!boxes.length) return;
    document.documentElement.classList.add('kd-js');
    afterLoad(() => boxes.forEach((b) => { try { draw(b); } catch (e) { console.warn('kudrlinky:', e); } }));
    document.querySelectorAll('.kd-misto, .kd-404').forEach(zastavMimoObraz);
}
