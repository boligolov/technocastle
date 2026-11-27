---
title: "Text Tables"
description: "Plain text tables that describe themselves: ordinary CSV/TSV rows plus system lines that say what the data means. The successor to ExCSV's ideas."
tags: ["Open Source", "Data", "Specification"]
lang: en
date: 2026-11-27
projectSlug: "texttables"
status: active
url: "https://texttables.dev"
---

Text Tables (`.txtab`) is a text format for tables: ordinary CSV or TSV rows plus system lines that carry what the rows alone can't. Which type a column has, which unit an amount is in, whether leading zeros survive, how to read a date, what the total should come to, where the data came from and how the tables join — all of it lives right in the file. Any CSV tool that skips comment lines still reads it.

Text Tables carries on the ideas of [ExCSV](../excsv/). It inherits all of them and makes the principles more general and universal. The main one: the format describes data but never changes it. Every layer is optional, and mismatches between the description and the data are warnings that never block reading.

What came over from ExCSV and what got broader:

- **Several tables in one file** with declared row counts, and one `.txtab` can describe many external CSV/TSV files without touching them.
- **Metadata** — `meta-*` lines: source, author, grain, as-of date, license.
- **Column schema** — `column` lines: type, unit, role, aggregation, enums, format, references to other tables, computed columns.
- **Aggregates** — `agg-*` lines: totals and counts that ride along with the data.
- **SQL** — `sql-*` lines, split like `pg_dump` into the parts before and after the data is loaded.
- **Notes, links and charts** — as in ExCSV.
- **Keywords instead of sigils.** Instead of `#%` and `#$ddl` there are readable `agg-sum` and `sql-*`, and the prefix of system lines is configurable rather than fixed to `#`.
- **A `.txtab.zip` archive** with columnar storage and a schema preview in the archive comment.

A minimal example:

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

Anything can read such a file: in pandas, `pd.read_csv("orders.txtab", comment="#")` is enough, and R, DuckDB and the usual command-line tools work too.

Text Tables is a new product, not another version of ExCSV: Text Tables parsers do not read ExCSV files. It is currently a draft specification, version 0.1, under CC0 1.0. ExCSV itself is closed and archived.

[Website and guide](https://texttables.dev) · [Specification](https://texttables.dev/spec/) · [Playground](https://texttables.dev/playground/) · [GitHub repository](https://github.com/boligolov/txtab)
