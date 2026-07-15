# Delivery OS v2 — Forretningsguide for ejere

<div class="cover-meta">

**Målgruppe:** Forretningsejere, produktejere og interessenter, der skal forstå, hvordan et softwareprojekt bevæger sig fra idé til overdragelse — uden at læse teknisk dokumentation.

**Version:** Delivery OS v2.5.1

</div>

---

## Hvem er denne guide til?

Hvis du ejer eller godkender et softwareprojekt, besvarer Delivery OS fire spørgsmål på hvert trin:

1. **Hvad bygger vi?**
2. **Hvem har formelt godkendt det?**
3. **Hvilket bevis har vi for, at det virker og ser rigtigt ud?**
4. **Hvad er næste sikre skridt — og hvad blokerer fremskridt?**

Delivery OS er et governance-system til AI-assisteret softwarelevering. Dit leveranceteam bruger Cursor til at bygge; Delivery OS sikrer, at de bygger det rigtige, i den rigtige rækkefølge, med dokumenterede beslutninger og beviser, du kan gennemgå.

Denne guide gennemgår hele leveringsforløbet trin for trin.

---

## Den store idé

De fleste softwareprojekter fejler på forudsigelige måder: bygningen starter, før kravene er klare, godkendelser sker i chat og er svære at bevise senere, screenshots og testresultater ligger spredt, og når kravene ændrer sig, bliver den gamle plan aldrig officielt trukket tilbage.

Delivery OS erstatter uformelt fremskridt med en **kontrolleret 13-trins pipeline**. Hvert trin har et klart formål, krævet bevis og en formel godkendelse, før projektet går videre. AI kan arbejde hurtigt; systemet sænker farten på de tidspunkter, hvor forretningsrisikoen er størst.

Delivery OS er **ikke** et projektstyringsværktøj, et designtool eller en erstatning for din dømmekraft. Det er driftsmanualen, der holder leveringen ærlig, sporbar og klar til kundeoverdragelse.

---

## Sådan bevæger et projekt sig

Alle projekter følger samme sekvens. Du kan ikke springe trin over: hvis en gate ikke er opfyldt, bliver projektet stående, indtil manglen er rettet, eller du eksplicit håndterer en ændring.

<div class="pipeline">
<span class="pipeline-step">Trin 0 — Projektopsætning</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 1 — Research og standarder</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Interviewgate (tværgående)</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 2 — Discovery: nuværende tilstand</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 3 — Fremtidig tilstand: journeys og features</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 4 — Prototypeplanlægning</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 5 — Prototypebygning</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 6 — Prototype: visuel og UX-gennemgang</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 7 — Prototypegodkendelse</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 8 — Implementeringsplanlægning</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 9 — Implementering</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 10 — Refaktorering og kvalitetsgennemgang</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 11 — Produktion: visuel og UX-gennemgang</span>
<span class="pipeline-arrow">↓</span>
<span class="pipeline-step">Trin 12 — Kundeoverdragelse</span>
</div>

**Interviewgaten** ligger på tværs af de tidlige faser: centrale forretningsspørgsmål skal besvares, før discovery, design eller byggearbejde behandles som endeligt.

Til enhver tid kan dit leveranceteam køre en validering. Hvis noget krævet mangler — ubesvarede spørgsmål, manglende godkendelser, placeholder-screenshots — fejler projektet lukket, indtil det er rettet. Det beskytter dig mod stille afvigelse.

---

## Trin for trin: alle 13 faser

Hver fase nedenfor følger samme struktur: hvad der sker, din rolle, hvad der skal være sandt for at gå videre, og typiske blokeringer.

---

<div class="phase-card">

### Trin 0 — Projektopsætning

<div class="phase-label">Hvad sker der?</div>

Leveranceteamet opretter projektets governance-struktur: konfiguration, mappestruktur, officiel statusopfølgning og Cursor-regler, der styrer AI-arbejdet. Projektets "spilleregler" (teknologistak, kvalitetsforventninger, gennemgangsværktøjer) registreres i én konfigurationsfil og låses, når de er aftalt.

