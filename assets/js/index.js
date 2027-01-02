import { pagination } from "./lib/pagination";
import { initOdberNavrat } from "./odber-navrat";
import { initPortalTexty } from "./portal-texty";
import { initCerstve } from "./cerstve";

/* Nabídka na telefonu a tabletu: panel pod logem. Zavře ji druhý klik, klik mimo, výběr odkazu nebo Esc. */
function initNabidka() {
    const hlava = document.querySelector(".z-hlava");
    const tlacitko = hlava && hlava.querySelector(".z-menu");
    if (!tlacitko) return;
    const popisek = tlacitko.querySelector("span");
    const nazev = popisek.textContent;
    const nastav = (otevrit) => {
        hlava.classList.toggle("z-hlava--otevrena", otevrit);
        tlacitko.setAttribute("aria-expanded", String(otevrit));
        popisek.textContent = otevrit ? popisek.dataset.zavrit : nazev;
    };
    const otevrena = () => hlava.classList.contains("z-hlava--otevrena");
    tlacitko.addEventListener("click", () => nastav(!otevrena()));
    document.addEventListener("click", (e) => {
        if (otevrena() && (!hlava.contains(e.target) || e.target.closest("a, [data-ghost-search]"))) nastav(false);
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && otevrena()) { nastav(false); tlacitko.focus(); }
    });
}

/* Po odeslání e-mailu se pole změní ve zprávu, co dál (třídu přidává formuláři Ghost); ať je celá na obrazovce. */
function initOdberZprava() {
    const klid = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("form.z-odber").forEach((form) => {
        new MutationObserver((_, hlidac) => {
            if (!form.classList.contains("success")) return;
            hlidac.disconnect();
            form.querySelector(".z-hlaska--ok").scrollIntoView({ block: "center", behavior: klid ? "auto" : "smooth" });
        }).observe(form, { attributes: true, attributeFilter: ["class"] });
    });
}

[
    initNabidka,
    initOdberZprava,
    () => pagination(false),
    // Po potvrzení odběru odkaz z uvítací stránky zpět na článek, kde se čtenářka přihlásila
    initOdberNavrat,
    // Přihlašovací a registrační okno Ghostu v našem tónu (Ghost ho má napůl anglicky)
    initPortalTexty,
    // Pás „Čerstvě natrháno“ nad patičkou: kdy to bylo, listování albem, video
    initCerstve,
].forEach((fn) => {
    try { fn(); } catch (e) { console.warn("dovolit.si:", fn.name, e); }
});
