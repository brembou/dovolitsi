# Šablona blogu dovolit.si

Ghost šablona webu [dovolit.si](https://www.dovolit.si). Vychází ze šablony
[Macaw 1.5](https://iristhemes.com/themes/macaw) od Iris Themes (Handlebars, Tailwind 3, Rollup), licence MIT – viz [`LICENSE`](LICENSE).

## Nasazení

Push na `master` spustí GitHub Action [`deploy.yml`](.github/workflows/deploy.yml): `npm run zip` postaví `macaw1.zip`,
GScan ho zkontroluje a akce ho nahraje na Ghost(Pro). Žádný staging není – změny jdou přes pull request.

Název zipu `macaw1` neměnit: Ghost podle něj pozná šablonu a ukládá k ní nastavení z **Settings → Design**.
S jiným názvem by vznikla nová šablona s výchozím nastavením.

## Vývoj

```bash
npm install
npm run dev     # sleduje změny, CSS a JS do assets/built/
npm run build   # produkční build
npm run zip     # build + zip pro Ghost
npm run test    # GScan
```

Pro lokální Ghost symlinkni složku do `content/themes/` a šablonu aktivuj v **Settings**.

## Vzhled: Zahrada pod třešní

Celý blog je jedna zahrada: nebe s krajinou nahoře, třešeň s lavičkou, fotky v rámečku, cestička mezi články a dopis v obálce.
Období (`jaro`, `leto`, `podzim`, `zima`) se mění samo podle data: barvy a krajinu řídí `<html data-obdobi>`, obrázky vybírá
[`partials/obdobi.hbs`](partials/obdobi.hbs).

- Barvy, písma a mezery jsou nahoře v [`assets/css/index.css`](assets/css/index.css); mezery v textu článku drží proměnné
  `--odst`, `--kap`, `--pod` a `--blok` na `.z-telo`, jinde se nepřepisují.
- Nadpisy jsou DM Serif Display (jen normální řez, tučně ne), text Lora, tlačítka a popisky Nunito.
- Kresby se neupravují ručně: [`nastroje/strom.mjs`](nastroje/strom.mjs) dělá třešeň, lavičku a hrnky (`assets/kudrlinky/`),
  [`nastroje/martina.mjs`](nastroje/martina.mjs) Martinu na lavičce na úvodu, [`nastroje/zahrada.mjs`](nastroje/zahrada.mjs) krajinu, místa témat a drobnosti (`assets/zahrada/`). Po změně kresby zvedni `?v=` v CSS.

## Hlavní soubory

- [`default.hbs`](default.hbs) – kostra stránky, [`partials/hlavicka.hbs`](partials/hlavicka.hbs) a [`partials/footer.hbs`](partials/footer.hbs)
- [`index.hbs`](index.hbs) – úvodní stránka, [`partials/vypis.hbs`](partials/vypis.hbs) – seznam článků
- [`post.hbs`](post.hbs) – článek i stránka, [`partials/upravy-obsahu.hbs`](partials/upravy-obsahu.hbs) – cedulky, citáty a obsah článku
- [`partials/komentare.hbs`](partials/komentare.hbs), [`partials/hyvor-pocty.hbs`](partials/hyvor-pocty.hbs) – Hyvor Talk, hrnky se jmény a věta s počtem;
  vzhled uvnitř Hyvoru je `HYVOR_CSS` v [`assets/js/kudrlinky.js`](assets/js/kudrlinky.js)
- [`partials/dopis.hbs`](partials/dopis.hbs), [`partials/zamek.hbs`](partials/zamek.hbs) – odběr pod článkem a u zamčeného příběhu
- [`custom-landing.hbs`](custom-landing.hbs) – pozvánka z reklam (`/prisedni-si/`), její obsah je v Ghostu
- [`custom-recommendations-list.hbs`](custom-recommendations-list.hbs) – ohlasy (`/co-o-mne-rikaji/`)
- [`tag.hbs`](tag.hbs), [`author.hbs`](author.hbs) – témata a autorka