<div class="phase-label">Din rolle</div>

Bekræft projektets omfang og **opsætningstilstand**. Du behøver ikke selv køre opsætningen — men du bør vide, at dette trin findes, så senere godkendelser har et ordentligt fundament.

| Tilstand | Brug når | Hvad det betyder for dig |
|----------|----------|--------------------------|
| **light** | Interne værktøjer, spikes, repos uden kundegodkendelse | Lettere interview, ingen Frame.io, færre formelle godkendelseskrav |
| **standard** | Standard kunde- og interessentprojekter | Fuld governance med enforcement; Frame.io er valgfrit |
| **full** | Kundeprojekter med Frame.io og CI-enforcement | Strammest godkendelsesforløb — eksterne gennemgangsværktøjer og automatiserede kvalitetsgates aktiveret |

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Leveringsstrukturen er initialiseret.
- Projektkonfigurationen er gyldig og, når den er klar, låst, så reglerne ikke kan ændres i det skjulte.
- Cursor governance-plugin er installeret, så AI-assistenter følger samme proces.

<div class="phase-label">Typiske blokeringer</div>

- Manglende eller placeholder-konfiguration.
- Adapter ikke låst, mens teamet forsøger at godkende senere faser (krævet i `standard`- og `full`-tilstand).

</div>

<div class="phase-card">

### Trin 1 — Research og standarder

<div class="phase-label">Hvad sker der?</div>

Før design eller bygning identificerer teamet **autoritative kilder**: officiel framework-dokumentation, tilgængelighedsstandarder og kvalitetsregler, der styrer alle senere beslutninger. Disse registreres i et standardsnapshot, der bliver referencen for journeys, features og implementering.

<div class="phase-label">Din rolle</div>

Validér, at standarderne matcher dine forventninger (for eksempel tilgængelighedsniveau, understøttede platforme, integrationsgrænser). Her bliver "vi følger officiel best practice" et dokumenteret faktum — ikke en antagelse.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Et research- og standardsnapshot er registreret og godkendt for denne fase.

<div class="phase-label">Typiske blokeringer</div>

- Standardsnapshot mangler eller er ikke godkendt.
- Interviewspørgsmål er stadig ubesvarede (se regler nedenfor).

</div>

<div class="phase-card">

### Trin 2 — Discovery: nuværende tilstand

<div class="phase-label">Hvad sker der?</div>

Teamet dokumenterer **hvad der findes i dag**: nuværende workflows, systemer, pain points og begrænsninger. Gamle noter og screenshots klassificeres — stadig gyldige, forældede eller kun baggrund — i stedet for at blive antaget som sandhed.

<div class="phase-label">Din rolle</div>

Gennemgå fortællingen om nuværende tilstand for nøjagtighed. Ret alt, der ikke matcher, hvordan forretningen faktisk fungerer i dag. Discovery er kun nyttig, hvis den er ærlig.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Bevis for nuværende tilstand er registreret (for eksempel strukturerede noter plus understøttende captures af det live eller gamle system).

<div class="phase-label">Typiske blokeringer</div>

- **Legacy intake ufuldstændig** — på migrerede eller eksisterende projekter skal gammel dokumentation formelt klassificeres, før den kan betros (se regler nedenfor).
- Interview ufuldstændigt — discovery kan ikke fortsætte, mens centrale forretningsspørgsmål stadig er åbne.
- Dokumentation af nuværende tilstand modsiger godkendte interview-svar.

</div>

<div class="phase-card">

### Trin 3 — Fremtidig tilstand: journeys og features

<div class="phase-label">Hvad sker der?</div>

Dette er kerne-designtrinnet. Teamet definerer:

