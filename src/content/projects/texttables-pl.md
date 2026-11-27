---
title: "Text Tables"
description: "Tabele tekstowe, które opisują same siebie: zwykłe wiersze CSV/TSV plus linie systemowe mówiące, co znaczą dane. Kontynuacja idei ExCSV."
tags: ["Open Source", "Dane", "Specyfikacja"]
lang: pl
date: 2026-11-27
projectSlug: "texttables"
status: active
url: "https://texttables.dev"
---

Text Tables (`.txtab`) to tekstowy format tabel: zwykłe wiersze CSV lub TSV plus linie systemowe, które niosą to, czego same wiersze nie mówią. Jakiego typu jest kolumna, w jakiej jednostce jest kwota, czy zera wiodące przetrwają, jak czytać datę, jaka ma wyjść suma, skąd pochodzą dane i jak łączą się tabele — wszystko to jest zapisane w samym pliku. Każde narzędzie CSV, które pomija linie komentarzy, nadal go odczyta.

Text Tables jest ideową kontynuacją [ExCSV](../excsv/). Dziedziczy wszystkie idee ExCSV i czyni te zasady bardziej ogólnymi i uniwersalnymi. Najważniejsza z nich: format opisuje dane, ale nigdy ich nie zmienia. Każda warstwa jest opcjonalna, a rozbieżności między opisem a danymi to ostrzeżenia, które nie blokują odczytu.

Co przeszło z ExCSV i co stało się szersze:

- **Kilka tabel w jednym pliku** z zadeklarowaną liczbą wierszy, a jeden `.txtab` może opisywać wiele zewnętrznych plików CSV/TSV bez ich zmieniania.
- **Metadane** — linie `meta-*`: źródło, autor, ziarnistość, data aktualności, licencja.
- **Schemat kolumn** — linie `column`: typ, jednostka, rola, sposób agregacji, wyliczenia, format, odwołania do innych tabel, kolumny wyliczane.
- **Agregaty** — linie `agg-*`: sumy i liczności, które jadą razem z danymi.
- **SQL** — linie `sql-*`, podzielone jak w `pg_dump` na części przed załadowaniem danych i po nim.
- **Notatki, linki i wykresy** — tak jak w ExCSV.
- **Słowa kluczowe zamiast symboli.** Zamiast `#%` i `#$ddl` są czytelne `agg-sum` i `sql-*`, a prefiks linii systemowych można skonfigurować — nie musi to być `#`.
- **Archiwum `.txtab.zip`** z kolumnowym przechowywaniem danych i podglądem schematu w komentarzu archiwum.

Minimalny przykład:

<pre>
# texttables=0.1 delim=comma
# meta-source crm export
# table name=orders rows=2
# column name=id type=long role=id
# column name=amount type=decimal unit=USD role=measure agg=sum
# agg-sum ,1050.50
id,amount
1,500.00
2,550.50
</pre>

Taki plik odczyta wszystko: w pandas wystarczy `pd.read_csv("orders.txtab", comment="#")`, działają też R, DuckDB i zwykłe narzędzia wiersza poleceń.

Text Tables to nowy produkt, a nie kolejna wersja ExCSV: parsery Text Tables nie czytają plików ExCSV. Obecnie to szkic specyfikacji w wersji 0.1, na licencji CC0 1.0. Sam ExCSV jest zamknięty i zarchiwizowany.

[Strona i przewodnik](https://texttables.dev) · [Specyfikacja](https://texttables.dev/spec/) · [Piaskownica](https://texttables.dev/playground/) · [Repozytorium na GitHubie](https://github.com/boligolov/txtab)
