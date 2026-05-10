# ☕ Bang Kopi - AI Barista Assistant

Bang Kopi adalah sebuah aplikasi *web* e-commerce interaktif yang mengintegrasikan AI (*Artificial Intelligence*) sebagai asisten barista virtual. Aplikasi ini dibangun dengan **Next.js** dan memanfaatkan kemampuan model **Google Gemini** untuk memberikan pengalaman berbelanja kopi yang pintar, personal, dan dinamis.

## ✨ Fitur Utama

- **🤖 AI Barista ("Bang Kopi")**
  Asisten virtual cerdas yang diprogram dengan persona barista profesional. AI ini memiliki batasan ketat untuk HANYA membicarakan topik seputar kopi, teh, alat seduh, dan produk toko.
  
- **🛍️ Rekomendasi Produk Dinamis (RAG)**
  Terintegrasi dengan sistem *Retrieval-Augmented Generation* (RAG). AI secara pintar memahami daftar produk, harga, deskripsi, hingga ketersediaan stok (*available/out of stock*) langsung dari data internal toko. 
  Saat pengguna meminta saran, AI menggunakan mekanisme *Structured Output (JSON)* untuk menyisipkan kartu rekomendasi produk (*Product Card*) interaktif di dalam gelembung *chat*.

- **📦 Grid Produk Interaktif & Paginasi**
  Katalog produk dilengkapi dengan dua mode tampilan:
  - **Mode Pratinjau:** Hanya menampilkan 4 produk (rekomendasi hari ini) di awal halaman.
  - **Mode Katalog Lengkap:** Menampilkan seluruh produk dengan fitur paginasi rapi (6 produk per halaman).
  - UI akan otomatis memberikan efek transparan dan tulisan "Habis" (*Out of Stock*) jika produk sedang tidak tersedia.

- **🎨 UI/UX Modern**
  Desain yang responsif, *clean*, dan modern menggunakan **Tailwind CSS**. Dilengkapi dengan animasi indikator saat AI sedang mengetik (*typing*) dan transisi mikro (*micro-animations*) yang responsif terhadap interaksi pengguna.

## 🛠️ Teknologi yang Digunakan

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **AI SDK:** [@google/genai](https://www.npmjs.com/package/@google/genai) (Google Gemini 2.5 Flash)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Manajemen State UI:** React Hooks (`useState`, `useEffect`, `useRef`)

## 🚀 Cara Menjalankan Aplikasi

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek secara lokal:

### 1. Instalasi Dependensi
Pastikan Anda berada di direktori `cofee_bot`, lalu jalankan *package manager* pilihan Anda:
```bash
npm install
# atau
pnpm install
```

### 2. Konfigurasi API Key (Gemini)
Agar *chatbot* dapat berfungsi, Anda memerlukan API Key gratis dari [Google AI Studio](https://aistudio.google.com/).
Buat *file* bernama `.env.local` di *root directory* proyek, lalu tambahkan baris berikut:
```env
GEMINI_API_KEY=AIzaSy_masukkan_api_key_anda_di_sini
```

### 3. Jalankan Development Server
```bash
npm run dev
# atau
pnpm run dev
```
Setelah server berjalan, buka browser dan kunjungi `http://localhost:3000` untuk mulai mengobrol dengan Bang Kopi!

## 📂 Struktur Berkas Penting

- `app/api/chat/route.ts` — *Backend/Route Handler* Next.js yang menangani prompt cerdas, aturan batasan/persona, dan injeksi data produk (RAG) ke Gemini.
- `components/ai-barista.tsx` — Komponen antarmuka pengguna *chatbot*. Termasuk penanganan status *loading* dan *parsing* respons JSON dari Gemini.
- `components/product-grid.tsx` — Grid katalog belanja utama dengan logika paginasi.
- `lib/products.ts` — *Single Source of Truth* yang menampung *database* produk statis. Jika Anda ingin menambah kopi/alat seduh, Anda cukup mengedit *file* ini.

---
*Dibuat untuk memberikan pelayanan kopi terbaik di ranah digital.*