- **Journeys** — komplette forretningsforløb (for eksempel "kundehenvendelse til gennemført besøg").
- **Features** — konkrete bygbare kapabiliteter, der understøtter disse forløb.
- **Documentation-first mapping** — hvert trin i hver journey skal kædes til mindst én feature, og hver feature skal citere autoritative standarder.

Dokumenter er opdelt for din bekvemmelighed:

- **Review-mappe** — resuméer i klart sprog og interessentpakker, du bør læse og godkende.
- **Internal-mappe** — detaljerede maskinspecifikationer og officielle dokumentationsreferencer til leveranceteamet og AI.

Et master review-indeks lister alle filer, der kræver din opmærksomhed.

<div class="phase-label">Din rolle</div>

Læs journey-resuméer og feature-resuméer. Bekræft, at de beskriver, hvad du vil have produktet til at gøre. Udfordr alt, der er vagt, mangler eller ikke stemmer overens med, hvordan din forretning fungerer. Godkend denne fase, når den fremtidige tilstand matcher din intention.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Specifikation af fremtidig tilstand er godkendt.
- Hver journey har en registreret skriftlig specifikation.
- Hver feature har en fuld spec og registrerede officielle dokumentationsreferencer.
- Hvert journey-trin refererer til features, der er fuldt dokumenteret.

<div class="phase-label">Typiske blokeringer</div>

- Journey-trin uden tilknyttede features.
- Features dokumenteret, men aldrig refereret af noget journey-trin.
- Manglende citater til godkendte standarder.
- Review-indeks lister ikke reelle review-stier.

</div>

<div class="phase-card">

### Trin 4 — Prototypeplanlægning

<div class="phase-label">Hvad sker der?</div>

Teamet beslutter **hvad prototypen skal bevise**, før fuld bygning: hvilke journeys der skal forhåndsvises, hvilke skærme der betyder noget, og hvad "god nok til gennemgang" betyder. Det holder prototypearbejdet fokuseret og billigere end at bygge hele produktet.

<div class="phase-label">Din rolle</div>

Aftal prototypeomfanget. Beslut, hvilke forløb der er kritiske at se og godkende visuelt, før I forpligter jer til fuld implementering.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Prototypeplandokument godkendt for denne fase.

<div class="phase-label">Typiske blokeringer</div>

- Plan mangler eller er ikke godkendt.
- Prototypeomfang uklart — forsøg på at forhåndsvise alt på én gang.

</div>

<div class="phase-card">

### Trin 5 — Prototypebygning

<div class="phase-label">Hvad sker der?</div>

Leveranceteamet bygger en **fungerende forhåndsvisning** af de aftalte forløb — ikke det endelige produkt, men noget du kan klikke igennem og reagere på. Visuelle flowdiagrammer opdateres, så de matcher.

<div class="phase-label">Din rolle</div>

Forstå, at dette er et gennemgangsværktøj, ikke produktionsklar software. Du gennemgår det formelt i de næste trin.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Bevis for prototypebygning registreret (screenshots, optagelser eller strukturerede browser-captures).
- Visuelle journey-flows registreret for journeys i scope.

<div class="phase-label">Typiske blokeringer</div>

- Placeholder- eller tomme capture-filer.
- Visuelle flows mangler for journeys i scope.

</div>

<div class="phase-card">

### Trin 6 — Prototype: visuel og UX-gennemgang

<div class="phase-label">Hvad sker der?</div>

Prototypen gennemgås for **hvordan den ser ud og opfører sig** på desktop og mobil, plus tilgængelighed mod aftalte standarder. Dette er et kundevendt checkpoint: produktet skal se og føles rigtigt ud, før du godkender retningen.

<div class="phase-label">Din rolle</div>

Gennemgå screenshots og walkthroughs. Notér alt, der er forkert med layout, formuleringer, flow eller mobiloplevelse. Tilgængelighedsfund bør være synlige og handlingsbare. Dette er din sidste store "look and feel"-gate før formel prototypegodkendelse.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Bevis for visuel desktop-gennemgang.
- Bevis for visuel mobil-gennemgang.
- Bevis for tilgængelighedsgennemgang.
- Når Frame.io er aktiveret, skal gennemgangskommentarer afstemmes, og alle tråde skal lukkes, før denne fase kan gå videre.

