# 🍽️ Menu REST API

REST API untuk manajemen data menu menggunakan **ExpressJS** dan **PostgreSQL**.

## Deskripsi Project

Project ini adalah REST API sederhana untuk melakukan operasi CRUD (Create, Read,
Update, Delete) pada data menu makanan/minuman. API ini menggunakan **soft delete**
melalui kolom `is_deleted` sehingga data tidak benar-benar dihapus dari database.

## Skema Database

| Kolom        | Tipe      | Keterangan                          |
|------------- |-----------|-------------------------------------|
| id           | UUID      | Primary Key, auto-generate          |
| name         | TEXT      | Nama menu (wajib)                   |
| description  | TEXT      | Deskripsi menu                      |
| price        | INTEGER   | Harga menu (wajib)                  |
| is_available | BOOLEAN   | Status ketersediaan (default: true) |
| image_path   | TEXT      | Path gambar lokal                   |
| image_url    | TEXT      | URL gambar                          |
| created_at   | TIMESTAMP | Waktu dibuat (default: now)         |
| is_deleted   | BOOLEAN   | Soft delete flag (default: false)   |

## Instalasi

1. Clone repository
2. `npm install`
3. Buat database PostgreSQL lalu jalankan `db.sql`
4. Copy `.env.example` ke `.env` dan sesuaikan konfigurasi
5. `npm run dev`

## List Endpoint

| No | Method   | Endpoint            | Keterangan             |
|----|----------|---------------------|------------------------|
| 1  | `GET`    | `/api/menus`        | Ambil semua data menu  |
| 2  | `GET`    | `/api/menus/:id`    | Ambil menu by ID       |
| 3  | `POST`   | `/api/menus`        | Buat menu baru         |
| 4  | `PUT`    | `/api/menus/:id`    | Update data menu by ID |
| 5  | `DELETE` | `/api/menus/:id`    | Hapus menu by ID       |