# Stagedive

Statische Seite für Festivals & Konzerte. Kein Server, keine Datenbank: alle Events stehen in `events.json`.

## Einrichten (einmalig, ca. 5 Minuten)

1. Auf GitHub ein neues Repository anlegen (z. B. `stagedive`, öffentlich) und alle Dateien hochladen.
2. In `index.html` oben `GITHUB_REPO = "DEIN-NAME/stagedive"` auf dein Repo ändern.
3. **Settings → Pages**: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Nach ~1 Minute läuft die Seite unter `https://DEIN-NAME.github.io/stagedive/`.
4. **Settings → Actions → General → Workflow permissions**: „Read and write permissions“ aktivieren.
5. **Issues → Labels**: zwei Labels anlegen: `event-einreichung` und `freigegeben`.
6. In `.github/ISSUE_TEMPLATE/config.yml` die URL anpassen.

## So kommen Events für alle auf die Seite

1. Jemand klickt auf der Seite „Event melden“ und füllt das Formular aus.
2. GitHub öffnet ein vorausgefülltes Issue; er klickt „Submit new issue“ (GitHub-Account nötig).
3. Du prüfst das Issue und gibst ihm das Label `freigegeben`. Nur du (bzw. Mitarbeiter am Repo) kannst Labels setzen – das ist die Moderation.
4. Die GitHub Action prüft die Daten, trägt das Event in `events.json` ein und schließt das Issue. Die Seite zeigt es danach für alle.

Events kannst du auch direkt in `events.json` bearbeiten oder löschen (im GitHub-Webeditor).

## Lokal testen

`python3 -m http.server` im Ordner starten und `http://localhost:8000` öffnen (wegen `fetch` nicht per Doppelklick).

## Variante ohne GitHub-Account für Einreichende (empfohlen)

Besucher tragen Events direkt auf der Seite ein, ohne Account. Dafür nutzt die Seite ein kostenloses Supabase-Projekt als gemeinsamen Speicher:

1. Auf supabase.com ein kostenloses Projekt anlegen.
2. **SQL Editor**: Inhalt von `supabase.sql` einfügen und ausführen.
3. **Project Settings → API**: `Project URL` und den `anon public` Key kopieren und oben in `index.html` bei `SUPABASE_URL` und `SUPABASE_KEY` eintragen. (Der anon-Key ist öffentlich gedacht; geschützt wird durch die Regeln aus der SQL-Datei.)
4. Neue Einträge landen mit `approved = false`. Zum Freigeben im **Table Editor → submissions** den Haken `approved` setzen. Danach sehen es alle. Zum Löschen die Zeile entfernen.

Ist Supabase eingetragen, wird der GitHub-Issue-Weg nicht mehr benutzt. `events.json` bleibt für deine kuratierten Events.