<div class="phase-label">Når gennemgangen finder problemer</div>

Hvis visuel eller tilgængelighedsgennemgang afslører problemer, går fasen i status **ændringer krævet**. Teamet retter problemerne, registrerer opdateret bevis, og du gennemgår igen, før formel godkendelse kan fortsætte. Denne rework-løkke forhindrer godkendelse af kendte fejl.

<div class="phase-label">Typiske blokeringer</div>

- Manglende mobil-screenshots.
- Duplikerede eller placeholder-billeder.
- Tilgængelighedsrapport mangler eller er ikke knyttet til denne fase.
- Åbne Frame.io-gennemgangstråde ikke afstemt (når Frame.io er aktiveret).

</div>

<div class="phase-card">

### Trin 7 — Prototypegodkendelse

<div class="phase-label">Hvad sker der?</div>

Du giver **formel godkendelse** af prototyperetningen. Når Frame.io eller lignende gennemgangsværktøjer er aktiveret, indsamles interessentkommentarer, afstemmes tråd for tråd og lukkes, før godkendelsen registreres.

<div class="phase-label">Din rolle</div>

Dette er en eksplicit forretningsbeslutning: "Ja, byg det rigtige produkt langs disse linjer." Godkendelsen registreres med hvem der godkendte, hvornår og et fingeraftryk af de godkendte materialer — ikke bare et mundtligt OK.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Bevis for kunde- eller produktejer-gennemgang registreret.
- Ekstern feedback afstemt, når gennemgangsværktøjer er i brug.
- Formel godkendelse registreret for denne fase.

<div class="phase-label">Typiske blokeringer</div>

- Åbne gennemgangstråde ikke afstemt.
- Interessentgodkendelse ikke dokumenteret.
- Godkendte filer ændret efter godkendelse uden ny godkendelsescyklus.

</div>

<div class="phase-card">

### Trin 8 — Implementeringsplanlægning

<div class="phase-label">Hvad sker der?</div>

Teamet producerer en **byggeplan**, der knytter hvert stykke arbejde til journeys, features, acceptkriterier og officielle dokumentationsreferencer. Du ser, hvad der skal bygges, hvordan det kortlægger til det, du godkendte, og hvordan færdiggørelse testes.

<div class="phase-label">Din rolle</div>

Bekræft, at planen dækker det, du godkendte i prototypen. Sørg for, at intet vigtigt er droppet eller tilføjet uden diskussion.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Implementeringsplandokument godkendt.
- Trace-rækker kæder features til acceptkriterier og autoritative referencer (documentation-first-regel).

<div class="phase-label">Typiske blokeringer</div>

- Plan godkendt, mens prototypegodkendelse stadig er ufuldstændig.
- Implementeringsspor mangler officielle dokumentationsreferencer.

</div>

<div class="phase-card">

### Trin 9 — Implementering

<div class="phase-label">Hvad sker der?</div>

Leveranceteamet **bygger det godkendte produkt**. Arbejdet spores mod planen; automatiserede tests og CI-kontroller giver objektivt bevis for, at koden opfører sig som forventet.

<div class="phase-label">Din rolle</div>

Vær tilgængelig til afklaring af krav, men modstå scope-ændringer uden en invalidationsproces (se regler nedenfor). Forvent bevis for, at tests består, og automatiserede kontroller lykkes.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Bevis for testresultater registreret.
- Bevis for GitHub- eller CI-kontrol registreret.

<div class="phase-label">Typiske blokeringer</div>

- Fejlende tests præsenteret som færdigt arbejde.
- Arbejde kan ikke spores tilbage til godkendte features og journeys.

</div>

<div class="phase-card">

### Trin 10 — Refaktorering og kvalitetsgennemgang

