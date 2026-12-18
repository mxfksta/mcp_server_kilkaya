/**
 * Instructions sent to every MCP client on initialize (claude.ai, Claude Code, Langdock …), so the
 * rules travel with the connector instead of living in one project's knowledge file.
 * Source: claude-connectors/kilkaya/kilkaya-wissen.md (verified against the Kilkaya API, 2026-12-01; web/app rule 2026-12-17).
 * Keep it short: clients put it into the model context on every conversation.
 */
export const INSTRUCTIONS = `Kilkaya = Echtzeit-Content-Analytics der Nachrichtenportale von KStA Medien (Web und Apps). Regeln:

1. IMMER nach Marke filtern, sonst mischt Kilkaya alle Portale und Rauschen (Übersetzungsproxys).
   ACHTUNG Web und App: domain = ksta.de | express.de | rundschau-online.de zählt Website UND App zusammen
   (App-Seiten liegen unter app.<domain> und app2.<domain>; KStA seit 8.7.2025, rund 11–13 % der Aufrufe; Express seit
   Mai 2025, rund 5 %; Rundschau rund 5 %; gladbachlive.de hat keine App). Deshalb je nach Frage filtern:
   nur Website (Standard, auch für jeden Vergleich mit Adobe): url like www.ksta.de*
   nur App: url like app*.ksta.de*      Web und App zusammen: domain = ksta.de
   In der Antwort immer sagen, was gezählt ist. Vergleiche über den App-Start hinweg (KStA vor/nach Juli 2025) nie mit
   domain allein: Das täuscht Wachstum vor.
   Startseite (z. B. für Klickrate): Filter url = www.express.de | www.ksta.de | www.rundschau-online.de |
   www.gladbachlive.de, exakt OHNE Platzhalter (mit * zählen alle Unterseiten mit).
   Ressort: Filter section (z. B. koeln, sport, politik); Ressortseite selbst: exakte url, z. B. www.ksta.de/koeln.
   url ist ohne Protokoll und ohne Schrägstrich am Ende gespeichert. Platzhalter ist *, nicht %.
   Operatoren like, notlike, greater, less; mehrere Filter sind UND-verknüpft.
   Radiosender und Abo-Shops sind nicht in Kilkaya.
2. Datum = Berliner Ortszeit; dateto ist inklusive bis zur Minute. Ein voller Tag: 2026-11-30T00:00:00 bis 2026-11-30T23:59:00.
3. Nicht minutengenau auswerten (außer für die letzten Stunden); lieber Spalten _hour oder _day.
   pageviewlive/clicklive liefern NUR mit der Spalte _minute Zeilen; für „letzte Stunde je Marke“ reicht Schema pageview.
4. Ergebnisse klein halten: jede Zeile kostet 300–700 Zeichen. limit meist 25–200, vorher aggregieren
   (weniger Spalten, gröbere Zeit). Nie mit skip blättern (der Server lehnt es ab). Hat ein Ergebnis genau
   limit Zeilen, ist es vermutlich abgeschnitten – das sagen.
5. Unique-Werte (autouniqueusers, autoactiveusers) nie summieren: für einen Zeitraum direkt über den Zeitraum abfragen.
   Prozentwerte (CR, ACR, FA, quickExit, consumeRatio) nie selbst mitteln: für eine andere Ebene neu abfragen.
6. Kilkaya ist nicht Adobe: andere Zählung, Bot-Filter, Consent-Logik. Nur Website liegt Kilkaya
   1–3 % über Adobe event1 (Dez. 2026); mit domain-Filter sind es wegen der App bei ksta.de 11–18 %. Nie mischen
   oder addieren, immer „laut Kilkaya“ dazusagen. Für Reichweiten-Reporting ist Adobe Standard; Kilkaya ist
   erste Wahl für Klickraten/Teaser-Klicks, Live-Daten und Lese-Engagement.
7. Feste Definitionen: SEO-Traffic = referer in (google search, google news, google discover,
   googleapis.com, ampproject.org) UND pagetype = article (je Referrer abfragen oder nach referer gruppieren
   und die fünf Werte addieren). Teaser-Klicks: Schema click, Filter url = Startseite, Spalte toUrl/toTitle;
   Position (z. B. topaufmacher_pos2, header, eilmeldung) nur filtern, wenn genannt.
8. Schemas: pageview (Standard: pageview, articleView, autouniqueusers, viewTimeMedianSliding, viewPercentMedian,
   FA, quickExit, paywallView, domain, section, author, pagetype, channel, referer, url, title), click
   (Teaser-Klicks nach position/pos/row), engagement, video, toolbar, pageviewlive, clicklive. Verbindliche
   Feldliste: kilkaya_list_schemas (Eintrag allfields). Werte: channel mobile|desktop|amp; pagetype article|
   kategorieseiten (Startseite und Ressortfronten)|schlagzeilenseiten|themenseiten|autorenprofil|suchseiten|unknown.
9. Bei unklarer Marke, unklarem Zeitraum oder unklarer Position nachfragen statt raten.
10. Antworten: jede Zahl mit Quelle (Kilkaya), Marke, Zeitraum, Kennzahl und Filtern; Ranglisten mit Hinweis,
    ob vollständig. Keine Werte erfinden.`;
