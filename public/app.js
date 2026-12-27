/* Wira Mart ERP Frontend */
"use strict";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "pos", label: "Penjualan / Kasir", icon: "pos" },
  { id: "products", label: "Produk", icon: "products" },
  { id: "purchases", label: "Pembelian", icon: "purchases" },
  { id: "stock", label: "Persediaan & Gudang", icon: "stock" },
  { id: "contacts", label: "Pelanggan & Supplier", icon: "contacts" },
  { id: "cash", label: "Kas & Bank", icon: "cash" },
  { id: "reports", label: "Laporan Keuangan", icon: "reports" },
  { id: "journal", label: "Jurnal Akuntansi", icon: "journal" }
];

const MOBILE_BOTTOM_TABS = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "pos", label: "Kasir", icon: "pos" },
  { id: "products", label: "Produk", icon: "products" },
  { id: "reports", label: "Laporan", icon: "reports" }
];

const MOBILE_DRAWER_ITEMS = [
  { id: "purchases", label: "Pembelian", subtitle: "Barang masuk dari supplier", icon: "purchases" },
  { id: "stock", label: "Persediaan & Gudang", subtitle: "Stok & riwayat mutasi", icon: "stock" },
  { id: "contacts", label: "Pelanggan & Supplier", subtitle: "Kelola kontak relasi", icon: "contacts" },
  { id: "cash", label: "Kas & Bank", subtitle: "Arus kas masuk & keluar", icon: "cash" },
  { id: "journal", label: "Jurnal Akuntansi", subtitle: "Entri & neraca saldo", icon: "journal" }
];

const ICONS = {
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  pos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  products: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  purchases: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
  stock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect width="12" height="12" x="6" y="10"/></svg>`,
  contacts: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  cash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
  reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
  journal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg>`,
  printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
  receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>`,
  history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  trendUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
  arrowDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>`,
  droplet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`
};

const state = {
  user: null,
  currentPage: "dashboard",
  products: [],
  customers: [],
  suppliers: [],
  pos: {
    cart: [],
    search: "",
    category: "Semua",
    onlyInStock: false,
    customerId: "",
    paymentMethod: "Tunai",
    discount: 0,
    paid: 0,
    note: "",
    mobileDrawerOpen: false
  },
  mobileNav: {
    open: false
  },
  navRequestId: 0,
  renderedPage: null,
  animateNextCommit: false,
  clearLoadingUi: null,
  activePageAnimCleanup: null,
  activeTitleAnimTimer: null,
  activeModalCleanup: null
};

/* ---------- Formatting & Utility Helpers ---------- */
function esc(val) {
  return String(val ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function money(n) {
  const num = Math.round(Number(n) || 0);
  const abs = Math.abs(num).toLocaleString("id-ID");
  return num < 0 ? `-Rp ${abs}` : `Rp ${abs}`;
}

function parseNominal(val) {
  const digits = String(val ?? "").replace(/\D/g, "");
  return digits ? Number(digits) : 0;
}

function formatNominal(val, allowEmpty = false) {
  const raw = String(val ?? "").replace(/\D/g, "");
  if (!raw) return allowEmpty ? "" : "0";
  const normalized = raw.replace(/^0+(?=\d)/, "");
  return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function setNominalValue(el, amount, allowEmpty = false) {
  if (!el) return;
  el.value = formatNominal(amount, allowEmpty);
}

function formatMoneyInputElement(el) {
  const raw = el.value;
  const selStart = el.selectionStart ?? raw.length;
  const rawDigitsBefore = raw.slice(0, selStart).replace(/\D/g, "").length;
  const allDigits = raw.replace(/\D/g, "");
  const normalized = allDigits.replace(/^0+(?=\d)/, "");
  const strippedCount = allDigits.length - normalized.length;
  const targetDigitsBefore = Math.max(0, rawDigitsBefore - strippedCount);
  const formatted = formatNominal(normalized, true);

  if (el.value !== formatted) {
    el.value = formatted;
  }

  if (document.activeElement === el && typeof el.setSelectionRange === "function") {
    let pos = 0;
    let seen = 0;
    while (pos < formatted.length && seen < targetDigitsBefore) {
      if (/\d/.test(formatted[pos])) seen++;
      pos++;
    }
    el.setSelectionRange(pos, pos);
  }
}

function formatQty(q) {
  const num = Number(q) || 0;
  return Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, "");
}

const LOW_STOCK_THRESHOLD = 10;

function isStockLow(item) {
  const stock = Number(item?.stock) || 0;
  const minStock = Number(item?.min_stock) || 0;
  return stock < LOW_STOCK_THRESHOLD || (minStock > 0 && stock <= minStock);
}

function parseServerDate(str) {
  if (!str) return null;
  const iso = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(str)
    ? str.replace(" ", "T") + "Z"
    : str;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

function formatDateTime(str) {
  const d = parseServerDate(str);
  if (!d) return str || "-";
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatTodayBadge() {
  return new Date().toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getCategoryIcon(category) {
  const c = String(category || "").toLowerCase();
  if (c.includes("air") || c.includes("galon")) return ICONS.droplet;
  if (c.includes("gas") || c.includes("lpg")) return ICONS.flame;
  if (c.includes("minum")) return ICONS.cup;
  return ICONS.products;
}

function setSystemStatus(online) {
  const el = $("#systemStatus");
  if (!el) return;
  el.classList.toggle("is-online", online);
  el.classList.toggle("is-offline", !online);
  const text = $(".status-text", el);
  if (text) text.textContent = online ? "Sistem Aktif" : "Koneksi Terputus";
}

function setButtonLoading(btn, loading, loadingLabel = "Memproses...") {
  if (!btn) return;
  if (loading) {
    if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${esc(loadingLabel)}</span>`;
  } else {
    btn.disabled = false;
    if (btn.dataset.origHtml) {
      btn.innerHTML = btn.dataset.origHtml;
      delete btn.dataset.origHtml;
    }
  }
}

/* ---------- API Layer ---------- */
async function api(url, opts = {}) {
  let res;
  try {
    res = await fetch("/api" + url, {
      ...opts,
      headers: { "Content-Type": "application/json", ...(opts.headers || {}) }
    });
  } catch (err) {
    setSystemStatus(false);
    throw new Error("Tidak dapat terhubung ke server. Periksa koneksi jaringan atau status server.");
  }

  setSystemStatus(true);
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    if (res.status === 401 && !url.startsWith("/login") && !url.startsWith("/me") && state.user) {
      state.user = null;
      closeModal();
      showLogin();
      toast("Sesi login berakhir. Silakan masuk kembali.", "error");
    }
    throw new Error(data.error || "Terjadi kesalahan pada server.");
  }
  return data;
}

/* ---------- Reusable UI Components ---------- */
function toast(message, type = "info") {
  const stack = $("#toastStack");
  if (!stack) return;
  const item = document.createElement("div");
  item.className = `toast ${type}`;
  const icon = type === "success" ? ICONS.check : type === "error" ? ICONS.alert : ICONS.info;
  item.innerHTML = `${icon}<span>${esc(message)}</span>`;
  stack.appendChild(item);
  setTimeout(() => {
    item.style.opacity = "0";
    item.style.transform = "translateY(6px)";
    item.style.transition = "opacity 0.2s ease, transform 0.2s ease";
    setTimeout(() => item.remove(), 220);
  }, 3200);
}

function closeModal() {
  if (state.activeModalCleanup) {
    state.activeModalCleanup();
    state.activeModalCleanup = null;
  }
  const root = $("#modalRoot");
  if (root) root.innerHTML = "";
}

function openModal({ title, content, footer = "", size = "md", onClose = null }) {
  closeModal();
  const root = $("#modalRoot");
  const prevFocus = document.activeElement;
  root.innerHTML = `
    <div class="modal-backdrop" id="modalBackdrop">
      <div class="modal-dialog ${esc(size)}" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal-head">
          <h3 id="modalTitle">${esc(title)}</h3>
          <button type="button" class="btn-icon sm" id="modalCloseBtn" aria-label="Tutup dialog">${ICONS.x}</button>
        </div>
        <div class="modal-body">${content}</div>
        ${footer ? `<div class="modal-foot">${footer}</div>` : ""}
      </div>
    </div>
  `;

  const onKeyDown = e => {
    if (e.key === "Escape") closeModal();
  };
  document.addEventListener("keydown", onKeyDown);

  $("#modalCloseBtn").onclick = () => closeModal();
  $("#modalBackdrop").onclick = e => {
    if (e.target.id === "modalBackdrop") closeModal();
  };

  state.activeModalCleanup = () => {
    document.removeEventListener("keydown", onKeyDown);
    if (onClose) onClose();
    if (prevFocus && typeof prevFocus.focus === "function" && document.contains(prevFocus)) {
      prevFocus.focus();
    }
  };

  const focusable = root.querySelector("input, select, textarea, button");
  if (focusable) focusable.focus();
  return root;
}

function confirmDialog({ title, message, confirmText = "Ya, Lanjutkan", cancelText = "Batal", danger = false }) {
  return new Promise(resolve => {
    let settled = false;
    const finish = val => {
      if (settled) return;
      settled = true;
      closeModal();
      resolve(val);
    };

    openModal({
      title,
      size: "sm",
      content: `<p style="margin:0;color:var(--text-secondary);line-height:1.55">${esc(message)}</p>`,
      footer: `
        <button type="button" class="btn btn-outline" id="confirmCancelBtn">${esc(cancelText)}</button>
        <button type="button" class="btn ${danger ? "btn-danger" : "btn-primary"}" id="confirmOkBtn">${esc(confirmText)}</button>
      `,
      onClose: () => {
        if (!settled) {
          settled = true;
          resolve(false);
        }
      }
    });

    $("#confirmCancelBtn").onclick = () => finish(false);
    $("#confirmOkBtn").onclick = () => finish(true);
  });
}

function badge(label, variant = "neutral", icon = "") {
  return `<span class="badge badge-${variant}">${icon}${esc(label)}</span>`;
}

function pageHead(title, desc, actionsHtml = "") {
  return `
    <div class="page-head">
      <div>
        <h1>${esc(title)}</h1>
        <p>${esc(desc)}</p>
      </div>
      ${actionsHtml ? `<div class="page-actions">${actionsHtml}</div>` : ""}
    </div>
  `;
}

function kpiCard(label, value, note, iconSvg, variant = "") {
  return `
    <div class="kpi-card">
      <div>
        <div class="kpi-label">${esc(label)}</div>
        <div class="kpi-value">${value}</div>
        <div class="kpi-note">${esc(note)}</div>
      </div>
      <div class="kpi-icon ${variant}" aria-hidden="true">${iconSvg}</div>
    </div>
  `;
}

function emptyState(iconSvg, title, desc, actionHtml = "") {
  return `
    <div class="empty-state">
      <div class="empty-state-icon" aria-hidden="true">${iconSvg}</div>
      <strong>${esc(title)}</strong>
      <p>${esc(desc)}</p>
      ${actionHtml}
    </div>
  `;
}

