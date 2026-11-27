---
title: "BlockCharts"
description: "Biblioteka wykresów z klocków: skale, słupki, osie i podpowiedzi to osobne małe bloki, a na stronę trafiają tylko te, których potrzebują jej wykresy."
tags: ["Open Source", "JavaScript", "TypeScript", "Wizualizacja", "Agenci AI"]
lang: pl
date: 2026-11-27
projectSlug: "blockcharts"
status: active
url: "https://blockcharts.online"
---

BlockCharts to biblioteka wykresów w JavaScripcie pocięta na bloki. Skala, słupek, linia, oś, legenda, podpowiedź — każdy element to osobny mały blok o rozmiarze od 0,4 do 12 KB. Każdy wykres składa się z tych bloków jak z klocków: wybierasz skale, dodajesz słupki lub linie, osie i podpowiedzi — i wykres jest gotowy.

Na tym polega główna idea. Zwykle biblioteka wykresów to jeden duży bundle, który każda strona pobiera w całości, nawet jeśli pokazuje tylko jeden wykres słupkowy. BlockCharts działa odwrotnie: strona zawiera małe jądro i dokładnie te bloki, których używają jej wykresy — nic więcej. Żadnych zbędnych kilobajtów JavaScriptu „na wszelki wypadek”. Biblioteka nie ma zależności, a gotowy raport nie wykonuje żadnych zapytań sieciowych.

Wykres opisuje się specyfikacją JSON, bez kodu, i od razu widać, z jakich bloków jest zbudowany:

<pre>
{
  "data": "sales",
  "scales": {
    "x": { "type": "band" },
    "y": { "type": "linear", "zero": true }
  },
  "guides": [
    { "type": "grid", "scale": "y" },
    { "type": "axis", "scale": "x" },
    { "type": "axis", "scale": "y" }
  ],
  "marks": [{ "type": "rect", "x": "region", "y": "total" }],
  "interaction": [{ "type": "tooltip" }]
}
</pre>

Przy tym biblioteka działa wystarczająco szybko: dashboard z 20 wykresami rysuje w 46,5 ms — wobec 75,6 ms w Chart.js i 92,2 ms w ECharts. Szybszy jest tylko uPlot, stworzony do szeregów czasowych na canvasie, a Observable Plot idzie z nią łeb w łeb. Szczegóły na stronie z [benchmarkami](https://blockcharts.online/benchmarks/).

Obsługiwane są wykresy słupkowe (skumulowane, grupowane, 100%), linie i obszary, wykresy punktowe i bąbelkowe, hexbiny i kontury gęstości, wykresy kołowe i pierścieniowe, mapy ciepła i kalendarze, histogramy, wykresy pudełkowe i skrzypcowe, wykresy kaskadowe, lejki, treemapy, diagramy Sankeya i Marimekko, wykresy świecowe oraz kafelki KPI ze sparkline'ami. Z interakcji: podpowiedzi, celownik, zoom i zaznaczanie zakresu, filtry w legendzie, animacje. Renderowanie do SVG lub na canvas.

Instalacja przez `npm install blockcharts`. Są gotowe komponenty dla React, Vue, Svelte i Angular, można też pracować w czystym JavaScripcie, a typy TypeScript są w zestawie. Jest też skill dla Claude, który zamienia plik CSV lub tabelę w dashboard w jednym pliku HTML, otwierany prosto z dysku i działający offline.

Projekt jest w fazie alfa, na licencji MIT.

[Strona i dokumentacja](https://blockcharts.online) · [Galeria przykładów](https://blockcharts.online/examples/) · [Kod źródłowy na GitHubie](https://github.com/boligolov/blockcharts)
