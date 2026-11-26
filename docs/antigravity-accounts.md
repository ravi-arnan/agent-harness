# Antigravity Multi-Account Manager & Quota Monitor

Sistem manajemen multi-akun dan pemantau kuota resmi untuk Google Antigravity CLI (`agy`). Memungkinkan penggunaan beberapa akun Google (personal, kerja, Google AI Pro) dalam satu mesin tanpa konflik sesi atau bentrok token.

---

## 1. Arsitektur & Cara Kerja

### Isolasi Profil Sandbox
Setiap profil akun sekunder (`type: profile`) diisolasi dalam direktori data mandiri di `~/.config/agy-accounts/profiles/<id>/`:
- `data/` : Menyimpan database sesi dan GNOME Keyring terenkripsi.
- `home/` : Mengisolasi environment `HOME` dan direktori `.gemini/` Antigravity CLI.
- `config/` : Menyimpan pengaturan lokal profil.

### GNOME Keyring Headless
OAuth2 token Antigravity disimpan melalui `secret-tool` dengan backend daemon `gnome-keyring-daemon` terisolasi per sesi (`dbus-run-session`). Setiap profil memiliki passphrase acak 128-bit di `.keyring_pass` dengan izin `0600`.

### Deteksi Live Tier (Google AI Pro)
Status langganan akun diambil secara real-time dari backend Google Cloud Code Assist:
- **Endpoint**: `https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist`
- **Pembedaan Tier**:
  - `currentTier`: Lisensi platform IDE (`free-tier` untuk akun personal, `standard-tier` untuk Enterprise GCP).
  - `paidTier`: Menentukan paket Google One / AI pengguna (`g1-pro-tier` untuk Google AI Pro, `free-tier` untuk Starter).

---

## 2. Perintah CLI

### Monitor Kuota
```bash
# Tampilan Card Responsif (Default)
agy-monitor

# Tampilan Tabel Rapi
agy-monitor --table

# Tampilan Satu Baris (Cocok untuk Prompt / Status Bar)
agy-monitor --short

# Tampilan JSON Terstruktur (Untuk integrasi script)
agy-monitor --json
```

### Eksekusi & Smart Launch
```bash
# Jalankan akun dengan kuota paling optimal secara otomatis
agy-smart

# Jalankan agy pada branch Git Worktree terisolasi
agy-smart -w feat-auth

# Jalankan akun tertentu secara manual
agy-accounts run acc3
```

### Manajemen Akun
```bash
# Lihat daftar akun terdaftar
agy-accounts list

# Tambah / login akun Google baru
agy-accounts add acc3 "Akun Cadangan Pro"

# Ubah label nama akun
agy-accounts rename acc3 "Akun Google Pro"

# Tetapkan akun default utama
agy-accounts default acc3

# Hapus profil akun
agy-accounts remove acc3
```

### Git Worktree Helper (`agy-wt`)
Menjalankan sesi Antigravity dalam Git worktree terisolasi (mirip alur kerja `claude --worktree`):
```bash
agy-wt feat-fitur-baru          # Buka worktree dan jalankan akun default
agy-wt -a acc3 feat-fitur-baru   # Buka worktree menggunakan profil acc3
agy-wt list                     # Daftar worktree aktif
agy-wt merge feat-fitur-baru    # Merge perubahan ke main branch
agy-wt remove feat-fitur-baru   # Hapus worktree yang sudah selesai
```

---

## 3. Struktur Konfigurasi

Berkas konfigurasi disimpan di `~/.config/agy-accounts/accounts.json` (permission `0600`):

```json
{
  "default": "main",
  "accounts": [
    {
      "id": "main",
      "name": "Akun Utama",
      "email": "user@example.com",
      "type": "default",
      "tier": "Google AI Pro (Paid)"
    },
    {
      "id": "acc2",
      "name": "acc2",
      "email": "user2@example.com",
      "type": "profile",
      "tier": "Free (Preview Pro)"
    }
  ]
}
```
Setiap kali `agy-monitor` dijalankan, tier akun akan otomatis disinkronkan jika terdapat perubahan status langganan pada backend Google.
