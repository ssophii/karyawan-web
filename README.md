# Karyawan Web
Antarmuka React untuk mengelola data karyawan dan divisi. Terhubung ke
[karyawan-api](https://github.com/ssophii/karyawan-api) (Laravel REST API).
## Fitur
- Daftar karyawan dengan paginasi dan pencarian
- Tambah, ubah, dan hapus karyawan
- Pesan validasi per kolom dari server
- Pilihan divisi dari API
## Teknologi
- React (Vite), JavaScript (fetch API)
- Backend: karyawan-api (Laravel, MySQL)
## Prasyarat
- Node.js 20.19+ atau 22+
- karyawan-api sudah berjalan di http://127.0.0.1:8000
## Menjalankan
 npm install
 copy .env.example .env.local # Mac/Linux: cp .env.example .env.local
 npm run dev # buka http://localhost:5173
Isi `.env.local`:
 VITE_API_URL=http://127.0.0.1:8000/api


Sophina Shafa Salsabila - [@ssophii](https://github.com/ssophii)