# Projektrapport: Fithub

Navn Jack Vestergaard
Holdnummer: h1we080125
Link til github: https://github.com/JackSHansen/Fithub


## 1. Indledning

I forbindelse med prøven har jeg udviklet Fithub, som er en webapplikation til et fitnesscenter. Formålet med løsningen er, at brugere skal kunne få et overblik over hold, se information om de enkelte hold og trænere samt tilmelde sig hold.

Løsningen består af en frontend og et API. Frontenden er lavet i Next.js og React, mens API'et er lavet med Express, TypeScript og Prisma. Databasen er en SQLite-database. Jeg har forsøgt at holde løsningen overskuelig og fokusere på de funktioner, som en bruger vil have mest brug for.

## 2. Beskrivelse af løsningen

På forsiden bliver hold hentet fra API'et. Et hold bliver fremhævet, og de øvrige hold bliver vist i en oversigt. Brugeren kan gå videre til et bestemt hold og se flere detaljer.

Der er også en søgeside, hvor brugeren kan søge efter både hold og trænere. Søgningen foregår løbende, mens brugeren skriver, og resultaterne bliver filtreret ud fra holdets navn, trænerens navn eller begge dele.

På holdets detaljeside kan brugeren se:

- holdets navn og billede
- dag og tidspunkt
- en beskrivelse af holdet
- den tilknyttede træner
- mulighed for at tilmelde sig eller afmelde sig

En bruger, der er logget ind, kan se sine tilmeldinger på siden “My Schedule”. I løsningen er der desuden lavet en regel, så en bruger ikke kan tilmelde sig mere end ét hold på samme dag.

## 3. Argumentation for mine valg

Jeg valgte Next.js og React til frontenden, fordi opgaven består af flere sider og interaktive funktioner. Reacts komponentstruktur gør det muligt at genbruge dele som header, navigation, holdkort og trænerkort. Det betyder blandt andet, at samme type information kan vises ens flere steder i løsningen.

Jeg valgte SCSS-moduler til styling. På den måde er styles knyttet til den enkelte komponent eller side, og det mindsker risikoen for, at styling fra én side påvirker en anden side. Det gjorde det også nemmere for mig at arbejde med layoutet side for side.

Jeg valgte at hente data fra API'et med `fetch`, fordi frontend og backend er adskilt i projektet. Det gør det tydeligt, hvilke data frontend skal bruge, og hvilke funktioner API'et står for. På holddetaljesiden bruges for eksempel et GET-kald til at hente holdet og POST eller DELETE til at oprette eller fjerne en booking.

Til login bruger løsningen et token. Tokenet gemmes i browserens local storage og sendes med som en Bearer-token, når brugeren skal hente eller ændre personlige data. Jeg valgte denne løsning, fordi den var forholdsvis enkel at integrere med det udleverede API.

I databasen har jeg brugt relationer mellem brugere, hold, billeder, ratings og bookings. En booking forbinder en bruger med et hold. Der er også lavet en unik begrænsning på bruger og hold, så den samme bruger ikke kan oprette den samme booking flere gange.

## 4. Redegørelse for kodeelementernes oprindelse

Jeg har selv skrevet og tilpasset den kode, som binder frontend og API sammen. Det gælder blandt andet sidekomponenterne, komponenterne til hold og trænere, søgefunktionen, login-state og booking-flowet.

Projektet er bygget med teknologier og mønstre fra dokumentationen til Next.js, React, Express, Prisma, TypeScript og SCSS. Jeg har brugt dokumentation og eksempler til at forstå, hvordan blandt andet routing, state, `useEffect`, fetch-kald, Prisma-relationer og Bearer-tokens skulle bruges.

Jeg har også brugt hjælp fra søgninger og dokumentation. Jeg har efterfølgende tilpasset eksemplerne til min egen løsning og testet dem i projektet. De konkrete kilder og eventuelle kodeeksempler kan ses i bilagene.

Det er derfor ikke alle kodeelementer, jeg har fundet på helt fra bunden. Min indsats har især bestået i at forstå eksemplerne, få dem til at passe til projektets struktur og tilpasse dem, så de løser den funktion, jeg havde brug for.

## 5. Vurdering af min egen indsats og gennemførelse

Jeg synes, at jeg har arbejdet seriøst med opgaven og fået lavet en fungerende grundløsning. Jeg har især brugt tid på at få frontend og API til at kommunikere med hinanden, fordi fejl i enten URL'er, dataformat eller login hurtigt påvirker flere dele af løsningen.

Jeg synes, at jeg er lykkedes med at lave et sammenhængende brugerflow fra at finde et hold til at se detaljer og tilmelde sig. Søgningen og “My Schedule” gør også, at løsningen har mere funktionalitet end kun statiske sider.

Der er stadig områder, som jeg kunne have arbejdet mere med. Fejlhåndteringen ved nogle af fetch-kaldene kunne være mere ensartet, og brugeroplevelsen kunne forbedres med tydeligere loading states og flere valideringer. Jeg kunne også have nået længere med ratings og med at gøre løsningen mere færdig i forhold til administration af data.


## 6. Særlige punkter til bedømmelse

Jeg vil gerne fremhæve følgende punkter i løsningen:

- Frontend og backend er opdelt i hvert sit projekt.
- Frontenden bruger genanvendelige React-komponenter.
- Brugeren kan logge ind og se sine egne bookinger.
- Brugeren kan tilmelde og afmelde sig et hold.
- Løsningen indeholder en forretningsregel om højst ét hold pr. dag.
- API'et bruger autentifikation på endpoints, hvor der arbejdes med brugerens private data.
- Der er lavet søgning på både hold og trænere.

Et særligt punkt er, at frontendens bookingfunktion ikke kun ændrer det, der bliver vist på siden. Den sender også ændringen til API'et, så bookingen gemmes i databasen. Det gør, at “My Schedule” kan hente de samme oplysninger igen.

## 7. Adgang til løsningen

### Lokal frontend

URL: `http://localhost:3001`

Frontend startes fra mappen `fithub` med:

```bash
npm install
npm run dev
```

### Lokalt API

URL: `http://localhost:3000`

API'et startes fra mappen `Fithub api` med:

```bash
npm install
npm run dev
```

### Loginoplysninger

Brugernavn/e-mail: `[info@webudvikler.dk]`

Password: `[password]`


## 8. Begrænsninger og mulige forbedringer

Hvis jeg havde haft mere tid, ville jeg arbejde videre med en mere ensartet håndtering af fejl og loading under API-kald. Jeg ville også forbedre valideringen af formularer og gøre det tydeligere for brugeren, hvis et API-kald fejler.

Derudover kunne løsningen udvides med en rigtig rating-funktion, bedre responsivt design på alle skærmstørrelser.

## 9. Bilag
