# 1. Bazat e zhvillimit

## Përshkrimi
Lagjja Informon është aplikacion **web** demonstrues për banorë që duan të shohin ndërprerjet e planifikuara ose aktive të ujit dhe rrymës në lagje. Ai zgjidh problemin e shpërndarjes së njoftimeve në një vend të vetëm. Në versionin demonstrues të dhënat ruhen në shfletues (`localStorage`); skema SQL paraqet versionin e mundshëm me bazë relacionale. Nuk ka backend të zbatuar.

## Arkitektura
```text
[Banori/administruesi] → [Frontend: HTML + CSS + JavaScript] → [localStorage në shfletues]
Arkitektura relacionale e zgjerimit: [Frontend] → [Backend API i ardhshëm] → [MySQL]
```

## SDLC
1. **Planifikimi:** Zgjodha temën dhe qëllimin e informimit për ndërprerje fiktive.
2. **Analiza:** Përcaktova rolet, kërkesat, historitë e përdoruesit dhe të dhënat.
3. **Dizajni:** Skicova ndërfaqen dhe modelova entitetet e databazës.
4. **Zbatimi:** Ndërtova HTML semantik, CSS dhe veprimet në JavaScript.
5. **Testimi:** Përgatita raste pozitive, negative dhe kufitare.
6. **Publikimi dhe mirëmbajtja:** Dokumentova publikimin statik; projekti për këtë dorëzim mbahet lokalisht dhe nuk publikohet.

## Algoritmi: ruajtja e njoftimit
```mermaid
flowchart TD
 A([Fillo]) --> B[Lexo fushat e formularit]
 B --> C{Ka fushë bosh?}
 C -- Po --> D[Shfaq gabim] --> Z([Mbaro])
 C -- Jo --> E{Data e fundit para fillimit?}
 E -- Po --> F[Shfaq gabim të datës] --> Z
 E -- Jo --> G[Krijo objekt]
 G --> H[Ruaj në localStorage]
 H --> I[Shfaq listën]
 I --> J{Ka njoftime të tjera?}
 J -- Po --> I
 J -- Jo --> Z
```
Pseudokod:
```text
LEXO fushat
NËSE ka fushë bosh ATËHERË shfaq gabim dhe ndalo
NËSE data_mbarimit < data_fillimit ATËHERË shfaq gabim dhe ndalo
KRIJO objekt me ID unike; SHTO në varg; RUAJ vargun
PËR çdo njoftim BËJ krijo kartelë dhe shfaq tekstin e sigurt
```

## Teknologjitë
- **HTML:** strukturon titujt, formularin, butonat dhe listën.
- **CSS:** përcakton paraqitjen, ngjyrat dhe përshtatjen për telefona.
- **JavaScript:** validon formularin, kryen CRUD, kërkim, filtrim, statistika dhe ruajtje.
- **SQL:** përshkruan strukturën relacionale; shfletuesi nuk ekzekuton SQL.

## Tabelat
`neighborhoods` ruan lagjet; `services` llojet; `notices` datat, përshkrimin dhe FK-të; `causes` arsyet; `notice_causes` lidh njoftimet me shkaqet (N:M); `roles` rolet; `users` përdorues demonstrues. Seed-i ka të dhëna fiktive.

## Licencat dhe çmimi
Kodi MIT (`LICENSE`). Nuk ka fonte, foto apo paketa të jashtme; shenjat vizuale janë tekst Unicode. Vlerësim shembull: **12 orë × 5 € + 0 € shpenzime + 10 € fitim = 70 €** (llogaritje mësimore).
