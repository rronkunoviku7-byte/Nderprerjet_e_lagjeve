USE lagjja_informon;
INSERT INTO neighborhoods (id, name) VALUES
(1,'Bregu i Diellit'),(2,'Ulpiana'),(3,'Dardania'),(4,'Arbëria'),(5,'Qendra');
INSERT INTO services (id, name, kind) VALUES
(1,'Ujësjellësi qendror','Ujë'),(2,'Ujësjellësi rezervë','Ujë'),
(3,'Rrjeti elektrik lindor','Rrymë'),(4,'Rrjeti elektrik perëndimor','Rrymë'),
(5,'Furnizimi demonstrues','Ujë');
INSERT INTO causes (id, label) VALUES
(1,'Mirëmbajtje e planifikuar'),(2,'Riparim i rrjetit'),(3,'Punime teknike'),
(4,'Kontroll i pajisjeve'),(5,'Ndërprerje e përkohshme');
INSERT INTO roles (id, name) VALUES (1,'Banor'),(2,'Administrues'),(3,'Menaxhues'),(4,'Teknik'),(5,'Vëzhgues');
INSERT INTO users (id, display_name, role_id) VALUES
(1,'Përdorues Demo 1',2),(2,'Përdorues Demo 2',1),(3,'Përdorues Demo 3',3),
(4,'Përdorues Demo 4',4),(5,'Përdorues Demo 5',5);
INSERT INTO notices (id, service_id, neighborhood_id, created_by, start_at, end_at, description) VALUES
(1,1,1,1,'2026-12-21 08:00:00','2026-12-23 16:00:00','Punime në rrjetin e ujësjellësit.'),
(2,2,2,1,'2026-12-23 09:00:00','2026-12-23 13:00:00','Mirëmbajtje e trafostacionit.'),
(3,1,3,1,'2026-12-19 07:00:00','2026-12-19 11:00:00','Riparim i gypit kryesor.'),
(4,2,4,1,'2026-12-22 10:00:00','2026-12-22 14:00:00','Kontroll teknik i linjës.'),
(5,1,5,1,'2026-12-24 08:00:00','2026-12-24 10:00:00','Ndërprerje e planifikuar demonstrative.');
INSERT INTO notice_causes (notice_id, cause_id) VALUES
(1,1),(1,3),(2,1),(3,2),(4,4);
