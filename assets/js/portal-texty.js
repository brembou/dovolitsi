/* Texty přihlašovacího a registračního okna Ghostu (Portal) v tónu Dovolit.si. Ghost má český překlad neúplný a vyká a na
   Ghost(Pro) ho nejde nastavit, proto texty přepisujeme až v okně. Okno je iframe ze stejné adresy, takže do něj vidíme.
   Každý řádek: [náš text, původní anglicky, dnešní česky, česky z návrhu do Ghostu]. Porovnává se celý text, ne jeho část;
   co v seznamu není (nebo co Ghost přepíše), zůstane tak, jak to Ghost napsal, a okno funguje dál.
   Mění se jen hodnota textového uzlu – prvky vlastní React a jejich výměna by okno shodila. */
const TEXTY = [
    ["Mrkni do e-mailu 🍒", "Now check your email!", "Zkontrolujte svou e-mailovou schránku!"],
    ["Jestli už tu máš účet, čeká na tebe e-mail na adrese {submittedEmailOrInbox}. Klikni na odkaz v\u00a0něm, nebo sem opiš kód.", "If you have an account, an email has been sent to {submittedEmailOrInbox}. Click the link inside or enter your code below.", "Pokud účet existuje, na {submittedEmailOrInbox} byl odeslán e-mail. K přihlášení slouží odkaz v e-mailu nebo kód zadaný níže."],
    ["Jestli už tu máš účet, čeká na tebe v\u00a0e-mailu odkaz k\u00a0přihlášení. Nikde není ani za tři minuty? Koukni do spamu.", "If you have an account, a login link has been sent to your inbox. If it doesn't arrive in 3 minutes, be sure to check your spam folder.", "Odkaz pro přihlášení byl odeslán do vaší e-mailové schránky. Pokud nepřijde do 3 minut, zkontrolujte prosím svou složku nevyžádaných zpráv (spam)."],
    ["Už jen krok. Klikni na odkaz, který ti přišel do e-mailu. Nikde není ani za tři minuty? Koukni do spamu.", "To complete signup, click the confirmation link in your inbox. If it doesn't arrive within 3 minutes, check your spam folder!", "Pro dokončení registrace klikněte na potvrzovací odkaz ve vaší e-mailové schránce. Pokud nepřijde do 3 minut, zkontrolujte prosím složku nevyžádaných zpráv (spam)!"],
    ["Nejdřív sem opiš kód z\u00a0e-mailu", "Enter code above", "Nejprve je potřeba zadat kód"],
    ["Kód z\u00a0e-mailu", "Code", "Kód"],
    ["Ověřuju…", "Verifying...", "Ověřování..."],
    ["Posílám odkaz…", "Sending login link...", "Odesílání přihlašovacího odkazu..."],
    ["Posílám…", "Sending...", "Odesílání..."],
    ["Ještě tu nemáš účet?", "Don't have an account?", "Nemáte účet?"],
    ["Už tu máš své místo?", "Already a member?", "Již jste členem?"],
    ["Přisedám si", "Sign up", "Registrovat se"],
    ["Zkusit znovu", "Retry", "Zkusit znovu"],
    ["tvuj@email.cz", "jamie@example.com"],
    ["Tvoje jméno", "Jamie Larson"],
    ["Napiš sem svůj e-mail", "Enter your email address", "Zadejte svou e-mailovou adresu"],
    ["Napiš sem své jméno", "Enter your name", "Zadejte své jméno"],
    ["V\u00a0e-mailu je asi překlep", "Invalid email address", "Neplatná e-mailová adresa"],
    ["Ještě něco chybí, koukni na povinná pole", "Please fill in required fields", "Prosím vyplňte povinná pole"],
    ["Otevřít Gmail", "Open Gmail", "Otevřít Gmail"],
    ["Otevřít Outlook", "Open Outlook", "Otevřít Outlook"],
    ["Otevřít Yahoo Mail", "Open Yahoo Mail", "Otevřít Yahoo Mail"],
    ["Otevřít Proton Mail", "Open Proton Mail", "Otevřít Proton Mail"],
    ["Otevřít iCloud Mail", "Open iCloud Mail", "Otevřít iCloud Mail"],
    ["Otevřít e-mail", "Open email", "Otevřít e-mail"],
    ["Hezky, že jsi zpátky, {name}!", "Welcome back, {name}!", "Vítejte zpět, {name}!"],
    ["Hezky, že jsi zpátky!", "Welcome back!", "Vítejte zpět!"],
    ["Jsi přihlášená.", "You've successfully signed in.", "Úspěšně jste se přihlásili."],
    ["Přihlášení se nepovedlo, odkaz už neplatí.", "Could not sign in. Login link expired.", "Nelze se přihlásit. Přihlašovací odkaz vypršel."],
    ["Poslat nový odkaz", "Click here to retry", "Klikněte zde pro opakování"],
    ["Hotovo, jsi tu doma. Otevřelo se ti úplně všechno.", "Success! Your account is fully activated, you now have access to all content.", "Úspěch! Váš účet je plně aktivován, nyní máte přístup k veškerému obsahu."],
    ["Hotovo. Odkaz k\u00a0přihlášení najdeš v\u00a0e-mailu.", "Success! Check your email for magic link to sign-in.", "Úspěch! Zkontrolujte svůj e-mail pro magický odkaz k přihlášení."],
    ["Registrace se nepovedla, odkaz už neplatí", "Signup error: Invalid link", "Chyba registrace: Neplatný odkaz"],
    ["Hotovo, nový e-mail je uložený.", "Success! Your email is updated.", "Úspěch! Váš e-mail byl aktualizován."],
    ["E-mail se nezměnil, odkaz už neplatí.", "Could not update email! Invalid link.", "Nelze aktualizovat e-mail! Neplatný odkaz."],
    ["Něco se pokazilo. Zkus to prosím za chvíli.", "Something went wrong, please try again later.", "Něco se pokazilo, zkuste to prosím později."],
    ["Přihlášení se nepovedlo. Zkus to prosím znovu.", "Failed to log in, please try again", "Přihlášení se nezdařilo, zkuste to prosím znovu"],
    ["Odhlášení se nepovedlo. Zkus to prosím znovu.", "Failed to log out, please try again", "Odhlášení se nezdařilo, zkuste to prosím znovu"],
    ["Registrace se nepovedla. Zkus to prosím znovu.", "Failed to sign up, please try again", "Registrace se nezdařila, zkuste to prosím znovu"],
    ["Kód se nepodařilo ověřit. Zkus to prosím znovu.", "Failed to verify code, please try again", "Kód se nepodařilo ověřit, zkuste to prosím znovu"],
    ["E-mail se nepodařilo odeslat. Zkus to prosím znovu.", "Failed to send magic link email", "Přihlašovací e-mail se nepodařilo odeslat"],
    ["Tenhle kód nesedí. Zkus ho opsat znovu.", "Invalid verification code", "Neplatný ověřovací kód"],
    ["Něco se nepovedlo ověřit. Zkus to prosím znovu.", "Unable to verify your request, please try again", "Požadavek se nepodařilo ověřit, zkuste to prosím znovu"],
    ["Něco se pokazilo", "An error occurred", "Došlo k chybě"],
    ["Tenhle odkaz už neplatí.", "This link is no longer valid.", "Tento odkaz už není platný."],
    ["Tenhle e-mail tu zatím neznám. Není v\u00a0něm překlep?", "No member exists with this e-mail address.", "S touto e-mailovou adresou není registrován žádný člen."],
    ["Pokusů bylo moc. Klikni na odkaz v\u00a0e-mailu, nebo si nech poslat nový kód.", "Too many attempts. Use the link in your email or request a new code.", "Příliš mnoho pokusů. Použijte odkaz v e-mailu nebo si vyžádejte nový kód."],
    ["Pokusů bylo moc. Zkus to znovu za {number} min.", "Too many attempts try again in {number} minutes.", "Příliš mnoho pokusů, další bude možný za {number} min."],
    ["Pokusů bylo moc. Zkus to znovu za {number} h.", "Too many attempts try again in {number} hours.", "Příliš mnoho pokusů, další bude možný za {number} h."],
    ["Pokusů bylo moc. Zkus to znovu za {number} min.", "Too many different sign-in attempts, try again in {number} minutes", "Příliš mnoho různých pokusů o přihlášení, další bude možný za {number} min"],
    ["Pokusů bylo moc. Zkus to znovu za {number} h.", "Too many different sign-in attempts, try again in {number} hours", "Příliš mnoho různých pokusů o přihlášení, další bude možný za {number} h"],
    ["Pokusů bylo moc. Zkus to prosím později.", "Too many sign-up attempts, try again later", "Příliš mnoho pokusů o registraci, zkuste to později"],
    ["Hotovo", "Success", "Úspěch"],
    ["Něco se pokazilo", "Error", "Chyba"],
    ["Tvůj účet", "Your account", "Váš účet"],
    ["Dopisy do e-mailu", "Email newsletter", "E-mailový newsletter"],
    ["Nechodí ti e-maily?", "Not receiving emails?", "Nepřicházejí vám e-maily?"],
    ["Napsat mi", "Contact support", "Kontaktovat podporu"],
    ["Co ti má chodit", "Email preferences", "Předvolby e-mailu"],
    ["Dát vědět, když ti někdo odpoví na komentář", "Get notified when someone replies to your comment", "Dostávat upozornění, když někdo odpoví na váš komentář"],
    ["E-maily ti teď nechodí", "You're not receiving emails", "Nedostáváte e-maily"],
    ["E-maily ti teď nechodí", "You're currently not receiving emails", "V současné době nedostáváte e-maily"],
    ["Změnit nastavení", "Update your preferences", "Aktualizovat předvolby"],
    ["Neposílat žádné e-maily", "Unsubscribe from all emails", "Odhlásit se od všech e-mailů"],
    ["Dobře, nic už ti posílat nebudu.", "Unsubscribed from all emails.", "Odhlášeno ze všech e-mailů."],
    ["Uloženo", "Email newsletter settings updated", "Nastavení newsletteru bylo uloženo"],
    ["Uloženo.", "Email preferences updated.", "Předvolby e-mailů byly uloženy."],
    ["Uloženo.", "Comment preferences updated.", "Předvolby komentářů byly uloženy."],
    ["Uloženo", "Account details updated successfully", "Údaje účtu byly uloženy"],
    ["Změnu potvrď odkazem, který ti přišel do e-mailu", "Check your inbox to verify email update", "Změnu e-mailu potvrďte odkazem ve své schránce"],
    ["Uložit se to nepovedlo. Zkus to prosím znovu.", "Failed to update account details", "Údaje účtu se nepodařilo uložit"],
    ["Uložit se to nepovedlo. Zkus to prosím znovu.", "Failed to update account data", "Data účtu se nepodařilo uložit"],
    ["Uložit se to nepovedlo. Zkus to prosím znovu.", "Failed to update newsletter settings", "Nastavení newsletteru se nepodařilo uložit"],
    ["E-mail se nepodařilo odeslat. Zkus to prosím znovu.", "Failed to send verification email", "Ověřovací e-mail se nepodařilo odeslat"],
    ["Hotovo, e-maily ti zase budou chodit", "You have been successfully resubscribed", "Úspěšně jste se opět přihlásili k odběru"],
    ["Nepovedlo se to. Zkus to prosím znovu.", "Your email has failed to resubscribe, please try again", "Obnovení odběru se nezdařilo, zkuste to prosím znovu"],
    ["Tenhle odhlašovací odkaz patří k\u00a0jinému e-mailu, než se kterým jsi přihlášená.", "This unsubscribe link belongs to a different email address than the one you are signed in with."],
    ["Odhlášeno", "Successfully unsubscribed", "Úspěšné odhlášení"],
    ["Nechtěla jsi to? Nastavení změníš", "Didn't mean to do this? Manage your preferences ", "Nechtěli jste to udělat? Spravujte své předvolby "],
    ["Tenhle e-mail jsem nenašla, tak ho nejde odhlásit. Napiš mi prosím.", "We couldn't unsubscribe you as the email address was not found. Please contact the site owner.", "Nemohli jsme vás odhlásit, protože e-mailová adresa nebyla nalezena. Kontaktujte prosím provozovatele webu."],
    ["Nechodí ti e-maily?", "Help! I'm not receiving emails", "Pomoc! Nedostávám e-maily"],
    ["Dopisy ti měly chodit, a\u00a0nic? Tady je pár věcí, které stojí za kontrolu.", "If you're not receiving the email newsletter you've subscribed to, here are a few things to check.", "Pokud nedostáváte e-mailový newsletter, k němuž jste se přihlásili, zde je několik věcí, které můžete zkontrolovat."],
    ["Je tvoje adresa správně?", "Verify your email address is correct", "Ověřte, zda je vaše e-mailová adresa správná"],
    ["Koukni do spamu a\u00a0do Hromadných", "Check spam & promotions folders", "Zkontrolujte složky spam a propagace"],
    ["Přidej si mě do kontaktů", "Create a new contact", "Vytvořit nový kontakt"],
    ["Zeptej se správce svého e-mailu", "Check with your mail provider", "Zkontrolujte u svého poskytovatele e-mailu"],
    ["Napiš mi", "Get in touch for help", "Kontaktujte nás pro pomoc"],
    ["Nezapadly e-maily do spamu, Hromadných nebo Promoakcí? Jestli ano, označ je, že nejsou spam, a\u00a0přesuň je do doručené pošty.", "Make sure emails aren't accidentally ending up in the Spam or Promotions folders of your inbox. If they are, click on \"Mark as not spam\" and/or \"Move to inbox\".", "Ujistěte se, že e-maily nekončí omylem ve složkách Spam nebo Propagace ve vaší schránce. Pokud ano, klikněte na \"Označit jako ne spam\" a/nebo \"Přesunout do doručené pošty\"."],
    ["E-maily jsou vypnuté", "Emails disabled", "E-maily vypnuty"],
    ["Proč se to stalo?", "Why has my email been disabled?", "Proč byl můj e-mail deaktivován?"],
    ["Zase posílat e-maily", "Re-enable emails", "Znovu povolit e-maily"],
    ["E-maily ti nechodí, protože je tvoje schránka odmítla, nebo skončily označené jako spam.", "You're not receiving emails because you either marked a recent message as spam, or because messages could not be delivered to your provided email address.", "Nepřicházejí vám e-maily, protože jste buď označili nedávnou zprávu jako spam, nebo doručování zpráv na vámi zadaný e-mail nefunguje."],
    ["E-mail se nepodařilo odeslat. Zkus to prosím znovu.", "There was an error sending the email, please try again", "E-mail se nepodařilo odeslat, zkuste to prosím znovu"],
    ["Pokusů bylo moc. Zkus to znovu za {number} d.", "Too many attempts try again in {number} days.", "Příliš mnoho pokusů, další bude možný za {number} d."],
    ["Pokusů bylo moc. Zkus to znovu za {number} d.", "Too many different sign-in attempts, try again in {number} days", "Příliš mnoho různých pokusů o přihlášení, další bude možný za {number} d."],
    ["Jestli už tu máš účet, čeká na tebe e-mail. Klikni na odkaz v\u00a0něm, nebo sem opiš kód.", "If you have an account, an email has been sent to your inbox. Click the link inside or enter your code below.", "Pokud účet existuje, na zadanou adresu byl odeslán e-mail. K přihlášení slouží odkaz v e-mailu nebo kód zadaný níže."],
    ["Vítej na lavičce. Teď už jsi součást", "You've successfully subscribed to", "Úspěšně jste se přihlásili k odběru"],
    ["Píšu ti na adresu", "The email address we have for you is", "E-mailová adresa, kterou pro vás máme, je"],
    ["– jestli v\u00a0ní je chyba, opravíš ji v", "— if that's not correct, you can update it in your", "— pokud to není správně, můžete ji aktualizovat v"],
    ["nastavení účtu", "account settings area", "nastavení vašeho účtu"],
    ["Přidej si adresu", "In your email client add", "Ve svém e-mailovém klientu přidejte"],
    ["do kontaktů. Tvoje schránka tak pozná, že mým e-mailům může věřit.", "to your contacts list. This signals to your mail provider that emails sent from this address should be trusted.", "do seznamu kontaktů. Tím dáte svému poskytovateli e-mailu signál, že e-maily odeslané z této adresy jsou důvěryhodné."],
    ["Čteš e-maily na pracovní adrese? Popros vaše IT oddělení, ať povolí e-maily z\u00a0adresy", "If you have a corporate or government email account, reach out to your IT department and ask them to allow emails to be received from", "Pokud máte firemní nebo institucionální e-mailový účet, obraťte se na své IT oddělení a požádejte je, aby povolili přijímání e-mailů od"],
    ["Všechno sedí, a\u00a0e-maily pořád nechodí? Ozvi se mi na", "If you've completed all these checks and you're still not receiving emails, you can reach out to get support by contacting", "Pokud jste provedli všechny tyto kontroly a stále nedostáváte e-maily, můžete požádat o podporu kontaktováním"],
];