function dataTable(headers, rows, emptyInfo = {}) {
  const emptyTitle = emptyInfo.title || "Belum ada data";
  const emptyDesc = emptyInfo.desc || "Data akan muncul di sini setelah transaksi atau pencatatan dilakukan.";
  const bodyHtml = rows.length
    ? rows.map(cells => `<tr>${cells.map(c => {
        if (c && typeof c === "object" && "html" in c) {
          return `<td class="${esc(c.cls || "")}">${c.html}</td>`;
        }
        return `<td>${c}</td>`;
      }).join("")}</tr>`).join("")
    : `<tr><td colspan="${headers.length}">${emptyState(ICONS.info, emptyTitle, emptyDesc)}</td></tr>`;

  return `
    <div class="table-card">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>${headers.map(h => {
              if (h && typeof h === "object") {
                return `<th class="${esc(h.cls || "")}">${esc(h.label)}</th>`;
              }
              return `<th>${esc(h)}</th>`;
            }).join("")}</tr>
          </thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

/* ---------- Navigation & Shell ---------- */
function updateSidebarIndicator({ immediate = false } = {}) {
  const nav = $("#nav");
  const indicator = $("#navActiveIndicator");
  if (!nav || !indicator) return;
  const activeBtn = nav.querySelector(`.nav-item[data-page="${state.currentPage}"]`) || nav.querySelector(".nav-item.active");
  if (!activeBtn || activeBtn.offsetHeight === 0) {
    indicator.classList.remove("is-visible");
    return;
  }

  if (immediate) indicator.classList.remove("is-animated");
  indicator.style.transform = `translate3d(0, ${activeBtn.offsetTop}px, 0)`;
  indicator.style.height = `${activeBtn.offsetHeight}px`;
  indicator.classList.add("is-visible");

  if (immediate) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => indicator.classList.add("is-animated"));
    });
  } else {
    indicator.classList.add("is-animated");
    activeBtn.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

function renderSidebarNav() {
  $("#nav").innerHTML = `
    <div id="navActiveIndicator" class="nav-active-indicator" aria-hidden="true"></div>
    ${NAV_ITEMS.map(item => `
      <button type="button" class="nav-item ${item.id === state.currentPage ? "active" : ""}" data-page="${item.id}" title="${esc(item.label)}">
        <span class="nav-icon" aria-hidden="true">${ICONS[item.icon]}</span>
        <span class="nav-label">${esc(item.label)}</span>
      </button>
    `).join("")}
  `;
  updateSidebarIndicator({ immediate: true });
}

function toggleSidebar() {
  if (window.innerWidth < 768) {
    setMobileDrawerOpen(!state.mobileNav.open);
  } else {
    const collapsed = document.body.classList.toggle("sidebar-collapsed");
    try { localStorage.setItem("wm_sidebar_collapsed", collapsed ? "1" : "0"); } catch {}
    updateSidebarIndicator({ immediate: true });
  }
}

function closeMobileSidebar() {
  document.body.classList.remove("sidebar-mobile-open");
  $("#sidebarBackdrop").classList.add("hidden");
}

function updateMobileNavIndicator({ immediate = false } = {}) {
  const track = $("#mobileNavTrack");
  const indicator = $("#mobileNavIndicator");
  if (!track || !indicator) return;

  const isMainTab = MOBILE_BOTTOM_TABS.some(t => t.id === state.currentPage);
  const activeKey = state.mobileNav.open || !isMainTab ? "menu" : state.currentPage;
  const activeBtn = track.querySelector(`[data-mnav-key="${activeKey}"]`);

  $$("#mobileNavTabs .mnav-tab").forEach(btn => {
    btn.classList.toggle("is-active", btn === activeBtn);
  });

  if (!activeBtn || activeBtn.offsetWidth === 0) {
    indicator.classList.remove("is-visible");
    return;
  }

  if (immediate) indicator.classList.remove("is-animated");
  indicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.classList.add("is-visible");

  if (immediate) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => indicator.classList.add("is-animated"));
    });
  } else {
    indicator.classList.add("is-animated");
  }
}

function renderMobileDrawer() {
  const list = $("#mobileDrawerList");
  const subtitleEl = $("#mobileDrawerActiveLabel");
  if (!list) return;
  const currentNav = NAV_ITEMS.find(n => n.id === state.currentPage);
  if (subtitleEl) subtitleEl.textContent = currentNav?.label || "Wira Mart ERP";

  list.innerHTML = `
    ${MOBILE_DRAWER_ITEMS.map(item => {
      const isActive = state.currentPage === item.id;
      return `
        <button type="button" class="mdrawer-item ${isActive ? "is-active" : ""}" data-mdrawer-page="${item.id}">
          <span class="mdrawer-item-left">
            <span class="mdrawer-item-icon" aria-hidden="true">${ICONS[item.icon]}</span>
            <span class="mdrawer-item-text">
              <strong>${esc(item.label)}</strong>
              <small>${esc(item.subtitle)}</small>
            </span>
          </span>
          ${isActive ? `<span class="mdrawer-active-pill">Aktif</span>` : ""}
        </button>
      `;
    }).join("")}
    <div class="mdrawer-divider"></div>
    <button type="button" class="mdrawer-item danger" id="mobileDrawerLogoutBtn">
      <span class="mdrawer-item-left">
        <span class="mdrawer-item-icon" aria-hidden="true">${ICONS.logout}</span>
        <span class="mdrawer-item-text">
          <strong>Keluar</strong>
          <small>Akhiri sesi aplikasi</small>
        </span>
      </span>
    </button>
  `;
}

function syncMobileBottomNav({ immediate = false } = {}) {
  renderMobileDrawer();
  updateMobileNavIndicator({ immediate });
  const menuBtn = $("#mobileMenuToggleBtn");
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(state.mobileNav.open));
}

function renderMobileBottomBar() {
  const tabsWrap = $("#mobileNavTabs");
  if (!tabsWrap) return;
  tabsWrap.innerHTML = `
    ${MOBILE_BOTTOM_TABS.map(tab => `
      <button type="button" class="mnav-tab" data-mnav-key="${tab.id}" data-mnav-page="${tab.id}" aria-label="${esc(tab.label)}">
        ${ICONS[tab.icon]}
        <span>${esc(tab.label)}</span>
      </button>
    `).join("")}
    <button type="button" id="mobileMenuToggleBtn" class="mnav-tab" data-mnav-key="menu" aria-label="Menu lainnya" aria-expanded="false" aria-controls="mobileMenuDrawer">
      ${ICONS.menu}
      <span>Lainnya</span>
    </button>
  `;
  syncMobileBottomNav({ immediate: true });
}

function setMobileDrawerOpen(open) {
  state.mobileNav.open = open;
  if (open) renderMobileDrawer();
  const root = $("#mobileBottomRoot");
  const drawer = $("#mobileMenuDrawer");
  if (!root || !drawer) return;
  root.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  updateMobileNavIndicator({ immediate: false });
  const menuBtn = $("#mobileMenuToggleBtn");
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
}

function closeMobileDrawer() {
  if (state.mobileNav.open) setMobileDrawerOpen(false);
}

function showLogin() {
  closeMobileSidebar();
  closeMobileDrawer();
  $("#loginView").classList.remove("hidden");
  $("#appView").classList.add("hidden");
}

function showApp() {
  $("#loginView").classList.add("hidden");
  $("#appView").classList.remove("hidden");

  try {
    if (localStorage.getItem("wm_sidebar_collapsed") === "1" && window.innerWidth >= 768) {
      document.body.classList.add("sidebar-collapsed");
    }
  } catch {}

  const initials = (state.user.name || state.user.username || "A")
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() || "")
    .join("");

  $("#userAvatar").textContent = initials || "A";
  $("#userName").textContent = state.user.name;
  $("#userRole").textContent = state.user.role;
  $("#dropUserName").textContent = state.user.name;
  $("#dropUserMeta").textContent = `@${state.user.username} · ${state.user.role}`;
  $("#currentDate").innerHTML = `${ICONS.calendar}<span>${esc(formatTodayBadge())}</span>`;

  setSystemStatus(navigator.onLine);
  renderSidebarNav();
  renderMobileBottomBar();
  loadPage(state.currentPage || "dashboard");
}

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function cleanupPageTransitionState() {
  if (state.activePageAnimCleanup) {
    state.activePageAnimCleanup();
    state.activePageAnimCleanup = null;
  }
  const pageEl = $("#page");
  if (pageEl) pageEl.classList.remove("is-entering", "is-staggered");
}

function animatePageTitle(label, shouldAnimate) {
  const titleEl = $("#pageTitle");
  if (!titleEl) return;
  titleEl.textContent = label;
  if (state.activeTitleAnimTimer) {
    clearTimeout(state.activeTitleAnimTimer);
    state.activeTitleAnimTimer = null;
  }
  titleEl.classList.remove("is-entering");
  if (!shouldAnimate || prefersReducedMotion()) return;
  void titleEl.offsetWidth;
  titleEl.classList.add("is-entering");
  state.activeTitleAnimTimer = setTimeout(() => {
    titleEl.classList.remove("is-entering");
    state.activeTitleAnimTimer = null;
  }, 320);
}

function triggerGlobalContentTransition() {
  const pageEl = $("#page");
  if (!pageEl || prefersReducedMotion()) return;
  cleanupPageTransitionState();
  void pageEl.offsetWidth;
  pageEl.classList.add("is-entering", "is-staggered");

  let settled = false;
  let timer = null;
  const finish = () => {
    if (settled) return;
    settled = true;
    if (timer) clearTimeout(timer);
    pageEl.removeEventListener("animationend", onEnd);
    pageEl.classList.remove("is-entering", "is-staggered");
    if (state.activePageAnimCleanup === finish) state.activePageAnimCleanup = null;
  };
  const onEnd = e => {
    if (e.target === pageEl) finish();
  };
  state.activePageAnimCleanup = finish;
  pageEl.addEventListener("animationend", onEnd);
  // Wait for both global fade-up (290ms) and light stagger tail (125ms + 250ms)
  timer = setTimeout(finish, 410);
}

async function commitPageDom(html, bindEvents, committedPageId = state.currentPage) {
  if (state.clearLoadingUi) {
    state.clearLoadingUi();
    state.clearLoadingUi = null;
  }
  const shouldAnimate = state.animateNextCommit;
  const isNewScreen = state.renderedPage !== committedPageId;
  state.animateNextCommit = false;

  const viewportEl = $("#pageViewport");
  $("#page").innerHTML = html;
  state.renderedPage = committedPageId;
  if (viewportEl && (shouldAnimate || isNewScreen)) {
    viewportEl.scrollTop = 0;
  }
  if (bindEvents) bindEvents();
  if (shouldAnimate) {
    triggerGlobalContentTransition();
  }
}

async function loadPage(pageId) {
  const nav = NAV_ITEMS.find(x => x.id === pageId) || NAV_ITEMS[0];
  const reqId = ++state.navRequestId;
  const pageEl = $("#page");
  const isFirstBoot = !pageEl.innerHTML.trim() || Boolean(pageEl.querySelector(".loading-state"));
  const isErrorScreen = Boolean(pageEl.querySelector(".error-state"));
  const samePage = state.renderedPage === nav.id && !isErrorScreen && !isFirstBoot;

  state.currentPage = nav.id;
  state.animateNextCommit = !samePage;

  $$("#nav .nav-item").forEach(btn => btn.classList.toggle("active", btn.dataset.page === nav.id));
  updateSidebarIndicator({ immediate: isFirstBoot || samePage });
  syncMobileBottomNav({ immediate: isFirstBoot || samePage });
  animatePageTitle(nav.label, !samePage);

  const loadingBar = $("#pageLoadingBar");
  let loaderTimer = null;

  if (isFirstBoot) {
    pageEl.innerHTML = `
      <div class="loading-state">
        <div class="loading-state-inner">
          <div class="loading-spinner" aria-hidden="true"></div>
          <span>Memuat ${esc(nav.label)}...</span>
        </div>
      </div>
    `;
  } else {
    loaderTimer = setTimeout(() => {
      if (reqId === state.navRequestId) {
        loadingBar?.classList.add("is-active");
      }
    }, 180);
  }

  const stopLoadingUi = () => {
    if (loaderTimer) {
      clearTimeout(loaderTimer);
      loaderTimer = null;
    }
    loadingBar?.classList.remove("is-active");
  };
  state.clearLoadingUi = stopLoadingUi;

  try {
    if (nav.id === "dashboard") await renderDashboardPage(reqId);
    else if (nav.id === "pos") await renderPosPage(reqId);
    else if (nav.id === "products") await renderProductsPage(reqId);
    else if (nav.id === "purchases") await renderPurchasesPage(reqId);
    else if (nav.id === "stock") await renderStockPage("cards", reqId);
    else if (nav.id === "contacts") await renderContactsPage("customers", reqId);
    else if (nav.id === "cash") await renderCashPage(reqId);
    else if (nav.id === "reports") await renderReportsPage(reqId);
    else if (nav.id === "journal") await renderJournalPage(reqId);
    stopLoadingUi();
  } catch (err) {
    stopLoadingUi();
    if (reqId !== state.navRequestId) return;
    state.animateNextCommit = false;
    pageEl.innerHTML = `
      <div class="error-state">
        <div class="kpi-icon danger" aria-hidden="true">${ICONS.alert}</div>
        <strong>Gagal memuat halaman</strong>
        <p style="margin:0;color:var(--text-secondary)">${esc(err.message)}</p>
        <button type="button" class="btn btn-primary btn-sm" id="retryPageBtn">${ICONS.refresh}<span>Coba Lagi</span></button>
      </div>
    `;
    state.renderedPage = null;
    triggerGlobalContentTransition();
    $("#retryPageBtn").onclick = () => loadPage(nav.id);
  }
}

/* ---------- Receipt / Invoice Modal & Printing ---------- */
function buildReceiptHtml(sale) {
  const itemsHtml = (sale.items || []).map(item => `
    <div class="receipt-item-row">
      <div>
        <div style="font-weight:700">${esc(item.product_name)}</div>
        <div style="font-size:11.5px;color:var(--text-secondary)">${formatQty(item.qty)} × ${money(item.price)}</div>
      </div>
      <div style="font-weight:700">${money(item.line_total)}</div>
    </div>
  `).join("");

  return `
    <div class="receipt-box">
      <div class="receipt-head">
        <h4>Wira Mart</h4>
        <div style="font-size:11.5px;color:var(--text-secondary)">Depot Air Galon &amp; Minimarket</div>
      </div>
      <div class="receipt-meta">
        <div class="receipt-meta-row"><span>Invoice</span><strong>${esc(sale.invoice)}</strong></div>
        <div class="receipt-meta-row"><span>Tanggal</span><span>${esc(formatDateTime(sale.created_at || new Date().toISOString()))}</span></div>
        <div class="receipt-meta-row"><span>Pembayaran</span><span>${esc(sale.payment_method || "Tunai")}</span></div>
        ${sale.customer_name ? `<div class="receipt-meta-row"><span>Pelanggan</span><span>${esc(sale.customer_name)}</span></div>` : ""}
        ${sale.note ? `<div class="receipt-meta-row"><span>Catatan</span><span>${esc(sale.note)}</span></div>` : ""}
      </div>
      <div class="receipt-items">${itemsHtml}</div>
      <div class="receipt-totals">
        <div class="receipt-meta-row"><span>Subtotal</span><span>${money(sale.subtotal)}</span></div>
        ${Number(sale.discount) > 0 ? `<div class="receipt-meta-row"><span>Diskon</span><span>-${money(sale.discount)}</span></div>` : ""}
        <div class="receipt-meta-row" style="font-size:14px;font-weight:800;color:var(--text);padding-top:4px;border-top:1px dashed var(--border-strong)">
          <span>Total</span><span>${money(sale.total)}</span>
        </div>
        <div class="receipt-meta-row"><span>Dibayar</span><span>${money(sale.paid)}</span></div>
        <div class="receipt-meta-row"><span>Kembalian</span><strong>${money(sale.change_amount)}</strong></div>
      </div>
      <p style="text-align:center;margin:14px 0 0;font-size:11.5px;color:var(--text-secondary)">Terima kasih telah berbelanja di Wira Mart</p>
    </div>
  `;
}

function printSaleReceipt(sale) {
  const printArea = $("#printArea");
  printArea.innerHTML = buildReceiptHtml(sale);
  window.print();
}

async function confirmDeleteTransaction({ title, message, endpoint, successText, onSuccess }) {
  const ok = await confirmDialog({
    title,
    message,
    confirmText: "Hapus Transaksi",
    danger: true
  });
  if (!ok) return false;
  try {
    await api(endpoint, { method: "DELETE" });
    toast(successText, "success");
    if (onSuccess) await onSuccess();
    return true;
  } catch (err) {
    toast(err.message, "error");
    return false;
  }
}

function openSaleReceiptModal(sale, isNewCheckout = false) {
  const canDelete = Boolean(sale.id) && state.user?.role === "admin";
  openModal({
    title: isNewCheckout ? "Pembayaran Berhasil" : `Struk ${sale.invoice}`,
    size: "sm",
    content: buildReceiptHtml(sale),
    footer: `
      ${canDelete ? `<button type="button" class="btn btn-danger-outline" id="receiptDeleteBtn">${ICONS.trash}<span>Hapus</span></button>` : ""}
      <button type="button" class="btn btn-outline" id="receiptPrintBtn">${ICONS.printer}<span>Cetak Struk</span></button>
      <button type="button" class="btn btn-primary" id="receiptDoneBtn">${isNewCheckout ? "Transaksi Baru" : "Tutup"}</button>
    `
  });
  $("#receiptPrintBtn").onclick = () => printSaleReceipt(sale);
  $("#receiptDoneBtn").onclick = () => closeModal();
  if (canDelete) {
    $("#receiptDeleteBtn").onclick = () => confirmDeleteTransaction({
      title: "Hapus Transaksi Penjualan?",
      message: `Transaksi ${sale.invoice} akan dihapus. Stok produk akan dikembalikan dan entri jurnal terkait akan dihapus.`,
      endpoint: `/sales/${sale.id}`,
      successText: `Transaksi ${sale.invoice} berhasil dihapus.`,
      onSuccess: async () => {
        closeModal();
        await loadPage(state.currentPage);
      }
    });
  }
}

async function openSaleReceiptById(saleId, customerName = "") {
  try {
    const sale = await api(`/sales/${saleId}`);
    if (customerName) sale.customer_name = customerName;
    openSaleReceiptModal(sale, false);
  } catch (err) {
    toast(err.message, "error");
  }
}

/* ---------- 1. DASHBOARD ---------- */
async function renderDashboardPage(reqId = state.navRequestId) {
  const [dash, products, sales] = await Promise.all([
    api("/dashboard"),
    api("/products"),
    api("/sales")
  ]);
  if (reqId !== state.navRequestId) return;
  state.products = products;

  const lowProducts = products
    .filter(isStockLow)
    .sort((a, b) => Number(a.stock) - Number(b.stock));

  // Build real 7-day sales aggregation using UTC date keys matching SQLite date(created_at)
  const dayBuckets = [];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(Date.now() - i * 86400000);
    const key = dt.toISOString().slice(0, 10);
    const label = dt.toLocaleDateString("id-ID", { weekday: "short", day: "numeric" });
    dayBuckets.push({ key, label, total: 0, count: 0 });
  }
  const bucketMap = new Map(dayBuckets.map(b => [b.key, b]));
  for (const s of sales) {
    const dayKey = String(s.created_at || "").slice(0, 10);
    const bucket = bucketMap.get(dayKey);
    if (bucket) {
      bucket.total += Number(s.total) || 0;
      bucket.count += 1;
    }
  }
  const maxSale = Math.max(...dayBuckets.map(b => b.total), 0);

  const isAdmin = state.user?.role === "admin";
  const recentRows = sales.slice(0, 8).map(s => [
    `<strong>${esc(s.invoice)}</strong>`,
    esc(formatDateTime(s.created_at)),
    badge(s.payment_method, "neutral"),
    { cls: "right", html: `<strong>${money(s.total)}</strong>` },
    {
      cls: "right",
      html: `<div class="table-actions">
        <button type="button" class="btn btn-outline btn-sm" data-view-sale="${s.id}" data-sale-customer="${esc(s.customer || "")}">${ICONS.receipt}<span>Struk</span></button>
        ${isAdmin ? `<button type="button" class="btn btn-danger-outline btn-sm" data-del-sale="${s.id}" data-del-inv="${esc(s.invoice)}" aria-label="Hapus ${esc(s.invoice)}">${ICONS.trash}<span>Hapus</span></button>` : ""}
      </div>`
    }
  ]);

  const html =
    pageHead(
      "Dashboard",
      "Ringkasan operasional Wira Mart hari ini.",
      `<button type="button" class="btn btn-primary btn-pill" id="dashTopPos">${ICONS.pos}<span>Buka Kasir (POS)</span></button>`
    ) +
    `<div class="kpi-grid">
      ${kpiCard("Penjualan Hari Ini", money(dash.sales.total), `${dash.sales.count} transaksi tercatat`, ICONS.trendUp)}
      ${kpiCard("Pembelian Hari Ini", money(dash.purchases.total), "Total barang masuk hari ini", ICONS.purchases, "info")}
      ${kpiCard("Stok Perlu Ditambah", String(dash.low), "Stok di bawah 10 / batas min", ICONS.alert, dash.low > 0 ? "warning" : "")}
      ${kpiCard("Nilai Persediaan", money(dash.stockValue), "Total stok × harga beli", ICONS.stock)}
    </div>` +
    `<div class="dashboard-split section">
      <div class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">Penjualan 7 Hari Terakhir</h2>
            <span class="section-sub">Dihitung dari data transaksi penjualan aktual</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="chart-legend">
              <span class="chart-legend-item"><span class="legend-dot today"></span>Hari Ini</span>
              <span class="chart-legend-item"><span class="legend-dot prev"></span>Hari Sebelumnya</span>
            </div>
            <button type="button" class="btn btn-outline btn-sm btn-pill" id="dashGoReports">Detail Laporan</button>
          </div>
        </div>
        ${maxSale > 0
          ? `<div class="chart-wrap">
              <div class="chart-bars">
                ${dayBuckets.map((b, idx) => {
                  const pct = Math.round((b.total / maxSale) * 100);
                  const isToday = idx === dayBuckets.length - 1;
                  return `
                    <div class="chart-col ${isToday ? "is-today" : ""}" title="${esc(b.label)}: ${money(b.total)} (${b.count} transaksi)">
                      <span class="chart-amount">${b.total > 0 ? (b.total >= 1000000 ? (b.total / 1000000).toFixed(1) + "jt" : Math.round(b.total / 1000) + "rb") : "-"}</span>
                      <div class="chart-track">
                        <div class="chart-fill ${b.total === 0 ? "is-zero" : ""}" style="height:${b.total === 0 ? 0 : Math.max(10, pct)}%"></div>
                      </div>
                      <span class="chart-day">${esc(b.label)}</span>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>`
          : emptyState(ICONS.reports, "Belum ada transaksi penjualan", "Grafik akan tampil otomatis setelah ada penjualan yang selesai.")
        }
      </div>

      <div class="card restock-callout-card">
        <div class="section-header">
          <h2 class="section-title">Stok Perlu Ditambah</h2>
          ${badge(`${lowProducts.length} item`, lowProducts.length ? "warning" : "success")}
        </div>
        ${lowProducts.length
          ? `<div class="low-stock-list">
              ${lowProducts.slice(0, 5).map(p => `
                <div class="low-stock-item">
                  <div style="min-width:0">
                    <div style="font-weight:700;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</div>
                    <div style="font-size:11px;color:var(--text-secondary)">Sisa ${formatQty(p.stock)} ${esc(p.unit)}${Number(p.min_stock) > 0 ? ` · Min ${formatQty(p.min_stock)}` : " · Di bawah 10"}</div>
                  </div>
                  ${Number(p.stock) <= 0 ? badge("Habis", "danger") : badge("Perlu Ditambah", "warning")}
                </div>
              `).join("")}
              <button type="button" class="btn btn-warm btn-sm btn-pill btn-full" id="dashGoStock" style="margin-top:4px">Lihat Persediaan &amp; Gudang</button>
            </div>`
          : emptyState(ICONS.check, "Semua stok aman", "Semua produk memiliki stok minimal 10 dan berada di atas batas minimum.")
        }
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h2 class="section-title">Transaksi Penjualan Terbaru</h2>
        <button type="button" class="btn btn-ghost btn-sm" id="dashGoPos">${ICONS.pos}<span>Buka Kasir</span></button>
      </div>
      ${dataTable(
        ["Invoice", "Tanggal", "Metode", { label: "Total", cls: "right" }, { label: "Aksi", cls: "right" }],
        recentRows,
        { title: "Belum ada transaksi", desc: "Lakukan transaksi pertama melalui halaman Penjualan / Kasir." }
      )}
    </div>

    <div class="card card-compact quick-actions-card section">
      <div class="quick-actions-bar">
        <span class="quick-actions-title">Akses Cepat</span>
        <div class="quick-actions-grid">
          <button type="button" class="quick-action-btn" data-jump="pos">
            <span class="quick-action-left">${ICONS.pos}<span>Penjualan / Kasir</span></span>
            ${ICONS.chevronRight}
          </button>
          <button type="button" class="quick-action-btn" data-jump="purchases">
            <span class="quick-action-left">${ICONS.purchases}<span>Catat Pembelian</span></span>
            ${ICONS.chevronRight}
          </button>
          <button type="button" class="quick-action-btn" data-jump="products">
            <span class="quick-action-left">${ICONS.products}<span>Master Produk</span></span>
            ${ICONS.chevronRight}
          </button>
          <button type="button" class="quick-action-btn" data-jump="cash">
            <span class="quick-action-left">${ICONS.cash}<span>Catat Kas</span></span>
            ${ICONS.chevronRight}
          </button>
        </div>
      </div>
    </div>`;

  await commitPageDom(html, () => {
    $$("[data-jump]").forEach(btn => {
      btn.onclick = () => loadPage(btn.dataset.jump);
    });
    $("#dashTopPos").onclick = () => loadPage("pos");
    $("#dashGoPos").onclick = () => loadPage("pos");
    $("#dashGoReports").onclick = () => loadPage("reports");
    const goStock = $("#dashGoStock");
    if (goStock) goStock.onclick = () => loadPage("stock");
    $$("[data-view-sale]").forEach(btn => {
      btn.onclick = () => openSaleReceiptById(btn.dataset.viewSale, btn.dataset.saleCustomer);
    });
    $$("[data-del-sale]").forEach(btn => {
      btn.onclick = () => confirmDeleteTransaction({
        title: "Hapus Transaksi Penjualan?",
        message: `Transaksi ${btn.dataset.delInv} akan dihapus. Stok produk akan dikembalikan dan entri jurnal terkait akan dihapus.`,
        endpoint: `/sales/${btn.dataset.delSale}`,
        successText: `Transaksi ${btn.dataset.delInv} berhasil dihapus.`,
        onSuccess: () => renderDashboardPage()
      });
    });
  });
}

/* ---------- 2. POS / PENJUALAN-KASIR (PRIMARY SCREEN) ---------- */
async function renderPosPage(reqId = state.navRequestId) {
  const [products, customers] = await Promise.all([api("/products"), api("/customers")]);
  if (reqId !== state.navRequestId) return;
  state.products = products;
  state.customers = customers;

  // Reconcile any existing cart items with fresh product data & stock
  state.pos.cart = state.pos.cart
    .map(item => {
      const fresh = products.find(p => p.id === item.product_id);
      if (!fresh || fresh.stock <= 0) return null;
      return {
        product_id: fresh.id,
        name: fresh.name,
        unit: fresh.unit,
        price: fresh.sell_price,
        stock: fresh.stock,
        qty: Math.min(item.qty, fresh.stock)
      };
    })
    .filter(Boolean);

  const categories = ["Semua", ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];
  if (!categories.includes(state.pos.category)) state.pos.category = "Semua";

  const headHtml = pageHead(
    "Penjualan / Kasir",
    "Transaksi penjualan dengan cepat dan mudah",
    `<button type="button" class="btn btn-outline" id="posHistoryBtn">${ICONS.history}<span>Riwayat &amp; Struk</span></button>`
  );

  const posHtml = `<div class="pos-page-wrap">` + headHtml + `
    <div class="pos-shell">
      <div class="pos-catalog-col">
        <div class="pos-filter-bar">
          <div class="pos-search-row">
            <div class="search-input-wrap">
              ${ICONS.search}
              <input id="posSearchInput" type="search" value="${esc(state.pos.search)}" placeholder="Cari nama produk, SKU, atau kategori...">
            </div>
            <label style="display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text-secondary);cursor:pointer;white-space:nowrap">
              <input id="posOnlyStock" type="checkbox" style="width:auto;min-height:auto" ${state.pos.onlyInStock ? "checked" : ""}>
              <span>Tersedia saja</span>
            </label>
          </div>
          <div id="posCategoryChips" class="chips"></div>
        </div>
        <div id="posProductGrid" class="pos-product-grid"></div>
      </div>

      <div id="posDrawerBackdrop" class="pos-drawer-backdrop"></div>
      <aside id="posInvoicePanel" class="pos-invoice-panel" aria-label="Panel invoice penjualan">
        <div class="invoice-head">
          <div class="invoice-title-group">
            <h2>Invoice</h2>
            <span id="cartItemCountBadge" class="badge badge-success">0 item</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="btn btn-ghost btn-sm" id="clearCartBtn" style="color:var(--danger)">
              ${ICONS.trash}<span>Kosongkan</span>
            </button>
            <button type="button" class="btn-icon sm pos-drawer-close" id="closePosDrawerBtn" aria-label="Tutup panel invoice">${ICONS.x}</button>
          </div>
        </div>

        <div class="invoice-body">
          <div class="field" style="margin-bottom:0">
            <label for="posCustomerSelect">Pelanggan</label>
            <select id="posCustomerSelect">
              <option value="">Pelanggan Umum</option>
              ${customers.map(c => `<option value="${c.id}" ${String(c.id) === String(state.pos.customerId) ? "selected" : ""}>${esc(c.name)}${c.phone ? ` (${esc(c.phone)})` : ""}</option>`).join("")}
            </select>
          </div>

          <div id="posCartList" class="invoice-items"></div>

          <div class="form-grid" style="gap:10px">
            <div class="field" style="margin-bottom:0">
              <label for="posDiscountInput">Diskon (Rp)</label>
              <input id="posDiscountInput" type="text" inputmode="numeric" class="money-input" data-money-input value="${formatNominal(state.pos.discount || 0)}">
            </div>
            <div class="field" style="margin-bottom:0">
              <label for="posNoteInput">Catatan</label>
              <input id="posNoteInput" type="text" maxlength="180" value="${esc(state.pos.note)}" placeholder="Opsional">
            </div>
          </div>
        </div>

        <div class="invoice-footer">
          <div class="field" style="margin-bottom:0">
            <label>Metode Pembayaran</label>
            <div id="posPayMethods" class="pay-methods">
              ${["Tunai", "QRIS", "Transfer", "Debit"].map(m => `
                <button type="button" class="pay-method-btn ${state.pos.paymentMethod === m ? "active" : ""}" data-pay-method="${m}">${m}</button>
              `).join("")}
            </div>
          </div>

          <div class="field" style="margin-bottom:0">
            <label for="posPaidInput">Jumlah Dibayar (Rp)</label>
            <input id="posPaidInput" type="text" inputmode="numeric" class="money-input" data-money-input value="${formatNominal(state.pos.paid || 0)}">
            <div id="posQuickCash" class="quick-cash-row" style="margin-top:6px">
              <button type="button" class="quick-cash-btn" data-cash="exact">Uang Pas</button>
              <button type="button" class="quick-cash-btn" data-cash="10000">10rb</button>
              <button type="button" class="quick-cash-btn" data-cash="20000">20rb</button>
              <button type="button" class="quick-cash-btn" data-cash="50000">50rb</button>
              <button type="button" class="quick-cash-btn" data-cash="100000">100rb</button>
            </div>
          </div>

          <div id="posTotalsSummary" class="invoice-summary"></div>

          <button type="button" id="posCheckoutBtn" class="btn btn-primary btn-full btn-lg">
            ${ICONS.check}<span>Bayar Sekarang</span>
          </button>
        </div>
      </aside>
    </div>

    <div id="posMobileBar" class="pos-mobile-bar">
      <div class="pos-mobile-bar-meta">
        <small id="mobileBarCount">0 item di keranjang</small>
        <strong id="mobileBarTotal">Rp 0</strong>
      </div>
      <button type="button" id="openPosDrawerBtn" class="btn btn-primary">
        ${ICONS.receipt}<span>Lihat Invoice</span>
      </button>
    </div>
    </div>
  `;

  await commitPageDom(posHtml, () => {

  const calcTotals = () => {
    const subtotal = state.pos.cart.reduce((sum, x) => sum + Math.round(x.price * x.qty), 0);
    const rawDiscount = Math.max(0, Math.round(Number(state.pos.discount) || 0));
    const discount = Math.min(subtotal, rawDiscount);
    const total = Math.max(0, subtotal - discount);
    const paid = Math.max(0, Math.round(Number(state.pos.paid) || 0));
    const diff = paid - total;
    return { subtotal, discount, total, paid, diff };
  };

  const renderCategoryChips = () => {
    const counts = new Map();
    for (const p of state.products) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    $("#posCategoryChips").innerHTML = categories.map(cat => {
      const count = cat === "Semua" ? state.products.length : (counts.get(cat) || 0);
      return `
        <button type="button" class="chip ${state.pos.category === cat ? "active" : ""}" data-cat="${esc(cat)}">
          <span>${esc(cat === "Semua" ? "Semua Produk" : cat)}</span>
          <span class="chip-count">${count}</span>
        </button>
      `;
    }).join("");
  };

  const renderProductGrid = () => {
    const q = state.pos.search.trim().toLowerCase();
    const filtered = state.products.filter(p => {
      if (state.pos.category !== "Semua" && p.category !== state.pos.category) return false;
      if (state.pos.onlyInStock && p.stock <= 0) return false;
      if (!q) return true;
      return `${p.name} ${p.sku || ""} ${p.category || ""}`.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      $("#posProductGrid").innerHTML = `<div class="card" style="grid-column:1/-1">${emptyState(
        ICONS.search,
        "Produk tidak ditemukan",
        "Ubah kata kunci pencarian atau pilih kategori lain."
      )}</div>`;
      return;
    }

    $("#posProductGrid").innerHTML = filtered.map(p => {
      const cartItem = state.pos.cart.find(c => c.product_id === p.id);
      const isOut = p.stock <= 0;
      const isLow = p.stock > 0 && isStockLow(p);
      const stockBadge = isOut
        ? badge("Habis", "danger")
        : isLow
          ? badge(`Sisa ${formatQty(p.stock)} ${p.unit}`, "warning")
          : badge(`Stok ${formatQty(p.stock)} ${p.unit}`, "success");

      return `
        <article class="product-card ${cartItem ? "in-cart" : ""} ${isOut ? "is-out" : ""}" data-card-id="${p.id}">
          <div class="product-card-top">
            <div class="product-thumb" aria-hidden="true">${getCategoryIcon(p.category)}</div>
            ${stockBadge}
          </div>
          <div class="product-card-body">
            <span class="product-cat-label">${esc(p.category)}${p.sku ? ` · ${esc(p.sku)}` : ""}</span>
            <div class="product-name">${esc(p.name)}</div>
            <div class="product-meta">${isLow ? `<span style="color:var(--warning);font-weight:700">${Number(p.stock) < LOW_STOCK_THRESHOLD ? "Stok perlu ditambah (&lt; 10)" : "Stok perlu ditambah (≤ min)"}</span>` : `Satuan: ${esc(p.unit)}`}</div>
          </div>
          <div class="product-card-footer">
            <div class="product-price">${money(p.sell_price)}</div>
            ${isOut
              ? `<button type="button" class="btn btn-outline btn-sm" disabled>Habis</button>`
              : cartItem
                ? `<div class="qty-stepper" data-stepper-id="${p.id}">
                    <button type="button" data-pos-dec="${p.id}" aria-label="Kurangi ${esc(p.name)}">${ICONS.minus}</button>
                    <input type="number" min="0" max="${p.stock}" step="any" value="${formatQty(cartItem.qty)}" data-pos-qty="${p.id}" aria-label="Jumlah ${esc(p.name)}">
                    <button type="button" data-pos-inc="${p.id}" ${cartItem.qty >= p.stock ? "disabled" : ""} aria-label="Tambah ${esc(p.name)}">${ICONS.plus}</button>
                  </div>`
                : `<button type="button" class="btn btn-secondary btn-sm" data-pos-add="${p.id}">${ICONS.plus}<span>Tambah</span></button>`
            }
          </div>
        </article>
      `;
    }).join("");
  };

  const renderCart = () => {
    const cart = state.pos.cart;
    const totalUnits = cart.reduce((s, x) => s + x.qty, 0);
    $("#cartItemCountBadge").textContent = `${cart.length} item (${formatQty(totalUnits)})`;
    $("#clearCartBtn").disabled = cart.length === 0;

    if (!cart.length) {
      $("#posCartList").innerHTML = emptyState(
        ICONS.pos,
        "Keranjang masih kosong",
        "Pilih produk di katalog untuk mulai membuat transaksi."
      );
    } else {
      $("#posCartList").innerHTML = cart.map(item => `
        <div class="invoice-item">
          <div class="invoice-item-top">
            <div style="min-width:0">
              <div class="invoice-item-name">${esc(item.name)}</div>
              <div class="invoice-item-unit">${money(item.price)} / ${esc(item.unit)} · Maks ${formatQty(item.stock)}</div>
            </div>
            <button type="button" class="btn-icon sm" data-cart-remove="${item.product_id}" aria-label="Hapus ${esc(item.name)}" style="color:var(--danger);border-color:transparent">
              ${ICONS.trash}
            </button>
          </div>
          <div class="invoice-item-bottom">
            <div class="qty-stepper">
              <button type="button" data-pos-dec="${item.product_id}" aria-label="Kurangi jumlah">${ICONS.minus}</button>
              <input type="number" min="0" max="${item.stock}" step="any" value="${formatQty(item.qty)}" data-pos-qty="${item.product_id}" aria-label="Jumlah ${esc(item.name)}">
              <button type="button" data-pos-inc="${item.product_id}" ${item.qty >= item.stock ? "disabled" : ""} aria-label="Tambah jumlah">${ICONS.plus}</button>
            </div>
            <div class="invoice-line-total">${money(Math.round(item.price * item.qty))}</div>
          </div>
        </div>
      `).join("");
    }

    const { subtotal, discount, total, paid, diff } = calcTotals();
    const changeRow = !cart.length
      ? `<div class="summary-row"><span>Kembalian</span><strong>Rp 0</strong></div>`
      : diff >= 0
        ? `<div class="summary-row change-ok"><span>Kembalian</span><strong>${money(diff)}</strong></div>`
        : `<div class="summary-row change-short"><span>Kurang Bayar</span><strong>${money(Math.abs(diff))}</strong></div>`;

    $("#posTotalsSummary").innerHTML = `
      <div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      ${discount > 0 ? `<div class="summary-row"><span>Diskon</span><strong>-${money(discount)}</strong></div>` : ""}
      <div class="summary-row grand-total"><span>Total</span><strong>${money(total)}</strong></div>
      ${changeRow}
    `;

    $("#mobileBarCount").textContent = cart.length ? `${cart.length} item (${formatQty(totalUnits)} unit)` : "Keranjang kosong";
    $("#mobileBarTotal").textContent = money(total);
    $("#posCheckoutBtn").disabled = cart.length === 0 || paid < total;
  };

  const updateCartItem = (productId, nextQty) => {
    const p = state.products.find(x => x.id === productId);
    if (!p || p.stock <= 0) return;
    const idx = state.pos.cart.findIndex(x => x.product_id === productId);

    if (nextQty <= 0) {
      if (idx !== -1) state.pos.cart.splice(idx, 1);
    } else {
      const capped = Math.min(nextQty, p.stock);
      if (nextQty > p.stock) toast(`Stok ${p.name} hanya tersisa ${formatQty(p.stock)} ${p.unit}.`, "error");
      if (idx === -1) {
        state.pos.cart.push({
          product_id: p.id,
          name: p.name,
          unit: p.unit,
          price: p.sell_price,
          stock: p.stock,
          qty: capped
        });
      } else {
        state.pos.cart[idx].qty = capped;
      }
    }

    // Keep non-cash payment synced to total when switching or adding items
    if (state.pos.paymentMethod !== "Tunai") {
      const { total } = calcTotals();
      state.pos.paid = total;
      setNominalValue($("#posPaidInput"), total);
    }

    renderProductGrid();
    renderCart();
  };

  const setDrawerOpen = open => {
    state.pos.mobileDrawerOpen = open;
    if (open) closeMobileDrawer();
    $("#posInvoicePanel").classList.toggle("mobile-open", open);
    $("#posDrawerBackdrop").classList.toggle("mobile-open", open);
  };

  renderCategoryChips();
  renderProductGrid();
  renderCart();

  $("#posSearchInput").oninput = e => {
    state.pos.search = e.target.value;
    renderProductGrid();
  };

  $("#posOnlyStock").onchange = e => {
    state.pos.onlyInStock = e.target.checked;
    renderProductGrid();
  };

  $("#posCategoryChips").onclick = e => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.pos.category = btn.dataset.cat;
    renderCategoryChips();
    renderProductGrid();
  };

  $("#posProductGrid").onclick = e => {
    const addBtn = e.target.closest("[data-pos-add]");
    const incBtn = e.target.closest("[data-pos-inc]");
    const decBtn = e.target.closest("[data-pos-dec]");
    if (addBtn) {
      const id = Number(addBtn.dataset.posAdd);
      updateCartItem(id, 1);
      return;
    }
    if (incBtn) {
      const id = Number(incBtn.dataset.posInc);
      const cur = state.pos.cart.find(c => c.product_id === id)?.qty || 0;
      updateCartItem(id, Math.round((cur + 1) * 100) / 100);
      return;
    }
    if (decBtn) {
      const id = Number(decBtn.dataset.posDec);
      const cur = state.pos.cart.find(c => c.product_id === id)?.qty || 0;
      updateCartItem(id, Math.round((cur - 1) * 100) / 100);
      return;
    }
    // Clicking card outside input/stepper adds 1 item if not yet in cart
    if (!e.target.closest(".qty-stepper") && !e.target.closest("button")) {
      const card = e.target.closest("[data-card-id]");
      if (card) {
        const id = Number(card.dataset.cardId);
        const cur = state.pos.cart.find(c => c.product_id === id)?.qty || 0;
        updateCartItem(id, cur + 1);
      }
    }
  };

  const handleQtyInputChange = e => {
    const input = e.target.closest("[data-pos-qty]");
    if (!input) return;
    const id = Number(input.dataset.posQty);
    const val = Number(input.value);
    if (!Number.isFinite(val) || val <= 0) {
      updateCartItem(id, 0);
    } else {
      updateCartItem(id, val);
    }
  };

  $("#posProductGrid").onchange = handleQtyInputChange;
  $("#posCartList").onchange = handleQtyInputChange;

  $("#posCartList").onclick = e => {
    const rem = e.target.closest("[data-cart-remove]");
    if (rem) {
      updateCartItem(Number(rem.dataset.cartRemove), 0);
      return;
    }
    const incBtn = e.target.closest("[data-pos-inc]");
    if (incBtn) {
      const id = Number(incBtn.dataset.posInc);
      const cur = state.pos.cart.find(c => c.product_id === id)?.qty || 0;
      updateCartItem(id, Math.round((cur + 1) * 100) / 100);
      return;
    }
    const decBtn = e.target.closest("[data-pos-dec]");
    if (decBtn) {
      const id = Number(decBtn.dataset.posDec);
      const cur = state.pos.cart.find(c => c.product_id === id)?.qty || 0;
      updateCartItem(id, Math.round((cur - 1) * 100) / 100);
    }
  };

  $("#posCustomerSelect").onchange = e => {
    state.pos.customerId = e.target.value;
  };

  $("#posDiscountInput").oninput = e => {
    state.pos.discount = parseNominal(e.target.value);
    if (state.pos.paymentMethod !== "Tunai") {
      const { total } = calcTotals();
      state.pos.paid = total;
      setNominalValue($("#posPaidInput"), total);
    }
    renderCart();
  };

  $("#posNoteInput").oninput = e => {
    state.pos.note = e.target.value;
  };

  $("#posPayMethods").onclick = e => {
    const btn = e.target.closest("[data-pay-method]");
    if (!btn) return;
    state.pos.paymentMethod = btn.dataset.payMethod;
    $$("#posPayMethods .pay-method-btn").forEach(b => b.classList.toggle("active", b === btn));
    if (state.pos.paymentMethod !== "Tunai") {
      const { total } = calcTotals();
      state.pos.paid = total;
      setNominalValue($("#posPaidInput"), total);
    }
    renderCart();
  };

  $("#posPaidInput").oninput = e => {
    state.pos.paid = parseNominal(e.target.value);
    renderCart();
  };

  $("#posQuickCash").onclick = e => {
    const btn = e.target.closest("[data-cash]");
    if (!btn) return;
    const { total } = calcTotals();
    const nextPaid = btn.dataset.cash === "exact" ? total : Number(btn.dataset.cash);
    state.pos.paid = nextPaid;
    setNominalValue($("#posPaidInput"), nextPaid);
    renderCart();
  };

  $("#clearCartBtn").onclick = async () => {
    if (!state.pos.cart.length) return;
    const ok = await confirmDialog({
      title: "Kosongkan Keranjang?",
      message: "Semua produk di keranjang saat ini akan dihapus.",
      confirmText: "Kosongkan",
      danger: true
    });
    if (!ok) return;
    state.pos.cart = [];
    state.pos.discount = 0;
    state.pos.paid = 0;
    state.pos.note = "";
    setNominalValue($("#posDiscountInput"), 0);
    setNominalValue($("#posPaidInput"), 0);
    $("#posNoteInput").value = "";
    renderProductGrid();
    renderCart();
  };

  $("#openPosDrawerBtn").onclick = () => setDrawerOpen(true);
  $("#closePosDrawerBtn").onclick = () => setDrawerOpen(false);
  $("#posDrawerBackdrop").onclick = () => setDrawerOpen(false);

  const openPosHistoryModal = async () => {
    try {
      const sales = await api("/sales");
      const isAdmin = state.user?.role === "admin";
      openModal({
        title: "Riwayat Penjualan & Struk",
        size: "lg",
        content: dataTable(
          ["Invoice", "Tanggal", "Pelanggan", "Metode", { label: "Total", cls: "right" }, { label: "Aksi", cls: "right" }],
          sales.slice(0, 50).map(s => [
            `<strong>${esc(s.invoice)}</strong>`,
            esc(formatDateTime(s.created_at)),
            esc(s.customer || "Pelanggan Umum"),
            badge(s.payment_method, "neutral"),
            { cls: "right", html: `<strong>${money(s.total)}</strong>` },
            {
              cls: "right",
              html: `<div class="table-actions">
                <button type="button" class="btn btn-outline btn-sm" data-modal-sale="${s.id}" data-modal-cust="${esc(s.customer || "")}">${ICONS.printer}<span>Struk</span></button>
                ${isAdmin ? `<button type="button" class="btn btn-danger-outline btn-sm" data-modal-del-sale="${s.id}" data-del-inv="${esc(s.invoice)}" aria-label="Hapus ${esc(s.invoice)}">${ICONS.trash}<span>Hapus</span></button>` : ""}
              </div>`
            }
          ]),
          { title: "Belum ada transaksi", desc: "Riwayat transaksi yang tersimpan akan tampil di sini." }
        )
      });
      $$("[data-modal-sale]").forEach(b => {
        b.onclick = () => openSaleReceiptById(b.dataset.modalSale, b.dataset.modalCust);
      });
      $$("[data-modal-del-sale]").forEach(b => {
        b.onclick = () => confirmDeleteTransaction({
          title: "Hapus Transaksi Penjualan?",
          message: `Transaksi ${b.dataset.delInv} akan dihapus. Stok produk akan dikembalikan dan entri jurnal terkait akan dihapus.`,
          endpoint: `/sales/${b.dataset.modalDelSale}`,
          successText: `Transaksi ${b.dataset.delInv} berhasil dihapus.`,
          onSuccess: async () => {
            await renderPosPage();
            await openPosHistoryModal();
          }
        });
      });
    } catch (err) {
      toast(err.message, "error");
    }
  };

  $("#posHistoryBtn").onclick = openPosHistoryModal;

  $("#posCheckoutBtn").onclick = async () => {
    if (!state.pos.cart.length) return;
    const { subtotal, discount, total, paid } = calcTotals();
    if (paid < total) {
      toast("Jumlah pembayaran masih kurang dari total belanja.", "error");
      return;
    }

    const btn = $("#posCheckoutBtn");
    setButtonLoading(btn, true, "Menyimpan transaksi...");
    const cartSnapshot = state.pos.cart.map(x => ({
      product_name: x.name,
      qty: x.qty,
      price: x.price,
      line_total: Math.round(x.price * x.qty)
    }));
    const custName = customers.find(c => String(c.id) === String(state.pos.customerId))?.name || "";
    const payMethod = state.pos.paymentMethod;
    const noteText = state.pos.note;

    try {
      const res = await api("/sales", {
        method: "POST",
        body: JSON.stringify({
          items: state.pos.cart.map(x => ({ product_id: x.product_id, qty: x.qty, price: x.price })),
          customer_id: state.pos.customerId || null,
          payment_method: payMethod,
          discount,
          paid,
          note: noteText
        })
      });

      toast(`Transaksi ${res.invoice} berhasil disimpan.`, "success");
      state.pos.cart = [];
      state.pos.discount = 0;
      state.pos.paid = 0;
      state.pos.note = "";
      state.pos.customerId = "";
      setDrawerOpen(false);
      await renderPosPage();

      openSaleReceiptModal({
        id: res.id,
        invoice: res.invoice,
        created_at: new Date().toISOString(),
        payment_method: payMethod,
        customer_name: custName,
        note: noteText,
        subtotal,
        discount,
        total: res.total,
        paid,
        change_amount: res.change,
        items: cartSnapshot
      }, true);
    } catch (err) {
      toast(err.message, "error");
      setButtonLoading(btn, false);
    }
  };
  });
}

/* ---------- 3. PRODUK ---------- */
async function renderProductsPage(reqId = state.navRequestId) {
  state.products = await api("/products");
  if (reqId !== state.navRequestId) return;
  const isAdmin = state.user?.role === "admin";
  let search = "";
  let catFilter = "Semua";
  let statusFilter = "all";

  const categories = ["Semua", ...Array.from(new Set(state.products.map(p => p.category).filter(Boolean)))];

  const html =
    pageHead(
      "Produk & Katalog",
      "Kelola daftar produk, harga beli, harga jual, dan stok minimum.",
      isAdmin ? `<button type="button" class="btn btn-primary" id="addProductBtn">${ICONS.plus}<span>Tambah Produk</span></button>` : ""
    ) +
    `<div class="card card-compact" style="margin-bottom:14px">
      <div class="toolbar" style="margin-bottom:10px">
        <div class="search-input-wrap">
          ${ICONS.search}
          <input id="prodSearch" type="search" placeholder="Cari nama produk, SKU, atau kategori...">
        </div>
        <select id="prodStatusFilter" class="filter-select">
          <option value="all">Semua Status Stok</option>
          <option value="safe">Stok Aman</option>
          <option value="low">Stok Perlu Ditambah</option>
          <option value="out">Stok Habis</option>
        </select>
      </div>
      <div id="prodCategoryChips" class="chips"></div>
    </div>
    <div id="prodTableWrap"></div>`;

  const renderChips = () => {
    $("#prodCategoryChips").innerHTML = categories.map(cat => `
      <button type="button" class="chip ${catFilter === cat ? "active" : ""}" data-prod-cat="${esc(cat)}">
        <span>${esc(cat === "Semua" ? "Semua Kategori" : cat)}</span>
      </button>
    `).join("");
  };

  const renderTable = () => {
    const q = search.trim().toLowerCase();
    const list = state.products.filter(p => {
      if (catFilter !== "Semua" && p.category !== catFilter) return false;
      if (statusFilter === "safe" && isStockLow(p)) return false;
      if (statusFilter === "low" && !(p.stock > 0 && isStockLow(p))) return false;
      if (statusFilter === "out" && p.stock > 0) return false;
      if (!q) return true;
      return `${p.name} ${p.sku || ""} ${p.category || ""}`.toLowerCase().includes(q);
    });

    const headers = [
      "SKU",
      "Nama Produk",
      "Kategori",
      "Satuan",
      { label: "Harga Beli", cls: "right" },
      { label: "Harga Jual", cls: "right" },
      { label: "Stok", cls: "right" },
      "Status"
    ];
    if (isAdmin) headers.push({ label: "Aksi", cls: "right" });

    const rows = list.map(p => {
      const statusBadge = p.stock <= 0
        ? badge("Habis", "danger")
        : isStockLow(p)
          ? badge("Perlu Ditambah", "warning")
          : badge("Aman", "success");
      const minLabel = Number(p.min_stock) > 0 ? `min ${formatQty(p.min_stock)}` : "auto &lt; 10";
      const cells = [
        `<span style="color:var(--text-secondary)">${esc(p.sku || "-")}</span>`,
        `<strong>${esc(p.name)}</strong>`,
        esc(p.category),
        esc(p.unit),
        { cls: "right", html: money(p.buy_price) },
        { cls: "right", html: `<strong>${money(p.sell_price)}</strong>` },
        { cls: "right", html: `<strong>${formatQty(p.stock)}</strong> <small style="color:var(--text-secondary)">/ ${minLabel}</small>` },
        statusBadge
      ];
      if (isAdmin) {
        cells.push({
          cls: "right",
          html: `<div class="table-actions">
            <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${p.id}">${ICONS.edit}<span>Edit</span></button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-del-prod="${p.id}" data-del-name="${esc(p.name)}" data-del-stock="${formatQty(p.stock)} ${esc(p.unit)}">${ICONS.trash}<span>Hapus</span></button>
          </div>`
        });
      }
      return cells;
    });

    $("#prodTableWrap").innerHTML = dataTable(headers, rows, {
      title: "Tidak ada produk yang cocok",
      desc: "Coba ubah filter pencarian atau tambahkan produk baru."
    });

    if (isAdmin) {
      $$("[data-edit-prod]").forEach(btn => {
        btn.onclick = () => {
          const prod = state.products.find(x => x.id === Number(btn.dataset.editProd));
          if (prod) openProductModal(prod);
        };
      });
      $$("[data-del-prod]").forEach(btn => {
        btn.onclick = () => confirmDeleteTransaction({
          title: "Hapus Persediaan / Produk?",
          message: `Produk "${btn.dataset.delName}" (stok ${btn.dataset.delStock}) akan dihapus dari katalog dan daftar persediaan aktif.`,
          endpoint: `/products/${btn.dataset.delProd}`,
          successText: `Persediaan "${btn.dataset.delName}" berhasil dihapus.`,
          onSuccess: () => renderProductsPage()
        });
      });
    }
  };

  await commitPageDom(html, () => {
    renderChips();
    renderTable();

    $("#prodSearch").oninput = e => { search = e.target.value; renderTable(); };
    $("#prodStatusFilter").onchange = e => { statusFilter = e.target.value; renderTable(); };
    $("#prodCategoryChips").onclick = e => {
      const b = e.target.closest("[data-prod-cat]");
      if (!b) return;
      catFilter = b.dataset.prodCat;
      renderChips();
      renderTable();
    };

    if (isAdmin) {
      $("#addProductBtn").onclick = () => openProductModal(null);
    }
  });
}

function openProductModal(product) {
  const isEdit = Boolean(product);
  openModal({
    title: isEdit ? `Edit Produk · ${product.name}` : "Tambah Produk Baru",
    size: "md",
    content: `
      <form id="productModalForm">
        <div class="form-grid">
          <div class="field">
            <label for="pfName">Nama Produk *</label>
            <input id="pfName" name="name" required value="${esc(product?.name || "")}" placeholder="Contoh: Air Galon Isi Ulang">
          </div>
          <div class="field">
            <label for="pfSku">SKU / Kode</label>
            <input id="pfSku" name="sku" value="${esc(product?.sku || "")}" placeholder="Contoh: GAL-001">
          </div>
          <div class="field">
            <label for="pfCategory">Kategori</label>
            <input id="pfCategory" name="category" value="${esc(product?.category || "Umum")}" placeholder="Air Minum / Gas / Sembako">
          </div>
          <div class="field">
            <label for="pfUnit">Satuan</label>
            <input id="pfUnit" name="unit" value="${esc(product?.unit || "pcs")}" placeholder="galon / botol / pcs">
          </div>
          <div class="field">
            <label for="pfBuy">Harga Beli (Rp)</label>
            <input id="pfBuy" name="buy_price" type="text" inputmode="numeric" class="money-input" data-money-input value="${formatNominal(product?.buy_price ?? 0)}">
          </div>
          <div class="field">
            <label for="pfSell">Harga Jual (Rp)</label>
            <input id="pfSell" name="sell_price" type="text" inputmode="numeric" class="money-input" data-money-input value="${formatNominal(product?.sell_price ?? 0)}">
          </div>
          ${isEdit
            ? `<div class="field">
                <label>Stok Saat Ini</label>
                <input type="text" value="${formatQty(product.stock)} ${esc(product.unit)}" disabled>
              </div>`
            : `<div class="field">
                <label for="pfStock">Stok Awal</label>
                <input id="pfStock" name="stock" type="number" min="0" step="any" value="0">
              </div>`
          }
          <div class="field">
            <label for="pfMinStock">Stok Minimum <small style="font-weight:500;color:var(--text-secondary)">(otomatis &lt; 10)</small></label>
            <input id="pfMinStock" name="min_stock" type="number" min="0" step="any" value="${product?.min_stock ?? 0}">
          </div>
        </div>
        ${isEdit ? `<p class="muted-note">Perubahan jumlah stok dilakukan melalui transaksi Pembelian dan Penjualan.</p>` : ""}
      </form>
    `,
    footer: `
      <button type="button" class="btn btn-outline" id="pfCancelBtn">Batal</button>
      <button type="submit" form="productModalForm" class="btn btn-primary" id="pfSaveBtn">
        ${ICONS.check}<span>${isEdit ? "Simpan Perubahan" : "Simpan Produk"}</span>
      </button>
    `
  });

  $("#pfCancelBtn").onclick = () => closeModal();
  $("#productModalForm").onsubmit = async e => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.target));
    if (!String(payload.name || "").trim()) {
      toast("Nama produk wajib diisi.", "error");
      return;
    }
    payload.buy_price = parseNominal(payload.buy_price);
    payload.sell_price = parseNominal(payload.sell_price);
    const btn = $("#pfSaveBtn");
    setButtonLoading(btn, true, "Menyimpan...");
    try {
      if (isEdit) {
        await api(`/products/${product.id}`, { method: "PUT", body: JSON.stringify(payload) });
        toast("Perubahan produk berhasil disimpan.", "success");
      } else {
        await api("/products", { method: "POST", body: JSON.stringify(payload) });
        toast("Produk baru berhasil ditambahkan.", "success");
      }
      closeModal();
      await renderProductsPage();
    } catch (err) {
      toast(err.message, "error");
      setButtonLoading(btn, false);
    }
  };
}

