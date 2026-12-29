# Undertone Match Studio

bantu uat sebuah aplikasi web bernama **BeautyMatch – Find Your Perfect Beauty Shade**.

BeautyMatch adalah aplikasi beauty-tech yang membantu pengguna menemukan rekomendasi produk makeup, khususnya foundation dan concealer, berdasarkan karakteristik warna kulit mereka.

Aplikasi harus memiliki dua jenis pengguna (role), yaitu **Admin dan Client**. Buat aplikasi yang interaktif, memiliki navigasi antarhalaman, data mockup, dan tampilan modern.

 1. TECHNICAL REQUIREMENTS

- Build a responsive web application.
- Gunakan React dan TypeScript.
- Gunakan Tailwind CSS untuk styling.
- Gunakan Lucide React untuk ikon.
- Gunakan mock data untuk seluruh data awal.
- Pastikan seluruh tombol, formulir, filter, dan navigasi berfungsi.
- Gunakan localStorage untuk menyimpan perubahan data agar tetap tersedia setelah halaman di-refresh.
- Tidak perlu integrasi payment gateway atau API eksternal.
- Buat autentikasi simulasi dengan pemisahan hak akses Admin dan Client.

 2. DESIGN CONCEPT

Gunakan desain feminin, elegan, minimalis, dan modern dengan konsep beauty-tech.

