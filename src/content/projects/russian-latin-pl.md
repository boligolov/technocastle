---
title: "Rosyjski alfabetem łacińskim"
description: "Eksperyment z zapisem rosyjskiego literami łacińskimi: każdej rosyjskiej literze odpowiada dokładnie jedna łacińska. Na tej stronie to czwarty język, RU-L."
tags: ["Eksperyment", "Język", "Alfabet łaciński"]
lang: pl
date: 2026-10-23
projectSlug: "russian-latin"
status: active
---

Rosyjski alfabetem łacińskim to eksperyment z zapisem języka rosyjskiego literami łacińskimi. Na tej stronie działa jako czwarty język: przycisk RU-L w menu pokazuje te same rosyjskie teksty, tylko zapisane łacinką. Nic nie jest tłumaczone — to wciąż ten sam rosyjski.

> Krótka uwaga: sposób zapisu nie zmienia samego języka. Rosyjski to jego słowa, gramatyka, brzmienie i znaczenie, a alfabet jest tylko sposobem ich zapisania. Serbski na przykład zapisuje się zarówno cyrylicą, jak i łacinką, i pozostaje serbskim. Ten projekt jest eksperymentem z metodą zapisu; sam język pozostaje taki sam.

## Zasady

- **Jedna litera za jedną literę.** Każdej rosyjskiej literze odpowiada dokładnie jedna łacińska, niezależnie od jej miejsca w słowie. Żadnych połączeń liter w rodzaju sh, ch, zh czy ya jak w zwykłej transliteracji i żadnej fonetyki: zapisuje się litery, a nie wymowę.
- **Pisownia się nie zmienia.** Słowa pisze się według tych samych zasad co cyrylicą: z tymi samymi końcówkami, podwojonymi spółgłoskami, znakami miękkim i twardym. Wielkość liter i interpunkcja zostają zachowane.
- **Е, Ё i Э pozostają różnymi literami:** `е` to e, `ё` to ë, `э` to ė.

## Tabela odpowiedników

| Cyrylica | Łacinka | Cyrylica | Łacinka |
|---|---|---|---|
| `А а` | A a | `Р р` | R r |
| `Б б` | B b | `С с` | S s |
| `В в` | V v | `Т т` | T t |
| `Г г` | G g | `У у` | U u |
| `Д д` | D d | `Ф ф` | F f |
| `Е е` | E e | `Х х` | H h |
| `Ё ё` | Ë ë | `Ц ц` | C c |
| `Ж ж` | Ż ż | `Ч ч` | Ċ ċ |
| `З з` | Z z | `Ш ш` | Ṡ ṡ |
| `И и` | I i | `Щ щ` | S̈ s̈ |
| `Й й` | J j | `Ъ ъ` | ʺ |
| `К к` | K k | `Ы ы` | Y y |
| `Л л` | L l | `Ь ь` | ʹ |
| `М м` | M m | `Э э` | Ė ė |
| `Н н` | N n | `Ю ю` | Ü ü |
| `О о` | O o | `Я я` | Ä ä |
| `П п` | P p |  |  |

Litery, których brakuje w alfabecie łacińskim, zapisuje się ze znakami diakrytycznymi: kropka nad literą dla `ж`, `ч`, `ш` (ż, ċ, ṡ) i dla `э` (ė), dwie kropki dla `щ` (s̈) oraz samogłosek `ё`, `ю`, `я` (ë, ü, ä). Znaki miękki i twardy stają się kreskami ʹ i ʺ; kreski nie mają wielkich form, więc `Ь` i `ь` zapisuje się tak samo.

## Przykłady

| Cyrylicą | Łacinką |
|---|---|
| `Русский язык` | Russkij äzyk |
| `Ёж и щука` | Ëż i s̈uka |
| `Чашка чая` | Ċaṡka ċaä |
| `Это моя игра` | Ėto moä igra |
| `Юлия` | Üliä |
| `Подъезд` | Podʺezd |
| `Все / всё` | Vse / vsë |
| `Съешь ещё этих мягких французских булок, да выпей чаю` | Sʺeṡʹ es̈ë ėtih mägkih francuzskih bulok, da vypej ċaü |

## Jak to działa na stronie

Dla RU-L nie ma osobnych tekstów: strony powstają z rosyjskich tekstów i podczas budowania strony są automatycznie przepisywane łacinką. Kod, linki i adresy pozostają bez zmian. Strony w łacince używają fontu Iris Latin opartego na Inter, który zawiera wszystkie potrzebne litery z diakrytyką.

Można to zobaczyć na tej właśnie stronie: [rosyjska wersja zapisana łacinką](/ru-l/projects/russian-latin/).

## Status

Schemat jest roboczy i może się jeszcze zmienić: litery dla `ё` i `э` były już raz zmieniane. Konwerter na razie jest częścią kodu źródłowego tej strony; osobnego repozytorium na GitHubie jeszcze nie ma.
