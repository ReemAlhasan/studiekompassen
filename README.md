# Studiekompassen – LiU 6CMEA

## Datamodell
- Course: code (PK), name, semester, hp, kind, provisional, source.
- Module: course_code + code (PK), name, hp, grading_scale.
- Result: user_id + course_code + module_code (PK/FK), grade (U/G/3/4/5 eller godkänd utan registrerat betyg), completed_at.
- Exam: id (PK), course_code, module_code (valfri FK), type, date, time, registration_deadline, registered, reminder_days.
- Enrollment: user_id + course_code (PK), started, selected; för framtida valbara kurser.

## Wireframes
Dashboard: [sidomeny] [avklarade hp | kandidat | civilingenjör] / [terminer] [nästa tenta] / [aktuella kurser]
Kurser: [termin 1–10] [sök/filter] / [kurskort → utfällbar momentlista, checkbox, betyg, hp]
Tentor: [nästa tenta och nedräkning] [lägg till] / [datumlista, anmälningsdeadline, kalenderexport]
Resultat: [hp-viktat personligt snitt] [momentlista, betyg, hp]

## Kör lokalt
Starta en statisk server: `python -m http.server 8000`. Öppna localhost:8000. Koden använder ES-moduler utan ramverk, inga beroenden. 

## Seedning
`seed.js` innehåller kurskatalogen. Läs [HT 2025 programplan](https://studieinfo.liu.se/program/6cmea/6118), välj rätt kull, deduplicera sidoåterkommande kurser per kurskod och termin. Öppna varje kursplan för rätt kursstart, kopiera examinationsmoduler med modulkod, hp och betygsskala. Kontrollera summan av hp mot kursens hp. T1–3 hämtade från kullens PDF; T4–5 är preliminära från [nyare programplan](https://studieinfo.liu.se/program/6CMEA), inte fastslagna för HT25. T6–10 tomma planeringsterminer med möjlighet att lägga till kurser. Ange verkliga tentadatum från LiU:s schema, inte gissningar. 

## MVP → produktionsapp
1. Lokal seed, momentregistrering och härledd statistik (den här versionen).
2. Byt till React + TypeScript/Vite, dela upp i Dashboard, SemesterTabs, CourseCard, ModuleRow, ExamList, GradeSummary, StorageService.
3. Supabase Postgres + Auth; normalisera course/module/result/exam/enrollment och RLS på ägda rader (auth.uid() = user_id). Läs kurskatalogen separat från privata resultat. Säker migrering av lokal JSON. 
4. Verifierad tentaschemaimport (t.ex. officiell kalender/fil), anmälningsdeadline, push/epost via schemalagd backend med opt-in. Importera Ladok-export manuellt med användarens samtycke, ingen inofficiell inloggningsskrapning.
5. Testa dubletter, frivilliga 0 hp-moment, omtentor, betygsskalor, RLS och offlinekonflikter, responsivitet. 

Personligt betygssnitt: summa(hp * numeriskt betyg) / summa(hp) på godkända numeriska moment. G och U exkluderas. Ej officiellt examenssnitt. Examensprogress är en hp-indikator, inte verifierad examensbehörighet. 

## GitHub Pages
Välj Settings → Pages → Deploy from a branch → main / (root). Appen använder inga externa nycklar eller API-beroenden.

**Integritet:** Ditt personliga studieresultat sparas endast i din webbläsare. Publicera aldrig en backup av dina resultat i detta repository.
