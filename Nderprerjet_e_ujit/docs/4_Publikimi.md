# 4. Publikimi

## Gjendja e dorëzimit
Projekti është lokal në këtë dosje. Sipas kërkesës, nuk krijohet ose publikohet repository në GitHub dhe GitHub Pages nuk aktivizohet. Prandaj nuk ka lidhje publike. Aplikacioni hapet duke hapur `index.html` në shfletues.

## Plan i mundshëm i publikimit statik (për dokumentim)
- **Mjediset:** zhvillim lokal; staging për preview; prodhim statik vetëm pasi të miratohet publikimi.
- **Hapat:** kontrollo skedarët, bëj preview lokal, kontrollo ekranin e telefonit, ngarko skedarët statikë në hostin e zgjedhur, hape URL-në dhe kryej smoke test.
- **Komponentët e serverit:** server HTTP statik që shërben HTML/CSS/JS; nuk nevojitet API ose databazë për demonstrimin.
- **Siguria:** mos vendos të dhëna reale apo sekrete; përdor vetëm tekst fiktiv; mos përdor `innerHTML` për hyrjen e përdoruesit; në sistem real shto autentikim dhe API me autorizim.
- **Rollback:** kthehu te versioni i mëparshëm i skedarëve statikë dhe verifiko smoke testin përsëri.

## Smoke test (kontrollet për kryerje)
| # | Kontroll | Rezultati i pritur | Gjendja |
|---:|---|---|---|
| 1 | Hap `index.html` | Faqja dhe stilet ngarkohen | Për ekzekutim lokal |
| 2 | Shfaqja e kartelave | Katër njoftime demonstrative | Për ekzekutim lokal |
| 3 | Shto njoftim të vlefshëm | Kartela dhe statistikat përditësohen | Për ekzekutim lokal |
| 4 | Kërko dhe filtro | Rezultatet përputhen me kriterin | Për ekzekutim lokal |
| 5 | Rifresko faqen | Ndryshimi lokal ruhet | Për ekzekutim lokal |
| 6 | Kontrollo Console dhe telefon | Pa gabime kritike; pa dalje nga ekrani | Për ekzekutim lokal |

Këto janë kontrolle të planifikuara, jo rezultat i pretenduar i një smoke testi të kryer.