<div class="phase-label">Hvad sker der?</div>

Efter den første bygning **gennemgår og rydder teamet op** i teknisk kvalitet: struktur, vedligeholdelse og konsistens. Det beskytter de langsigtede ejerskabsomkostninger, selv når features "virker" på overfladen.

<div class="phase-label">Din rolle</div>

Du gennemgår typisk ikke kode direkte. Du bør forvente, at denne gate er gennemført før produktionsvisuel gennemgang — den forhindrer overdragelse af skrøbeligt arbejde.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Testbevis opdateret for denne fase.
- CI- eller kvalitetskontrolbevis opdateret.

<div class="phase-label">Typiske blokeringer</div>

- Oprydning springes over på grund af stramme deadlines.
- Kvalitetskontroller fejler.

</div>

<div class="phase-card">

### Trin 11 — Produktion: visuel og UX-gennemgang

<div class="phase-label">Hvad sker der?</div>

Det **live eller staging-produkt** gennemgås på samme måde som prototypen: desktop, mobil og tilgængelighed. Det bekræfter, at det kunderne faktisk ser, matcher det, der blev aftalt.

<div class="phase-label">Din rolle</div>

Samme som prototypevisuel gennemgang, men på det rigtige produkt. Behandl dette som det endelige UX-checkpoint før overdragelse.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Bevis for produktions-desktop-gennemgang.
- Bevis for produktionsmobil-gennemgang.
- Bevis for produktionstilgængelighedsgennemgang.
- Når Frame.io er aktiveret, skal gennemgangskommentarer afstemmes, og alle tråde skal lukkes, før denne fase kan gå videre.

<div class="phase-label">Når gennemgangen finder problemer</div>

Samme som prototypevisuel gennemgang: hvis der findes problemer, går fasen i status **ændringer krævet**. Teamet retter problemerne, registrerer opdateret bevis, og du gennemgår igen, før fasen kan godkendes.

<div class="phase-label">Typiske blokeringer</div>

- Staging-miljø er ikke repræsentativt for produktion.
- Mobil- eller tilgængelighedsbevis mangler.
- Åbne Frame.io-gennemgangstråde ikke afstemt (når Frame.io er aktiveret).

</div>

<div class="phase-card">

### Trin 12 — Kundeoverdragelse

<div class="phase-label">Hvad sker der?</div>

Projektet **pakkes til ejerskab**: endelig status, beslutninger, kendte issues, teknisk gæld, bevismanifester, journey-PDF'er og walkthrough-materialer. Overdragelse er ikke "koden er færdig" — det er "her er alt, hvad du behøver for at eje og drive dette."

<div class="phase-label">Din rolle</div>

Gennemgå overdragelsespakken. Bekræft, at du forstår, hvad der blev leveret, hvad der blev udskudt, og hvilket bevis der understøtter godkendelsen. Giv endelig overdragelsesgodkendelse, når du er tilfreds.

<div class="phase-label">Hvad skal være sandt for at gå videre</div>

- Kundeoverdragelsespakke godkendt.
- Bevis for overdragelsesgodkendelse registreret.
- Journey-kunde-PDF'er og walkthrough-videoer på plads for alle journeys i scope.
- Når Frame.io er aktiveret, skal gennemgangskommentarer afstemmes, og alle tråde skal lukkes, før denne fase kan gå videre.

<div class="phase-label">Typiske blokeringer</div>

- Manglende walkthrough- eller PDF-artefakter.
- Åbne issues ikke dokumenteret.
- Overdragelsesgodkendelse uden understøttende bevis.
- Åbne Frame.io-gennemgangstråde ikke afstemt (når Frame.io er aktiveret).

</div>

---

## Regler der gælder på tværs

Disse regler er ikke separate faser — de beskytter hvert trin ovenfor.

### Interviewgate

