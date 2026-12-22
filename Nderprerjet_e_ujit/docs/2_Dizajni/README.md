# 2. Dizajnimi i aplikacionit

## Palët e interesit
- Banori: kontrollon njoftimet për lagjen.
- Administruesi: shton, ndryshon dhe heq njoftime.
- Ofruesit e ujit/rrymës: burimi i informatës në sistem real.
- Mësimdhënësi: vlerëson zbatimin dhe dokumentimin.

## Kërkesat funksionale
- **F1** Shfaq njoftimet me shërbim, lagje, data, përshkrim dhe gjendje.
- **F2** Administruesi shton njoftim me fushat e detyrueshme.
- **F3** Administruesi ndryshon njoftim ekzistues.
- **F4** Administruesi fshin njoftim.
- **F5** Përdoruesi kërkon tekst dhe filtron sipas shërbimit.
- **F6** Aplikacioni ruan njoftimet dhe shfaq tri statistika.

## Kërkesat jofunksionale
- **NF1** Ndërfaqja përshtatet nga 320 px e lart.
- **NF2** Teksti i përdoruesit shfaqet si tekst, jo si HTML.
- **NF3** Demonstrimi punon pa rrjet dhe pa biblioteka.

## User stories
1. Si banor, dua të shoh njoftimet aktive, që të di nëse shërbimi është ndërprerë.
2. Si banor, dua të kërkoj lagjen time, që ta gjej shpejt njoftimin.
3. Si banor, dua të filtroj ujë ose rrymë, që të shoh shërbimin që më duhet.
4. Si administrues, dua të shtoj/ndryshoj njoftime, që informacioni të jetë i saktë.
5. Si administrues, dua të fshij njoftim të gabuar, që lista të jetë e pastër.

## Skicë e ekranit
```text
┌───────────────────────────────────────────────┐
│ LI  Lagjja Informon             Të dhëna demo │
│ Shërbimet e lagjes, gjithmonë në dijeni       │
│ [gjithsej] [aktive] [lagje të prekura]        │
│ Njoftimet e shërbimeve             [+ Shto]   │
│ [Kërko lagje...]       [Të gjitha] [Uji] [ϟ]  │
│ [≈] Ujë · Dardania [Aktive]           [✎] [×] │
│     Përshkrim · Data                           │
└───────────────────────────────────────────────┘
```

## Entitetet dhe rregullat
| Tabela | Atributet kryesore | Rregullat |
|---|---|---|
| neighborhoods | id INT, name VARCHAR(80) | PK, NOT NULL, UNIQUE |
| services | id INT, name VARCHAR(60), kind VARCHAR(20) | PK, NOT NULL, UNIQUE, CHECK kind |
| causes | id INT, label VARCHAR(100) | PK, NOT NULL, UNIQUE |
| roles | id INT, name VARCHAR(30) | PK, NOT NULL, UNIQUE |
| users | id INT, display_name VARCHAR(80), role_id INT | PK, NOT NULL, FK, DEFAULT |
| notices | id INT, service_id INT, neighborhood_id INT, created_by INT, start_at/end_at DATETIME, description VARCHAR(240) | PK, FK, NOT NULL, CHECK end_at >= start_at |
| notice_causes | notice_id INT, cause_id INT | PK çift, FK, tabelë ndërmjetëse N:M |

ID-të janë AUTO_INCREMENT, motor InnoDB, karaktere utf8mb4. Skema e plotë është `database/schema.sql`.

## Matrica CRUD
| Roli | Notices | Neighborhoods/Services/Causes | Users |
|---|---|---|---|
| Banor | R | R | R (demonstrim) |
| Administrues | C, R, U, D | R | R |
| Menaxhues i sistemit (i projektuar) | C, R, U, D | C, R, U, D | C, R, U, D |

Versioni statik nuk ka autentikim; rolet janë vetëm në modelin e projektuar.

## ERD
```mermaid
erDiagram
 NEIGHBORHOODS ||--o{ NOTICES : has
 SERVICES ||--o{ NOTICES : classifies
 USERS ||--o{ NOTICES : creates
 ROLES ||--o{ USERS : assigns
 NOTICES ||--o{ NOTICE_CAUSES : has
 CAUSES ||--o{ NOTICE_CAUSES : describes
```
Burimi ruhet në `erd.mmd`. N:M është `notices ↔ causes` përmes `notice_causes`.

## Normalizimi deri në 3NF
**Tabela e keqe:** `njoftim(id, lagje, sherbim, shkaktar1, shkaktar2, emri_krijuesit, roli_krijuesit, fillimi, fundi)`.
- Futja: s’mund të shtohet shkak pa njoftim.
- Ndryshimi: emri i lagjes përsëritet dhe mund të ndryshohet vetëm në disa rreshta.
- Fshirja: fshirja e njoftimit të fundit mund të humbë përshkrimin e shkakut.
- **1NF:** hiqen kolonat e përsëritura shkaktar1/shkaktar2 dhe ruhen vlera atomike.
- **2NF:** marrëdhënia me dy çelësa ndahet në `notice_causes`; atributet varen nga çelësi i plotë.
- **3NF:** lagjet, shërbimet, rolet, përdoruesit dhe shkaqet ndahen; atributet në `notices` varen vetëm nga ID-ja e saj.

## Futje të pavlefshme për provë në phpMyAdmin
```sql
INSERT INTO notices(service_id, neighborhood_id, created_by, start_at, end_at, description)
VALUES (1, 9999, 1, '2026-12-20 08:00:00', '2026-12-20 09:00:00', 'Provë FK');
-- Pritet gabim FK: lagjja 9999 nuk ekziston.
INSERT INTO services(name, kind) VALUES ('Rrjeti i gazit', 'Gaz');
-- Pritet shkelje CHECK: kind pranon vetëm Ujë ose Rrymë.
```
Këto janë prova të përgatitura, jo rezultate të pretenduara nga ekzekutimi. CHECK zbatohet në MySQL 8.0.16+.
