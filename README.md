# Cafe Delight Frontend

Frontend Cafe Delight adalah aplikasi web berbasis React untuk menampilkan menu cafe, mengelola keranjang belanja, melakukan checkout, dan mengelola pesanan pada area admin. Antarmuka dikembangkan dengan Vite dan menggunakan Tailwind CSS untuk tampilan responsif.

## Teknologi

- React
- Vite
- React Router
- Context API
- Tailwind CSS
- Fetch API
- Recharts
- SweetAlert2
- Lucide React
- React Icons

## Fitur Pengguna

### Halaman Utama

- Menampilkan section hero Cafe Delight.
- Menampilkan pengantar singkat tentang cafe.
- Menampilkan navigasi menuju menu dan informasi lainnya.
- Menampilkan footer di seluruh halaman utama.

### Registrasi dan Login

- Pengguna dapat membuat akun pada halaman registrasi.
- Pengguna dapat login menggunakan email dan password.
- JWT dan data pengguna disimpan pada `localStorage`.
- Informasi autentikasi dikelola melalui `AuthContext`.
- Token digunakan untuk mengambil data yang membutuhkan hak akses admin.
- Logout menghapus token dan data pengguna dari penyimpanan browser.

### Daftar Menu

- Menampilkan seluruh menu yang diambil dari backend.
- Menampilkan gambar, nama, kategori, deskripsi, dan harga menu.
- Menyediakan pencarian menu.
- Menyediakan pagination untuk membatasi jumlah menu per halaman.
- Membuka halaman detail menu untuk melihat informasi lengkap.

### Detail Menu

- Menampilkan detail satu menu berdasarkan parameter `id` pada URL.
- Menampilkan gambar, nama, kategori, deskripsi, dan harga.
- Menyediakan pilihan jumlah produk.
- Menambahkan menu beserta jumlahnya ke keranjang.

### Keranjang Belanja

- Menyimpan item keranjang pada `CartContext`.
- Menambah item baru ke keranjang.
- Menambah jumlah item yang sudah ada.
- Mengurangi jumlah item tanpa membuat jumlah menjadi kurang dari satu.
- Menghapus item dari keranjang.
- Mengosongkan seluruh keranjang setelah pesanan berhasil.
- Menghitung total harga dari harga menu dikalikan jumlah.

### Checkout

- Menampilkan ringkasan item dan total harga.
- Mengumpulkan nama dan nomor telepon pelanggan.
- Mendukung tipe pesanan Dine In dan Take Away.
- Menampilkan dan mewajibkan nomor meja untuk pesanan Dine In.
- Menyediakan kolom catatan pesanan.
- Memvalidasi data pada sisi frontend.
- Mengirim item pesanan dan informasi pelanggan ke backend.
- Menampilkan notifikasi keberhasilan atau kegagalan menggunakan SweetAlert2.

## Fitur Admin

### Proteksi Route

- Halaman admin hanya dapat diakses oleh pengguna dengan role `admin`.
- Route pelanggan dibatasi untuk pengguna dengan role `user`.
- Pengguna yang belum login atau tidak memiliki role yang sesuai tidak dapat mengakses halaman terproteksi.

### Dashboard Admin

- Menampilkan ringkasan jumlah menu.
- Menampilkan ringkasan jumlah pesanan.
- Menampilkan total pendapatan pesanan yang telah selesai.
- Menampilkan jumlah pengguna pelanggan.
- Menampilkan grafik pendapatan harian tujuh hari terakhir.
- Menampilkan grafik pendapatan bulanan dua belas bulan terakhir.
- Menggunakan Recharts untuk visualisasi data.

### Manajemen Menu

- Menampilkan semua menu dalam tabel.
- Menambahkan menu melalui form.
- Memilih kategori menu.
- Mengunggah gambar dengan preview pada form.
- Memperbarui data dan gambar menu.
- Menghapus menu setelah konfirmasi.
- Menampilkan pesan sukses atau error dari proses pengelolaan menu.

### Manajemen Pesanan

- Menampilkan daftar seluruh pesanan.
- Menampilkan nama pelanggan, nomor telepon, tipe pesanan, nomor meja, tanggal, status, dan total harga.
- Melihat detail pesanan beserta item, jumlah, harga, dan subtotal.
- Mengubah status pesanan langsung dari tabel.
- Mendukung status Pending, Processing, Completed, dan Cancelled.

### Laporan Penjualan

- Memfilter laporan berdasarkan tanggal mulai dan tanggal akhir.
- Memfilter laporan berdasarkan status pesanan.
- Menampilkan ringkasan total transaksi.
- Menampilkan jumlah pesanan yang telah selesai.
- Menampilkan total pendapatan.
- Menampilkan riwayat transaksi dalam tabel.
- Mengekspor data laporan ke file CSV.

## State Management

### CartContext

`CartContext` menyimpan:

- Daftar item keranjang.
- Jumlah setiap item.
- Fungsi menambah, mengurangi, menghapus, dan mengosongkan keranjang.
- Total harga keranjang.

## Struktur Folder

```text
frontend/
├── public/
│   ├── favicon.svg
│   └── images/menuImages/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── About/
│   │   ├── Admin/
│   │   ├── ContactUs/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── Menu/
│   │   ├── MenuCard/
│   │   ├── Navbar/
│   │   ├── Pagination/
│   │   ├── ProtectedRoute/
│   │   └── SearchBar/
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── layouts/
│   │   ├── AdminLayout.jsx
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminMenu.jsx
│   │   ├── AdminOrders.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MenuDetail.jsx
│   │   ├── Register.jsx
│   │   └── SalesReport.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```
