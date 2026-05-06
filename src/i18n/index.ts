import type { Language } from "../types";

export const dict = {
  id: {
    "app.title": "Pencatat Keuangan",
    "app.tagline": "Kelola pemasukan & pengeluaran Anda dengan presisi",

    "nav.dashboard": "Dashboard",
    "nav.transactions": "Transaksi",
    "nav.budget": "Budget",

    "stats.income": "Pemasukan",
    "stats.expense": "Pengeluaran",
    "stats.balance": "Saldo Bulan Ini",
    "stats.balance_total": "Saldo Total",
    "stats.this_month": "Bulan Ini",

    "form.add_income": "Tambah Pemasukan",
    "form.add_expense": "Tambah Pengeluaran",
    "form.edit_income": "Edit Pemasukan",
    "form.edit_expense": "Edit Pengeluaran",
    "form.income": "Pemasukan",
    "form.expense": "Pengeluaran",
    "form.description": "Deskripsi",
    "form.description_placeholder": "Mis. Makan siang di kafe",
    "form.amount": "Jumlah",
    "form.currency": "Mata Uang",
    "form.category": "Kategori",
    "form.date": "Tanggal",
    "form.add": "Tambah",
    "form.save": "Simpan Perubahan",
    "form.cancel": "Batal",
    "form.required": "Wajib diisi",
    "form.invalid_amount": "Jumlah harus lebih dari 0",
    "form.insufficient_balance":
      "Saldo total tidak mencukupi untuk pengeluaran ini. Tambah pemasukan atau kurangi jumlah.",

    "list.empty_title": "Belum ada transaksi",
    "list.empty_subtitle": "Tambahkan transaksi pertama Anda menggunakan form di samping",
    "list.edit": "Edit",
    "list.delete": "Hapus",
    "list.delete_confirm_title": "Hapus transaksi?",
    "list.delete_confirm_message": "Tindakan ini tidak dapat dibatalkan.",
    "list.confirm_delete": "Ya, Hapus",

    "filter.search": "Cari deskripsi...",
    "filter.type": "Tipe",
    "filter.type_all": "Semua",
    "filter.category": "Kategori",
    "filter.category_all": "Semua Kategori",
    "filter.from": "Dari",
    "filter.to": "Sampai",
    "filter.sort": "Urutkan",
    "filter.sort_date_desc": "Terbaru",
    "filter.sort_date_asc": "Terlama",
    "filter.sort_amount_desc": "Jumlah Terbesar",
    "filter.sort_amount_asc": "Jumlah Terkecil",
    "filter.reset": "Reset",
    "filter.export": "Export CSV",
    "filter.results": "{count} transaksi",

    "chart.trend_title": "Tren Pengeluaran 30 Hari",
    "chart.month_compare": "Bulan Ini vs Bulan Lalu",
    "chart.top_expenses": "5 Pengeluaran Terbesar",
    "chart.category_breakdown": "Distribusi Kategori",
    "chart.income_vs_expense": "Pemasukan vs Pengeluaran",
    "chart.no_data": "Belum ada data",
    "chart.this_month": "Bulan Ini",
    "chart.last_month": "Bulan Lalu",
    "chart.up_from_last": "naik dari bulan lalu",
    "chart.down_from_last": "turun dari bulan lalu",
    "chart.same_as_last": "sama seperti bulan lalu",

    "budget.title": "Budget Bulanan",
    "budget.subtitle": "Atur batas pengeluaran per kategori untuk menjaga kesehatan finansial Anda",
    "budget.set": "Atur Budget",
    "budget.update": "Perbarui",
    "budget.remove": "Hapus Budget",
    "budget.spent": "Terpakai",
    "budget.remaining": "Sisa",
    "budget.over_by": "Lebih",
    "budget.alert_over": "Anggaran terlampaui!",
    "budget.alert_warning": "Mendekati batas anggaran",
    "budget.no_budgets": "Belum ada budget yang diatur",
    "budget.input_amount": "Jumlah budget",

    "currency.search": "Cari mata uang...",
    "currency.display": "Mata Uang Tampilan",
    "currency.base": "Mata Uang Default",

    "rates.last_updated": "Kurs terakhir: {time}",
    "rates.offline": "Mode offline - menggunakan kurs cache",
    "rates.fetching": "Memuat kurs...",
    "rates.failed": "Gagal mengambil kurs",
    "rates.retry": "Coba Lagi",

    "toast.added": "Transaksi ditambahkan",
    "toast.updated": "Transaksi diperbarui",
    "toast.deleted": "Transaksi dihapus",
    "toast.budget_set": "Budget disimpan",
    "toast.budget_removed": "Budget dihapus",
    "toast.exported": "File CSV berhasil diunduh",
    "toast.error": "Terjadi kesalahan",

    "theme.light": "Mode Terang",
    "theme.dark": "Mode Gelap",
    "language.label": "Bahasa",

    "time.just_now": "Baru saja",
    "time.minutes_ago": "{n} menit lalu",
    "time.hours_ago": "{n} jam lalu",
  },
  en: {
    "app.title": "Finance Tracker",
    "app.tagline": "Track your income & expenses with precision",

    "nav.dashboard": "Dashboard",
    "nav.transactions": "Transactions",
    "nav.budget": "Budget",

    "stats.income": "Income",
    "stats.expense": "Expense",
    "stats.balance": "This Month Balance",
    "stats.balance_total": "Total Balance",
    "stats.this_month": "This Month",

    "form.add_income": "Add Income",
    "form.add_expense": "Add Expense",
    "form.edit_income": "Edit Income",
    "form.edit_expense": "Edit Expense",
    "form.income": "Income",
    "form.expense": "Expense",
    "form.description": "Description",
    "form.description_placeholder": "e.g. Lunch at the cafe",
    "form.amount": "Amount",
    "form.currency": "Currency",
    "form.category": "Category",
    "form.date": "Date",
    "form.add": "Add",
    "form.save": "Save Changes",
    "form.cancel": "Cancel",
    "form.required": "Required",
    "form.invalid_amount": "Amount must be greater than 0",
    "form.insufficient_balance":
      "Total balance is too low for this expense. Add income or reduce the amount.",

    "list.empty_title": "No transactions yet",
    "list.empty_subtitle": "Add your first transaction using the form on the side",
    "list.edit": "Edit",
    "list.delete": "Delete",
    "list.delete_confirm_title": "Delete transaction?",
    "list.delete_confirm_message": "This action cannot be undone.",
    "list.confirm_delete": "Yes, Delete",

    "filter.search": "Search description...",
    "filter.type": "Type",
    "filter.type_all": "All",
    "filter.category": "Category",
    "filter.category_all": "All Categories",
    "filter.from": "From",
    "filter.to": "To",
    "filter.sort": "Sort",
    "filter.sort_date_desc": "Newest",
    "filter.sort_date_asc": "Oldest",
    "filter.sort_amount_desc": "Largest Amount",
    "filter.sort_amount_asc": "Smallest Amount",
    "filter.reset": "Reset",
    "filter.export": "Export CSV",
    "filter.results": "{count} transactions",

    "chart.trend_title": "30-Day Expense Trend",
    "chart.month_compare": "This Month vs Last Month",
    "chart.top_expenses": "Top 5 Expenses",
    "chart.category_breakdown": "Category Breakdown",
    "chart.income_vs_expense": "Income vs Expense",
    "chart.no_data": "No data yet",
    "chart.this_month": "This Month",
    "chart.last_month": "Last Month",
    "chart.up_from_last": "up from last month",
    "chart.down_from_last": "down from last month",
    "chart.same_as_last": "same as last month",

    "budget.title": "Monthly Budget",
    "budget.subtitle": "Set spending limits per category to keep your finances healthy",
    "budget.set": "Set Budget",
    "budget.update": "Update",
    "budget.remove": "Remove Budget",
    "budget.spent": "Spent",
    "budget.remaining": "Remaining",
    "budget.over_by": "Over",
    "budget.alert_over": "Budget exceeded!",
    "budget.alert_warning": "Approaching budget limit",
    "budget.no_budgets": "No budgets set yet",
    "budget.input_amount": "Budget amount",

    "currency.search": "Search currency...",
    "currency.display": "Display Currency",
    "currency.base": "Default Currency",

    "rates.last_updated": "Rates updated: {time}",
    "rates.offline": "Offline mode - using cached rates",
    "rates.fetching": "Loading rates...",
    "rates.failed": "Failed to fetch rates",
    "rates.retry": "Retry",

    "toast.added": "Transaction added",
    "toast.updated": "Transaction updated",
    "toast.deleted": "Transaction deleted",
    "toast.budget_set": "Budget saved",
    "toast.budget_removed": "Budget removed",
    "toast.exported": "CSV file downloaded",
    "toast.error": "An error occurred",

    "theme.light": "Light Mode",
    "theme.dark": "Dark Mode",
    "language.label": "Language",

    "time.just_now": "Just now",
    "time.minutes_ago": "{n} minutes ago",
    "time.hours_ago": "{n} hours ago",
  },
} as const;

export type TranslationKey = keyof typeof dict.id;

export function translate(
  lang: Language,
  key: string,
  vars?: Record<string, string | number>
): string {
  const langDict = dict[lang] as Record<string, string>;
  let val = langDict[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      val = val.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
  }
  return val;
}
