// Tlačítko Zpět na telefonu zavře otevřené okno (zvětšená fotka, příběh), místo aby odešlo ze stránky.
// zavri = jak okno zavřít; vrací funkce, které se volají při otevření a zavření.
export function zpetZavre(zavri) {
    let otevreno = false;
    window.addEventListener('popstate', () => {
        if (!otevreno) return;
        otevreno = false;
        zavri();
    });
    return {
        otevreno() {
            if (otevreno) return;
            otevreno = true;
            history.pushState({ kdOkno: 1 }, '');
        },
        // zavřené křížkem nebo Esc: uklidit i krok v historii
        zavreno() {
            if (!otevreno) return;
            otevreno = false;
            history.back();
        },
    };
}