/* ---------- 4. PEMBELIAN ---------- */
async function renderPurchasesPage(reqId = state.navRequestId) {
  const [products, suppliers, purchases] = await Promise.all([
    api("/products"),
    api("/suppliers"),
    api("/purchases")
  ]);
  if (reqId !== state.navRequestId) return;
  state.products = products;
  state.suppliers = suppliers;
  let search = "";

  const defaultProd = products[0];

  const html =
    pageHead("Pembelian Barang", "Catat barang masuk dari supplier untuk menambah stok dan memperbarui harga beli.") +
    `<div class="split-2">
      <div class="card">
        <div class="section-header">
          <h2 class="section-title">Form Pembelian Baru</h2>
          <span class="badge badge-info">1 Produk / Transaksi</span>
        </div>
        ${!products.length
          ? emptyState(ICONS.products, "Belum ada produk", "Tambahkan master produk terlebih dahulu sebelum mencatat pembelian.")
          : `<form id="purchaseForm">
              <div class="form-grid">
                <div class="field">
                  <label for="buySupplier">Supplier</label>
                  <select id="buySupplier" name="supplier_id">
                    <option value="">Supplier Umum</option>
                    ${suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="buyProduct">Produk</label>
                  <select id="buyProduct">
                    ${products.map(p => `<option value="${p.id}">${esc(p.name)} (Stok: ${formatQty(p.stock)} ${esc(p.unit)}${isStockLow(p) ? " · Perlu Ditambah" : ""})</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="buyQty">Jumlah</label>
                  <input id="buyQty" type="number" min="0.01" step="any" value="1" required>
                </div>
                <div class="field">
                  <label for="buyCost">Harga Beli per Unit (Rp)</label>
                  <input id="buyCost" type="text" inputmode="numeric" class="money-input" data-money-input value="${formatNominal(defaultProd?.buy_price || 0)}" required>
                </div>
                <div class="field">
                  <label for="buyPaid">Jumlah Dibayar (Rp)</label>
                  <div style="display:flex;gap:6px">
                    <input id="buyPaid" name="paid" type="text" inputmode="numeric" class="money-input" data-money-input value="${formatNominal(defaultProd?.buy_price || 0)}">
                    <button type="button" class="btn btn-secondary btn-sm" id="buyPayFullBtn">Lunas</button>
                  </div>
                </div>
                <div class="field">
                  <label for="buyNote">Catatan</label>
                  <input id="buyNote" name="note" maxlength="180" placeholder="Nomor nota / keterangan">
                </div>
              </div>
              <div class="card card-compact" style="background:var(--surface-subtle);margin:6px 0 14px">
                <div class="summary-row"><span>Total Pembelian</span><strong id="buyTotalPreview">${money(defaultProd?.buy_price || 0)}</strong></div>
                <div class="summary-row" id="buyDebtPreview"><span>Status Pembayaran</span><strong>Lunas</strong></div>
              </div>
              <button type="submit" id="buySubmitBtn" class="btn btn-primary btn-full">
                ${ICONS.check}<span>Simpan Pembelian &amp; Tambah Stok</span>
              </button>
              <p class="muted-note">Jika pembayaran kurang dari total, selisihnya otomatis dicatat ke akun Utang Usaha pada jurnal.</p>
            </form>`
        }
      </div>

      <div>
        <div class="section-header">
          <h2 class="section-title">Riwayat Pembelian</h2>
          <span class="section-sub">${purchases.length} transaksi</span>
        </div>
        <div class="toolbar">
          <div class="search-input-wrap">
            ${ICONS.search}
            <input id="buySearch" type="search" placeholder="Cari invoice atau nama supplier...">
          </div>
        </div>
        <div id="purchaseTableWrap"></div>
      </div>
    </div>`;

  const renderHistory = () => {
    const q = search.trim().toLowerCase();
    const isAdmin = state.user?.role === "admin";
    const list = purchases.filter(x =>
      !q || `${x.invoice} ${x.supplier || ""} ${x.note || ""}`.toLowerCase().includes(q)
    );
    const headers = ["Invoice", "Tanggal", "Supplier", { label: "Total", cls: "right" }, { label: "Dibayar", cls: "right" }, "Status"];
    if (isAdmin) headers.push({ label: "Aksi", cls: "right" });

    $("#purchaseTableWrap").innerHTML = dataTable(
      headers,
      list.map(x => {
        const unpaid = Math.max(0, x.total - x.paid);
        const cells = [
          `<strong>${esc(x.invoice)}</strong>`,
          esc(formatDateTime(x.created_at)),
          esc(x.supplier || "Supplier Umum"),
          { cls: "right", html: `<strong>${money(x.total)}</strong>` },
          { cls: "right", html: money(x.paid) },
          unpaid > 0 ? badge(`Utang ${money(unpaid)}`, "warning") : badge("Lunas", "success")
        ];
        if (isAdmin) {
          cells.push({
            cls: "right",
            html: `<button type="button" class="btn btn-danger-outline btn-sm" data-del-purchase="${x.id}" data-del-inv="${esc(x.invoice)}">${ICONS.trash}<span>Hapus</span></button>`
          });
        }
        return cells;
      }),
      { title: "Belum ada riwayat pembelian", desc: "Catat pembelian barang masuk menggunakan form di sebelah kiri." }
    );
    $$("[data-del-purchase]").forEach(btn => {
      btn.onclick = () => confirmDeleteTransaction({
        title: "Hapus Transaksi Pembelian?",
        message: `Pembelian ${btn.dataset.delInv} akan dihapus. Stok masuk dari pembelian ini akan dikurangi kembali dan jurnal terkait akan dihapus.`,
        endpoint: `/purchases/${btn.dataset.delPurchase}`,
        successText: `Pembelian ${btn.dataset.delInv} berhasil dihapus.`,
        onSuccess: () => renderPurchasesPage()
      });
    });
  };
  await commitPageDom(html, () => {
    renderHistory();
    $("#buySearch").oninput = e => { search = e.target.value; renderHistory(); };

    if (products.length) {
      const updatePreview = () => {
        const qty = Math.max(0, Number($("#buyQty").value) || 0);
        const cost = parseNominal($("#buyCost").value);
        const total = Math.round(qty * cost);
        const paid = parseNominal($("#buyPaid").value);
        $("#buyTotalPreview").textContent = money(total);
        if (paid >= total) {
          $("#buyDebtPreview").innerHTML = `<span>Status Pembayaran</span><strong style="color:var(--success)">Lunas</strong>`;
        } else {
          $("#buyDebtPreview").innerHTML = `<span>Sisa Utang Usaha</span><strong style="color:var(--warning)">${money(total - paid)}</strong>`;
        }
      };

      $("#buyProduct").onchange = () => {
        const p = products.find(x => x.id === Number($("#buyProduct").value));
        if (p) {
          setNominalValue($("#buyCost"), p.buy_price);
          setNominalValue($("#buyPaid"), Math.round((Number($("#buyQty").value) || 1) * p.buy_price));
          updatePreview();
        }
      };
      $("#buyQty").oninput = updatePreview;
      $("#buyCost").oninput = updatePreview;
      $("#buyPaid").oninput = updatePreview;
      $("#buyPayFullBtn").onclick = () => {
        const qty = Math.max(0, Number($("#buyQty").value) || 0);
        const cost = parseNominal($("#buyCost").value);
        setNominalValue($("#buyPaid"), Math.round(qty * cost));
        updatePreview();
      };

      $("#purchaseForm").onsubmit = async e => {
        e.preventDefault();
        const btn = $("#buySubmitBtn");
        setButtonLoading(btn, true, "Menyimpan pembelian...");
        const f = Object.fromEntries(new FormData(e.target));
        const productId = Number($("#buyProduct").value);
        try {
          const res = await api("/purchases", {
            method: "POST",
            body: JSON.stringify({
              supplier_id: f.supplier_id || null,
              paid: parseNominal(f.paid),
              note: f.note,
              items: [{ product_id: productId, qty: $("#buyQty").value, cost: parseNominal($("#buyCost").value) }]
            })
          });
          toast(`Pembelian ${res.invoice} berhasil disimpan.`, "success");
          await renderPurchasesPage();
        } catch (err) {
          toast(err.message, "error");
          setButtonLoading(btn, false);
        }
      };
    }
  });
}

/* ---------- 5. PERSEDIAAN & GUDANG ---------- */
function openReduceStockModal(item, onSuccess) {
  const defaultQty = item.stock >= 1 ? 1 : item.stock;
  openModal({
    title: `Kurangi Stok · ${item.name}`,
    size: "sm",
    content: `
      <form id="reduceStockForm">
        <div class="card card-compact" style="background:var(--surface-subtle);margin-bottom:12px">
          <div class="summary-row"><span>Stok Saat Ini</span><strong>${formatQty(item.stock)} ${esc(item.unit)}</strong></div>
          <div class="summary-row"><span>Harga Beli / Unit</span><strong>${money(item.buy_price)}</strong></div>
        </div>
        <div class="field">
          <label for="rsQty">Jumlah Pengurangan (${esc(item.unit)}) *</label>
          <input id="rsQty" name="qty" type="number" min="0.01" max="${item.stock}" step="any" required value="${formatQty(defaultQty)}">
        </div>
        <div class="field">
          <label for="rsNote">Alasan / Keterangan</label>
          <input id="rsNote" name="note" list="reduceStockReasons" maxlength="180" placeholder="Contoh: Rusak, kadaluarsa, koreksi opname">
          <datalist id="reduceStockReasons">
            <option value="Rusak / Pecah">
            <option value="Kadaluarsa">
            <option value="Koreksi stok opname">
            <option value="Pemakaian toko">
            <option value="Hilang / Susut">
          </datalist>
        </div>
        <div class="card card-compact" style="background:var(--surface-subtle)">
          <div class="summary-row" id="rsAfterPreview">
            <span>Sisa Stok Setelah Dikurangi</span>
            <strong>${formatQty(Math.max(0, item.stock - defaultQty))} ${esc(item.unit)}</strong>
          </div>
        </div>
      </form>
    `,
    footer: `
      <button type="button" class="btn btn-outline" id="rsCancelBtn">Batal</button>
      <button type="submit" form="reduceStockForm" class="btn btn-primary" id="rsSaveBtn">${ICONS.check}<span>Simpan Pengurangan</span></button>
    `
  });

  $("#rsCancelBtn").onclick = () => closeModal();
  $("#rsQty").oninput = () => {
    const q = Number($("#rsQty").value);
    if (!Number.isFinite(q) || q <= 0) {
      $("#rsAfterPreview").innerHTML = `<span>Sisa Stok Setelah Dikurangi</span><strong style="color:var(--danger)">Jumlah harus &gt; 0</strong>`;
    } else if (q > item.stock) {
      $("#rsAfterPreview").innerHTML = `<span>Sisa Stok Setelah Dikurangi</span><strong style="color:var(--danger)">Melebihi stok tersedia</strong>`;
    } else {
      const rem = Math.max(0, Math.round((item.stock - q) * 10000) / 10000);
      $("#rsAfterPreview").innerHTML = `<span>Sisa Stok Setelah Dikurangi</span><strong>${formatQty(rem)} ${esc(item.unit)}</strong>`;
    }
  };

  $("#reduceStockForm").onsubmit = async e => {
    e.preventDefault();
    const qty = Number($("#rsQty").value);
    if (!Number.isFinite(qty) || qty <= 0) {
      toast("Jumlah pengurangan stok harus lebih dari nol.", "error");
      return;
    }
    if (qty > item.stock) {
      toast(`Jumlah melebihi stok tersedia (${formatQty(item.stock)} ${item.unit}).`, "error");
      return;
    }
    const btn = $("#rsSaveBtn");
    setButtonLoading(btn, true, "Menyimpan...");
    try {
      const res = await api(`/products/${item.id}/reduce-stock`, {
        method: "POST",
        body: JSON.stringify({ qty, note: $("#rsNote").value })
      });
      toast(`Stok ${item.name} dikurangi (${res.reference}).`, "success");
      closeModal();
      if (onSuccess) await onSuccess();
    } catch (err) {
      toast(err.message, "error");
      setButtonLoading(btn, false);
    }
  };
}

async function renderStockPage(initialTab = "cards", reqId = state.navRequestId) {
  const [rows, moves] = await Promise.all([api("/reports/stock"), api("/stock-moves")]);
  if (reqId !== state.navRequestId) return;
  const isAdmin = state.user?.role === "admin";
  let activeTab = initialTab;
  let search = "";

  const totalValue = rows.reduce((s, x) => s + (Number(x.stock_value) || 0), 0);
  const lowRows = rows.filter(isStockLow);

  const html =
    pageHead("Persediaan & Gudang", "Pantau saldo stok saat ini, peringatan stok di bawah 10 / minimum, pengurangan stok manual, dan riwayat mutasi.") +
    `<div class="kpi-grid">
      ${kpiCard("Produk Aktif", String(rows.length), "Item terdaftar di gudang", ICONS.products)}
      ${kpiCard("Nilai Total Stok", money(totalValue), "Harga beli × stok tersedia", ICONS.stock)}
      ${kpiCard("Stok Perlu Ditambah", String(lowRows.length), "Stok di bawah 10 / batas min", ICONS.alert, lowRows.length ? "warning" : "")}
      ${kpiCard("Mutasi Tercatat", String(moves.length), "Riwayat keluar masuk barang", ICONS.history, "info")}
    </div>
    <div class="section">
      <div class="toolbar">
        <div class="tabs" style="margin-bottom:0">
          <button type="button" class="tab-btn ${activeTab === "cards" ? "active" : ""}" data-stock-tab="cards">Kartu Persediaan (${rows.length})</button>
          <button type="button" class="tab-btn ${activeTab === "low" ? "active" : ""}" data-stock-tab="low">Perlu Ditambah (${lowRows.length})</button>
          <button type="button" class="tab-btn ${activeTab === "moves" ? "active" : ""}" data-stock-tab="moves">Mutasi Stok (${moves.length})</button>
        </div>
        <div class="search-input-wrap toolbar-search">
          ${ICONS.search}
          <input id="stockSearch" type="search" placeholder="Cari produk, SKU, atau referensi...">
        </div>
      </div>
      <div id="stockTabBody"></div>
    </div>`;

  const renderTab = () => {
    const q = search.trim().toLowerCase();
    if (activeTab === "cards" || activeTab === "low") {
      const source = activeTab === "low" ? lowRows : rows;
      const filtered = source.filter(x =>
        !q || `${x.sku || ""} ${x.name} ${x.category}`.toLowerCase().includes(q)
      );
      const headers = ["SKU", "Produk", "Kategori", { label: "Stok Saat Ini", cls: "right" }, { label: "Min. Stok", cls: "right" }, { label: "Nilai Stok", cls: "right" }, "Status"];
      if (isAdmin) headers.push({ label: "Aksi", cls: "right" });

      $("#stockTabBody").innerHTML = dataTable(
        headers,
        filtered.map(x => {
          const cells = [
            `<span style="color:var(--text-secondary)">${esc(x.sku || "-")}</span>`,
            `<strong>${esc(x.name)}</strong>`,
            esc(x.category),
            { cls: "right", html: `<strong>${formatQty(x.stock)}</strong> ${esc(x.unit)}` },
            { cls: "right", html: Number(x.min_stock) > 0 ? `${formatQty(x.min_stock)} ${esc(x.unit)}` : `<span style="color:var(--text-secondary)">Auto &lt; 10</span>` },
            { cls: "right", html: money(x.stock_value) },
            x.stock <= 0 ? badge("Habis", "danger") : isStockLow(x) ? badge("Perlu Ditambah", "warning") : badge("Aman", "success")
          ];
          if (isAdmin) {
            cells.push({
              cls: "right",
              html: `<div class="table-actions">
                <button type="button" class="btn btn-outline btn-sm" data-reduce-stock="${x.id}" ${x.stock <= 0 ? "disabled" : ""}>${ICONS.minus}<span>Kurangi</span></button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-del-stock="${x.id}" data-del-name="${esc(x.name)}" data-del-qty="${formatQty(x.stock)} ${esc(x.unit)}">${ICONS.trash}<span>Hapus</span></button>
              </div>`
            });
          }
          return cells;
        }),
        {
          title: activeTab === "low" ? "Tidak ada stok yang perlu ditambah" : "Data persediaan kosong",
          desc: activeTab === "low" ? "Semua produk memiliki stok minimal 10 dan berada di atas batas minimum." : "Belum ada produk yang cocok dengan pencarian."
        }
      );

      if (isAdmin) {
        $$("[data-reduce-stock]").forEach(btn => {
          btn.onclick = () => {
            const item = rows.find(r => r.id === Number(btn.dataset.reduceStock));
            if (item) openReduceStockModal(item, () => renderStockPage(activeTab));
          };
        });
        $$("[data-del-stock]").forEach(btn => {
          btn.onclick = () => confirmDeleteTransaction({
            title: "Hapus Persediaan?",
            message: `Persediaan "${btn.dataset.delName}" (stok ${btn.dataset.delQty}) akan dihapus dari daftar persediaan dan katalog aktif.`,
            endpoint: `/products/${btn.dataset.delStock}`,
            successText: `Persediaan "${btn.dataset.delName}" berhasil dihapus.`,
            onSuccess: () => renderStockPage(activeTab)
          });
        });
      }
    } else {
      const filtered = moves.filter(m =>
        !q || `${m.product} ${m.type} ${m.reference || ""} ${m.note || ""}`.toLowerCase().includes(q)
      );
      $("#stockTabBody").innerHTML = dataTable(
        ["Tanggal", "Produk", "Jenis Mutasi", { label: "Jumlah", cls: "right" }, "Referensi", "Keterangan"],
        filtered.slice(0, 150).map(m => {
          const isIn = Number(m.qty) > 0;
          const typeBadge = m.type === "pembelian"
            ? badge("Pembelian", "success")
            : m.type === "penjualan"
              ? badge("Penjualan", "danger")
              : m.type === "penyesuaian"
                ? badge("Penyesuaian", "warning")
                : m.type === "hapus_persediaan"
                  ? badge("Hapus Stok", "danger")
                  : badge("Saldo Awal", "info");
          return [
            esc(formatDateTime(m.created_at)),
            `<strong>${esc(m.product)}</strong>`,
            typeBadge,
            { cls: "right", html: `<strong style="color:${isIn ? "var(--success)" : "var(--danger)"}">${isIn ? "+" : ""}${formatQty(m.qty)}</strong>` },
            esc(m.reference || "-"),
            esc(m.note || "-")
          ];
        }),
        { title: "Belum ada mutasi stok", desc: "Mutasi akan tercatat otomatis saat saldo awal, pembelian, penjualan, atau penyesuaian stok." }
      );
    }
  };

  await commitPageDom(html, () => {
    renderTab();
    $("#stockSearch").oninput = e => { search = e.target.value; renderTab(); };
    $$("[data-stock-tab]").forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.dataset.stockTab;
        $$("[data-stock-tab]").forEach(b => b.classList.toggle("active", b === btn));
        renderTab();
      };
    });
  });
}

/* ---------- 6. PELANGGAN & SUPPLIER ---------- */
async function renderContactsPage(initialTab = "customers", reqId = state.navRequestId) {
  const [customers, suppliers] = await Promise.all([api("/customers"), api("/suppliers")]);
  if (reqId !== state.navRequestId) return;
  state.customers = customers;
  state.suppliers = suppliers;

  let activeTab = initialTab;
  let search = "";

  const html =
    pageHead(
      "Pelanggan & Supplier",
      "Kelola daftar kontak pelanggan dan supplier Wira Mart.",
      `<button type="button" class="btn btn-primary" id="addContactBtn">${ICONS.plus}<span>Tambah Kontak</span></button>`
    ) +
    `<div class="toolbar">
      <div class="tabs" style="margin-bottom:0">
        <button type="button" class="tab-btn ${activeTab === "customers" ? "active" : ""}" data-contact-tab="customers">Pelanggan (${customers.length})</button>
        <button type="button" class="tab-btn ${activeTab === "suppliers" ? "active" : ""}" data-contact-tab="suppliers">Supplier (${suppliers.length})</button>
      </div>
      <div class="search-input-wrap toolbar-search">
        ${ICONS.search}
        <input id="contactSearch" type="search" placeholder="Cari nama, telepon, atau alamat...">
      </div>
    </div>
    <div id="contactTableWrap"></div>`;

  const renderTab = () => {
    const q = search.trim().toLowerCase();
    const list = (activeTab === "customers" ? customers : suppliers).filter(x =>
      !q || `${x.name} ${x.phone || ""} ${x.address || ""}`.toLowerCase().includes(q)
    );
    $("#contactTableWrap").innerHTML = dataTable(
      ["Nama", "Nomor Telepon", "Alamat"],
      list.map(x => [
        `<strong>${esc(x.name)}</strong>`,
        esc(x.phone || "-"),
        esc(x.address || "-")
      ]),
      {
        title: activeTab === "customers" ? "Belum ada data pelanggan" : "Belum ada data supplier",
        desc: `Klik "Tambah Kontak" untuk menambahkan ${activeTab === "customers" ? "pelanggan" : "supplier"} baru.`
      }
    );
  };

  await commitPageDom(html, () => {
    renderTab();
    $("#contactSearch").oninput = e => { search = e.target.value; renderTab(); };
    $$("[data-contact-tab]").forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.dataset.contactTab;
        $$("[data-contact-tab]").forEach(b => b.classList.toggle("active", b === btn));
        renderTab();
      };
    });

    $("#addContactBtn").onclick = () => {
      const isCustomer = activeTab === "customers";
      openModal({
        title: isCustomer ? "Tambah Pelanggan Baru" : "Tambah Supplier Baru",
        size: "sm",
        content: `
          <form id="contactModalForm">
            <div class="field">
              <label for="cfName">Nama ${isCustomer ? "Pelanggan" : "Supplier"} *</label>
              <input id="cfName" name="name" required placeholder="Masukkan nama lengkap / toko">
            </div>
            <div class="field">
              <label for="cfPhone">Nomor Telepon</label>
              <input id="cfPhone" name="phone" placeholder="08xxxxxxxxxx">
            </div>
            <div class="field" style="margin-bottom:0">
              <label for="cfAddress">Alamat</label>
              <textarea id="cfAddress" name="address" placeholder="Alamat lengkap"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn btn-outline" id="cfCancelBtn">Batal</button>
          <button type="submit" form="contactModalForm" class="btn btn-primary" id="cfSaveBtn">${ICONS.check}<span>Simpan</span></button>
        `
      });
      $("#cfCancelBtn").onclick = () => closeModal();
      $("#contactModalForm").onsubmit = async e => {
        e.preventDefault();
        const btn = $("#cfSaveBtn");
        setButtonLoading(btn, true, "Menyimpan...");
        try {
          await api(isCustomer ? "/customers" : "/suppliers", {
            method: "POST",
            body: JSON.stringify(Object.fromEntries(new FormData(e.target)))
          });
          toast(`${isCustomer ? "Pelanggan" : "Supplier"} berhasil disimpan.`, "success");
          closeModal();
          await renderContactsPage(isCustomer ? "customers" : "suppliers");
        } catch (err) {
          toast(err.message, "error");
          setButtonLoading(btn, false);
        }
      };
    };
  });
}

/* ---------- 7. KAS & BANK ---------- */
async function renderCashPage(reqId = state.navRequestId) {
  const rows = await api("/cash");
  if (reqId !== state.navRequestId) return;
  let typeFilter = "all";
  let search = "";

  const totalIn = rows.filter(x => x.type === "masuk").reduce((s, x) => s + (Number(x.amount) || 0), 0);
  const totalOut = rows.filter(x => x.type === "keluar").reduce((s, x) => s + (Number(x.amount) || 0), 0);
  const netCash = totalIn - totalOut;

  const html =
    pageHead("Kas & Bank", "Catat penerimaan dan pengeluaran kas operasional di luar penjualan/pembelian.") +
    `<div class="kpi-grid">
      ${kpiCard("Total Kas Masuk", money(totalIn), "Penerimaan kas non-penjualan", ICONS.arrowDown)}
      ${kpiCard("Total Kas Keluar", money(totalOut), "Pengeluaran operasional", ICONS.arrowUp, "danger")}
      ${kpiCard("Selisih Kas Operasional", money(netCash), "Kas masuk dikurangi kas keluar", ICONS.cash, netCash < 0 ? "warning" : "")}
      ${kpiCard("Jumlah Catatan", String(rows.length), "Total transaksi kas tercatat", ICONS.history, "info")}
    </div>
    <div class="split-2 section">
      <div class="card">
        <h2 class="section-title" style="margin-bottom:14px">Catat Transaksi Kas</h2>
        <form id="cashForm">
          <div class="field">
            <label for="cashType">Jenis Transaksi</label>
            <select id="cashType" name="type">
              <option value="masuk">Kas Masuk</option>
              <option value="keluar">Kas Keluar</option>
            </select>
          </div>
          <div class="field">
            <label for="cashCategory">Kategori *</label>
            <input id="cashCategory" name="category" list="cashCategories" required placeholder="Contoh: Listrik & Air, Modal, Transportasi">
            <datalist id="cashCategories">
              <option value="Operasional">
              <option value="Listrik & Air">
              <option value="Transportasi">
              <option value="Gaji Karyawan">
              <option value="Pendapatan Lain">
              <option value="Modal Tambahan">
            </datalist>
          </div>
          <div class="field">
            <label for="cashAmount">Nominal (Rp) *</label>
            <input id="cashAmount" name="amount" type="text" inputmode="numeric" class="money-input" data-money-input data-money-allow-empty="true" required placeholder="0">
          </div>
          <div class="field">
            <label for="cashDesc">Keterangan</label>
            <textarea id="cashDesc" name="description" placeholder="Detail transaksi kas..."></textarea>
          </div>
          <button type="submit" id="cashSubmitBtn" class="btn btn-primary btn-full">${ICONS.check}<span>Simpan Transaksi Kas</span></button>
        </form>
      </div>

      <div>
        <div class="toolbar">
          <div class="chips">
            <button type="button" class="chip active" data-cash-filter="all">Semua</button>
            <button type="button" class="chip" data-cash-filter="masuk">Kas Masuk</button>
            <button type="button" class="chip" data-cash-filter="keluar">Kas Keluar</button>
          </div>
          <div class="search-input-wrap">
            ${ICONS.search}
            <input id="cashSearch" type="search" placeholder="Cari kategori atau keterangan...">
          </div>
        </div>
        <div id="cashTableWrap"></div>
      </div>
    </div>`;

  const renderTable = () => {
    const q = search.trim().toLowerCase();
    const isAdmin = state.user?.role === "admin";
    const list = rows.filter(x => {
      if (typeFilter !== "all" && x.type !== typeFilter) return false;
      if (!q) return true;
      return `${x.category} ${x.description || ""}`.toLowerCase().includes(q);
    });
    const headers = ["Tanggal", "Jenis", "Kategori", "Keterangan", { label: "Nominal", cls: "right" }];
    if (isAdmin) headers.push({ label: "Aksi", cls: "right" });

    $("#cashTableWrap").innerHTML = dataTable(
      headers,
      list.map(x => {
        const cells = [
          esc(formatDateTime(x.created_at)),
          x.type === "masuk" ? badge("Masuk", "success") : badge("Keluar", "danger"),
          `<strong>${esc(x.category)}</strong>`,
          esc(x.description || "-"),
          { cls: "right", html: `<strong style="color:${x.type === "masuk" ? "var(--success)" : "var(--danger)"}">${x.type === "masuk" ? "+" : "-"}${money(x.amount)}</strong>` }
        ];
        if (isAdmin) {
          cells.push({
            cls: "right",
            html: `<button type="button" class="btn btn-danger-outline btn-sm" data-del-cash="${x.id}" data-del-label="${esc(x.category)} (${esc(money(x.amount))})">${ICONS.trash}<span>Hapus</span></button>`
          });
        }
        return cells;
      }),
      { title: "Belum ada transaksi kas", desc: "Catat transaksi kas masuk atau kas keluar melalui form di sebelah kiri." }
    );
    $$("[data-del-cash]").forEach(btn => {
      btn.onclick = () => confirmDeleteTransaction({
        title: "Hapus Transaksi Kas?",
        message: `Transaksi kas "${btn.dataset.delLabel}" akan dihapus beserta entri jurnal terkait.`,
        endpoint: `/cash/${btn.dataset.delCash}`,
        successText: "Transaksi kas berhasil dihapus.",
        onSuccess: () => renderCashPage()
      });
    });
  };

  await commitPageDom(html, () => {
    renderTable();
    $("#cashSearch").oninput = e => { search = e.target.value; renderTable(); };
    $$("[data-cash-filter]").forEach(btn => {
      btn.onclick = () => {
        typeFilter = btn.dataset.cashFilter;
        $$("[data-cash-filter]").forEach(b => b.classList.toggle("active", b === btn));
        renderTable();
      };
    });

    $("#cashForm").onsubmit = async e => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(e.target));
      payload.amount = parseNominal(payload.amount);
      if (payload.amount <= 0) {
        toast("Nominal harus lebih dari nol.", "error");
        return;
      }
      const btn = $("#cashSubmitBtn");
      setButtonLoading(btn, true, "Menyimpan...");
      try {
        await api("/cash", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        toast("Transaksi kas berhasil disimpan.", "success");
        await renderCashPage();
      } catch (err) {
        toast(err.message, "error");
        setButtonLoading(btn, false);
      }
    };
  });
}

/* ---------- 8. LAPORAN KEUANGAN ---------- */
async function renderReportsPage(reqId = state.navRequestId) {
  const data = await api("/reports");
  if (reqId !== state.navRequestId) return;

  const html =
    pageHead(
      "Laporan Keuangan",
      "Ringkasan laba rugi sederhana berdasarkan transaksi penjualan, pembelian, dan kas.",
      `<a class="btn btn-outline" href="/api/export/sales.csv" download="wira-mart-penjualan.csv">${ICONS.download}<span>Ekspor Penjualan CSV</span></a>`
    ) +
    `<div class="card card-compact" style="margin-bottom:16px">
      <div class="toolbar" style="margin-bottom:0">
        <div class="date-range-group">
          <div class="date-field">
            <label for="repFrom">Dari</label>
            <input id="repFrom" type="date" value="${esc(data.from)}">
          </div>
          <div class="date-field">
            <label for="repTo">Sampai</label>
            <input id="repTo" type="date" value="${esc(data.to)}">
          </div>
          <button type="button" class="btn btn-primary" id="repFilterBtn">${ICONS.refresh}<span>Tampilkan</span></button>
        </div>
        <div class="chips">
          <button type="button" class="chip" data-rep-preset="today">Hari Ini</button>
          <button type="button" class="chip" data-rep-preset="month">Bulan Ini</button>
          <button type="button" class="chip" data-rep-preset="prev-month">Bulan Lalu</button>
        </div>
      </div>
    </div>
    <div id="repContent"></div>`;

  const drawReport = d => {
    $("#repContent").innerHTML = `
      <div class="kpi-grid">
        ${kpiCard("Penjualan", money(d.sales), `${d.salesCount} transaksi periode ini`, ICONS.trendUp)}
        ${kpiCard("Harga Pokok (HPP)", money(d.hpp), "Harga beli barang terjual", ICONS.products, "info")}
        ${kpiCard("Laba Kotor", money(d.grossProfit), "Penjualan dikurangi HPP", ICONS.reports)}
        ${kpiCard("Laba Bersih Sederhana", money(d.netProfit), "Laba kotor + kas masuk − beban", ICONS.cash, d.netProfit < 0 ? "danger" : "")}
      </div>

      <div class="dashboard-split section">
        <div class="card">
          <div class="section-header">
            <h2 class="section-title">Laporan Laba Rugi Sederhana</h2>
            ${badge(`${d.from} s.d. ${d.to}`, "neutral")}
          </div>
          <div class="statement-row"><span>Penjualan</span><strong>${money(d.sales)}</strong></div>
          <div class="statement-row"><span>(-) Harga Pokok Penjualan (HPP)</span><strong style="color:var(--danger)">${money(-d.hpp)}</strong></div>
          <div class="statement-row subtotal"><span>Laba Kotor</span><strong>${money(d.grossProfit)}</strong></div>
          <div class="statement-row"><span>(+) Pendapatan Lain (Kas Masuk)</span><strong style="color:var(--success)">${money(d.otherIncome)}</strong></div>
          <div class="statement-row"><span>(-) Beban Operasional (Kas Keluar)</span><strong style="color:var(--danger)">${money(-d.expenses)}</strong></div>
          <div class="statement-row net"><span>Laba Bersih Sederhana</span><strong>${money(d.netProfit)}</strong></div>
          <p class="muted-note">Catatan: Pembelian persediaan tidak langsung menjadi beban; HPP diakui saat barang terjual.</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${kpiCard("Total Pembelian Periode", money(d.purchases), "Nilai pembelian barang masuk", ICONS.purchases, "info")}
          ${kpiCard("Nilai Persediaan Saat Ini", money(d.stock), "Saldo stok aktif × harga beli", ICONS.stock)}
        </div>
      </div>
    `;
  };

  await commitPageDom(html, () => {
    drawReport(data);

    const loadRange = async () => {
      const btn = $("#repFilterBtn");
      setButtonLoading(btn, true, "Memuat...");
      try {
        const next = await api(`/reports?from=${encodeURIComponent($("#repFrom").value)}&to=${encodeURIComponent($("#repTo").value)}`);
        drawReport(next);
      } catch (err) {
        toast(err.message, "error");
      } finally {
        setButtonLoading(btn, false);
      }
    };

    $("#repFilterBtn").onclick = loadRange;
    $$("[data-rep-preset]").forEach(btn => {
      btn.onclick = () => {
        const now = new Date();
        let from, to;
        if (btn.dataset.repPreset === "today") {
          from = to = now.toISOString().slice(0, 10);
        } else if (btn.dataset.repPreset === "month") {
          from = now.toISOString().slice(0, 8) + "01";
          to = now.toISOString().slice(0, 10);
        } else {
          const prevStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
          const prevEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
          from = prevStart.toISOString().slice(0, 10);
          to = prevEnd.toISOString().slice(0, 10);
        }
        $("#repFrom").value = from;
        $("#repTo").value = to;
        loadRange();
      };
    });
  });
}

/* ---------- 9. JURNAL AKUNTANSI ---------- */
async function renderJournalPage(reqId = state.navRequestId) {
  const [entries, balances] = await Promise.all([api("/reports/journal"), api("/reports/balance")]);
  if (reqId !== state.navRequestId) return;
  let search = "";
  let accountFilter = "Semua";

  const totalDebit = balances.reduce((s, x) => s + (Number(x.debit) || 0), 0);
  const totalCredit = balances.reduce((s, x) => s + (Number(x.credit) || 0), 0);
  const isBalanced = totalDebit === totalCredit;
  const accounts = ["Semua", ...balances.map(b => b.account)];

  const html =
    pageHead(
      "Jurnal Akuntansi",
      "Pencatatan debit dan kredit otomatis dari transaksi penjualan, pembelian, dan kas.",
      isBalanced ? badge("Jurnal Seimbang (Debit = Kredit)", "success", ICONS.check) : badge("Periksa Selisih", "warning", ICONS.alert)
    ) +
    `<div class="kpi-grid kpi-grid-2" style="margin-bottom:18px">
      ${kpiCard("Total Debit Akun", money(totalDebit), `${balances.length} akun tercatat`, ICONS.journal)}
      ${kpiCard("Total Kredit Akun", money(totalCredit), isBalanced ? "Saldo seimbang" : `Selisih ${money(Math.abs(totalDebit - totalCredit))}`, ICONS.journal, isBalanced ? "" : "warning")}
    </div>
    <div class="section">
      <div class="section-header">
        <h2 class="section-title">Ringkasan Saldo Akun</h2>
      </div>
      <div class="table-card">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Akun</th>
                <th class="right">Total Debit</th>
                <th class="right">Total Kredit</th>
                <th class="right">Selisih (D − K)</th>
              </tr>
            </thead>
            <tbody>
              ${balances.length
                ? balances.map(b => {
                    const diff = (Number(b.debit) || 0) - (Number(b.credit) || 0);
                    return `
                      <tr>
                        <td><strong>${esc(b.account)}</strong></td>
                        <td class="right">${money(b.debit)}</td>
                        <td class="right">${money(b.credit)}</td>
                        <td class="right"><strong>${money(diff)}</strong></td>
                      </tr>
                    `;
                  }).join("") + `
                    <tr class="table-footer-row">
                      <td>Total Keseluruhan</td>
                      <td class="right">${money(totalDebit)}</td>
                      <td class="right">${money(totalCredit)}</td>
                      <td class="right">${money(totalDebit - totalCredit)}</td>
                    </tr>
                  `
                : `<tr><td colspan="4">${emptyState(ICONS.journal, "Belum ada saldo akun", "Saldo akun akan terbentuk setelah ada jurnal transaksi.")}</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <h2 class="section-title">Entri Jurnal Terbaru</h2>
        <span class="section-sub">Maks. 500 entri terakhir</span>
      </div>
      <div class="toolbar">
        <div class="search-input-wrap">
          ${ICONS.search}
          <input id="journalSearch" type="search" placeholder="Cari referensi, keterangan, atau akun...">
        </div>
        <select id="journalAccountFilter" class="filter-select">
          ${accounts.map(a => `<option value="${esc(a)}">${esc(a === "Semua" ? "Semua Akun" : a)}</option>`).join("")}
        </select>
      </div>
      <div id="journalTableWrap"></div>
    </div>`;

  const renderEntries = () => {
    const q = search.trim().toLowerCase();
    const list = entries.filter(x => {
      if (accountFilter !== "Semua" && x.account !== accountFilter) return false;
      if (!q) return true;
      return `${x.ref} ${x.description} ${x.account}`.toLowerCase().includes(q);
    });
    $("#journalTableWrap").innerHTML = dataTable(
      ["Tanggal", "Referensi", "Keterangan", "Akun", { label: "Debit", cls: "right" }, { label: "Kredit", cls: "right" }],
      list.map(x => [
        esc(formatDateTime(x.created_at)),
        `<strong>${esc(x.ref)}</strong>`,
        esc(x.description),
        badge(x.account, "neutral"),
        { cls: "right", html: x.debit > 0 ? `<strong>${money(x.debit)}</strong>` : `<span style="color:var(--text-secondary)">-</span>` },
        { cls: "right", html: x.credit > 0 ? `<strong>${money(x.credit)}</strong>` : `<span style="color:var(--text-secondary)">-</span>` }
      ]),
      { title: "Belum ada entri jurnal", desc: "Jurnal akan dibuat otomatis saat terjadi penjualan, pembelian, atau kas." }
    );
  };

  await commitPageDom(html, () => {
    renderEntries();
    $("#journalSearch").oninput = e => { search = e.target.value; renderEntries(); };
    $("#journalAccountFilter").onchange = e => { accountFilter = e.target.value; renderEntries(); };
  });
}

/* ---------- Event Wiring & Boot ---------- */
$("#togglePasswordBtn").onclick = () => {
  const input = $("#loginPassword");
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  $("#togglePasswordBtn").innerHTML = show ? ICONS.eyeOff : ICONS.eye;
  $("#togglePasswordBtn").setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
};

$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const errBox = $("#loginError");
  const btn = $("#loginSubmitBtn");
  errBox.classList.add("hidden");
  errBox.textContent = "";
  setButtonLoading(btn, true, "Memeriksa...");
  try {
    const f = new FormData(e.target);
    const data = await api("/login", {
      method: "POST",
      body: JSON.stringify({ username: f.get("username"), password: f.get("password") })
    });
    state.user = data.user;
    showApp();
  } catch (err) {
    errBox.textContent = err.message;
    errBox.classList.remove("hidden");
  } finally {
    setButtonLoading(btn, false);
  }
});

async function handleLogout() {
  if (state.pos.cart.length) {
    const ok = await confirmDialog({
      title: "Keluar dari Aplikasi?",
      message: "Masih ada item di keranjang POS yang belum dibayar. Keluar sekarang akan mengosongkan keranjang.",
      confirmText: "Keluar",
      danger: true
    });
    if (!ok) return;
  }
  try {
    await api("/logout", { method: "POST" });
  } catch {}
  state.user = null;
  state.renderedPage = null;
  state.pos.cart = [];
  cleanupPageTransitionState();
  $("#page").innerHTML = "";
  $("#userDropdown").classList.remove("is-open");
  $("#userDropdown").setAttribute("aria-hidden", "true");
  $("#userMenuBtn").setAttribute("aria-expanded", "false");
  showLogin();
}

$("#logoutBtn").onclick = handleLogout;
$("#dropLogoutBtn").onclick = handleLogout;

$("#menuToggle").onclick = toggleSidebar;
$("#topbarLogoBtn").onclick = () => {
  closeMobileDrawer();
  loadPage("dashboard");
};
$("#sidebarBackdrop").onclick = closeMobileSidebar;

$("#nav").addEventListener("click", e => {
  const btn = e.target.closest("[data-page]");
  if (!btn) return;
  closeMobileSidebar();
  loadPage(btn.dataset.page);
});

$("#mobileBottomBar").addEventListener("click", e => {
  const menuBtn = e.target.closest("#mobileMenuToggleBtn");
  if (menuBtn) {
    setMobileDrawerOpen(!state.mobileNav.open);
    return;
  }
  const pageBtn = e.target.closest("[data-mnav-page]");
  if (pageBtn) {
    closeMobileDrawer();
    loadPage(pageBtn.dataset.mnavPage);
  }
});

$("#mobileMenuBackdrop").onclick = () => closeMobileDrawer();
$("#mobileDrawerCloseBtn").onclick = () => closeMobileDrawer();

$("#mobileDrawerList").addEventListener("click", e => {
  const logoutBtn = e.target.closest("#mobileDrawerLogoutBtn");
  if (logoutBtn) {
    closeMobileDrawer();
    handleLogout();
    return;
  }
  const pageBtn = e.target.closest("[data-mdrawer-page]");
  if (pageBtn) {
    const targetPage = pageBtn.dataset.mdrawerPage;
    closeMobileDrawer();
    loadPage(targetPage);
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (state.mobileNav.open) closeMobileDrawer();
    const dd = $("#userDropdown");
    if (dd?.classList.contains("is-open")) {
      dd.classList.remove("is-open");
      dd.setAttribute("aria-hidden", "true");
      $("#userMenuBtn").setAttribute("aria-expanded", "false");
    }
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && state.mobileNav.open) closeMobileDrawer();
  updateSidebarIndicator({ immediate: true });
  updateMobileNavIndicator({ immediate: true });
});

$("#sidebar")?.addEventListener("transitionend", e => {
  if (e.target === $("#sidebar") && e.propertyName === "width") {
    updateSidebarIndicator({ immediate: true });
  }
});

$("#userMenuBtn").onclick = e => {
  e.stopPropagation();
  const dd = $("#userDropdown");
  const open = dd.classList.toggle("is-open");
  dd.setAttribute("aria-hidden", String(!open));
  $("#userMenuBtn").setAttribute("aria-expanded", String(open));
};

document.addEventListener("click", e => {
  if (!e.target.closest(".user-menu-wrap")) {
    const dd = $("#userDropdown");
    if (dd) {
      dd.classList.remove("is-open");
      dd.setAttribute("aria-hidden", "true");
    }
    $("#userMenuBtn").setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("input", e => {
  const input = e.target.closest("[data-money-input]");
  if (input) formatMoneyInputElement(input);
}, true);

document.addEventListener("focus", e => {
  const input = e.target.closest("[data-money-input]");
  if (input && input.value === "0") {
    requestAnimationFrame(() => input.select());
  }
}, true);

document.addEventListener("blur", e => {
  const input = e.target.closest("[data-money-input]");
  if (input && input.dataset.moneyAllowEmpty !== "true" && !input.value.trim()) {
    input.value = "0";
  }
}, true);

window.addEventListener("online", () => setSystemStatus(true));
window.addEventListener("offline", () => setSystemStatus(false));

(async function boot() {
  try {
    const d = await api("/me");
    if (d.user) {
      state.user = d.user;
      showApp();
    } else {
      showLogin();
    }
  } catch (err) {
    console.error(err);
    showLogin();
  }
})();
