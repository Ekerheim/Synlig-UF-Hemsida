# Synlig UF – hemsida

Hemsidan för Synlig UF, en videobyrå inom Ung Företagsamhet. Den är en vanlig statisk sida i HTML, CSS och JavaScript. Den behöver ingen server eller byggsteg och fungerar på dator, iPad och mobil.

## Vad som finns i mappen

| Fil / mapp | Vad den gör |
|---|---|
| `index.html` | Själva hemsidan, med all text |
| `css/style.css` | Färger, typsnitt, layout och animationer |
| `js/main.js` | Mobilmenyn, animationerna när man scrollar och kontaktformuläret |
| `assets/` | Logga, favicon, app-ikon och bilden som visas när länken delas |
| `404.html` | Sidan som visas om någon går till en adress som inte finns |
| `CNAME` | Talar om för GitHub att sidan ska ligga på synliguf.se |
| `.nojekyll` | Gör att GitHub visar filerna precis som de är (filen är tom, ta inte bort den) |
| `robots.txt`, `sitemap.xml` | Hjälper Google att hitta sidan |

## Innan ni publicerar: fyll i era uppgifter

Öppna `index.html` och sök efter `[`. Allt inom hakparenteser ska bytas ut, till exempel:

- `[PRIS]`: era priser
- `[SKOLA]`, `[Ort]`, `[UF-nummer]`
- `[Namn]` och `[Foto]` för teamet
- `[Kundens namn]` och `[Bild/video från case 1]` för era case
- `[X]` dagar: hur snabbt ni svarar
- `[ER-EPOST]`, `[TELEFON]`, `[ERT-KONTO]` för kontaktuppgifterna

Kontaktformuläret skickar förfrågningar direkt till e-postadressen på raden `var EMAIL = "...";` i `js/main.js`, via den gratis tjänsten [FormSubmit](https://formsubmit.co). Första gången någon skickar formuläret mejlar FormSubmit en aktiveringslänk till den adressen. Klicka på den, annars kommer inga förfrågningar fram.

### Lägga in bilder och video

Lägg bilderna i mappen `assets/`. Byt sedan ut platshållaren i `index.html`. Exempel för ett case:

```html
<div class="case-media"><img src="assets/case1.jpg" alt="Reklamfilm för Kundens namn"></div>
```

För teamet byter ni `<div class="photo">[Foto]</div>` mot:

```html
<div class="photo"><img src="assets/anna.jpg" alt="Anna, VD"></div>
```

Er showreel lägger ni som `assets/showreel.mp4`. Sök efter `SHOWREEL` i `index.html` och ta bort kommentarstecknen runt `<video ...>`-raden. Håll videon under cirka 20 MB, annars blir sidan seg i mobilen. GitHub tillåter inte filer över 100 MB.

## Publicera på GitHub Pages

1. Skapa ett konto på [github.com](https://github.com) om ni inte har ett.
2. Klicka på **+** uppe till höger och välj **New repository**. Ge det ett namn, till exempel `synliguf`, och välj **Public**. På gratiskontot fungerar GitHub Pages bara med publika repon.
3. I det nya repot klickar ni på **uploading an existing file**. Packa upp zip-filen och dra in **allt som ligger i mappen** `synlig-uf-hemsida`: filerna och mapparna `css`, `js` och `assets`. Dra inte in själva mappen, för `index.html` måste ligga överst i repot. Klicka sedan på **Commit changes**.
   - Filen `.nojekyll` syns inte alltid på Mac eller Windows, eftersom filer som börjar med punkt är dolda. Om den inte kommer med, skapa den i repot med **Add file → Create new file**, döp den till `.nojekyll` och spara den tom.
4. Gå till **Settings → Pages**. Under *Build and deployment* väljer ni **Deploy from a branch**, sedan branch **main**, mapp **/(root)**, och trycker på **Save**.
5. Efter en minut eller två är sidan uppe.

## Koppla domänen synliguf.se (Loopia)

Filen `CNAME` talar redan om för GitHub att sidan ska ligga på synliguf.se. Det som återstår görs hos Loopia:

1. Logga in i **Loopia Kundzon**, välj domänen och öppna **DNS-editorn**.
2. Ta bort de gamla **A-** och **CNAME-posterna** under både `@` och `www`. Rör inte MX-posterna, de styr er e-post.
3. Under `@` lägger ni till fyra **A-poster**:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Under `www` lägger ni till en **CNAME-post** som pekar på `ERT-GITHUB-NAMN.github.io`, alltså ert användarnamn på GitHub följt av `.github.io`, utan reponamnet.
5. Vänta. Det brukar ta allt från några minuter upp till ett par timmar.
6. Gå tillbaka till **Settings → Pages** på GitHub. När domänen visar en grön bock kryssar ni i **Enforce HTTPS**, så får sidan hänglåset i webbläsaren. Det kan ta upp till ett dygn innan rutan går att kryssa i.

**Viktigt:** så länge filen `CNAME` finns skickar GitHub alla besökare vidare till synliguf.se. Innan DNS-inställningarna hos Loopia är klara går sidan därför inte att nå. Vill ni testa på `ERT-GITHUB-NAMN.github.io/synliguf` först kan ni ta bort `CNAME` och lägga tillbaka den sen.

## Ändra sidan senare

Klicka på filen i repot på GitHub, sedan på pennikonen (Edit). Gör ändringen och klicka på **Commit changes**. Sidan uppdateras inom en minut. Om ni inte ser ändringen, ladda om sidan med Ctrl+F5 på PC eller Cmd+Shift+R på Mac.

Färgerna ändrar ni överst i `css/style.css`:

```css
--blue:#0162FC;   /* den klarblå bakgrunden */
--navy:#04143E;   /* den mörkblå från loggan */
```

## Testa på er egen dator

Dubbelklicka på `index.html`, så öppnas den i webbläsaren. Bara `404.html` behöver en riktig server för att se rätt ut, och det sköter GitHub.