const ATRIBUTY = ['placeholder', 'aria-label'];
const PROMENNA = /\{\w+\}/;
const srovnat = (s) => s.replace(/\s+/g, ' ').trim();

const presne = new Map();
const vzory = [];
TEXTY.forEach(([nas, ...puvodni]) => puvodni.forEach((text) => {
    if (!PROMENNA.test(text)) { presne.set(srovnat(text), nas); return; }
    // text s jednou proměnnou (e-mail, jméno, počet minut)
    const [pred, za] = srovnat(text).split(PROMENNA);
    vzory.push({ pred, za, nas });
}));

export function prelozit(text) {
    const cisty = srovnat(text);
    if (!cisty) return null;
    if (presne.has(cisty)) return presne.get(cisty);
    const vzor = vzory.find((v) => cisty.length > v.pred.length + v.za.length && cisty.startsWith(v.pred) && cisty.endsWith(v.za));
    if (!vzor) return null;
    const hodnota = cisty.slice(vzor.pred.length, cisty.length - vzor.za.length);
    return vzor.nas.replace(PROMENNA, () => hodnota);
}

function prepsatText(uzel) {
    const nas = prelozit(uzel.nodeValue);
    if (nas === null) return;
    // mezery kolem zůstávají: věta s tučným slovem nebo odkazem je v okně rozdělená na víc uzlů
    const cely = uzel.nodeValue.match(/^\s*/)[0] + nas + uzel.nodeValue.match(/\s*$/)[0];
    if (cely !== uzel.nodeValue) uzel.nodeValue = cely;
}

