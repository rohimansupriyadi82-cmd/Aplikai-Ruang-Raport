# Ruang Rapor

Struktur:
- `index.html`  : halaman pembuka (pilih Guru / Admin)
- `guru/`       : aplikasi guru
- `admin/`      : panel admin
- `.nojekyll`   : agar GitHub Pages menyajikan file apa adanya

Data tetap di Google Spreadsheet lewat Apps Script (`Code.gs`, deployment Web App, akses "Siapa saja").

## Pasang di GitHub Pages
1. Buat repository baru, unggah SEMUA isi folder ini (bukan folder pembungkusnya).
2. Settings > Pages > Deploy from a branch > `main` > `/ (root)` > Save.
3. Tunggu 1-2 menit. Alamat: `https://<username>.github.io/<nama-repo>/`

## Pertama kali dipakai
- Aplikasi guru: URL Web App sudah tertanam. Bila perlu ganti, buka "Pengaturan koneksi" di layar masuk.
- Panel admin: isi kolom "URL Web App" (berakhiran `/exec`) di layar masuk, cukup sekali.

## Catatan keamanan
Repo publik bisa dibaca siapa saja. Jangan simpan PIN atau data pribadi siswa di dalamnya.
