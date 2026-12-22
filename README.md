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
- Panel admin: URL Web App sudah tertanam.

## Catatan keamanan
Repo publik bisa dibaca siapa saja. Jangan simpan PIN atau data pribadi siswa di dalamnya.

## Server (Apps Script)
- `Code.gs` asli tetap dipakai, tidak perlu diganti (tidak disertakan di folder ini).
- Tambahkan file baru `RumusSekolah` di proyek Apps Script, letakkan di bawah Code.gs, lalu tempel isi `apps-script/RumusSekolah.gs`.
- Deploy > Kelola deployment > pensil > Versi baru.
- JANGAN unggah file .gs, PIN, atau data siswa ke GitHub.
