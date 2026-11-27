import { test, expect } from '@playwright/test';
import { transliterate, transliterateDeep, transliterateHtml } from '../src/i18n/translit';

// Examples from russian2/docs/transliteration.md, with ё as ë and э as ė
test.describe('transliterate', () => {
  const cases: [string, string][] = [
    ['Русский язык', 'Russkij äzyk'],
    ['Ёж и щука', 'Ëż i s̈uka'],
    ['Чашка чая', 'Ċaṡka ċaä'],
    ['Это моя игра', 'Ėto moä igra'],
    ['Юлия', 'Üliä'],
    ['Подъезд', 'Podʺezd'],
    ['Все / всё', 'Vse / vsë'],
    ['семья', 'semʹä'],
    ['ночь', 'noċʹ'],
    ['пишешь', 'piṡeṡʹ'],
    ['объём', 'obʺëm'],
    [
      'Съешь ещё этих мягких французских булок, да выпей чаю',
      'Sʺeṡʹ es̈ë ėtih mägkih francuzskih bulok, da vypej ċaü',
    ],
  ];

  for (const [ru, latin] of cases) {
    test(ru, () => {
      expect(transliterate(ru)).toBe(latin);
    });
  }

  test('keeps case, signs have no capitals', () => {
    expect(transliterate('ЩУКА')).toBe('S̈UKA');
    expect(transliterate('ЖЁЛТЫЙ')).toBe('ŻËLTYJ');
    expect(transliterate('ОБЪЁМ, СЕМЬЯ')).toBe('OBʺËM, SEMʹÄ');
  });

  test('covers the whole Russian alphabet', () => {
    const lower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
    const latin = transliterate(lower + lower.toUpperCase());
    expect(latin).not.toMatch(/[Ѐ-ӿ]/);
  });

  test('leaves Latin, digits and punctuation untouched', () => {
    expect(transliterate('Astro 7 — «сайт» v0.6, café!')).toBe('Astro 7 — «sajt» v0.6, café!');
  });

  test('handles decomposed ё and й', () => {
    expect(transliterate('ёжик')).toBe('ëżik');
    expect(transliterate('ЁЖ')).toBe('ËŻ');
    expect(transliterate('йод')).toBe('jod');
    expect(transliterate('мой')).toBe('moj');
  });

  test('leaves other Cyrillic letters alone', () => {
    expect(transliterate('Київ')).toBe('Kiїv');
  });
});

test('transliterateDeep converts nested strings only', () => {
  const source = { title: 'Книги', list: ['Глава', 3], nested: { on: true, empty: '' } };
  expect(transliterateDeep(source)).toEqual({
    title: 'Knigi',
    list: ['Glava', 3],
    nested: { on: true, empty: '' },
  });
});

test.describe('transliterateHtml', () => {
  test('converts text and readable attributes', () => {
    expect(transliterateHtml('<p class="ёж" title="Книга">Глава <em>первая</em></p>'))
      .toBe('<p class="ёж" title="Kniga">Glava <em>pervaä</em></p>');
    expect(transliterateHtml(`<meta name="description" content="Сказка"><img alt='Кот' src="/кот.png">`))
      .toBe(`<meta name="description" content="Skazka"><img alt='Kot' src="/кот.png">`);
  });

  test('leaves code, scripts, styles and comments alone', () => {
    const untouched = [
      '<code>let имя = 1</code>',
      '<pre class="x"><code>// комментарий</code></pre>',
      '<script>alert("привет")</script>',
      '<style>.a::after { content: "я" }</style>',
      '<!-- черновик -->',
    ];
    for (const html of untouched) expect(transliterateHtml(html)).toBe(html);
  });

  test('converts JSON-LD', () => {
    expect(transliterateHtml('<script type="application/ld+json">{"name":"Алиса"}</script>'))
      .toBe('<script type="application/ld+json">{"name":"Alisa"}</script>');
  });

  test('text around code is still converted', () => {
    expect(transliterateHtml('<p>Запусти <code>ls</code> и жди</p>'))
      .toBe('<p>Zapusti <code>ls</code> i żdi</p>');
  });
});
