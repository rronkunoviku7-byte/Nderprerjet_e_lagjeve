# 3. Testimi

## Plani i testimit
- **Qëllimi:** kontrollimi i shfaqjes, CRUD, kërkimit/filtrimit, validimit dhe ruajtjes.
- **Fushëveprimi:** frontend statik në Chrome/Edge, ekran desktop dhe telefon; SQL kontrollohet veçmas në MySQL 8.0.16+.
- **Mjedisi:** Windows, shfletues modern, JavaScript aktiv; pa backend. Të dhëna fillestare fiktive.
- **Të dhënat:** katër njoftime fillestare; testohen lagje tekstuale, të dy shërbimet, data të barabarta dhe të renditura mbrapsht, përshkrimi me shenja HTML.
- **Orari:** ditët 15–17.12.2026 (plan i ushtrimit).
- **Kriter përfundimi:** 10 rastet ekzekutohen, pa gabime të dukshme; të gjitha kërkesat F1–F6 mbulohen. Rezultati real shënohet pas ekzekutimit.

## Dy kërkesa të qartësuara
- F2 e paqartë “shton njoftim” → Shërbimi, lagjja, datat dhe përshkrimi kërkohen; data e fundit nuk mund të jetë para fillimit.
- F6 e paqartë “shfaq statistika” → Shfaq numrin total të njoftimeve, aktive sot dhe lagjet unike me njoftime jo të përfunduara.

## Rreziku (gjasa × dëmi; shkallë 1–5)
| Funksioni | Gjasa | Dëmi | Rezultati | Prioriteti |
|---|---:|---:|---:|---|
| Ruajtja në localStorage | 3 | 5 | 15 | Lartë |
| Validimi i datave | 3 | 4 | 12 | Lartë |
| Shtim/ndryshim/fshirje | 3 | 4 | 12 | Lartë |
| Kërkimi dhe filtri | 2 | 3 | 6 | Mesatar |

## Skenarët
1. Hapja e faqes dhe paraqitja e njoftimeve/statistikave.
2. Shtimi i një ndërprerjeje me të dhëna të vlefshme.
3. Refuzimi i formularit bosh ose me data të kthyera.
4. Ndryshimi dhe fshirja e një njoftimi.
5. Kërkimi me lagje dhe filtrimi sipas shërbimit.
6. Rifreskimi i faqes pas ndryshimeve dhe kontrolli i localStorage.

## Test cases
| ID | Parakushtet | Hapat | Të dhënat | Rezultati i pritur |
|---|---|---|---|---|
| TC01 | Faqja e hapur | Kontrollo listën dhe statistikat | Seed lokal | Kartelat shfaqen; total = 4 |
| TC02 | Formulari i ri | Plotëso dhe ruaj | Ujë, Lagjja Test, sot–nesër, tekst | Njoftimi shfaqet dhe totali rritet |
| TC02a | Zgjedhur Rrymë | Plotëso datat dhe orët, ruaj | 09:00–13:00 | Orët shfaqen në kartelë; pa orë forma nuk ruhet |
| TC03 | Formulari i ri | Dërgo bosh | Të gjitha bosh | Mesazh; nuk ruhet njoftim |
| TC04 | Formulari i ri | Vendos fundin para fillimit dhe dërgo | data fund = dje, fillim = sot | Mesazh për datat; nuk ruhet |
| TC05 | Ka njoftim | Ndrysho përshkrimin dhe ruaj | “Punime të reja” | Lista tregon tekstin e ri |
| TC06 | Ka njoftim | Kliko fshirjen | ID e njoftimit | Kartela hiqet; totali zvogëlohet |
| TC07 | Ka ujë dhe rrymë | Zgjidh filtrin Uji | filter Ujë | Shfaqen vetëm njoftimet e ujit |
| TC08 | Lista e hapur | Kërko një lagje | “Dardania” | Shfaqen përputhjet; kërkimi i panjohur jep bosh |
| TC09 | Ndryshimet janë ruajtur | Rifresko faqen | localStorage ekzistues | Të dhënat e shtuara/ndryshuara mbeten |
| TC10 | Formulari i ri | Shto tekst HTML si përshkrim | `<img src=x onerror=alert(1)>` | Teksti shihet literal; nuk ekzekutohet kod |

## Klasat e ekuivalencës dhe kufijtë
Fusha “lagjja”: e vlefshme = 1–60 karaktere pas trim; e pavlefshme = bosh ose mbi 60. Kufijtë për t’u provuar: 0 (refuzohet), 1 (pranohet), 60 (pranohet), 61 (input-i kufizon). Për datat: fundi < fillimi refuzohet; i barabartë dhe më i madh pranohen.

## Gjurmueshmëria
| Kërkesa | Rastet |
|---|---|
| F1 shfaqje | TC01 |
| F2 shtim | TC02, TC03, TC04 |
| F3 ndryshim | TC05 |
| F4 fshirje | TC06 |
| F5 kërkim/filtrim | TC07, TC08 |
| F6 ruajtje/statistika | TC01, TC02, TC06, TC09 |
| NF2 shfaqje e sigurt | TC10 |

**Shënim:** rastet janë plan testimi; kutitë e rezultatit shënohen pas ekzekutimit real.