Før discovery, fremtidig-tilstand-design eller implementering kan behandles som endeligt, skal projektet besvare strukturerede spørgsmål om brugere, workflows, data, tilladelser, validering, edge cases, integrationer, godkendelser, kundebegrænsninger og recovery. Ubesvarede, ukendte eller bestridte svar **blokerer fremskridt**. For dig betyder det flere spørgsmål tidligt — og langt mindre omkostningsfuldt rework senere.

### Legacy intake-gate

På migrerede eller eksisterende projekter kører teamet **legacy intake**, før discovery kan behandles som endeligt. Gammel dokumentation, screenshots og noter klassificeres som stadig gyldige, forældede eller kun baggrund — de er bevis, ikke sandhed, indtil de er formelt klassificeret. Denne gate er aktiveret som standard i `standard`- og `full`-opsætningstilstande. For dig betyder det, at teamet ikke i det skjulte behandler gamle materialer som aktuelle krav.

### Documentation-first

Intet journey-, feature- eller implementeringsarbejde betragtes som færdigt uden autoritativ dokumentation:

- Hver journey og feature citerer godkendte standarder fra research-fasen.
- Hvert journey-trin kortlægger til mindst én dokumenteret feature.
- Hvert implementeringselement kædes tilbage til journeys, features, acceptkriterier og officielle referencer.

Hvis dokumentation og kode er uenige, vinder dokumentationen, indtil du eksplicit ændrer kravene.

Hver feature har sin egen markdown-spec (`feature-spec.md` til teamet, `feature-summary.md` til dig). Filen `future-state-spec.yaml` er et maskinlæsbart indeks, der kæder journey-trin til feature-ID'er til automatiseret validering — den erstatter ikke de per-feature-dokumenter, du læser til godkendelse.

### Review vs. interne dokumenter

Du bør fokusere på **review**-materialer: journey-kundenarrativer, feature-resuméer, PDF'er og review-indekset. **Interne** (maskin-)materialer er detaljerede specs til leveranceteamet og AI — nøjagtige, men ikke ment til linje-for-linje-læsning af ejeren, medmindre du vælger det.

**Hvor filer ligger:** Nye projekter bruger som standard en **split layout**. Interessentmaterialer ligger under `docs/delivery/review/`; maskinspecs og governance-tilstand ligger under `docs/delivery/machine/`. Review vs. intern-konceptet er uændret — kun mapperødderne er anderledes.

| Hvad du gennemgår | Split layout-sti (nuværende standard) |
|-------------------|---------------------------------------|
| Journey-kundenarrativer og PDF'er | `docs/delivery/review/journeys/{id}/` |
| Feature-resuméer | `docs/delivery/review/features/{id}/` |
| Review-indeks | `docs/delivery/review/REVIEW-INDEX.md` |
| Overdragelsespakke | `docs/delivery/review/handoff/` |

Ældre projekter kan bruge en **legacy layout** med `review/`- og `internal/`-undermapper inde i hver journey- eller feature-mappe (for eksempel `docs/delivery/journeys/{id}/review/`). Spørg dit leveranceteam, hvilken layout dit projekt bruger.

Når **Frame.io** er aktiveret, kræver kundevendte faser (prototypevisuel gennemgang, prototypegodkendelse, produktionsvisuel gennemgang og overdragelse), at eksterne gennemgangskommentarer afstemmes og lukkes, før fasen kan gå videre.

### Journeys og features

- En **journey** er en end-to-end-forretningsfortælling.
- En **feature** er en bygbar enhed, der understøtter ét eller flere journey-trin.

Hver journey bør på sigt inkludere en skriftlig spec, et visuelt flowdiagram, en kundevendt PDF og en walkthrough-video eller -script — så du kan godkende forløb ud fra et forretningsperspektiv, ikke kun et teknisk.

### Bevis (evidence)

Bevis er dokumentation for, at arbejde er udført og kontrolleret: screenshots, testresultater, godkendelsesfiler, tilgængelighedsrapporter, ekstern feedback. Hvert element registreres med type, fase, tidsstempel og et fil-fingeraftryk. Hvis nogen ændrer en fil efter godkendelse, kan systemet opdage mismatch.