function prepsatAtributy(prvek) {
    ATRIBUTY.forEach((nazev) => {
        const hodnota = prvek.getAttribute(nazev);
        const nas = hodnota && prelozit(hodnota);
        if (nas && nas !== hodnota) prvek.setAttribute(nazev, nas);
    });
}

function projit(koren) {
    if (koren.nodeType === Node.TEXT_NODE) { prepsatText(koren); return; }
    if (koren.nodeType !== Node.ELEMENT_NODE || koren.closest('style, script')) return;
    prepsatAtributy(koren);
    koren.querySelectorAll('[placeholder], [aria-label]').forEach(prepsatAtributy);
    const uzly = koren.ownerDocument.createTreeWalker(koren, NodeFilter.SHOW_TEXT);
    while (uzly.nextNode()) if (!uzly.currentNode.parentNode.closest('style')) prepsatText(uzly.currentNode);
}

const sledovane = new WeakSet();

function sledovatRam(ram) {
    const pripojit = () => {
        const dokument = ram.contentDocument;
        if (!dokument || !dokument.body || sledovane.has(dokument)) return;
        sledovane.add(dokument);
        projit(dokument.body);
        new MutationObserver((zmeny) => zmeny.forEach((z) => {
            if (z.type === 'childList') z.addedNodes.forEach(projit);
            else if (z.type === 'characterData') prepsatText(z.target);
            else prepsatAtributy(z.target);
        })).observe(dokument.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATRIBUTY });
    };
    ram.addEventListener('load', pripojit); // Firefox po načtení vymění dokument uvnitř rámu
    pripojit();
}

export function initPortalTexty() {
    const najit = () => document.querySelectorAll('#ghost-portal-root iframe').forEach((ram) => {
        if (sledovane.has(ram)) return;
        sledovane.add(ram);
        sledovatRam(ram);
    });
    let koren = null;
    const napojit = () => {
        koren = document.getElementById('ghost-portal-root');
        if (!koren) return false;
        new MutationObserver(najit).observe(koren, { childList: true, subtree: true });
        najit();
        return true;
    };
    if (napojit()) return;
    // Portal si kořen přidává do <body> sám až po načtení
    const cekani = new MutationObserver(() => { if (napojit()) cekani.disconnect(); });
    cekani.observe(document.body, { childList: true });
}