Color palette:
- Primary: Soft Pink (#E8A8B8)
- Secondary: Nude Beige (#EADBC8)
- Background: Off White (#FFF9F7)
- Accent: Dusty Rose (#C77D91)
- Text: Dark Brown (#493A36)

Design references:
- Modern beauty brand website.
- Clean dashboard layout.
- Rounded cards.
- Soft shadows.
- Elegant typography.
- Product images displayed in a clean grid.
- Responsive design for desktop and mobile.

Hindari tampilan yang terlalu ramai atau terlalu banyak warna.

 3. USER ROLES

A. ADMIN

Admin bertanggung jawab mengelola data produk dan rekomendasi makeup.

Admin memiliki akses ke:

1. Dashboard Admin.
2. Manajemen Produk.
3. Manajemen Shade.
4. Manajemen Kategori.

Fitur Admin:

- Melihat jumlah produk.
- Melihat jumlah kategori.
- Melihat jumlah shade.
- Menambahkan produk baru.
- Mengedit informasi produk.
- Menghapus produk.
- Menambahkan dan mengelola shade.
- Mengelola kategori produk.

 B. CLIENT

Client adalah pengguna yang ingin mencari rekomendasi makeup.

Client memiliki akses ke:

1. Dashboard Client.
2. Beauty Profile.
3. Product Catalog.
4. Shade Recommendation.
5. Product Detail.

Fitur Client:

- Melihat katalog produk makeup.
- Mencari produk berdasarkan nama.
- Memfilter produk berdasarkan kategori.
- Mengisi profil warna kulit.
- Memilih skin tone.
- Memilih skin undertone (Warm, Cool, Neutral).
- Mendapatkan rekomendasi shade.
- Melihat detail produk.
- Menyimpan produk ke daftar favorit.

 4. MINIMUM PAGES

Buat minimal 3 halaman untuk setiap role.

 ADMIN PAGES

**Page 1: Admin Dashboard**

Tampilkan:
- Total produk.
- Total kategori.
- Total shade.
- Daftar produk terbaru.
- Statistik produk berdasarkan kategori.

**Page 2: Product Management**

Tampilkan tabel produk dengan kolom:
- Product Image.
- Product Name.
- Brand.
- Category.
- Price.
- Total Shades.
- Actions.

Sediakan fitur:
- Search.
- Filter kategori.
- Add Product.
- Edit Product.
- Delete Product.

**Page 3: Shade Management**

Tampilkan data shade dengan kolom:
- Shade Name.
- Product Name.
- Skin Tone.
- Undertone.
- Shade Description.

Sediakan fitur tambah, edit, dan hapus shade.

### CLIENT PAGES

**Page 1: Client Dashboard**

Tampilkan:
- Welcome message.
- Beauty profile summary.
- Recommended products.
- Popular products.
- Shortcut menuju fitur Shade Finder.

**Page 2: Beauty Profile & Shade Finder**

Buat formulir untuk mengetahui karakteristik warna kulit pengguna.

Input:
- Skin Tone:
  - Fair
  - Light
  - Medium
  - Tan
  - Deep

- Undertone:
  - Warm
  - Cool
  - Neutral

- Skin Type (optional):
  - Dry
  - Oily
  - Combination
  - Normal

Sediakan tombol "Find My Shade".

Setelah formulir dikirim, tampilkan rekomendasi shade berdasarkan kecocokan skin tone dan undertone dengan data produk yang tersedia.

Gunakan pencocokan berdasarkan aturan sederhana, bukan AI sungguhan.

**Page 3: Product Catalog**

Tampilkan katalog produk makeup dalam bentuk product cards.

Setiap card menampilkan:
- Product Image.
- Product Name.
- Brand.
- Price.
- Available Shades.
- View Details button.
- Favorite button.

Tambahkan:
- Search product.
- Filter category.
- Filter brand.

**Page 4: Product Detail**

Tampilkan:
- Product Image.
- Product Name.
- Brand.
- Product Description.
- Price.
- Available Shades.
- Undertone compatibility.
- Recommended shade.

## 5. MOCKUP DATA

Gunakan data dummy berikut sebagai data awal aplikasi.

### Product Data

| ID | Product Name | Brand | Category | Price |
|---|---|---|---|---|
| P001 | True Match Foundation | L'Oreal | Foundation | 189000 |
| P002 | Fit Me Foundation | Maybelline | Foundation | 155000 |
| P003 | Perfect Cover Concealer | Wardah | Concealer | 75000 |
| P004 | Skin Tint | Rose All Day | Skin Tint | 129000 |
| P005 | Flawless Cushion | Make Over | Cushion | 165000 |
| P006 | Liquid Concealer | Hanasui | Concealer | 45000 |

### Shade Data

| ID | Product ID | Shade Name | Skin Tone | Undertone |
|---|---|---|---|---|
| S001 | P001 | Ivory | Fair | Cool |
| S002 | P001 | Beige | Light | Neutral |
| S003 | P002 | Warm Nude | Medium | Warm |
| S004 | P002 | Natural Beige | Light | Neutral |
| S005 | P003 | Light Ivory | Fair | Cool |
| S006 | P003 | Sand | Medium | Warm |
| S007 | P004 | Honey | Tan | Warm |
| S008 | P005 | Natural | Medium | Neutral |
| S009 | P006 | Vanilla | Light | Cool |
| S010 | P006 | Caramel | Deep | Warm |

Tambahkan minimal 3 data dummy pengguna dan 5 data favorit.

Gunakan gambar produk kosmetik yang relevan dan konsisten dengan desain aplikasi.

## 6. RECOMMENDATION LOGIC

Buat sistem rekomendasi sederhana.

Contoh:

Jika pengguna memilih:
- Skin Tone: Medium
- Undertone: Warm

Maka aplikasi menampilkan shade yang memiliki kombinasi:
- Skin Tone: Medium
- Undertone: Warm

Tampilkan hasil rekomendasi dengan informasi:
- Product Name.
- Brand.
- Recommended Shade.
- Price.
- Product Image.

Jika tidak ditemukan kecocokan persis, tampilkan pesan bahwa belum ada shade yang cocok dalam katalog.

Jangan membuat rekomendasi secara acak.

## 7. NAVIGATION & AUTHENTICATION

Buat halaman Login dan Register.

Sediakan dua akun demo:

Admin:
Email: admin@beautymatch.com
Password: admin123

Client:
Email: client@beautymatch.com
Password: client123

Setelah login:
- Admin diarahkan ke Admin Dashboard.
- Client diarahkan ke Client Dashboard.

Pastikan setiap role hanya dapat mengakses halaman sesuai hak aksesnya.

Tambahkan tombol Logout.

## 8. FUNCTIONAL REQUIREMENTS

Pastikan fitur berikut benar-benar berfungsi:

- Login dan logout.
- Role-based navigation.
- CRUD produk.
- CRUD shade.
- Search produk.
- Filter produk.
- Form beauty profile.
- Shade recommendation.
- Product detail.
- Add/remove favorites.
- Data tersimpan menggunakan localStorage.

Jangan membuat tombol yang hanya menjadi dekorasi tanpa fungsi.

 9. FINAL EXPECTATION

Hasil akhir harus berupa aplikasi BeautyMatch yang dapat dijalankan dan didemonstrasikan.

Prioritaskan:
1. Pemisahan role Admin dan Client.
2. Minimal 3 halaman untuk masing-masing role.
3. Data mockup yang realistis.
4. CRUD yang berfungsi.
5. Navigasi yang berfungsi.
6. Tampilan profesional dan responsif.

Jangan hanya membuat landing page atau UI statis. Bangun keseluruhan aplikasi dengan halaman yang saling terhubung dan fitur yang dapat diuji.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://undertone-match-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5bec5050-53ee-4de7-be62-a1b6445c3a2a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
