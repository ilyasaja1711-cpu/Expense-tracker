# Finance Tracker

Aplikasi web pencatat keuangan pribadi dengan dukungan **multi-currency real-time** (160+ negara), tracking pemasukan & pengeluaran, budget per kategori dengan alert, dashboard analytics lengkap, dark mode, dan multi-bahasa (Indonesia / English).

## Fitur Utama

- **Pencatatan transaksi** lengkap (tambah, edit, hapus) dengan validasi
- **Income & Expense** terpisah dengan toggle yang jelas, kategori berbeda untuk masing-masing tipe
- **Multi-currency** 160+ mata uang dunia dengan konversi real-time via [open.er-api.com](https://open.er-api.com) (gratis, tanpa API key)
- **Currency switcher** searchable dengan flag bendera negara, total + tiap item ter-konversi otomatis ke mata uang yang dipilih
- **Cache kurs 1 jam** + fallback offline (data tetap bisa ditampilkan walau offline)
- **Stats cards** Pemasukan / Pengeluaran / Saldo Bulan Ini / Saldo Total dengan animated counter
- **Charts**:
  - Trend line pengeluaran 30 hari terakhir
  - Perbandingan bulan ini vs bulan lalu (% change)
  - Top 5 expenses bulan ini
  - Pie chart distribusi per kategori
  - Bar chart Income vs Expense 6 bulan terakhir
- **Budget per kategori** dengan progress bar berwarna (hijau / kuning / merah) dan **alert banner** otomatis kalau mendekati / melewati batas
- **Filter & sort** lengkap (search, type, category, date range, sort)
- **Export CSV** (sudah include kolom equivalent_currency)
- **Dark mode** otomatis follow preferensi sistem, manual toggle juga tersedia
- **Multi-bahasa** Indonesia & English, toggle di header
- **Animasi smooth** dengan Framer Motion (list, modal, counter, alert shake)
- **Glassmorphism** + gradient UI yang modern
- **Toast notifications** dan modal konfirmasi custom (bukan `window.alert` / `confirm`)
- **Persisted di localStorage** - tidak butuh backend, data tetap aman di browser Anda

## Tech Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** (dark mode class strategy)
- **Recharts** untuk chart
- **Framer Motion** untuk animasi
- **Lucide React** untuk icon
- **localStorage** untuk persist data + settings + cached exchange rates

## Cara Menjalankan

```bash
npm install        # install dependencies
npm run dev        # start dev server (default: http://localhost:5173)
npm run build      # build production -> folder dist/
npm run preview    # preview hasil build
```

Buka browser ke `http://localhost:5173`. Aplikasi otomatis akan fetch kurs terbaru dari API (butuh internet pertama kali, lalu cached 1 jam).

## Struktur Proyek

```text
src/
├── main.tsx                 # entry point
├── App.tsx                  # root + layout integration
├── index.css                # tailwind + global styles
├── types.ts                 # TypeScript types
├── i18n/                    # dictionary ID/EN + useTranslation
├── data/
│   ├── currencies.ts        # 160+ mata uang
│   └── categories.ts        # kategori income & expense
├── services/
│   └── rates.ts             # fetch kurs + cache + fallback
├── utils/
│   ├── currency.ts          # convert, formatMoney, parseAmount
│   ├── date.ts              # date helpers
│   ├── id.ts                # generator ID unik
│   └── csv.ts               # export CSV
├── hooks/
│   ├── useLocalStorage.ts
│   ├── useSettings.ts       # currency, theme, language, budgets
│   ├── useTransactions.ts   # CRUD transaksi
│   ├── useRates.ts          # state rates + loading + error
│   ├── useFiltered.ts       # filter & sort
│   ├── useBudgetStatus.ts   # status budget per kategori
│   └── useAnalytics.ts      # trend, top, comparison, dll
├── context/
│   └── AppContext.tsx       # gabungan provider
└── components/
    ├── ui/                  # primitif (Button, Input, Modal, dll)
    ├── header/              # CurrencySwitcher, LanguageToggle, ThemeToggle
    ├── layout/              # Header, RatesBanner
    ├── dashboard/           # StatsCards + 5 chart komponen
    ├── transactions/        # Form, List, Item, FilterBar
    └── budget/              # Alert, Manager, Progress
```

## Data Storage

Semua data Anda tersimpan di **browser localStorage**:

- `ft_transactions` - daftar transaksi
- `ft_settings` - preferensi (currency, theme, language, budgets)
- `ft_exchange_rates` - cached kurs

Data **tidak dikirim ke server manapun** kecuali request kurs ke `open.er-api.com` (read-only).

Hati-hati: jika Anda clear browser storage, data hilang. Gunakan fitur **Export CSV** untuk backup.

## Catatan

- Akurasi: konversi mata uang menggunakan kurs floating-point (presisi cukup untuk personal finance, tapi tidak untuk akuntansi profesional)
- Rate API gratis `open.er-api.com` punya limit ~100 request per hari per IP - dengan caching 1 jam aplikasi ini sangat hemat
- Browser modern direkomendasikan (Chrome / Edge / Firefox / Safari versi 2 tahun terakhir, mendukung `Intl.NumberFormat` dan `fetch`)

## Roadmap (Ide Pengembangan)

- Backend / sync multi-device
- Login / multi-user
- Recurring transactions (langganan, gaji)
- Tags custom selain kategori
- Upload foto struk
- PWA / installable
- Import CSV
- Keyboard shortcuts
