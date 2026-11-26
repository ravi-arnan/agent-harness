---
name: monitor
description: Digunakan saat pengguna mengetik /monitor atau meminta untuk memantau status kuota, limit pemakaian model, dan sisa waktu refresh seluruh akun Google (multi-account) yang terdaftar di Antigravity CLI.
---

# Google Accounts & Quota Monitor

Workflow ini memantau kuota pemakaian model (Gemini Models, Claude & GPT Models) beserta waktu refresh dari semua akun Google yang terdaftar di sistem Antigravity.

---

## Prosedur Eksekusi:

1. **Jalankan Monitor**:
   Eksekusi perintah berikut di terminal:
   ```bash
   agy-monitor
   ```
   Atau format alternatif:
   - Format tabel rapi: `agy-monitor --table`
   - Format ringkas satu baris (prompt / status bar): `agy-monitor --short`
   - Format data terstruktur: `agy-monitor --json`

2. **Perintah & Otomasi Cepat**:
   - Jalankan agy dengan akun paling lega otomatis: `agy-smart` (atau `agy-accounts run auto`)
   - Ubah label/nama akun: `agy-accounts rename <id> <nama_baru>`
   - Ganti akun default: `agy-accounts default <id>`
   - Buka worktree terisolasi: `agy-wt <branch>` atau `agy-wt -a <id> <branch>`

2. **Analisis Output Kuota**:
   - Tampilkan tabel rekapitulasi kuota untuk seluruh akun (Gemini 5-hour limit, weekly limit, Claude/GPT limit, dan countdown refresh).
   - Informasikan akun mana yang saat ini memiliki kuota paling longgar (rekomendasi akun).
   - Jika ada akun yang statusnya belum login, ingatkan pengguna untuk menjalankan `agy-accounts add <id>` atau `agy-accounts login <id>`.