### Godkendelser

Godkendelser er formelle registreringer: hvem besluttede, hvornår og præcis hvad der blev godkendt. Uformel aftale i e-mail eller chat er ikke tilstrækkelig for gatede faser. Kundevendte faser har strengere godkendelseskrav.

### Invalidationer

Når krav ændrer sig, markeres gamle journeys, features eller godkendelser **eksplicit som ugyldige** i stedet for at blive overskrevet i det skjulte. Teamet skal derefter producere nyt bevis og nye godkendelser. For dig skaber det et klart revisionsspor for scope-ændringer i stedet for skjult afvigelse.

### Faseundtagelser

En fase kan formelt markeres som **ikke relevant**, når den genuint ikke gælder for dit projekt (for eksempel at springe prototypearbejde over på et ren dokumentationsengagement). Det kræver et dokumenteret undtagelsesartefakt og din formelle produktejer-godkendelse — det er ikke et uformelt skip. Nedstrømsfaser kan ikke gå videre, før undtagelsen er korrekt registreret.

---

## Hvad du bør forvente

At bruge Delivery OS vil føles mere struktureret end en uformel bygning:

- Flere spørgsmål i starten.
- Flere skriftlige beslutninger og synlige checkpoints.
- Flere formelle godkendelser ved prototype og overdragelse.
- Mere dokumentation knyttet til milepæle.

Til gengæld får du mindre tvetydighed, mindre overraskende rework, klarere ansvar og en overdragelsespakke, du faktisk kan bruge, når udviklingen slutter.

---

## Kort ordliste

<div class="glossary">

**Journey** — Et komplet forretningsforløb fra trigger til udfald (for eksempel lead-henvendelse til gennemført besøg).

**Feature** — En specifik kapabilitet, der understøtter ét eller flere journey-trin (for eksempel automatiseret henvendelsesindtag).

**Bevis (evidence)** — Registreret dokumentation for, at arbejde er udført eller gennemgået (screenshot, testresultat, godkendelsesfil osv.).

**Godkendelse** — En formel registreret signoff, der knytter en beslutning til en person, et tidsstempel og et godkendt artefakt.

**Validering** — En automatiseret kontrol, der sikrer, at krævede regler, bevis og godkendelser er opfyldt, før projektet går videre.

**Adapter lock** — Projektets leveringsregler (stack, kvalitetsniveau, gennemgangsværktøjer) er fastlåst i konfigurationen, så de ikke kan ændres midt i projektet uden eksplicit ændring.

**Invalidation** — En kontrolleret markering af, at tidligere arbejde er forældet efter en kravændring; udløser ny godkendelse.

**Ikke relevant (not applicable)** — En formel fasefritagelse registreret med et dokumenteret undtagelsesartefakt og produktejer-godkendelse, når en livscyklusfase genuint ikke gælder for projektet.

**Ændringer krævet (changes required)** — En fasestatus, der angiver, at visuel eller UX-gennemgang fandt problemer, der skal rettes og gennemgås igen, før godkendelse kan fortsætte.

**Review-indeks** — Ét indgangspunkt, der lister alle dokumenter, der kræver menneskelig gennemgang og godkendelse.

</div>

---

## Den korteste mentale model

<div class="lead">

**Cursor hjælper med at bygge software. Delivery OS sikrer, at den rigtige software bygges — i den rigtige rækkefølge, med bevis og med din godkendelse på de tidspunkter, der betyder noget.**

</div>

Har du spørgsmål til et specifikt projekts status, så spørg dit leveranceteam om den aktuelle fase, åbne blokeringer og review-indekset. Til teknisk opsætning bruger de Day 1-tjeklisten i toolkit'et; denne guide er forretningskortet over, hvor den proces fører hen.

<div class="footer-note">

Delivery OS v2 — Forretningsguide for ejere

</div>
