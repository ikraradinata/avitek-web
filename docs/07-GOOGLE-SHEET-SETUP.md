# Menyambungkan Formulir ke Google Sheet

Panduan ini menyambungkan formulir website ke Google Sheet di akun `asosiasi.avitek@gmail.com`. Waktu yang dibutuhkan sekitar 15 menit. Tidak perlu kemampuan pemrograman.

## 1. Tempel skrip

1. Masuk ke Google dengan akun `asosiasi.avitek@gmail.com`, lalu buka file Sheet.
2. Pilih menu **Ekstensi → Apps Script**. Tab baru akan terbuka.
3. Hapus semua kode contoh di editor.
4. Salin seluruh isi file `scripts/google-apps-script/Code.gs`, lalu tempel ke editor.
5. Tekan ikon **Simpan**.

## 2. Buat dua kode rahasia

Buka Terminal Mac, lalu jalankan perintah ini **dua kali**:

```bash
openssl rand -hex 32
```

Simpan kedua hasilnya sementara:
- Hasil pertama adalah **kode rahasia skrip**.
- Hasil kedua adalah **garam IP**.

Jangan mengirim kedua kode ini lewat chat atau menuliskannya di dalam file `Code.gs`.

## 3. Simpan kode rahasia di skrip

1. Di Apps Script, buka **Setelan proyek** (ikon roda gigi di kiri).
2. Gulir ke **Properti skrip**, lalu pilih **Tambahkan properti skrip**.
3. Isi nama `AVITEK_SECRET` dan tempel kode rahasia skrip sebagai nilainya.
4. Pilih **Simpan properti skrip**.

Email notifikasi otomatis dikirim ke `asosiasi.avitek@gmail.com`. Untuk alamat lain, tambahkan properti `NOTIFY_EMAIL`.

## 4. Buat tab dan beri izin

1. Kembali ke **Editor** (ikon `< >`).
2. Di bagian atas, pilih fungsi `setup`, lalu tekan **Jalankan**.
3. Google meminta izin. Pilih akun asosiasi.
4. Jika muncul peringatan aplikasi belum diverifikasi, pilih **Lanjutan**, lalu **Buka proyek (tidak aman)**, lalu **Izinkan**. Peringatan ini wajar karena skrip dibuat sendiri, bukan aplikasi pihak lain.
5. Pastikan tab **Anggota**, **Mitra**, **Pelatihan**, dan **Hadir** muncul di Sheet. Tab Pelatihan punya kolom tambahan **Level pelatihan** di ujung kanan.

## 5. Terbitkan sebagai Web App

1. Pilih **Terapkan → Deployment baru**.
2. Tekan ikon roda gigi di samping "Pilih jenis", lalu pilih **Aplikasi web**.
3. Isi **Jalankan sebagai: Saya**.
4. Isi **Yang memiliki akses: Siapa saja**.
5. Pilih **Terapkan**, lalu salin **URL aplikasi web** yang berakhiran `/exec`.

"Siapa saja" hanya berarti website boleh mengirim data ke skrip. Tidak ada orang lain yang bisa membaca isi Sheet, dan kiriman tanpa kode rahasia ditolak.

## 6. Isi variabel di proyek

Buat file `.env.local` di folder proyek, lalu isi seperti ini:

```
GOOGLE_SCRIPT_URL=URL dari langkah 5
GOOGLE_SCRIPT_SECRET=kode rahasia skrip dari langkah 2
IP_HASH_SALT=garam IP dari langkah 2
```

Isi yang sama perlu dimasukkan ke Vercel di **Settings → Environment Variables** saat deploy.

## 7. Uji coba

1. Jalankan ulang `pnpm dev`, lalu buka http://localhost:3000/id#gabung.
2. Kirim formulir dengan data uji untuk ketiga jalur: keanggotaan, kemitraan, dan pelatihan. Untuk jalur pelatihan, coba juga kirim tanpa memilih level: harus muncul pesan galat.
3. Pastikan muncul pesan sukses, baris baru masuk ke tab yang benar, dan email notifikasi tiba.
4. Ulangi di http://localhost:3000/en#gabung.
5. Hapus baris uji dari Sheet sebelum tayang.

## Kalau mengubah skrip

Setelah menyimpan perubahan, pilih **Terapkan → Kelola deployment → ikon pensil → Versi: Versi baru → Terapkan**. Tanpa langkah ini, website tetap memakai skrip lama. URL-nya tidak berubah.

> **Penting: menyimpan kode belum berarti website memakainya.** Website hanya menjalankan *versi* yang diterbitkan di deployment, bukan kode yang sedang terbuka di editor. Pada 13 Des 2026, kode baru sudah tersimpan tetapi deployment masih di versi lama, sehingga jalur baru ditolak dengan galat `bad_request`.
>
> Agar tidak terulang:
> 1. Di **Kelola deployment** (*Manage deployments*), pilih deployment yang URL-nya sama dengan `GOOGLE_SCRIPT_URL`. Saat ini namanya **AVITEK KUKM NEW**. Deployment lain tidak dipakai website.
> 2. Kolom **Versi** baru bisa diubah setelah **ikon pensil** di kanan atas diklik. Pilih **Versi baru** (*New version*) di paling atas daftar, jangan nomor versi yang sudah ada.
> 3. Setelah **Terapkan** (*Deploy*), pastikan muncul nomor versi yang bertambah dengan **tanggal hari ini**, misalnya "Version 4 on Dec 13, 2026".
> 4. Setelah uji kiriman, buka panel **Eksekusi** (*Executions*). Eksekusi `doPost` harus berlabel versi terbaru. Label "Head" hanya untuk fungsi yang dijalankan dari editor, seperti `setup`.

## Pembaruan v0.5: jalur "Minat pelatihan" (13 Des 2026)

Website versi v0.5 mengirim jalur baru `pelatihan` beserta level peserta. Skrip lama akan **menolak** kiriman ini, jadi skrip harus diperbarui **sebelum atau bersamaan** dengan tayangnya website v0.5. Jalur keanggotaan dan kemitraan tetap berjalan seperti biasa.

1. Masuk ke akun `asosiasi.avitek@gmail.com`, buka Google Sheet formulir, lalu pilih **Ekstensi → Apps Script**.
2. Hapus seluruh isi `Code.gs` di editor, lalu tempel isi terbaru dari `scripts/google-apps-script/Code.gs` di repo. Tekan ikon simpan.
3. Pilih fungsi `setup`, lalu tekan **Jalankan**. Tab baru **Pelatihan** akan muncul di Sheet. Tab lain tidak berubah.
4. Pilih **Terapkan → Kelola deployment**, pilih deployment **AVITEK KUKM NEW**, lalu **ikon pensil → Versi: Versi baru → Terapkan**. Pastikan nomor versinya bertambah dengan tanggal hari ini (lihat catatan di bagian "Kalau mengubah skrip"). URL tidak berubah, jadi `.env.local` dan Vercel tidak perlu diubah.
5. Uji dari http://localhost:3000/id/program: tekan **Daftar minat pelatihan**. Formulir harus terbuka di jalur pelatihan. Kirim data uji, lalu pastikan baris masuk ke tab **Pelatihan** dengan level terisi, dan email notifikasi menyebut level.
6. Hapus baris uji dari Sheet.

## Keamanan akun

- Aktifkan verifikasi 2 langkah di akun asosiasi.
- Jangan membagikan Sheet dengan opsi "Siapa saja yang memiliki link". Tambahkan orang berdasarkan alamat email.
- Jika kode rahasia bocor, buat kode baru dan ganti di Properti skrip, `.env.local`, serta Vercel.
