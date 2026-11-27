---
title: "Russian in Latin Letters"
description: "An experiment in writing Russian with Latin letters: exactly one Latin letter for every Russian one. On this site it is the fourth language, RU-L."
tags: ["Experiment", "Language", "Latin Script"]
lang: en
date: 2026-10-23
projectSlug: "russian-latin"
status: active
---

Russian in Latin Letters is an experiment in writing the Russian language with the Latin alphabet. On this site it works as a fourth language: the RU-L button in the menu shows the very same Russian texts, only written in Latin letters. Nothing is translated — it is still Russian.

> A small note: the way a language is written does not change the language itself. Russian is its words, grammar, sound and meaning, and an alphabet is only a way to write them down. Serbian, for example, is written in both Cyrillic and Latin and remains Serbian. This project is an experiment with the writing method; the language itself stays the same.

## Principles

- **One letter for one letter.** Every Russian letter has exactly one Latin counterpart, wherever it stands in a word. No letter combinations like sh, ch, zh or ya as in the usual transliteration, and no phonetics: it records letters, not pronunciation.
- **Spelling stays as it is.** Words follow the same rules as in Cyrillic, with the same endings, double consonants, and soft and hard signs. Case and punctuation are kept.
- **Е, Ё and Э stay different letters:** `е` is e, `ё` is ë, `э` is ė.

## Character table

| Cyrillic | Latin | Cyrillic | Latin |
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

Letters the Latin alphabet lacks are written with diacritics: a dot above for `ж`, `ч`, `ш` (ż, ċ, ṡ) and for `э` (ė), two dots for `щ` (s̈) and for the vowels `ё`, `ю`, `я` (ë, ü, ä). The soft and hard signs become the primes ʹ and ʺ; primes have no capital forms, so `Ь` and `ь` are written the same.

## Examples

| Cyrillic | Latin |
|---|---|
| `Русский язык` | Russkij äzyk |
| `Ёж и щука` | Ëż i s̈uka |
| `Чашка чая` | Ċaṡka ċaä |
| `Это моя игра` | Ėto moä igra |
| `Юлия` | Üliä |
| `Подъезд` | Podʺezd |
| `Все / всё` | Vse / vsë |
| `Съешь ещё этих мягких французских булок, да выпей чаю` | Sʺeṡʹ es̈ë ėtih mägkih francuzskih bulok, da vypej ċaü |

## How it works on the site

There are no separate texts for RU-L: the pages are built from the Russian texts and rewritten in Latin letters automatically when the site is built. Code, links and addresses are left alone. The Latin pages use the Iris Latin font, based on Inter, which has all the letters with diacritics.

You can see it on this very page: [the Russian version in Latin letters](/ru-l/projects/russian-latin/).

## Status

The scheme is a working draft and may still change: the letters for `ё` and `э` have already been revised once. The converter lives in this site's source code for now; there is no separate GitHub repository yet.
