---
name: monitor
description: Digunakan saat pengguna mengetik /monitor atau meminta untuk memantau status kuota, limit pemakaian model, dan sisa waktu refresh seluruh akun Google (multi-account) yang terdaftar di Antigravity CLI.
---

# Google Accounts & Quota Monitor

Workflow ini memantau kuota pemakaian model (Gemini Models, Claude & GPT Models, Gemini 4 Argon) beserta waktu refresh dari semua akun Google yang terdaftar di sistem Antigravity.

---

## Prosedur Eksekusi:

1. **Jalankan Monitor**:
   Eksekusi perintah berikut di terminal:
   ```bash
   agy-monitor
   ```
   Atau untuk format data terstruktur:
   ```bash
   agy-monitor --json
   ```

2. **Analisis Output Kuota**:
   - Tampilkan tabel rekapitulasi kuota untuk seluruh akun (Gemini 5-hour limit, weekly limit, Claude/GPT limit, dan countdown refresh).
   - Informasikan akun mana yang saat ini memiliki kuota paling longgar (rekomendasi akun).
   - Jika ada akun yang statusnya belum login, ingatkan pengguna untuk menjalankan `agy-accounts add <id>` atau `agy-accounts login <id>`.
