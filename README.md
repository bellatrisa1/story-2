# Sagor om lilla Ellie och hennes stora äventyr

*En illustrerad digital sagobok av Loona Brix*

![Ellie vilar mot pappas axel vid en stilla skogssjö i den ljusa nordiska sommarnatten.](public/art/solen-himlen.webp)

I en liten röd stuga vid den stora skogen i norr bor lilla Ellie och hennes stora pappa. Tillsammans bakar de magiska bullar, möter skogens märkvärdiga invånare och ger sig ut i en sommarnatt som aldrig riktigt blir mörk.

Boken rymmer tio sagor och ett författarefterord. Illustrationerna följer Ellie och pappa genom årets fyra årstider, från vinterkvällar i stugan till midsommarfesten på den hemliga ängen. Boksidor i gräddvitt och ett mörkblått omslag med gulddetaljer ramar in berättelserna.

## Läs boken

Välj **Öppna boken** och bläddra framåt eller välj en saga i innehållsförteckningen. På breda skärmar visas två sidor som ett uppslag. På smala skärmar visas en sida i taget. Texten fördelas om när läsarens bredd eller höjd ändras.

| Gör så här | För att |
| --- | --- |
| **Föregående**, **Nästa**, **←** eller **→** | Bläddra bakåt eller framåt |
| Svep åt vänster eller höger | Bläddra på en pekskärm |
| **Innehåll** | Gå direkt till en saga eller efterordet |
| **Stäng boken** eller **Esc** | Gå tillbaka till omslaget |
| **Fortsätt läsa** | Återuppta läsningen där du slutade |

Bokmärket sparas lokalt i webbläsaren och följer läspositionen även när sidnumren ändras. Läsaren respekterar webbläsarens inställning för minskad rörelse.

## Innehåll

1. [Ellie och den magiska bullens hemlighet](src/book/manuscripts/ellie-och-den-magiska-bullen.txt)
2. [Alldeles för många gäster](src/book/manuscripts/alldeles-for-manga-gaster.txt)
3. [De förlorade stjärnornas väktare](src/book/manuscripts/de-forlorade-stjarnornas-vaktare.txt)
4. [Ellie och svampkungen](src/book/manuscripts/ellie-och-svampkungen.txt)
5. [Ellies förtrollade soppa](src/book/manuscripts/ellies-fortrollade-soppa.txt)
6. [Ellie och jakten på jultomten](src/book/manuscripts/ellie-och-jakten-pa-jultomten.txt)
7. [Den allra bästa julklappen](src/book/manuscripts/den-allra-basta-julklappen.txt)
8. [Ellie och vårens försvunna nyckel](src/book/manuscripts/ellie-och-varens-forsvunna-nyckel.txt)
9. [Ellie och de sju blommornas fest](src/book/manuscripts/ellie-och-de-sju-blommornas-fest.txt)
10. [Där solen aldrig somnar](src/book/manuscripts/dar-solen-aldrig-somnar.txt)

[Författarens efterord](src/book/manuscripts/forfattarens-efterord.txt) följer efter den tionde sagan.

## Kör lokalt

Projektet är byggt med Next.js, React och TypeScript. Det kräver **Node.js 20.9 eller senare** samt npm.

```sh
npm ci
npm run dev
```

Öppna [localhost:3000](http://localhost:3000) i webbläsaren.

## Typkontroll och bygge

```sh
npm run typecheck
npm run build
```

Typkontrollen granskar TypeScript-koden. Byggsteget exporterar den färdiga webbplatsen till `out/`. Illustrationerna och typsnitten Cormorant Garamond och Lora levereras med webbplatsen.

## Projektstruktur

| Plats | Innehåll |
| --- | --- |
| [`src/book/manuscripts/`](src/book/manuscripts) | De svenska originalmanusen i UTF-8. Tomma rader skiljer stycken åt. |
| [`src/book/edition.ts`](src/book/edition.ts) och [`src/app/page.tsx`](src/app/page.tsx) | Bokens metadata, innehållsförteckning och ordning på sagorna. |
| [`src/book/`](src/book) | Uppslagen för varje saga och efterordet, sidlayout, bläddring och bokmärken. Modulen [`pagination.ts`](src/book/pagination.ts) anpassar sidindelningen efter läsytan. |
| [`src/app/globals.css`](src/app/globals.css) | Omslagets och sidornas formgivning, typografi och färgtoner för årstiderna. |
| [`public/art/`](public/art) och [`public/fonts/`](public/fonts) | Illustrationer i WebP samt lokala typsnitt med licensfiler. |

[Illustrationsunderlaget](art/illustrations.md) samlar dokumentationen för karaktärer och scener.
