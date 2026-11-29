---
name: tugas-akhir-writing
description: Guide and standards for writing an Indonesian academic thesis (Skripsi / Tugas Akhir) that follows university conventions. Covers the Bab I-V structure, formal academic register, citations (IEEE/APA), and the compile path to PDF (Typst) and Word (Pandoc).
---

# Tugas Akhir and academic writing guide

Use this guide when the user asks for help drafting, reviewing, or revising an
academic manuscript, a research proposal, a skripsi, or a Tugas Akhir (TA).

The manuscript itself is written in Indonesian. This guide is in English so it can
be maintained alongside the rest of the harness; the section names, terminology,
and example sentences below stay in Indonesian because that is the subject matter.

---

## 1. Formal academic register (PUEBI / EYD)

1. **Academic passive voice**:
   - Avoid first-person pronouns such as "saya", "kami", "penulis", or "kita" in the narrative body.
   - Wrong: *"Kami merancang arsitektur ini untuk mengatasi latensi..."*
   - Right: *"Arsitektur ini dirancang untuk mereduksi latensi..."*
2. **Direct, objective, free of AI filler**:
   - No hyperbolic wording: *"sangat revolusioner"*, *"luar biasa"*, *"tidak diragukan lagi"*.
   - Every claim carries a logical argument, empirical data, or a literature reference.
3. **Foreign terms**:
   - Italicize foreign terms not yet absorbed into formal Indonesian (for example *throughput*, *zero-copy*, *caching*, *overhead*).

---

## 2. Standard five-chapter structure

### BAB I: Pendahuluan
- **1.1 Latar Belakang**: use the inverted pyramid (ideal condition, then the real problem in the field, then the research gap, then the proposed approach).
- **1.2 Rumusan Masalah**: 2-3 measurable research questions, each starting with *"Bagaimana cara..."*.
- **1.3 Batasan Masalah**: set the scope so the research does not sprawl (device specs, dataset limits, implementation scope).
- **1.4 Tujuan Penelitian**: answer the research questions directly.
- **1.5 Manfaat Penelitian**: theoretical and practical benefit for academia and industry.

### BAB II: Tinjauan Pustaka dan Dasar Teori
- **2.1 Studi Terdahulu (State of the Art)**: compare 3-5 prior papers and the gaps this thesis closes. Present it as a comparison table.
- **2.2 Landasan Teori**: only the theory that directly underpins the system or algorithm being built. Skip generic background (no need to redefine what a computer or the internet is).

### BAB III: Metodologi Penelitian dan Perancangan Sistem
- **3.1 Alur Penelitian**: flowchart of the research stages, from problem identification to evaluation.
- **3.2 Analisis Kebutuhan**: functional and non-functional requirements.
- **3.3 Perancangan Arsitektur**: block diagram, algorithm flowchart, or sequence diagram (use Mermaid.js).
- **3.4 Rencana Pengujian**: the metrics to be measured (accuracy, latency, throughput, resource utilization).

### BAB IV: Implementasi dan Pengujian
- **4.1 Lingkungan Implementasi**: hardware, OS, language, and dependency versions.
- **4.2 Hasil Implementasi**: interface screenshots, core algorithm snippets, or system configuration.
- **4.3 Skenario Pengujian dan Hasil**: data in tables plus charts of the quantitative measurements.
- **4.4 Pembahasan (Discussion)**: do not just show numbers. Explain *why* they came out that way, compare against the initial hypothesis, and relate back to the prior work in Bab II.

### BAB V: Kesimpulan dan Saran
- **5.1 Kesimpulan**: answer each objective from Bab I directly, grounded in the Bab IV data.
- **5.2 Saran**: concrete improvements for follow-up research, not generic advice.

---

## 3. Compiling to PDF and Word

### Option A: Typst (instant PDF, campus standard)
Typst is installed as `typst`. The standard Indonesian thesis margin is **4-4-3-3 cm**:
- Left: 4 cm, Top: 4 cm, Right: 3 cm, Bottom: 3 cm.
- Font: Times New Roman, 12pt, 1.5 line spacing.

Example Typst document (`skripsi.typ`):
```typst
#set page(
  paper: "a4",
  margin: (top: 4cm, bottom: 3cm, left: 4cm, right: 3cm),
  header: align(right)[#text(size: 9pt)[Judul Tugas Akhir]],
)
#set text(font: "Times New Roman", size: 12pt, lang: "id")
#set par(justify: true, leading: 1.5em)

= BAB I PENDAHULUAN

== 1.1 Latar Belakang
Penelitian ini dilatarbelakangi oleh tingginya kebutuhan pemrosesan data real-time...
```

Compile:
```bash
typst compile skripsi.typ skripsi.pdf
# or watch mode while editing:
typst watch skripsi.typ
```

### Option B: Pandoc (export .docx for the supervisor)
Supervisors usually ask for a `.docx` so they can leave Track Changes comments.

Compile Markdown to Word:
```bash
pandoc bab1.md -o bab1.docx
```
