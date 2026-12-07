<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <meta name="theme-color" content="#059669" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="Hafidz Play" />
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png" />
  <link rel="icon" type="image/png" sizes="512x512" href="icon-512.png" />
  <link rel="apple-touch-icon" href="icon-192.png" />
  <title>Hafidz Play — Susun Urutan Kata Ayat</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Amiri, Nunito, Plus Jakarta Sans & Scheherazade New -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Nunito:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Scheherazade+New:wght@500;700&display=swap" rel="stylesheet">
  <!-- FontAwesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />

  <style>
    @font-face {
      font-family: 'LPMQIsepMisbah';
      src:
        url('https://cdn.jsdelivr.net/gh/lpmq-kemenag/lpmq-isep-misbah@master/LPMQIsepMisbah.woff2') format('woff2'),
        url('https://cdn.jsdelivr.net/gh/lpmq-kemenag/lpmq-isep-misbah@master/LPMQIsepMisbah.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    :root {
      --bg-cream: #FFFDF6;
    }

    body {
      font-family: 'Nunito', 'Plus Jakarta Sans', sans-serif;
      background-color: var(--bg-cream);
      background-image: radial-gradient(#10b98118 1.5px, transparent 1.5px), radial-gradient(#f59e0b18 1.5px, var(--bg-cream) 1.5px);
      background-size: 36px 36px;
      background-position: 0 0, 18px 18px;
      color: #1E293B;
      overflow-x: hidden;
      user-select: none;
    }

    .font-arabic {
      font-family: 'LPMQIsepMisbah', 'Scheherazade New', 'Amiri', serif;
      line-height: 2.2;
      font-feature-settings: "kern" 1, "liga" 1, "calt" 1;
    }

    .font-arabic-title {
      font-family: 'LPMQIsepMisbah', 'Scheherazade New', 'Amiri', serif;
      line-height: 1.65;
      font-feature-settings: "kern" 1, "liga" 1, "calt" 1;
    }

    .iqra-arabic-glyph {
      font-family: 'Amiri', 'Scheherazade New', serif;
      direction: rtl;
      unicode-bidi: isolate;
      line-height: 1.85;
    }

    .btn-3d-green {
      background: linear-gradient(180deg, #10B981 0%, #059669 100%);
      box-shadow: 0 4px 0 #047857, 0 8px 14px rgba(16, 185, 129, 0.22);
      transition: all 0.12s ease;
    }
    .btn-3d-green:active:not(:disabled) {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #047857;
    }

    .btn-3d-gold {
      background: linear-gradient(180deg, #FCD34D 0%, #F59E0B 100%);
      box-shadow: 0 4px 0 #B45309, 0 8px 14px rgba(245, 158, 11, 0.22);
      transition: all 0.12s ease;
    }
    .btn-3d-gold:active:not(:disabled) {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #B45309;
    }

    .btn-3d-white {
      background: #FFFFFF;
      border: 2px solid #E2E8F0;
      box-shadow: 0 4px 0 #CBD5E1;
      transition: all 0.12s ease;
    }
    .btn-3d-white:hover:not(:disabled) {
      border-color: #10B981;
      background: #F0FDF4;
    }
    .btn-3d-white:active:not(:disabled) {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #CBD5E1;
    }

    .surah-card {
      background: #FFFFFF;
      border: 2px solid #D1FAE5;
      box-shadow: 0 5px 0 #A7F3D0;
      transition: all 0.15s ease;
    }
    .surah-card:hover {
      transform: translateY(-2px);
      border-color: #10B981;
      box-shadow: 0 7px 0 #6EE7B7;
    }
    .surah-card:active {
      transform: translateY(3px);
      box-shadow: 0 2px 0 #6EE7B7;
    }

    .word-choice-btn {
      background: #FFFFFF;
      border: 2px solid #CBD5E1;
      box-shadow: 0 4px 0 #94A3B8;
      transition: all 0.12s ease;
    }
    .word-choice-btn:hover:not(:disabled) {
      border-color: #F59E0B;
      background: #FFFBEB;
      transform: translateY(-2px);
    }
    .word-choice-btn:active:not(:disabled) {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #94A3B8;
    }
    .word-choice-btn.used-word {
      opacity: 0.25;
      pointer-events: none;
      transform: scale(0.94);
      background: #F1F5F9;
    }

    .picked-word-chip {
      background: #ECFDF5;
      border: 2px solid #34D399;
      box-shadow: 0 3px 0 #10B981;
      transition: all 0.12s ease;
    }
    .picked-word-chip:hover {
      background: #FEF2F2;
      border-color: #F87171;
      box-shadow: 0 3px 0 #EF4444;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
    .animate-shake {
      animation: shake 0.32s ease-in-out;
    }

    @keyframes popIn {
      0% { transform: scale(0.88); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-pop {
      animation: popIn 0.22s ease-out forwards;
    }

    .star-progress-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      line-height: 1;
      flex-shrink: 0;
    }
    .star-progress-wrap .star-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #CBD5E1;
      font-size: 14px;
    }
    .star-progress-wrap .star-fg-mask {
      position: absolute;
      top: 0;
      left: 0;
      height: 16px;
      overflow: hidden;
      transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
      animation: starMaskGrow 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .star-progress-wrap .star-fg {
      position: absolute;
      top: 0;
      left: 0;
      width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #F59E0B;
      font-size: 14px;
    }
    .star-progress-wrap.star-lg {
      width: 64px;
      height: 64px;
    }
    .star-progress-wrap.star-lg .star-bg,
    .star-progress-wrap.star-lg .star-fg {
      width: 64px;
      height: 64px;
      font-size: 56px;
    }
    .star-progress-wrap.star-lg .star-fg-mask {
      height: 64px;
    }
    @keyframes starMaskGrow {
      from { max-width: 0%; }
      to { max-width: 100%; }
    }
    @keyframes starPulseSoft {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.14); }
    }
    .star-partial-anim {
      animation: starPulseSoft 2s ease-in-out infinite;
    }
    .star-full-glow {
      color: #FBBF24 !important;
      filter: drop-shadow(0 2px 5px rgba(245, 158, 11, 0.45));
    }

    .capsule-tube {
      position: absolute;
      top: 0;
      right: 0;
      width: 44px;
      height: 44px;
      border-radius: 9999px;
      overflow: hidden;
      background: #ECFDF5;
      border: 2px solid #A7F3D0;
      transition: height 0.34s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.22s ease;
    }
    .capsule-tube[data-open="false"]:hover {
      background: #D1FAE5;
    }
    .capsule-tube[data-open="true"] {
      height: 228px;
      background: #FFF1F2;
      border-color: #6EE7B7;
      box-shadow: 0 10px 24px -6px rgba(15, 23, 42, 0.12);
    }
    .capsule-tube[data-installed="true"][data-open="true"] {
      height: 182px;
    }

    .capsule-head {
      width: 100%;
      height: 40px;
      border-radius: 9999px;
      position: relative;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #047857;
      background: transparent;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .capsule-tube[data-open="true"] .capsule-head {
      background: #D1FAE5;
      color: #065F46;
      border-bottom: 1.5px solid #6EE7B7;
    }
    .capsule-head i {
      transition: transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .capsule-tube[data-open="true"] .capsule-head i {
      transform: rotate(90deg);
    }

    .capsule-step {
      width: 100%;
      height: 66px;
      margin-top: -20px;
      padding-top: 20px;
      border-radius: 0 0 9999px 9999px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.15s ease, color 0.15s ease;
    }
    .capsule-step-1 {
      z-index: 40;
      background: #ECFDF5;
      color: #059669;
      border-bottom: 1.5px solid #A7F3D0;
    }
    .capsule-step-1:hover {
      background: #D1FAE5;
    }
    .capsule-step-2 {
      z-index: 30;
      background: #F0FDF4;
      color: #047857;
      border-bottom: 1.5px solid #A7F3D0;
    }
    .capsule-step-2:hover {
      background: #DCFCE7;
    }
    .capsule-step-3 {
      z-index: 20;
      background: #ECFDF5;
      color: #059669;
      border-bottom: 1.5px solid #FECDD3;
    }
    .capsule-step-3:hover {
      background: #D1FAE5;
    }
    .capsule-step-4 {
      z-index: 10;
      background: #FFF1F2;
      color: #E11D48;
    }
    .capsule-step-4:hover {
      background: #FFE4E6;
    }

    .capsule-label-pill {
      opacity: 0;
      transform: translateX(10px) scale(0.94);
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .capsule-open .capsule-label-pill {
      opacity: 1;
      transform: translateX(0) scale(1);
      pointer-events: auto;
    }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- HEADER -->
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-emerald-100 px-3 sm:px-4 py-3">
    <div class="max-w-5xl mx-auto flex items-center justify-between gap-2">
      <button id="brandHomeBtn" type="button" class="flex items-center gap-2 text-left focus:outline-none group min-w-0">
        <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white border-2 border-emerald-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition p-1.5 shrink-0">
          <svg viewBox="0 0 120 90" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo Hafidz Play">
            <path d="M12 55 Q38 56 60 71 M108 55 Q82 56 60 71" stroke="#065F46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18 23 L14 23 L4 62 Q34 64 54 77 Q60 83 66 77 Q86 64 116 62 L106 23 L102 23" stroke="#065F46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M60 65 L60 27 Q44 15 25 14 L15 48 Q38 50 60 65 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M60 65 L60 27 Q76 15 95 14 L105 48 Q82 50 60 65 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="font-black text-sm sm:text-lg tracking-tight text-emerald-950 truncate">HAFIDZ PLAY</span>
      </button>

      <div class="flex items-center gap-2 shrink-0">
        <button id="supportHeaderBtn" type="button" title="Support Developer" class="h-11 px-3.5 rounded-full bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 text-sky-700 text-xs font-extrabold flex items-center justify-center gap-1.5 transition">
          <i class="fa-solid fa-gift text-sky-500 text-sm"></i>
          <span class="hidden sm:inline">Support</span>
        </button>

        <div class="h-11 flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200 px-3.5 rounded-full" title="Total Bintang">
          <i class="fa-solid fa-star text-amber-400 text-sm"></i>
          <span id="headerStars" class="font-black text-amber-800 text-sm">0</span>
        </div>

        <div id="headerMenuWrap" class="relative w-11 h-11 shrink-0">
          <div id="capsuleLabels" class="absolute top-[42px] right-[52px] flex flex-col pointer-events-none select-none">
            <div id="installLabelRow" class="h-[46px] flex items-center justify-end">
              <button type="button" data-capsule-proxy="installAppBtn" style="transition-delay: 25ms" class="capsule-label-pill whitespace-nowrap px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-emerald-200 shadow-sm text-[11px] font-extrabold text-emerald-900 hover:bg-emerald-50">
                Instal di HP
              </button>
            </div>
            <div class="h-[46px] flex items-center justify-end">
              <button type="button" id="soundLabelPill" data-capsule-proxy="soundBtn" style="transition-delay: 60ms" class="capsule-label-pill whitespace-nowrap px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-emerald-200 shadow-sm text-[11px] font-extrabold text-emerald-900 hover:bg-emerald-50">
                Suara: Aktif
              </button>
            </div>
            <div class="h-[46px] flex items-center justify-end">
              <button type="button" id="offlineLabelPill" data-capsule-proxy="offlineReadyBadge" style="transition-delay: 95ms" class="capsule-label-pill whitespace-nowrap px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-emerald-200 shadow-sm text-[11px] font-extrabold text-emerald-800 hover:bg-emerald-50">
                Menyiapkan Offline...
              </button>
            </div>
            <div class="h-[46px] flex items-center justify-end">
              <button type="button" data-capsule-proxy="openResetBtn" style="transition-delay: 130ms" class="capsule-label-pill whitespace-nowrap px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-rose-200 shadow-sm text-[11px] font-extrabold text-rose-600 hover:bg-rose-50">
                Reset Progres
              </button>
            </div>
          </div>

          <div id="capsuleTube" class="capsule-tube" data-open="false" data-installed="false">
            <button id="capsuleToggleBtn" type="button" aria-label="Menu Pengaturan" aria-expanded="false" class="capsule-head focus:outline-none">
              <i id="capsuleToggleIcon" class="fa-solid fa-sliders text-base"></i>
            </button>

            <button id="installAppBtn" type="button" title="Instal di HP" class="capsule-step capsule-step-1 focus:outline-none">
              <i class="fa-solid fa-mobile-screen-button text-base"></i>
            </button>

            <button id="soundBtn" type="button" title="Suara Efek" class="capsule-step capsule-step-2 focus:outline-none">
              <i id="soundIcon" class="fa-solid fa-volume-high text-base"></i>
            </button>

            <button id="offlineReadyBadge" type="button" title="Status Offline" class="capsule-step capsule-step-3 focus:outline-none">
              <i id="offlineIcon" class="fa-solid fa-cloud-arrow-down text-base text-emerald-600"></i>
            </button>

            <button id="openResetBtn" type="button" title="Reset Progres" class="capsule-step capsule-step-4 focus:outline-none">
              <i class="fa-solid fa-rotate-left text-base"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- MAIN CONTENT -->
  <main class="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-4 py-5 sm:py-6">

    <!-- ==================== VIEW 1: BERANDA & DAFTAR 114 SURAH ==================== -->
    <section id="homeView" class="space-y-4 sm:space-y-5 animate-pop">
      <!-- Banner Iqra & Tajwid -->
      <div class="bg-gradient-to-r from-amber-50 via-white to-emerald-50/70 rounded-3xl p-4 sm:p-5 border-2 border-amber-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div class="flex items-start sm:items-center gap-3.5 min-w-0">
          <div class="w-12 h-12 rounded-2xl bg-emerald-900 text-amber-300 border-2 border-amber-400 shadow-2xs flex items-center justify-center iqra-arabic-glyph text-2xl font-bold shrink-0">
            اقرأ
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-md bg-amber-200/80 text-amber-950 text-[10px] font-black uppercase tracking-wide">
                Iqra &amp; Tajwid
              </span>
            </div>
            <h2 class="text-sm sm:text-base font-black text-slate-800 mt-0.5">
              Belum Lancar Baca Al-Qur'an? Belajar Huruf Hijaiyah &amp; Tajwid Dulu!
            </h2>
            <p class="text-xs font-semibold text-slate-500 mt-0.5">
              Pelajari makhraj, bentuk sambung huruf, harakat, kaidah tajwid, tahapan baca Qur'an, serta kuis latihan.
            </p>
          </div>
        </div>

        <button id="openIqraAppBtn" type="button" class="btn-3d-gold text-amber-950 font-black text-xs sm:text-sm px-4 py-3 rounded-2xl inline-flex items-center justify-center gap-2 shrink-0">
          <i class="fa-solid fa-book-quran"></i>
          <span>Buka Iqra &amp; Tajwid</span>
        </button>
      </div>

      <!-- Hero Banner -->
      <div class="rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 p-5 sm:p-7 text-white shadow-md border-b-4 border-emerald-800">
        <h1 class="text-xl sm:text-2xl md:text-3xl font-black leading-snug">
          Latih Hafalan dengan Memilih Urutan Kata demi Kata!
        </h1>
        <p class="text-xs sm:text-sm font-semibold text-emerald-50 mt-1.5 leading-relaxed">
          Pilih surah dari 114 Surah Al-Qur'an, susun potongan katanya dengan tepat, dan raih bintang di setiap surah.
        </p>
      </div>

      <!-- Pilihan Mode Hafalan -->
      <div class="bg-white rounded-3xl p-4 border-2 border-emerald-100 shadow-sm space-y-2.5">
        <div class="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
          <i class="fa-solid fa-gamepad text-emerald-600"></i> Pilih Mode Hafalan:
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button id="modeStepBtn" type="button" class="px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-extrabold transition bg-amber-400 text-amber-950 border-2 border-amber-500 shadow-sm">
            <div class="flex items-center justify-between gap-2">
              <span>1. Tebak Kata Berikutnya</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-white/60 font-black">1 Halaman</span>
            </div>
            <p class="text-[11px] font-bold opacity-80 mt-0.5">Langsung tampil 1 lembar mushaf utuh dari awal hingga akhir.</p>
          </button>

          <button id="modeFullBtn" type="button" class="px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-extrabold transition bg-slate-50 text-slate-600 border-2 border-slate-200 hover:border-emerald-400 hover:text-emerald-800">
            <div class="flex items-center justify-between gap-2">
              <span>2. Susun Semua Kata Se-Ayat</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black">Per Ayat</span>
            </div>
            <p class="text-[11px] font-bold opacity-80 mt-0.5">Susun seluruh kata acak satu per satu di tiap ayat.</p>
          </button>
        </div>
      </div>

      <!-- Search & Filter -->
      <div class="bg-white rounded-3xl p-3.5 sm:p-4 border-2 border-emerald-100 shadow-sm space-y-2.5">
        <div class="relative w-full">
          <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs sm:text-sm"></i>
          <input id="searchSurahInput" type="text" placeholder="Cari dari 114 surah (misal: Al-Fatihah, Yasin, Al-Mulk, 18)..." class="w-full h-10 sm:h-11 pl-10 pr-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition" />
        </div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5">
          <div class="relative w-full sm:flex-1 min-w-0">
            <i class="fa-solid fa-filter absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-600 text-xs pointer-events-none"></i>
            <select id="filterSurahSelect" aria-label="Filter Surah" class="w-full h-10 appearance-none pl-9 pr-8 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm font-extrabold text-emerald-900 focus:outline-none focus:border-emerald-500 cursor-pointer truncate">
              <optgroup label="Status Hafalan & Kategori">
                <option id="optAllSurah" value="all">Semua Surah (114)</option>
                <option id="optInProgress" value="in_progress">Sedang Dihafal (0)</option>
                <option id="optCompleted" value="completed">Sudah Selesai ★ (0)</option>
                <option id="optUncompleted" value="uncompleted">Belum Selesai (114)</option>
                <option value="short">Surah Pendek (≤ 15 Ayat)</option>
                <option value="makkiyah">Surah Makkiyah</option>
                <option value="madaniyah">Surah Madaniyah</option>
              </optgroup>
              <optgroup label="Filter Per Juz (Lengkap Juz 1 – 30)">
                <option value="juz-1">Juz 1 — Alif Lam Mim</option>
                <option value="juz-2">Juz 2 — Sayaqul</option>
                <option value="juz-3">Juz 3 — Tilkar Rusul</option>
                <option value="juz-4">Juz 4 — Lan Tanalul Birra</option>
                <option value="juz-5">Juz 5 — Wal Muhsanat</option>
                <option value="juz-6">Juz 6 — La Yuhibbullah</option>
                <option value="juz-7">Juz 7 — Wa Idza Sami'u</option>
                <option value="juz-8">Juz 8 — Wa Lau Annana</option>
                <option value="juz-9">Juz 9 — Qalal Mala'u</option>
                <option value="juz-10">Juz 10 — Wa'lamu</option>
                <option value="juz-11">Juz 11 — Ya'tadzirun</option>
                <option value="juz-12">Juz 12 — Wa Ma Min Dabbah</option>
                <option value="juz-13">Juz 13 — Wa Ma Ubarri'u</option>
                <option value="juz-14">Juz 14 — Rubama</option>
                <option value="juz-15">Juz 15 — Subhanalladzi</option>
                <option value="juz-16">Juz 16 — Qala Alam</option>
                <option value="juz-17">Juz 17 — Iqtaraba Linnas</option>
                <option value="juz-18">Juz 18 — Qad Aflaha</option>
                <option value="juz-19">Juz 19 — Wa Qalalladzina</option>
                <option value="juz-20">Juz 20 — Amman Khalaqa</option>
                <option value="juz-21">Juz 21 — Utlu Ma Uhiya</option>
                <option value="juz-22">Juz 22 — Wa Man Yaqnut</option>
                <option value="juz-23">Juz 23 — Wa Maliya</option>
                <option value="juz-24">Juz 24 — Faman Azhlamu</option>
                <option value="juz-25">Juz 25 — Ilaihi Yuraddu</option>
                <option value="juz-26">Juz 26 — Ha Mim</option>
                <option value="juz-27">Juz 27 — Qala Fama Khatbukum</option>
                <option value="juz-28">Juz 28 — Qad Sami'allahu</option>
                <option value="juz-29">Juz 29 — Tabarakalladzi (Tabarak)</option>
                <option value="juz-30">Juz 30 — 'Amma (Juz 'Amma)</option>
              </optgroup>
            </select>
            <i class="fa-solid fa-chevron-down absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-700 text-[11px] pointer-events-none"></i>
          </div>

          <div class="flex flex-nowrap items-center gap-2 w-full sm:w-auto shrink-0">
            <span id="completedSurahCounter" class="h-10 flex-1 sm:flex-none px-3 sm:px-3.5 rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-800 inline-flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-extrabold whitespace-nowrap truncate min-w-0">
              <i class="fa-solid fa-star text-amber-400 text-xs shrink-0"></i>
              <span class="truncate">0/114 Selesai • Mode 1</span>
            </span>

            <button id="inProgressQuickBtn" type="button" class="h-10 flex-1 sm:flex-none px-3 sm:px-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 transition inline-flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-extrabold whitespace-nowrap min-w-0" title="Tampilkan surah yang sedang dihafal">
              <span class="relative flex h-2 w-2 shrink-0">
                <span id="inProgressPing" class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 hidden"></span>
                <span id="inProgressDot" class="relative inline-flex rounded-full h-2 w-2 bg-slate-300"></span>
              </span>
              <span id="inProgressQuickLabel" class="truncate">0 Sedang Dihafal</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 114 Surah Grid -->
      <div id="surahGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"></div>
    </section>

    <!-- ==================== VIEW 2: LOADING ==================== -->
    <section id="loadingView" class="hidden py-20 text-center space-y-4 animate-pop">
      <div class="w-20 h-20 mx-auto rounded-3xl bg-white border-2 border-emerald-200 shadow-md flex items-center justify-center p-3 animate-bounce">
        <svg viewBox="0 0 120 90" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 55 Q38 56 60 71 M108 55 Q82 56 60 71" stroke="#065F46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18 23 L14 23 L4 62 Q34 64 54 77 Q60 83 66 77 Q86 64 116 62 L106 23 L102 23" stroke="#065F46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M60 65 L60 27 Q44 15 25 14 L15 48 Q38 50 60 65 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M60 65 L60 27 Q76 15 95 14 L105 48 Q82 50 60 65 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h2 id="loadingText" class="text-lg font-black text-slate-800">Memuat Ayat Surah...</h2>
      <p class="text-xs font-semibold text-slate-500">Menyiapkan potongan per kata untuk disusun.</p>
    </section>

    <!-- ==================== VIEW 3: GAMEPLAY SUSUN PER KATA ==================== -->
    <section id="gameView" class="hidden max-w-2xl mx-auto space-y-4 animate-pop">
      <div class="bg-white rounded-3xl p-3 sm:p-3.5 border-2 border-emerald-100 shadow-sm flex items-center justify-between gap-2">
        <button id="backToMenuBtn" type="button" class="btn-3d-white px-3 py-2 rounded-2xl text-xs font-extrabold text-slate-700 flex items-center gap-1.5 shrink-0">
          <i class="fa-solid fa-arrow-left"></i>
          <span class="hidden sm:inline">Daftar Surah</span>
          <span class="sm:hidden">Surah</span>
        </button>

        <div class="text-center min-w-0 flex-1 px-1">
          <div id="gameSurahTitle" class="font-black text-sm sm:text-base text-emerald-800 truncate">QS. An-Nas</div>
          <div id="gameProgressLabel" class="text-[11px] font-bold text-slate-500 truncate">Ayat 1 dari 6</div>
        </div>

        <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div class="bg-rose-50 border border-rose-200 text-rose-600 px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1" title="Kesempatan Hati">
            <i class="fa-solid fa-heart"></i> <span id="mistakesLeft">5</span>
          </div>
          <div class="bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1.5" title="Progres Ayat pada Surah Ini">
            <span id="gameBadgeStarWrap" dir="ltr" class="star-progress-wrap">
              <i class="fa-solid fa-star star-bg"></i>
              <span id="gameBadgeStarMask" class="star-fg-mask" style="width: 0%;">
                <i id="gameBadgeStarFg" class="fa-solid fa-star star-fg"></i>
              </span>
            </span>
            <span id="scoreDisplay">0/0</span>
          </div>
        </div>
      </div>

      <div class="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5">
        <div id="ayahProgressBar" class="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-300" style="width: 10%"></div>
      </div>

      <div id="mushafBoard" class="bg-white rounded-3xl border-2 border-emerald-200 shadow-md overflow-hidden">
        <div class="bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600 px-3.5 sm:px-4 py-3 text-white grid grid-cols-2 sm:grid-cols-[1fr_auto_1fr] items-center gap-2.5">
          <div class="order-1 justify-self-start min-w-0">
            <span id="mushafModeBadge" class="inline-flex items-center text-[11px] font-extrabold bg-white/20 border border-white/20 px-2.5 py-1 rounded-xl whitespace-nowrap">
              Susun Urutan Kata
            </span>
          </div>

          <div class="order-3 col-span-2 sm:order-2 sm:col-span-1 w-full sm:w-auto flex justify-center">
            <div class="w-full sm:w-auto sm:min-w-[190px] max-w-full bg-emerald-900/25 border border-emerald-200/35 rounded-2xl px-4 py-1 text-center shadow-inner">
              <span id="mushafArabicHeader" dir="rtl" class="font-arabic-title text-xl sm:text-2xl font-bold tracking-wide block break-words">
                سُورَةُ النَّاسِ
              </span>
            </div>
          </div>

          <div class="order-2 justify-self-end sm:order-3">
            <button id="listenAyahBtn" type="button" class="bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-black px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs transition shrink-0">
              <i id="audioPlayIcon" class="fa-solid fa-volume-high"></i>
              <span>Audio</span>
            </button>
          </div>
        </div>

        <div id="mushafPageBar" class="hidden bg-amber-50/90 border-b border-amber-200/80 px-4 py-1.5 flex items-center justify-between text-[11px] font-extrabold text-amber-900">
          <span id="mushafPageLabel"><i class="fa-solid fa-book-open mr-1 text-amber-600"></i> Halaman Mushaf 1 / 2</span>
          <span id="mushafPageRange" class="text-amber-700">Ayat 1–15</span>
        </div>

        <div id="basmalahBanner" class="bg-emerald-50/70 border-b border-emerald-100 py-2 px-3 text-center font-arabic-title text-xl sm:text-2xl text-emerald-900">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>

        <div id="completedVersesBox" class="hidden max-h-28 sm:max-h-36 overflow-y-auto px-4 sm:px-5 py-2.5 bg-slate-50/70 border-b border-slate-100 text-right font-arabic text-lg sm:text-xl text-slate-600 leading-loose" dir="rtl"></div>

        <div class="p-3.5 sm:p-6 space-y-3.5">
          <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
            <span id="wordStepCounter" class="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-200 truncate">
              Kata ke-1 dari 4
            </span>
            <button id="hintBtn" type="button" class="text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg font-extrabold transition shrink-0">
              <i class="fa-solid fa-lightbulb mr-1"></i> Bantuan Kata
            </button>
          </div>

          <div id="activeAyahSlots" dir="rtl" class="min-h-[110px] rounded-2xl bg-emerald-50/40 border-2 border-dashed border-emerald-300 p-3.5 sm:p-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"></div>

          <p id="translationHintBox" class="text-center text-xs sm:text-sm text-slate-500 font-semibold italic line-clamp-3"></p>
        </div>
      </div>

      <div id="wordBankCard" class="sticky bottom-2 sm:bottom-3 z-20 bg-white/95 backdrop-blur rounded-3xl p-3.5 sm:p-5 border-2 border-amber-200 shadow-lg space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <span id="bankInstruction" class="text-xs sm:text-sm font-black text-slate-700 flex items-center gap-1.5">
            <i class="fa-solid fa-hand-pointer text-amber-500"></i> Pilih urutan kata berikutnya:
          </span>
          <button id="undoWordBtn" type="button" class="hidden text-xs font-extrabold text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-xl transition shrink-0">
            <i class="fa-solid fa-rotate-left mr-1"></i> Hapus
          </button>
        </div>

        <div id="wordChoicesContainer" dir="rtl" class="max-h-[30vh] sm:max-h-[38vh] overflow-y-auto flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-1.5 px-0.5"></div>

        <div id="fullModeActions" class="hidden pt-2 flex justify-end">
          <button id="checkFullAyahBtn" type="button" class="w-full sm:w-auto btn-3d-green text-white font-black text-sm px-6 py-3 rounded-2xl disabled:opacity-40">
            <i class="fa-solid fa-check-double mr-1"></i> Periksa Urutan Ayat
          </button>
        </div>
      </div>

      <div id="ayahCompleteBanner" class="hidden rounded-3xl p-4 sm:p-5 bg-emerald-50 border-2 border-emerald-400 shadow-md space-y-3.5 animate-pop">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-lg shrink-0">
            <i class="fa-solid fa-check"></i>
          </div>
          <div>
            <div class="font-black text-sm sm:text-base text-emerald-950">MasyaAllah, Urutan Kata Tepat!</div>
            <div id="ayahCompleteSub" class="text-xs font-bold text-emerald-700">Siap lanjut ke ayat berikutnya.</div>
          </div>
        </div>

        <div id="ayahCompleteArabicText" dir="rtl" class="bg-white/90 rounded-2xl px-4 py-3 border border-emerald-200 font-arabic text-2xl sm:text-3xl text-emerald-950 text-center leading-relaxed"></div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
          <button id="listenCompleteAyahBtn" type="button" class="btn-3d-gold text-amber-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-2xl flex items-center justify-center gap-2">
            <i id="completeAudioIcon" class="fa-solid fa-volume-high"></i>
            <span id="completeAudioLabel">Putar Bacaan</span>
          </button>
          <button id="nextAyahBtn" type="button" class="btn-3d-green text-white font-black text-xs sm:text-sm px-5 py-2.5 rounded-2xl flex items-center justify-center gap-1">
            Ayat Berikutnya <i class="fa-solid fa-arrow-right ml-1"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== VIEW 4: HASIL SELESAI SURAH ==================== -->
    <section id="resultView" class="hidden max-w-lg mx-auto py-6 animate-pop">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-xl text-center space-y-5">
        <div id="resultStarsBox" class="flex justify-center gap-3 text-5xl py-1"></div>

        <div class="space-y-1">
          <span id="resultSurahBadge" class="inline-block bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 rounded-full">QS. An-Nas</span>
          <h2 id="resultTitle" class="text-2xl font-black text-slate-800">Alhamdulillah, Selesai!</h2>
          <p id="resultDesc" class="text-xs sm:text-sm font-semibold text-slate-500">Kamu berhasil menyusun kata demi kata pada surah ini.</p>
        </div>

        <div class="grid grid-cols-3 gap-2.5">
          <div class="bg-emerald-50 border border-emerald-100 rounded-2xl p-3">
            <div class="text-[11px] font-bold text-emerald-700">Target Surah</div>
            <div id="finalScoreText" class="text-xl font-black text-emerald-600">0/114</div>
          </div>
          <div class="bg-amber-50 border border-amber-100 rounded-2xl p-3">
            <div class="text-[11px] font-bold text-amber-800">Progres Ayat</div>
            <div id="finalAyahCountText" class="text-xl font-black text-amber-600">0/0</div>
          </div>
          <div class="bg-rose-50 border border-rose-100 rounded-2xl p-3">
            <div class="text-[11px] font-bold text-rose-700">Sisa Hati</div>
            <div id="finalHeartsText" class="text-xl font-black text-rose-600">5</div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <button id="replaySurahBtn" type="button" class="flex-1 btn-3d-green text-white font-black py-3 rounded-2xl text-sm">
            <i class="fa-solid fa-rotate-right mr-1"></i> Ulangi Surah
          </button>
          <button id="resultHomeBtn" type="button" class="flex-1 btn-3d-gold text-amber-950 font-black py-3 rounded-2xl text-sm">
            <i class="fa-solid fa-list mr-1"></i> Pilih Surah Lain
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== VIEW 5: IQRA — HURUF HIJAIYAH & TAJWID ==================== -->
    <section id="iqraView" class="hidden space-y-5 animate-pop">
      <div class="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-4 sm:p-6 border-2 border-amber-400/40 shadow-md space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button id="backFromIqraBtn" type="button" class="btn-3d-white px-3.5 py-2 rounded-2xl text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5">
            <i class="fa-solid fa-arrow-left text-emerald-700"></i>
            <span>Kembali ke Hafidz Surah</span>
          </button>
        </div>

        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-950/80 border border-amber-300/50 flex items-center justify-center shrink-0">
            <span class="iqra-arabic-glyph text-2xl sm:text-3xl font-bold text-amber-300 leading-none">اقرأ</span>
          </div>
          <div>
            <h2 class="text-lg sm:text-2xl font-black tracking-tight text-white">
              Iqra — Huruf Hijaiyah &amp; Tajwid
            </h2>
            <p class="text-xs sm:text-sm text-emerald-100/90 mt-0.5">
              Belajar huruf hijaiyah, makhraj, harakat, kaidah tajwid, tahapan baca Qur'an, serta kuis latihan.
            </p>
          </div>
        </div>

        <nav aria-label="Navigasi Iqra dan Tajwid" class="flex items-center gap-2 overflow-x-auto pb-1">
          <button type="button" id="iqra-tab-hijaiyah" onclick="switchIqraTab('hijaiyah')" class="shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition bg-amber-400 text-amber-950 shadow-xs">
            Huruf Hijaiyah
          </button>
          <button type="button" id="iqra-tab-tajwid" onclick="switchIqraTab('tajwid')" class="shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition bg-emerald-950/50 text-emerald-100 hover:bg-emerald-950/80 border border-white/15">
            Belajar Tajwid
          </button>
          <button type="button" id="iqra-tab-quran" onclick="switchIqraTab('quran')" class="shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition bg-emerald-950/50 text-emerald-100 hover:bg-emerald-950/80 border border-white/15">
            Belajar Baca Qur'an
          </button>
          <button type="button" id="iqra-tab-kuis" onclick="switchIqraTab('kuis')" class="shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition bg-emerald-950/50 text-emerald-100 hover:bg-emerald-950/80 border border-white/15">
            Kuis Latihan
          </button>
        </nav>
      </div>

      <!-- SUB-TAB 1: HURUF HIJAIYAH -->
      <div id="iqra-section-hijaiyah" class="space-y-5">
        <div class="bg-white border-2 border-emerald-100 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div class="min-w-0">
            <h3 class="text-base sm:text-lg font-black text-emerald-950">
              Daftar Huruf Hijaiyah
            </h3>
            <p class="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
              Pilih huruf untuk melihat makhraj, bentuk sambung (Tunggal, Awal, Tengah, Akhir), dan bacaan harakat.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <div class="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              <button type="button" id="iqra-mode-card-btn" onclick="setIqraListDisplayMode('card')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-emerald-950 shadow-2xs">
                Kartu Huruf
              </button>
              <button type="button" id="iqra-mode-compact-btn" onclick="setIqraListDisplayMode('compact')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-stone-600 hover:text-emerald-950">
                Grid Harakat
              </button>
            </div>

            <div id="iqra-harakat-buttons" role="group" aria-label="Pilih harakat grid" class="flex flex-wrap items-center gap-1.5 bg-emerald-50/60 p-1 rounded-xl border border-emerald-200">
              <button type="button" data-harakat="base" onclick="setIqraGridHarakat('base')" class="iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-emerald-700 text-white shadow-2xs">
                Dasar
              </button>
              <button type="button" data-harakat="fathah" onclick="setIqraGridHarakat('fathah')" class="iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-stone-700 hover:bg-emerald-100/70">
                Fathah (-a)
              </button>
              <button type="button" data-harakat="kasrah" onclick="setIqraGridHarakat('kasrah')" class="iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-stone-700 hover:bg-emerald-100/70">
                Kasrah (-i)
              </button>
              <button type="button" data-harakat="dhammah" onclick="setIqraGridHarakat('dhammah')" class="iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-stone-700 hover:bg-emerald-100/70">
                Dhammah (-u)
              </button>
              <button type="button" data-harakat="sukun" onclick="setIqraGridHarakat('sukun')" class="iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-stone-700 hover:bg-emerald-100/70">
                Sukun
              </button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-7 xl:col-span-8 min-w-0">
            <div id="iqra-hijaiyah-grid" class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3"></div>
          </div>

          <aside id="iqra-letter-detail-panel" class="lg:col-span-5 xl:col-span-4 bg-white border-2 border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-sm min-w-0 lg:sticky lg:top-20"></aside>
        </div>
      </div>

      <!-- SUB-TAB 2: BELAJAR TAJWID -->
      <div id="iqra-section-tajwid" class="hidden space-y-5">
        <div class="bg-white border-2 border-emerald-100 rounded-3xl p-4 sm:p-5 shadow-sm">
          <h3 class="text-base sm:text-lg font-black text-emerald-950">
            Panduan Tajwid Dasar
          </h3>
          <p class="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
            Pelajari kaidah pokok bacaan Al-Qur'an lengkap dengan huruf pemicu, contoh lafaz, dan cara membaca.
          </p>

          <div id="iqra-tajwid-category-tabs" class="mt-4 flex flex-wrap gap-2"></div>
        </div>

        <div id="iqra-tajwid-cards-container" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
      </div>

      <!-- SUB-TAB 3: BELAJAR BACA QUR'AN BERTAHAP -->
      <div id="iqra-section-quran" class="hidden space-y-4">
        <div class="bg-white border-2 border-emerald-100 rounded-3xl p-3.5 sm:p-5 shadow-sm space-y-3 sm:space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black uppercase tracking-wider">
                Jembatan Sebelum Hafalan Surah
              </span>
              <h3 class="text-base sm:text-lg font-black text-emerald-950 mt-1">
                Belajar Baca Qur'an Bertahap (5 Tahap)
              </h3>
              <p class="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                Naikkan kemampuan membaca secara runtut dari bunyi harakat dasar, huruf bersambung, mad &amp; sukun, merangkai kata ayat, hingga membaca ayat utuh.
              </p>
            </div>

            <div class="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 self-start shrink-0">
              <button type="button" id="iqra-qmode-read-btn" onclick="setIqraQuranPracticeMode('read')" class="px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold transition bg-white text-emerald-950 shadow-2xs">
                Mode Baca &amp; Eja
              </button>
              <button type="button" id="iqra-qmode-arrange-btn" onclick="setIqraQuranPracticeMode('arrange')" class="px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold transition text-stone-600 hover:text-emerald-950">
                Mode Susun Urutan
              </button>
            </div>
          </div>

          <div id="iqra-quran-stage-tabs" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 sm:gap-2"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          <div id="iqra-quran-lesson-list" class="lg:col-span-5 space-y-2"></div>
          <div id="iqra-quran-practice-panel" class="lg:col-span-7 bg-white border-2 border-emerald-100 rounded-3xl p-4 sm:p-6 shadow-sm"></div>
        </div>
      </div>

      <!-- SUB-TAB 4: KUIS LATIHAN -->
      <div id="iqra-section-kuis" class="hidden space-y-5">
        <div class="bg-white border-2 border-emerald-100 rounded-3xl p-4 sm:p-5 shadow-sm">
          <div>
            <h3 class="text-base sm:text-lg font-black text-emerald-950">
              Kuis Latihan Hijaiyah &amp; Tajwid
            </h3>
            <p class="text-xs sm:text-sm text-stone-600 mt-0.5">
              Jawab pertanyaan untuk menguji pemahaman huruf, harakat, makhraj, dan hukum tajwid.
            </p>
          </div>
        </div>

        <div id="iqra-quiz-arena" class="bg-white border-2 border-emerald-100 rounded-3xl p-5 sm:p-7 shadow-sm"></div>
      </div>
    </section>

  </main>

  <!-- MODAL KONFIRMASI RESET -->
  <div id="resetModal" class="fixed inset-0 z-50 hidden bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white rounded-3xl max-w-sm w-full p-6 border-2 border-rose-200 shadow-2xl text-center space-y-4 animate-pop">
      <div class="w-12 h-12 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl">
        <i class="fa-solid fa-trash-can"></i>
      </div>
      <h3 class="text-lg font-black text-slate-800">Reset Progres Hafidz Play?</h3>
      <p class="text-xs font-semibold text-slate-500">Seluruh bintang pada 114 surah di perangkat ini akan dihapus.</p>
      <div class="flex gap-2.5">
        <button id="cancelResetBtn" type="button" class="flex-1 btn-3d-white py-2.5 rounded-xl text-xs font-extrabold text-slate-700">Batal</button>
        <button id="confirmResetBtn" type="button" class="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-2.5 rounded-xl text-xs font-extrabold">Ya, Reset</button>
      </div>
    </div>
  </div>

  <!-- MODAL INSTAL DI HP -->
  <div id="installModal" class="fixed inset-0 z-50 hidden bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
    <div class="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 border-2 border-emerald-200 shadow-2xl space-y-4 animate-pop my-auto">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 rounded-2xl bg-white border-2 border-emerald-200 shadow-xs flex items-center justify-center p-1.5 shrink-0">
          <svg viewBox="0 0 120 90" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 55 Q38 56 60 71 M108 55 Q82 56 60 71" stroke="#065F46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18 23 L14 23 L4 62 Q34 64 54 77 Q60 83 66 77 Q86 64 116 62 L106 23 L102 23" stroke="#065F46" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M60 65 L60 27 Q44 15 25 14 L15 48 Q38 50 60 65 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M60 65 L60 27 Q76 15 95 14 L105 48 Q82 50 60 65 Z" fill="#FFFFFF" stroke="#EAB308" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div>
          <h3 id="installModalTitle" class="text-base font-black text-slate-800">Instal Hafidz Play di HP</h3>
          <p id="pwaStatusBadge" class="text-xs font-bold text-emerald-600">Pasang ke layar utama agar bisa dimainkan penuh.</p>
        </div>
      </div>

      <div id="alreadyInstalledCard" class="hidden bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 text-center space-y-1.5">
        <div class="w-10 h-10 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-lg">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <div class="text-sm font-black text-emerald-950">Aplikasi Sudah Terinstal!</div>
        <p class="text-xs font-semibold text-emerald-800 leading-relaxed">
          Kamu sudah bisa membuka <strong>Hafidz Play</strong> langsung dari ikon di layar utama / menu aplikasi HP kamu.
        </p>
      </div>

      <button id="directInstallModalBtn" type="button" class="hidden w-full btn-3d-green text-white py-3 rounded-2xl text-sm font-black flex items-center justify-center gap-2">
        <i class="fa-solid fa-download"></i> Instal Aplikasi Sekarang
      </button>

      <div id="userInstallGuideBox" class="space-y-2.5 text-xs font-semibold text-slate-600 bg-slate-50 rounded-2xl p-3.5 border border-slate-200">
        <div class="flex items-start gap-2.5">
          <i class="fa-brands fa-android text-emerald-600 text-base mt-0.5"></i>
          <span><strong class="text-slate-800">Android (Chrome):</strong> Ketuk ikon titik tiga <strong class="text-slate-800">⋮</strong> di pojok kanan atas browser, lalu pilih <strong class="text-emerald-700">Instal aplikasi</strong> (atau <strong>Buka aplikasi</strong> jika sudah terpasang).</span>
        </div>
        <div class="flex items-start gap-2.5 pt-2 border-t border-slate-200">
          <i class="fa-brands fa-apple text-slate-800 text-base mt-0.5"></i>
          <span><strong class="text-slate-800">iPhone (Safari):</strong> Ketuk tombol <strong class="text-slate-800">Bagikan (Share)</strong> di bawah, lalu pilih <strong class="text-emerald-700">Tambah ke Layar Utama</strong>.</span>
        </div>
      </div>

      <details id="devPwaDetails" class="group rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
        <summary class="cursor-pointer list-none flex items-center justify-between text-[11px] font-extrabold text-slate-500 hover:text-emerald-700">
          <span><i class="fa-solid fa-wrench mr-1.5"></i>Pengaturan File PWA (Khusus Developer)</span>
          <i class="fa-solid fa-chevron-down text-[10px] transition group-open:rotate-180"></i>
        </summary>

        <div class="pt-3 mt-2.5 border-t border-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-black uppercase tracking-wider text-slate-500">Status File GitHub Pages:</span>
            <button id="recheckPwaBtn" type="button" class="px-2 py-1 rounded-lg bg-white hover:bg-emerald-50 text-emerald-700 text-[10px] font-extrabold border border-emerald-200">
              <i class="fa-solid fa-rotate mr-1"></i>Cek Ulang
            </button>
          </div>

          <div class="space-y-1.5 text-xs font-bold text-slate-600">
            <div id="diagManifest" class="flex items-center justify-between">
              <span>1. <code>manifest.json</code></span>
              <span class="text-slate-400">Memeriksa...</span>
            </div>
            <div id="diagSw" class="flex items-center justify-between">
              <span>2. <code>sw.js</code></span>
              <span class="text-slate-400">Memeriksa...</span>
            </div>
            <div id="diagIcon192" class="flex items-center justify-between">
              <span>3. <code>icon-192.png</code></span>
              <span class="text-slate-400">Memeriksa...</span>
            </div>
            <div id="diagIcon512" class="flex items-center justify-between">
              <span>4. <code>icon-512.png</code></span>
              <span class="text-slate-400">Memeriksa...</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-1.5 pt-1">
            <button id="dlManifestBtn" type="button" class="btn-3d-white py-1.5 px-2 rounded-xl text-[10px] font-extrabold text-slate-700">
              <i class="fa-solid fa-download text-emerald-600 mr-1"></i>manifest.json
            </button>
            <button id="dlSwBtn" type="button" class="btn-3d-white py-1.5 px-2 rounded-xl text-[10px] font-extrabold text-slate-700">
              <i class="fa-solid fa-download text-emerald-600 mr-1"></i>sw.js
            </button>
            <button id="dlIcon192Btn" type="button" class="btn-3d-white py-1.5 px-2 rounded-xl text-[10px] font-extrabold text-slate-700">
              <i class="fa-solid fa-image text-emerald-600 mr-1"></i>icon-192.png
            </button>
            <button id="dlIcon512Btn" type="button" class="btn-3d-white py-1.5 px-2 rounded-xl text-[10px] font-extrabold text-slate-700">
              <i class="fa-solid fa-image text-emerald-600 mr-1"></i>icon-512.png
            </button>
          </div>

          <div class="grid grid-cols-2 gap-1.5">
            <button id="copyManifestBtn" type="button" class="py-1.5 px-2 rounded-lg bg-white border border-slate-200 text-[10px] font-extrabold text-slate-700">
              <i class="fa-solid fa-copy mr-1"></i>Salin manifest
            </button>
            <button id="copySwBtn" type="button" class="py-1.5 px-2 rounded-lg bg-white border border-slate-200 text-[10px] font-extrabold text-slate-700">
              <i class="fa-solid fa-copy mr-1"></i>Salin sw.js
            </button>
          </div>

          <div id="githubUploadBox" class="hidden pt-1">
            <a id="githubUploadLink" href="#" target="_blank" rel="noopener noreferrer" class="w-full btn-3d-green text-white py-2 px-3 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5">
              <i class="fa-brands fa-github"></i> Buka Upload GitHub
            </a>
          </div>
        </div>
      </details>

      <button id="closeInstallModalBtn" type="button" class="w-full btn-3d-white py-2.5 rounded-xl text-xs font-extrabold text-slate-700">
        Tutup
      </button>
    </div>
  </div>

  <!-- MODAL SUPPORT DEVELOPER -->
  <div id="supportModal" class="fixed inset-0 z-50 hidden bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
    <div class="relative bg-white rounded-3xl shadow-2xl border-2 border-emerald-200 max-w-sm w-full overflow-hidden animate-pop my-auto">
      <button id="closeSupportTopBtn" type="button" aria-label="Tutup" class="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 text-white backdrop-blur-xs flex items-center justify-center text-sm transition">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <div class="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 px-6 pt-6 pb-8 text-center text-white relative">
        <div class="w-12 h-12 mx-auto mb-2.5 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-xs flex items-center justify-center shadow-sm">
          <i class="fa-solid fa-hand-holding-heart text-amber-300 text-xl"></i>
        </div>
        <h3 class="text-lg font-black tracking-tight">Dukung Hafidz Play</h3>
        <p class="text-xs font-semibold text-emerald-50 mt-1 leading-relaxed">
          Jazakumullahu Khairan telah belajar bersama kami!
        </p>
      </div>

      <div class="px-5 pb-5 -mt-4 relative z-10 space-y-4">
        <div class="bg-gradient-to-b from-amber-50 to-white rounded-3xl p-4 border-2 border-amber-200 shadow-md">
          <div class="flex items-center justify-center gap-1.5 mb-2.5">
            <span class="px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-black tracking-wide uppercase">
              <i class="fa-solid fa-qrcode mr-1 text-amber-600"></i> Scan QRIS
            </span>
          </div>

          <div class="relative mx-auto w-52 h-52 sm:w-56 sm:h-56 p-3 bg-white rounded-2xl border-2 border-emerald-100 shadow-inner flex items-center justify-center">
            <span class="pointer-events-none absolute top-1.5 left-1.5 w-4 h-4 border-t-4 border-l-4 border-emerald-500 rounded-tl-md"></span>
            <span class="pointer-events-none absolute top-1.5 right-1.5 w-4 h-4 border-t-4 border-r-4 border-emerald-500 rounded-tr-md"></span>
            <span class="pointer-events-none absolute bottom-1.5 left-1.5 w-4 h-4 border-b-4 border-l-4 border-emerald-500 rounded-bl-md"></span>
            <span class="pointer-events-none absolute bottom-1.5 right-1.5 w-4 h-4 border-b-4 border-r-4 border-emerald-500 rounded-br-md"></span>

            <div id="qrisCropBox" class="relative w-full h-full overflow-hidden bg-white rounded-lg flex items-center justify-center">
              <img
                id="qrisImage"
                src="./qris.png"
                alt="QRIS Support Hafidz Play"
                class="w-full h-full object-contain select-none"
              />
              <div id="qrisFallbackNotice" class="hidden p-3 text-center space-y-1.5">
                <div class="w-10 h-10 mx-auto rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg">
                  <i class="fa-solid fa-qrcode"></i>
                </div>
                <p class="text-[10px] font-semibold text-slate-500 leading-relaxed">
                  Simpan gambar QRIS di GitHub sejajar dengan <code>index.html</code> bernama <strong><code>qris.png</code></strong> atau <strong><code>qris.jpg</code></strong>.
                </p>
              </div>
            </div>
          </div>

          <p class="text-[11px] font-bold text-slate-400 text-center mt-2.5">
            Bisa lewat semua M-Banking &amp; E-Wallet
          </p>
        </div>

        <div class="bg-emerald-50/80 border border-emerald-100 rounded-2xl px-4 py-3 text-center space-y-1">
          <p class="text-xs font-bold text-emerald-950 leading-relaxed">
            Terima kasih atas dukungan terbaikmu agar <span class="text-emerald-700 font-black">Hafidz Play</span> terus berkembang dan bermanfaat bagi para penghafal Al-Qur'an.
          </p>
          <p class="text-[11px] font-extrabold text-emerald-700 italic">
            "Semoga menjadi amal jariyah penuh berkah. Aamiin."
          </p>
        </div>

        <button id="closeSupportModalBtn" type="button" class="w-full btn-3d-green text-white font-black py-2.5 rounded-2xl text-xs sm:text-sm">
          Terima Kasih <i class="fa-solid fa-heart ml-1 text-rose-200"></i>
        </button>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <footer class="py-5 px-4 text-center">
    <div class="text-xs font-bold text-slate-400">
      Hafidz Play • Latihan Menyusun Urutan Kata Ayat Al-Qur'an
    </div>
  </footer>

  <!-- APPLICATION SCRIPT -->
  <script>
    const ALL_SURAHS = [
      { no: 1, name: "Al-Fatihah", ar: "الفاتحة", ayahs: 7, type: "Makkiyah", juz: [1] },
      { no: 2, name: "Al-Baqarah", ar: "البقرة", ayahs: 286, type: "Madaniyah", juz: [1, 2, 3] },
      { no: 3, name: "Ali 'Imran", ar: "آل عمران", ayahs: 200, type: "Madaniyah", juz: [3, 4] },
      { no: 4, name: "An-Nisa'", ar: "النساء", ayahs: 176, type: "Madaniyah", juz: [4, 5, 6] },
      { no: 5, name: "Al-Ma'idah", ar: "المائدة", ayahs: 120, type: "Madaniyah", juz: [6, 7] },
      { no: 6, name: "Al-An'am", ar: "الأنعام", ayahs: 165, type: "Makkiyah", juz: [7, 8] },
      { no: 7, name: "Al-A'raf", ar: "الأعراف", ayahs: 206, type: "Makkiyah", juz: [8, 9] },
      { no: 8, name: "Al-Anfal", ar: "الأنفال", ayahs: 75, type: "Madaniyah", juz: [9, 10] },
      { no: 9, name: "At-Taubah", ar: "التوبة", ayahs: 129, type: "Madaniyah", juz: [10, 11] },
      { no: 10, name: "Yunus", ar: "يونس", ayahs: 109, type: "Makkiyah", juz: [11] },
      { no: 11, name: "Hud", ar: "هود", ayahs: 123, type: "Makkiyah", juz: [11, 12] },
      { no: 12, name: "Yusuf", ar: "يوسف", ayahs: 111, type: "Makkiyah", juz: [12, 13] },
      { no: 13, name: "Ar-Ra'd", ar: "الرعد", ayahs: 43, type: "Madaniyah", juz: [13] },
      { no: 14, name: "Ibrahim", ar: "إبراهيم", ayahs: 52, type: "Makkiyah", juz: [13] },
      { no: 15, name: "Al-Hijr", ar: "الحجر", ayahs: 99, type: "Makkiyah", juz: [14] },
      { no: 16, name: "An-Nahl", ar: "النحل", ayahs: 128, type: "Makkiyah", juz: [14] },
      { no: 17, name: "Al-Isra'", ar: "الإسراء", ayahs: 111, type: "Makkiyah", juz: [15] },
      { no: 18, name: "Al-Kahf", ar: "الكهف", ayahs: 110, type: "Makkiyah", juz: [15, 16] },
      { no: 19, name: "Maryam", ar: "مريم", ayahs: 98, type: "Makkiyah", juz: [16] },
      { no: 20, name: "Taha", ar: "طه", ayahs: 135, type: "Makkiyah", juz: [16] },
      { no: 21, name: "Al-Anbiya'", ar: "الأنبياء", ayahs: 112, type: "Makkiyah", juz: [17] },
      { no: 22, name: "Al-Hajj", ar: "الحج", ayahs: 78, type: "Madaniyah", juz: [17] },
      { no: 23, name: "Al-Mu'minun", ar: "المؤمنون", ayahs: 118, type: "Makkiyah", juz: [18] },
      { no: 24, name: "An-Nur", ar: "النور", ayahs: 64, type: "Madaniyah", juz: [18] },
      { no: 25, name: "Al-Furqan", ar: "الفرقان", ayahs: 77, type: "Makkiyah", juz: [18, 19] },
      { no: 26, name: "Asy-Syu'ara'", ar: "الشعراء", ayahs: 227, type: "Makkiyah", juz: [19] },
      { no: 27, name: "An-Naml", ar: "النمل", ayahs: 93, type: "Makkiyah", juz: [19, 20] },
      { no: 28, name: "Al-Qasas", ar: "القصص", ayahs: 88, type: "Makkiyah", juz: [20] },
      { no: 29, name: "Al-'Ankabut", ar: "العنكبوت", ayahs: 69, type: "Makkiyah", juz: [20, 21] },
      { no: 30, name: "Ar-Rum", ar: "الروم", ayahs: 60, type: "Makkiyah", juz: [21] },
      { no: 31, name: "Luqman", ar: "لقمان", ayahs: 34, type: "Makkiyah", juz: [21] },
      { no: 32, name: "As-Sajdah", ar: "السجدة", ayahs: 30, type: "Makkiyah", juz: [21] },
      { no: 33, name: "Al-Ahzab", ar: "الأحزاب", ayahs: 73, type: "Madaniyah", juz: [21, 22] },
      { no: 34, name: "Saba'", ar: "سبإ", ayahs: 54, type: "Makkiyah", juz: [22] },
      { no: 35, name: "Fatir", ar: "فاطر", ayahs: 45, type: "Makkiyah", juz: [22] },
      { no: 36, name: "Yasin", ar: "يس", ayahs: 83, type: "Makkiyah", juz: [22, 23] },
      { no: 37, name: "As-Saffat", ar: "الصافات", ayahs: 182, type: "Makkiyah", juz: [23] },
      { no: 38, name: "Sad", ar: "ص", ayahs: 88, type: "Makkiyah", juz: [23] },
      { no: 39, name: "Az-Zumar", ar: "الزمر", ayahs: 75, type: "Makkiyah", juz: [23, 24] },
      { no: 40, name: "Ghafir", ar: "غافر", ayahs: 85, type: "Makkiyah", juz: [24] },
      { no: 41, name: "Fussilat", ar: "فصلت", ayahs: 54, type: "Makkiyah", juz: [24, 25] },
      { no: 42, name: "Asy-Syura", ar: "الشورى", ayahs: 53, type: "Makkiyah", juz: [25] },
      { no: 43, name: "Az-Zukhruf", ar: "الزخرف", ayahs: 89, type: "Makkiyah", juz: [25] },
      { no: 44, name: "Ad-Dukhan", ar: "الدخان", ayahs: 59, type: "Makkiyah", juz: [25] },
      { no: 45, name: "Al-Jatsiyah", ar: "الجاثية", ayahs: 37, type: "Makkiyah", juz: [25] },
      { no: 46, name: "Al-Ahqaf", ar: "الأحقاف", ayahs: 35, type: "Makkiyah", juz: [26] },
      { no: 47, name: "Muhammad", ar: "محمد", ayahs: 38, type: "Madaniyah", juz: [26] },
      { no: 48, name: "Al-Fath", ar: "الفتح", ayahs: 29, type: "Madaniyah", juz: [26] },
      { no: 49, name: "Al-Hujurat", ar: "الحجرات", ayahs: 18, type: "Madaniyah", juz: [26] },
      { no: 50, name: "Qaf", ar: "ق", ayahs: 45, type: "Makkiyah", juz: [26] },
      { no: 51, name: "Az-Zariyat", ar: "الذاريات", ayahs: 60, type: "Makkiyah", juz: [26, 27] },
      { no: 52, name: "At-Tur", ar: "الطور", ayahs: 49, type: "Makkiyah", juz: [27] },
      { no: 53, name: "An-Najm", ar: "النجم", ayahs: 62, type: "Makkiyah", juz: [27] },
      { no: 54, name: "Al-Qamar", ar: "القمر", ayahs: 55, type: "Makkiyah", juz: [27] },
      { no: 55, name: "Ar-Rahman", ar: "الرحمن", ayahs: 78, type: "Madaniyah", juz: [27] },
      { no: 56, name: "Al-Waqi'ah", ar: "الواقعة", ayahs: 96, type: "Makkiyah", juz: [27] },
      { no: 57, name: "Al-Hadid", ar: "الحديد", ayahs: 29, type: "Madaniyah", juz: [27] },
      { no: 58, name: "Al-Mujadalah", ar: "المجادلة", ayahs: 22, type: "Madaniyah", juz: [28] },
      { no: 59, name: "Al-Hasyr", ar: "الحشر", ayahs: 24, type: "Madaniyah", juz: [28] },
      { no: 60, name: "Al-Mumtahanah", ar: "الممتحنة", ayahs: 13, type: "Madaniyah", juz: [28] },
      { no: 61, name: "As-Saff", ar: "الصف", ayahs: 14, type: "Madaniyah", juz: [28] },
      { no: 62, name: "Al-Jumu'ah", ar: "الجمعة", ayahs: 11, type: "Madaniyah", juz: [28] },
      { no: 63, name: "Al-Munafiqun", ar: "المنافقون", ayahs: 11, type: "Madaniyah", juz: [28] },
      { no: 64, name: "At-Taghabun", ar: "التغابن", ayahs: 18, type: "Madaniyah", juz: [28] },
      { no: 65, name: "At-Talaq", ar: "الطلاق", ayahs: 12, type: "Madaniyah", juz: [28] },
      { no: 66, name: "At-Tahrim", ar: "التحريم", ayahs: 12, type: "Madaniyah", juz: [28] },
      { no: 67, name: "Al-Mulk", ar: "الملك", ayahs: 30, type: "Makkiyah", juz: [29] },
      { no: 68, name: "Al-Qalam", ar: "القلم", ayahs: 52, type: "Makkiyah", juz: [29] },
      { no: 69, name: "Al-Haqqah", ar: "الحاقة", ayahs: 52, type: "Makkiyah", juz: [29] },
      { no: 70, name: "Al-Ma'arij", ar: "المعارج", ayahs: 44, type: "Makkiyah", juz: [29] },
      { no: 71, name: "Nuh", ar: "نوح", ayahs: 28, type: "Makkiyah", juz: [29] },
      { no: 72, name: "Al-Jinn", ar: "الجن", ayahs: 28, type: "Makkiyah", juz: [29] },
      { no: 73, name: "Al-Muzzammil", ar: "المزمل", ayahs: 20, type: "Makkiyah", juz: [29] },
      { no: 74, name: "Al-Muddassir", ar: "المدثر", ayahs: 56, type: "Makkiyah", juz: [29] },
      { no: 75, name: "Al-Qiyamah", ar: "القيامة", ayahs: 40, type: "Makkiyah", juz: [29] },
      { no: 76, name: "Al-Insan", ar: "الإنسان", ayahs: 31, type: "Madaniyah", juz: [29] },
      { no: 77, name: "Al-Mursalat", ar: "المرسلات", ayahs: 50, type: "Makkiyah", juz: [29] },
      { no: 78, name: "An-Naba'", ar: "النبإ", ayahs: 40, type: "Makkiyah", juz: [30] },
      { no: 79, name: "An-Nazi'at", ar: "النازعات", ayahs: 46, type: "Makkiyah", juz: [30] },
      { no: 80, name: "'Abasa", ar: "عبس", ayahs: 42, type: "Makkiyah", juz: [30] },
      { no: 81, name: "At-Takwir", ar: "التكوير", ayahs: 29, type: "Makkiyah", juz: [30] },
      { no: 82, name: "Al-Infitar", ar: "الانفطار", ayahs: 19, type: "Makkiyah", juz: [30] },
      { no: 83, name: "Al-Mutaffifin", ar: "المطففين", ayahs: 36, type: "Makkiyah", juz: [30] },
      { no: 84, name: "Al-Insyiqaq", ar: "الانشقاق", ayahs: 25, type: "Makkiyah", juz: [30] },
      { no: 85, name: "Al-Buruj", ar: "البروج", ayahs: 22, type: "Makkiyah", juz: [30] },
      { no: 86, name: "At-Tariq", ar: "الطارق", ayahs: 17, type: "Makkiyah", juz: [30] },
      { no: 87, name: "Al-A'la", ar: "الأعلى", ayahs: 19, type: "Makkiyah", juz: [30] },
      { no: 88, name: "Al-Ghasyiyah", ar: "الغاشية", ayahs: 26, type: "Makkiyah", juz: [30] },
      { no: 89, name: "Al-Fajr", ar: "الفجر", ayahs: 30, type: "Makkiyah", juz: [30] },
      { no: 90, name: "Al-Balad", ar: "البلد", ayahs: 20, type: "Makkiyah", juz: [30] },
      { no: 91, name: "Asy-Syams", ar: "الشمس", ayahs: 15, type: "Makkiyah", juz: [30] },
      { no: 92, name: "Al-Lail", ar: "الليل", ayahs: 21, type: "Makkiyah", juz: [30] },
      { no: 93, name: "Ad-Duha", ar: "الضحى", ayahs: 11, type: "Makkiyah", juz: [30] },
      { no: 94, name: "Asy-Syarh", ar: "الشرح", ayahs: 8, type: "Makkiyah", juz: [30] },
      { no: 95, name: "At-Tin", ar: "التين", ayahs: 8, type: "Makkiyah", juz: [30] },
      { no: 96, name: "Al-'Alaq", ar: "العلق", ayahs: 19, type: "Makkiyah", juz: [30] },
      { no: 97, name: "Al-Qadr", ar: "القدر", ayahs: 5, type: "Makkiyah", juz: [30] },
      { no: 98, name: "Al-Bayyinah", ar: "البينة", ayahs: 8, type: "Madaniyah", juz: [30] },
      { no: 99, name: "Az-Zalzalah", ar: "الزلزلة", ayahs: 8, type: "Madaniyah", juz: [30] },
      { no: 100, name: "Al-'Adiyat", ar: "العاديات", ayahs: 11, type: "Makkiyah", juz: [30] },
      { no: 101, name: "Al-Qari'ah", ar: "القارعة", ayahs: 11, type: "Makkiyah", juz: [30] },
      { no: 102, name: "At-Takatsur", ar: "التكاثر", ayahs: 8, type: "Makkiyah", juz: [30] },
      { no: 103, name: "Al-'Asr", ar: "العصر", ayahs: 3, type: "Makkiyah", juz: [30] },
      { no: 104, name: "Al-Humazah", ar: "الهمزة", ayahs: 9, type: "Makkiyah", juz: [30] },
      { no: 105, name: "Al-Fil", ar: "الفيل", ayahs: 5, type: "Makkiyah", juz: [30] },
      { no: 106, name: "Quraisy", ar: "قريش", ayahs: 4, type: "Makkiyah", juz: [30] },
      { no: 107, name: "Al-Ma'un", ar: "الماعون", ayahs: 7, type: "Makkiyah", juz: [30] },
      { no: 108, name: "Al-Kautsar", ar: "الكوثر", ayahs: 3, type: "Makkiyah", juz: [30] },
      { no: 109, name: "Al-Kafirun", ar: "الكافرون", ayahs: 6, type: "Makkiyah", juz: [30] },
      { no: 110, name: "An-Nasr", ar: "النصر", ayahs: 3, type: "Madaniyah", juz: [30] },
      { no: 111, name: "Al-Lahab", ar: "المسد", ayahs: 5, type: "Makkiyah", juz: [30] },
      { no: 112, name: "Al-Ikhlas", ar: "الإخلاص", ayahs: 4, type: "Makkiyah", juz: [30] },
      { no: 113, name: "Al-Falaq", ar: "الفلق", ayahs: 5, type: "Makkiyah", juz: [30] },
      { no: 114, name: "An-Nas", ar: "الناس", ayahs: 6, type: "Makkiyah", juz: [30] }
    ];

    const OFFLINE_SURAH_DATA = {
      1: [
        { no: 1, global: 1, ar: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", id: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang." },
        { no: 2, global: 2, ar: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", id: "Segala puji bagi Allah, Tuhan seluruh alam," },
        { no: 3, global: 3, ar: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", id: "Yang Maha Pengasih, Maha Penyayang," },
        { no: 4, global: 4, ar: "مَٰلِكِ يَوْمِ ٱلدِّينِ", id: "Pemilik hari pembalasan." },
        { no: 5, global: 5, ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", id: "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan." },
        { no: 6, global: 6, ar: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", id: "Tunjukilah kami jalan yang lurus," },
        { no: 7, global: 7, ar: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", id: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat." }
      ],
      112: [
        { no: 1, global: 6222, ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", id: "Katakanlah: Dia-lah Allah, Yang Maha Esa." },
        { no: 2, global: 6223, ar: "ٱللَّهُ ٱلصَّمَدُ", id: "Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu." },
        { no: 3, global: 6224, ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ", id: "Dia tiada beranak dan tidak pula diperanakkan," },
        { no: 4, global: 6225, ar: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", id: "dan tidak ada seorangpun yang setara dengan Dia." }
      ],
      113: [
        { no: 1, global: 6226, ar: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", id: "Katakanlah: Aku berlindung kepada Tuhan Yang Menguasai subuh," },
        { no: 2, global: 6227, ar: "مِن شَرِّ مَا خَلَقَ", id: "dari kejahatan makhluk-Nya," },
        { no: 3, global: 6228, ar: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", id: "dan dari kejahatan malam apabila telah gelap gulita," },
        { no: 4, global: 6229, ar: "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ", id: "dan dari kejahatan wanita-wanita tukang sihir yang menghembus pada buhul-buhul," },
        { no: 5, global: 6230, ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", id: "dan dari kejahatan pendengki bila ia dengki." }
      ],
      114: [
        { no: 1, global: 6231, ar: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", id: "Katakanlah: Aku berlindung kepada Tuhan (yang memelihara dan menguasai) manusia." },
        { no: 2, global: 6232, ar: "مَلِكِ ٱلنَّاسِ", id: "Raja manusia." },
        { no: 3, global: 6233, ar: "إِلَٰهِ ٱلنَّاسِ", id: "Sembahan manusia." },
        { no: 4, global: 6234, ar: "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ", id: "Dari kejahatan (bisikan) syaitan yang biasa bersembunyi," },
        { no: 5, global: 6235, ar: "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ", id: "yang membisikkan (kejahatan) ke dalam dada manusia," },
        { no: 6, global: 6236, ar: "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ", id: "dari (golongan) jin dan manusia." }
      ]
    };

    const PROGRESS_STORAGE_KEY = "hafidz_play_mode_progress_v2";
    const STORAGE_KEY = "hafidz_play_114_stars_v1";
    const LEGACY_STORAGE_KEY = "juz30_word_order_v2";
    const OFFLINE_JUZ30_KEY = "hafidz_play_juz30_ayat_v2";
    const INSTALLED_FLAG_KEY = "hafidz_play_installed_v1";
    const IQRA_VISITED_KEY = "hafidz_play_iqra_visited_v1";
    const IDB_NAME = "hafidz_play_quran_idb_v1";
    const IDB_STORE = "surahs";

    let progressByMode = { step: {}, full: {} };

    const surahCache = new Proxy({}, {
      set(target, prop, value) {
        if (Array.isArray(value)) {
          const sNo = Number(prop);
          target[prop] = value.map((v, idx) => {
            if (!v || typeof v.ar !== 'string') return v;
            return {
              ...v,
              ar: stripBasmalah(v.ar, sNo, v.no || (idx + 1))
            };
          });
        } else {
          target[prop] = value;
        }
        return true;
      }
    });

    const state = {
      playMode: 'step',
      sound: true,
      activeSurah: null,
      verses: [],
      allSurahWords: [],
      uniqueSurahWords: [],
      pageTokens: [],
      mushafPages: [],
      pageCursor: 0,
      ayahIndex: 0,
      sessionCompletedAyahs: 0,
      targetWords: [],
      pickedWords: [],
      choicePool: [],
      hearts: 5,
      completedVersesList: [],
      audioPlayer: null,
      isSyncingAll: false
    };

    let audioCtx = null;
    function playSfx(kind) {
      if (!state.sound) return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;

        if (kind === 'pop') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(540, now);
          osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.08);
        } else if (kind === 'ayahDone') {
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.065);
            gain.gain.setValueAtTime(0.16, now + i * 0.065);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.22);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + i * 0.065);
            osc.stop(now + i * 0.065 + 0.23);
          });
        } else if (kind === 'wrong') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.linearRampToValueAtTime(145, now + 0.22);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.24);
        }
      } catch (e) {}
    }

    function toArabicNumber(num) {
      const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      return String(num).split('').map(d => digits[Number(d)] || d).join('');
    }

    function normalizeArabicBase(word) {
      return (word || '')
        .replace(/\uFDF2/g, 'الله')
        .replace(/[\uFEFF\u200B-\u200F\u0640\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g, '')
        .replace(/[ٱأإآ]/g, 'ا')
        .trim();
    }

    function stripBasmalah(text, surahNo, ayahNo) {
      if (!text) return "";
      const cleaned = text.replace(/^\uFEFF/, '').trim();
      const sNo = Number(surahNo);
      const aNo = Number(ayahNo);
      if (sNo !== 1 && sNo !== 9 && (aNo === 1 || Number.isNaN(aNo))) {
        const tokens = cleaned.split(/\s+/).filter(Boolean);
        if (tokens.length > 4) {
          const b0 = normalizeArabicBase(tokens[0]);
          const b1 = normalizeArabicBase(tokens[1]);
          const b2 = normalizeArabicBase(tokens[2]);
          const b3 = normalizeArabicBase(tokens[3]);
          if (
            b0 === 'بسم' &&
            b1 === 'الله' &&
            (b2 === 'الرحمن' || b2 === 'الرحمان') &&
            b3 === 'الرحيم'
          ) {
            const rest = tokens.slice(4);
            while (rest.length > 0 && /^[\u06D6-\u06ED]+$/.test(rest[0])) {
              rest.shift();
            }
            return rest.join(' ').trim();
          }
        }
      }
      return cleaned;
    }

    function tokenizeArabicWords(ayahText) {
      const raw = ayahText.trim().split(/\s+/).filter(Boolean);
      const words = [];
      raw.forEach(token => {
        if (/^[\u06D6-\u06ED]+$/.test(token) && words.length > 0) {
          words[words.length - 1] += " " + token;
        } else {
          words.push(token);
        }
      });
      return words;
    }

    function shuffle(list) {
      const arr = [...list];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function getSurahMeta(surahNo) {
      return ALL_SURAHS.find(s => s.no === Number(surahNo)) || null;
    }

    function getCompletedAyahs(surahNo, mode = state.playMode) {
      const meta = getSurahMeta(surahNo);
      const maxAyahs = meta ? meta.ayahs : 999;
      const modeBucket = progressByMode[mode] || {};
      const val = Number(modeBucket[String(surahNo)] || 0);
      return Math.min(maxAyahs, Math.max(0, val));
    }

    function isSurahCompleted(surahNo, mode = state.playMode) {
      const meta = getSurahMeta(surahNo);
      if (!meta) return false;
      return getCompletedAyahs(surahNo, mode) >= meta.ayahs;
    }

    function isSurahInProgress(surahNo, mode = state.playMode) {
      const meta = getSurahMeta(surahNo);
      if (!meta) return false;
      const done = getCompletedAyahs(surahNo, mode);
      return done > 0 && done < meta.ayahs;
    }

    function getVisualStarFillPct(doneAyahs, totalAyahs) {
      if (!totalAyahs || doneAyahs <= 0) return 0;
      if (doneAyahs >= totalAyahs) return 100;
      return Math.round(28 + (doneAyahs / totalAyahs) * 60);
    }

    function getTargetSurahStats(mode = state.playMode) {
      const filterEl = document.getElementById('filterSurahSelect');
      const filterVal = filterEl ? filterEl.value : 'all';
      let targetList = ALL_SURAHS;

      if (filterVal === 'short') {
        targetList = ALL_SURAHS.filter(s => s.ayahs <= 15);
      } else if (filterVal === 'makkiyah') {
        targetList = ALL_SURAHS.filter(s => s.type === 'Makkiyah');
      } else if (filterVal === 'madaniyah') {
        targetList = ALL_SURAHS.filter(s => s.type === 'Madaniyah');
      } else if (filterVal && filterVal.startsWith('juz-')) {
        const juzNo = Number(filterVal.replace('juz-', ''));
        targetList = ALL_SURAHS.filter(s => Array.isArray(s.juz) && s.juz.includes(juzNo));
      }

      const doneCount = targetList.filter(s => isSurahCompleted(s.no, mode)).length;
      return { doneCount, totalTarget: targetList.length };
    }

    function updateGameTargetBadge() {
      const badgeEl = document.getElementById('scoreDisplay');
      if (!badgeEl) return;
      if (!state.activeSurah) {
        badgeEl.textContent = '0/0';
        return;
      }

      const totalAyahs = (state.verses && state.verses.length > 0)
        ? state.verses.length
        : state.activeSurah.ayahs;
      const doneAyahs = Math.min(totalAyahs, Math.max(0, state.sessionCompletedAyahs || 0));
      badgeEl.textContent = `${doneAyahs}/${totalAyahs}`;

      const starMask = document.getElementById('gameBadgeStarMask');
      const starFg = document.getElementById('gameBadgeStarFg');
      if (starMask) {
        const fillPct = getVisualStarFillPct(doneAyahs, totalAyahs);
        starMask.style.width = `${fillPct}%`;
      }
      if (starFg) {
        starFg.classList.toggle('star-full-glow', doneAyahs >= totalAyahs);
      }
    }

    function loadSavedProgress() {
      progressByMode = { step: {}, full: {} };
      try {
        const rawV2 = localStorage.getItem(PROGRESS_STORAGE_KEY);
        if (rawV2) {
          const parsed = JSON.parse(rawV2) || {};
          progressByMode = {
            step: (parsed.step && typeof parsed.step === 'object') ? parsed.step : {},
            full: (parsed.full && typeof parsed.full === 'object') ? parsed.full : {}
          };
        } else {
          const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
          if (legacyRaw) {
            const legacyObj = JSON.parse(legacyRaw) || {};
            Object.keys(legacyObj).forEach(k => {
              if (Number(legacyObj[k] || 0) > 0) {
                const [sNo, mKey] = k.split('_');
                const meta = getSurahMeta(sNo);
                if (meta && (mKey === 'step' || mKey === 'full')) {
                  progressByMode[mKey][String(meta.no)] = meta.ayahs;
                }
              }
            });
          }

          const v1Raw = localStorage.getItem(STORAGE_KEY);
          if (v1Raw) {
            const v1Obj = JSON.parse(v1Raw) || {};
            Object.keys(v1Obj).forEach(sNo => {
              if (Number(v1Obj[sNo] || 0) >= 1) {
                const meta = getSurahMeta(sNo);
                if (meta && !progressByMode.step[String(meta.no)]) {
                  progressByMode.step[String(meta.no)] = meta.ayahs;
                }
              }
            });
          }
          localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressByMode));
        }
      } catch (e) {
        progressByMode = { step: {}, full: {} };
      }
      refreshHeaderStats();
    }

    function saveAyahProgress(surahNo, completedAyahCount, mode = state.playMode) {
      const meta = getSurahMeta(surahNo);
      if (!meta) return;
      if (!progressByMode[mode]) progressByMode[mode] = {};

      const key = String(meta.no);
      const prev = Number(progressByMode[mode][key] || 0);
      const clamped = Math.min(meta.ayahs, Math.max(0, Number(completedAyahCount || 0)));

      if (clamped > prev) {
        progressByMode[mode][key] = clamped;
        try {
          localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressByMode));
        } catch (e) {}
      }
      refreshHeaderStats();
    }

    function refreshHeaderStats() {
      let modeFullCompleted = 0;
      let modeInProgress = 0;
      ALL_SURAHS.forEach(s => {
        if (isSurahCompleted(s.no, state.playMode)) {
          modeFullCompleted += 1;
        } else if (isSurahInProgress(s.no, state.playMode)) {
          modeInProgress += 1;
        }
      });

      const headerStarsEl = document.getElementById('headerStars');
      if (headerStarsEl) headerStarsEl.textContent = modeFullCompleted;

      const optInProgress = document.getElementById('optInProgress');
      const optCompleted = document.getElementById('optCompleted');
      const optUncompleted = document.getElementById('optUncompleted');
      if (optInProgress) optInProgress.textContent = `Sedang Dihafal (${modeInProgress})`;
      if (optCompleted) optCompleted.textContent = `Sudah Selesai ★ (${modeFullCompleted})`;
      if (optUncompleted) optUncompleted.textContent = `Belum Selesai (${114 - modeFullCompleted})`;

      const { doneCount, totalTarget } = getTargetSurahStats(state.playMode);
      const modeLabel = state.playMode === 'step' ? 'Mode 1' : 'Mode 2';
      const counterEl = document.getElementById('completedSurahCounter');
      if (counterEl) {
        counterEl.innerHTML = `<i class="fa-solid fa-star text-amber-400 text-xs shrink-0"></i><span class="truncate">${doneCount}/${totalTarget} Selesai • ${modeLabel}</span>`;
      }

      const quickBtn = document.getElementById('inProgressQuickBtn');
      const quickLabel = document.getElementById('inProgressQuickLabel');
      const pingEl = document.getElementById('inProgressPing');
      const dotEl = document.getElementById('inProgressDot');
      const filterEl = document.getElementById('filterSurahSelect');
      const isFilteringInProgress = filterEl && filterEl.value === 'in_progress';

      if (quickBtn && quickLabel) {
        quickLabel.textContent = isFilteringInProgress
          ? `${modeInProgress} Sedang Dihafal ✕`
          : `${modeInProgress} Sedang Dihafal`;

        if (pingEl) pingEl.classList.toggle('hidden', modeInProgress === 0);
        if (dotEl) {
          dotEl.className = modeInProgress > 0
            ? 'relative inline-flex rounded-full h-2 w-2 bg-amber-500'
            : 'relative inline-flex rounded-full h-2 w-2 bg-slate-300';
        }

        if (isFilteringInProgress) {
          quickBtn.className = "h-10 flex-1 sm:flex-none px-3 sm:px-3.5 rounded-2xl border-2 transition inline-flex items-center justify-center gap-1.5 bg-amber-400 text-amber-950 border-amber-500 shadow-2xs text-[11px] sm:text-xs font-extrabold whitespace-nowrap min-w-0";
        } else if (modeInProgress > 0) {
          quickBtn.className = "h-10 flex-1 sm:flex-none px-3 sm:px-3.5 rounded-2xl border transition inline-flex items-center justify-center gap-1.5 bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100 text-[11px] sm:text-xs font-extrabold whitespace-nowrap min-w-0";
        } else {
          quickBtn.className = "h-10 flex-1 sm:flex-none px-3 sm:px-3.5 rounded-2xl border transition inline-flex items-center justify-center gap-1.5 bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 text-[11px] sm:text-xs font-extrabold whitespace-nowrap min-w-0";
        }
      }

      updateGameTargetBadge();
    }

    function renderSurahGrid() {
      const queryRaw = document.getElementById('searchSurahInput').value.trim().toLowerCase();
      const queryNorm = queryRaw.replace(/['’`\-\s]/g, '');
      const filterVal = document.getElementById('filterSurahSelect').value || 'all';
      const grid = document.getElementById('surahGrid');
      grid.innerHTML = '';

      refreshHeaderStats();

      const filtered = ALL_SURAHS.filter(s => {
        if (queryRaw) {
          const nameNorm = s.name.toLowerCase().replace(/['’`\-\s]/g, '');
          const matchSearch =
            s.name.toLowerCase().includes(queryRaw) ||
            nameNorm.includes(queryNorm) ||
            String(s.no) === queryRaw ||
            String(s.no).includes(queryRaw) ||
            s.ar.includes(queryRaw);
          if (!matchSearch) return false;
        }

        if (filterVal === 'in_progress') return isSurahInProgress(s.no, state.playMode);
        if (filterVal === 'completed') return isSurahCompleted(s.no, state.playMode);
        if (filterVal === 'uncompleted') return !isSurahCompleted(s.no, state.playMode);
        if (filterVal === 'short') return s.ayahs <= 15;
        if (filterVal === 'makkiyah') return s.type === 'Makkiyah';
        if (filterVal === 'madaniyah') return s.type === 'Madaniyah';
        if (filterVal.startsWith('juz-')) {
          const juzNo = Number(filterVal.replace('juz-', ''));
          return Array.isArray(s.juz) && s.juz.includes(juzNo);
        }
        return true;
      });

      if (filtered.length === 0) {
        const emptyTitle = filterVal === 'in_progress'
          ? 'Belum ada surah yang sedang dihafal'
          : 'Surah tidak ditemukan';
        const emptySub = filterVal === 'in_progress'
          ? 'Mulai pilih surah apa saja—begitu kamu menyelesaikan minimal 1 ayat, surahnya otomatis masuk ke daftar Sedang Dihafal.'
          : 'Coba ubah kata kunci pencarian atau ganti pilihan filter surah di sampingnya.';

        grid.innerHTML = `
          <div class="col-span-full bg-white rounded-3xl border-2 border-dashed border-emerald-200 p-8 text-center space-y-2">
            <div class="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
              <i class="fa-solid ${filterVal === 'in_progress' ? 'fa-book-open-reader text-amber-500' : 'fa-magnifying-glass'}"></i>
            </div>
            <div class="font-black text-slate-700 text-sm">${emptyTitle}</div>
            <p class="text-xs font-semibold text-slate-400 max-w-md mx-auto">${emptySub}</p>
          </div>
        `;
        return;
      }

      filtered.forEach(surah => {
        const doneAyahs = getCompletedAyahs(surah.no, state.playMode);
        const earnedFull = doneAyahs >= surah.ayahs;
        const hasPartial = doneAyahs > 0 && !earnedFull;
        const visualFill = getVisualStarFillPct(doneAyahs, surah.ayahs);
        const barPct = hasPartial
          ? Math.max(14, Math.round((doneAyahs / surah.ayahs) * 100))
          : Math.round((doneAyahs / surah.ayahs) * 100);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `surah-card rounded-2xl p-3.5 text-left flex flex-col justify-between min-h-[142px] ${
          earnedFull
            ? 'bg-gradient-to-b from-white to-emerald-50/90 !border-emerald-400 !shadow-[0_5px_0_#6EE7B7]'
            : hasPartial
              ? 'bg-gradient-to-b from-amber-50/70 to-white !border-amber-400 !shadow-[0_5px_0_#FCD34D]'
              : ''
        }`;
        btn.addEventListener('click', () => startSurahGame(surah.no));

        const juzLabel = surah.juz.length > 1
          ? `Juz ${surah.juz[0]}–${surah.juz[surah.juz.length - 1]}`
          : `Juz ${surah.juz[0]}`;

        const statusBadge = earnedFull
          ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-black"><i class="fa-solid fa-check text-[9px]"></i> Selesai</span>`
          : hasPartial
            ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-200/80 text-amber-950 text-[10px] font-black"><span class="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse"></span> Sedang Dihafal</span>`
            : '';

        const actionLabel = earnedFull
          ? `<span class="text-emerald-700 font-extrabold">Tuntas ★</span>`
          : hasPartial
            ? `<span class="text-amber-800 font-black">Lanjut Ayat ${doneAyahs + 1} <i class="fa-solid fa-play ml-0.5 text-[10px]"></i></span>`
            : `<span class="text-emerald-600 font-extrabold">Mulai <i class="fa-solid fa-play ml-0.5 text-[10px]"></i></span>`;

        btn.innerHTML = `
          <div class="space-y-1.5 w-full">
            <div class="flex items-center justify-between gap-1.5 w-full">
              <span class="px-2.5 py-0.5 rounded-lg ${
                hasPartial ? 'bg-amber-400 text-amber-950' : 'bg-emerald-100 text-emerald-800'
              } font-black text-xs shrink-0">
                ${surah.no}
              </span>
              <div class="flex items-center gap-1 px-2 py-0.5 rounded-full border ${
                earnedFull
                  ? 'bg-amber-100/90 border-amber-300 text-amber-900'
                  : hasPartial
                    ? 'bg-white border-amber-300 text-amber-900 shadow-2xs'
                    : 'bg-slate-50 border-slate-200/80 text-slate-400'
              }" title="Progres ${doneAyahs} dari ${surah.ayahs} ayat">
                <span dir="ltr" class="star-progress-wrap ${hasPartial ? 'star-partial-anim' : ''}">
                  <i class="fa-solid fa-star star-bg"></i>
                  <span class="star-fg-mask" style="width: ${visualFill}%;">
                    <i class="fa-solid fa-star star-fg ${earnedFull ? 'star-full-glow' : ''}"></i>
                  </span>
                </span>
                <span class="text-[10px] font-black leading-none">${doneAyahs}/${surah.ayahs}</span>
              </div>
            </div>
            ${statusBadge ? `<div>${statusBadge}</div>` : ''}
          </div>

          <div class="my-2 flex items-baseline justify-between gap-1">
            <div class="font-black text-sm text-slate-800 truncate">${surah.name}</div>
            <div class="font-arabic text-lg text-emerald-700 font-bold shrink-0">${surah.ar}</div>
          </div>

          <div class="space-y-1.5">
            <div class="w-full h-2 rounded-full ${hasPartial ? 'bg-amber-100' : 'bg-slate-100'} overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500 ${
                earnedFull ? 'bg-emerald-500' : 'bg-amber-500'
              }" style="width: ${barPct}%"></div>
            </div>
            <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>${juzLabel}</span>
              ${actionLabel}
            </div>
          </div>
        `;
        grid.appendChild(btn);
      });
    }

    function setPlayMode(mode) {
      playSfx('pop');
      state.playMode = mode;
      const stepBtn = document.getElementById('modeStepBtn');
      const fullBtn = document.getElementById('modeFullBtn');
      const activeClass = "px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-extrabold transition bg-amber-400 text-amber-950 border-2 border-amber-500 shadow-sm";
      const inactiveClass = "px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-extrabold transition bg-slate-50 text-slate-600 border-2 border-slate-200 hover:border-emerald-400 hover:text-emerald-800";

      if (mode === 'step') {
        stepBtn.className = activeClass;
        fullBtn.className = inactiveClass;
      } else {
        fullBtn.className = activeClass;
        stepBtn.className = inactiveClass;
      }
      refreshHeaderStats();
      renderSurahGrid();
    }

    function openQuranIdb() {
      return new Promise((resolve, reject) => {
        if (!('indexedDB' in window)) {
          resolve(null);
          return;
        }
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = (evt) => {
          const db = evt.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'no' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function loadCachedSurahsFromIdb() {
      try {
        const rawOld = localStorage.getItem(OFFLINE_JUZ30_KEY);
        if (rawOld) {
          const parsed = JSON.parse(rawOld);
          if (parsed && typeof parsed === 'object') {
            Object.keys(parsed).forEach(no => {
              if (Array.isArray(parsed[no]) && parsed[no].length > 0) {
                surahCache[Number(no)] = parsed[no];
              }
            });
          }
        }
      } catch (e) {}

      try {
        const db = await openQuranIdb();
        if (db) {
          await new Promise((resolve) => {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const store = tx.objectStore(IDB_STORE);
            const getAllReq = store.getAll();
            getAllReq.onsuccess = () => {
              const rows = getAllReq.result || [];
              rows.forEach(item => {
                if (item && item.no && Array.isArray(item.verses) && item.verses.length > 0) {
                  surahCache[Number(item.no)] = item.verses;
                }
              });
              resolve();
            };
            getAllReq.onerror = () => resolve();
          });
        }
      } catch (e) {}

      updateOfflineBadge();
    }

    async function saveSurahToIdb(surahNo, verses) {
      try {
        const db = await openQuranIdb();
        if (!db) return;
        await new Promise((resolve) => {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put({ no: Number(surahNo), verses: verses });
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      } catch (e) {}
      updateOfflineBadge();
    }

    async function saveManySurahsToIdb(surahMap) {
      try {
        const db = await openQuranIdb();
        if (!db) return;
        await new Promise((resolve) => {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          const store = tx.objectStore(IDB_STORE);
          Object.keys(surahMap).forEach(no => {
            store.put({ no: Number(no), verses: surahMap[no] });
          });
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      } catch (e) {}
      updateOfflineBadge();
    }

    function updateOfflineBadge() {
      const badge = document.getElementById('offlineReadyBadge');
      const iconEl = document.getElementById('offlineIcon');
      const labelPill = document.getElementById('offlineLabelPill');
      if (!badge) return;

      const cachedCount = Object.keys(surahCache).length;
      const isOnline = navigator.onLine !== false;

      if (cachedCount >= 114) {
        const label = isOnline ? 'Siap Offline (114 Surah)' : 'Offline Penuh (114 Surah)';
        badge.title = label;
        if (iconEl) {
          iconEl.className = isOnline
            ? 'fa-solid fa-circle-check text-base text-emerald-600'
            : 'fa-solid fa-wifi-slash text-base text-amber-600';
        }
        if (labelPill) {
          labelPill.textContent = isOnline ? 'Offline 114 Surah ✓' : 'Mode Offline (114)';
        }
      } else if (!isOnline) {
        const count = Math.max(cachedCount, Object.keys(OFFLINE_SURAH_DATA).length);
        badge.title = `Mode Offline (${count}/114 Surah)`;
        if (iconEl) iconEl.className = 'fa-solid fa-wifi-slash text-base text-amber-600';
        if (labelPill) labelPill.textContent = `Offline (${count}/114)`;
      } else if (state.isSyncingAll) {
        badge.title = 'Mengunduh 114 Surah Offline...';
        if (iconEl) iconEl.className = 'fa-solid fa-spinner fa-spin text-base text-emerald-600';
        if (labelPill) labelPill.textContent = 'Mengunduh 114 Surah...';
      } else {
        badge.title = cachedCount > 0
          ? `${cachedCount}/114 Surah Offline (Ketuk untuk Unduh Semua)`
          : 'Unduh 114 Surah Offline';
        if (iconEl) {
          iconEl.className = cachedCount >= 37
            ? 'fa-solid fa-circle-check text-base text-emerald-600'
            : 'fa-solid fa-cloud-arrow-down text-base text-emerald-600';
        }
        if (labelPill) {
          labelPill.textContent = cachedCount > 0
            ? `Offline ${cachedCount}/114 (Unduh)`
            : 'Unduh 114 Surah';
        }
      }
    }

    async function syncAll114SurahsOffline() {
      if (state.isSyncingAll || Object.keys(surahCache).length >= 114 || navigator.onLine === false) {
        updateOfflineBadge();
        return;
      }
      state.isSyncingAll = true;
      updateOfflineBadge();

      try {
        const [arRes, idRes] = await Promise.all([
          fetch('https://api.alquran.cloud/v1/quran/quran-uthmani'),
          fetch('https://api.alquran.cloud/v1/quran/id.indonesian')
        ]);
        const arJson = await arRes.json();
        const idJson = await idRes.json();

        if (arJson && arJson.code === 200 && arJson.data && Array.isArray(arJson.data.surahs)) {
          const arSurahs = arJson.data.surahs;
          const idSurahs = (idJson && idJson.code === 200 && idJson.data && Array.isArray(idJson.data.surahs))
            ? idJson.data.surahs
            : [];
          const batchMap = {};

          arSurahs.forEach((sObj, sIdx) => {
            const sNo = sObj.number;
            const idAyahs = (idSurahs[sIdx] && Array.isArray(idSurahs[sIdx].ayahs)) ? idSurahs[sIdx].ayahs : [];
            const mapped = (sObj.ayahs || []).map((a, aIdx) => ({
              no: a.numberInSurah,
              global: a.number,
              ar: stripBasmalah(a.text, sNo, a.numberInSurah),
              id: idAyahs[aIdx] ? idAyahs[aIdx].text : ""
            }));
            surahCache[sNo] = mapped;
            batchMap[sNo] = mapped;
          });

          await saveManySurahsToIdb(batchMap);
        }
      } catch (e) {}

      state.isSyncingAll = false;
      updateOfflineBadge();
    }

    async function fetchSurahVerses(surahNo) {
      if (surahCache[surahNo] && surahCache[surahNo].length > 0) {
        return surahCache[surahNo];
      }
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNo}/editions/quran-uthmani,id.indonesian`);
        const json = await res.json();
        if (json && json.code === 200 && Array.isArray(json.data) && json.data.length >= 1) {
          const arEdition = json.data[0].ayahs || [];
          const idEdition = (json.data[1] && json.data[1].ayahs) ? json.data[1].ayahs : [];
          const mapped = arEdition.map((a, idx) => ({
            no: a.numberInSurah,
            global: a.number,
            ar: stripBasmalah(a.text, surahNo, a.numberInSurah),
            id: idEdition[idx] ? idEdition[idx].text : ""
          }));
          surahCache[surahNo] = mapped;
          saveSurahToIdb(surahNo, mapped);
          return mapped;
        }
      } catch (e) {}

      if (OFFLINE_SURAH_DATA[surahNo]) {
        return OFFLINE_SURAH_DATA[surahNo];
      }
      return null;
    }

    function saveCurrentSessionProgressBeforeExit() {
      if (!state.activeSurah) return;
      if (
        state.playMode === 'full' &&
        state.targetWords.length > 0 &&
        state.pickedWords.length === state.targetWords.length
      ) {
        const isCurrentCorrect = state.pickedWords.every((item, idx) => item.word === state.targetWords[idx]);
        if (isCurrentCorrect) {
          state.sessionCompletedAyahs = Math.max(state.sessionCompletedAyahs, state.ayahIndex + 1);
        }
      }
      if (state.sessionCompletedAyahs > 0) {
        saveAyahProgress(state.activeSurah.no, state.sessionCompletedAyahs, state.playMode);
      }
    }

    function showView(viewId) {
      if (viewId === 'homeView') {
        refreshHeaderStats();
        renderSurahGrid();
      }
      if (viewId === 'iqraView') {
        renderIqraHijaiyahGrid();
        renderIqraLetterDetail();
        renderIqraTajwidSection();
        renderIqraQuranSection();
        renderIqraQuizArena();
      }
      ['homeView', 'loadingView', 'gameView', 'resultView', 'iqraView'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', id !== viewId);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function stopActiveAudio() {
      if (state.audioPlayer) {
        try {
          state.audioPlayer.pause();
          state.audioPlayer.currentTime = 0;
        } catch (e) {}
        state.audioPlayer = null;
      }
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      const icon1 = document.getElementById('audioPlayIcon');
      if (icon1) icon1.className = "fa-solid fa-volume-high";
      const icon2 = document.getElementById('completeAudioIcon');
      if (icon2) icon2.className = "fa-solid fa-volume-high";
      const lbl2 = document.getElementById('completeAudioLabel');
      if (lbl2) lbl2.textContent = "Putar Bacaan";
    }

    function playCurrentAyahAudio() {
      if (!state.verses || state.verses.length === 0) return;
      let currentVerse = state.verses[state.ayahIndex] || state.verses[0];
      if (state.playMode === 'step' && state.pageTokens.length > 0) {
        const tok = state.pageTokens[Math.min(state.pageCursor, state.pageTokens.length - 1)];
        if (tok) currentVerse = state.verses[tok.ayahIdx] || currentVerse;
      }
      if (!currentVerse) return;

      stopActiveAudio();
      const icon1 = document.getElementById('audioPlayIcon');
      const icon2 = document.getElementById('completeAudioIcon');
      const lbl2 = document.getElementById('completeAudioLabel');
      if (icon1) icon1.className = "fa-solid fa-spinner fa-spin";
      if (icon2) icon2.className = "fa-solid fa-spinner fa-spin";
      if (lbl2) lbl2.textContent = "Memutar...";

      const resetIcons = () => {
        if (icon1) icon1.className = "fa-solid fa-volume-high";
        if (icon2) icon2.className = "fa-solid fa-volume-high";
        if (lbl2) lbl2.textContent = "Putar Bacaan";
      };

      const fallbackTts = () => {
        if ('speechSynthesis' in window) {
          try {
            const utter = new SpeechSynthesisUtterance(currentVerse.ar);
            utter.lang = 'ar-SA';
            utter.rate = 0.85;
            utter.onstart = () => {
              if (icon1) icon1.className = "fa-solid fa-stop";
              if (icon2) icon2.className = "fa-solid fa-stop";
            };
            utter.onend = resetIcons;
            utter.onerror = resetIcons;
            window.speechSynthesis.speak(utter);
          } catch (e) {
            resetIcons();
          }
        } else {
          resetIcons();
        }
      };

      if (currentVerse.global && navigator.onLine !== false) {
        try {
          const audio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${currentVerse.global}.mp3`);
          state.audioPlayer = audio;
          audio.onplaying = () => {
            if (icon1) icon1.className = "fa-solid fa-stop";
            if (icon2) icon2.className = "fa-solid fa-stop";
            if (lbl2) lbl2.textContent = "Diputar...";
          };
          audio.onended = () => {
            state.audioPlayer = null;
            resetIcons();
          };
          audio.onerror = () => {
            state.audioPlayer = null;
            fallbackTts();
          };
          audio.play().catch(() => {
            state.audioPlayer = null;
            fallbackTts();
          });
        } catch (e) {
          fallbackTts();
        }
      } else {
        fallbackTts();
      }
    }

    async function startSurahGame(surahNo, resumeAyahOverride = null) {
      const surahMeta = ALL_SURAHS.find(s => s.no === surahNo);
      if (!surahMeta) return;

      stopActiveAudio();
      playSfx('pop');
      document.getElementById('loadingText').textContent = `Memuat QS. ${surahMeta.name}...`;
      showView('loadingView');

      const verses = await fetchSurahVerses(surahNo);
      if (!verses || verses.length === 0) {
        showView('homeView');
        return;
      }

      const savedDone = getCompletedAyahs(surahMeta.no, state.playMode);
      let startFromAyahIdx = 0;
      if (typeof resumeAyahOverride === 'number') {
        startFromAyahIdx = Math.min(verses.length - 1, Math.max(0, resumeAyahOverride));
      } else if (savedDone > 0 && savedDone < verses.length) {
        startFromAyahIdx = savedDone;
      }

      state.activeSurah = surahMeta;
      state.verses = verses;
      state.ayahIndex = startFromAyahIdx;
      state.sessionCompletedAyahs = startFromAyahIdx;
      state.hearts = 5;
      state.completedVersesList = [];

      const allWords = [];
      const pageTokens = [];
      const mushafPages = [];
      const MAX_WORDS_PER_MUSHAF_PAGE = 72;
      let pageStartToken = 0;
      let pageStartAyah = verses[0] ? verses[0].no : 1;
      let pageWordCount = 0;

      verses.forEach((v, vIdx) => {
        const words = tokenizeArabicWords(v.ar);
        if (pageWordCount > 0 && (pageWordCount + words.length) > MAX_WORDS_PER_MUSHAF_PAGE) {
          mushafPages.push({
            pageNo: mushafPages.length + 1,
            startTokenIdx: pageStartToken,
            endTokenIdx: pageTokens.length,
            startAyahNo: pageStartAyah,
            endAyahNo: verses[vIdx - 1].no
          });
          pageStartToken = pageTokens.length;
          pageStartAyah = v.no;
          pageWordCount = 0;
        }

        words.forEach((w, wIdx) => {
          allWords.push(w);
          pageTokens.push({
            word: w,
            ayahIdx: vIdx,
            ayahNo: v.no,
            wordIdxInAyah: wIdx,
            totalInAyah: words.length,
            isLastInAyah: wIdx === words.length - 1
          });
        });
        pageWordCount += words.length;

        if (vIdx < startFromAyahIdx) {
          state.completedVersesList.push(
            `<span class="inline">${v.ar} <span class="text-emerald-600 font-bold">﴿${toArabicNumber(v.no)}﴾</span> </span>`
          );
        }
      });

      if (pageTokens.length > pageStartToken) {
        mushafPages.push({
          pageNo: mushafPages.length + 1,
          startTokenIdx: pageStartToken,
          endTokenIdx: pageTokens.length,
          startAyahNo: pageStartAyah,
          endAyahNo: verses[verses.length - 1].no
        });
      }

      state.allSurahWords = allWords;
      state.uniqueSurahWords = Array.from(new Set(allWords));
      state.pageTokens = pageTokens;
      state.mushafPages = mushafPages;

      if (startFromAyahIdx > 0) {
        const resumeTokenIdx = pageTokens.findIndex(t => t.ayahIdx >= startFromAyahIdx);
        state.pageCursor = resumeTokenIdx >= 0 ? resumeTokenIdx : 0;
      } else {
        state.pageCursor = 0;
      }

      document.getElementById('gameSurahTitle').textContent = `QS. ${surahMeta.name}`;
      document.getElementById('mushafArabicHeader').textContent = `سُورَةُ ${surahMeta.ar}`;
      document.getElementById('basmalahBanner').classList.toggle('hidden', surahMeta.no === 1 || surahMeta.no === 9);
      document.getElementById('mistakesLeft').textContent = state.hearts;
      updateGameTargetBadge();

      showView('gameView');

      if (state.playMode === 'step') {
        setupFullPageStepMode();
      } else {
        loadSingleAyahFullMode(startFromAyahIdx);
      }
    }

    function setupFullPageStepMode() {
      document.getElementById('mushafModeBadge').textContent = "Mode 1: 1 Halaman";
      document.getElementById('completedVersesBox').classList.add('hidden');
      document.getElementById('ayahCompleteBanner').classList.add('hidden');
      document.getElementById('wordBankCard').classList.remove('hidden');
      document.getElementById('undoWordBtn').classList.add('hidden');
      document.getElementById('fullModeActions').classList.add('hidden');
      document.getElementById('bankInstruction').innerHTML = `<i class="fa-solid fa-hand-pointer text-amber-500"></i> Pilih kata berikutnya sesuai urutan mushaf:`;

      renderFullPageStepState();
    }

    function buildStepChoices(correctWord) {
      const pool = state.uniqueSurahWords;
      const pickedDistractors = [];
      let attempts = 0;

      while (pickedDistractors.length < 5 && attempts < 40 && pool.length > 1) {
        attempts += 1;
        const cand = pool[Math.floor(Math.random() * pool.length)];
        if (cand !== correctWord && !pickedDistractors.includes(cand)) {
          pickedDistractors.push(cand);
        }
      }

      const fallbackWords = ["ٱللَّهِ", "ٱلرَّحْمَٰنِ", "ٱلَّذِينَ", "فِى", "مِن", "عَلَىٰ", "إِنَّ", "كَانَ"];
      for (let i = 0; i < fallbackWords.length && pickedDistractors.length < 5; i++) {
        const cand = fallbackWords[i];
        if (cand !== correctWord && !pickedDistractors.includes(cand)) {
          pickedDistractors.push(cand);
        }
      }

      return shuffle([correctWord, ...pickedDistractors]);
    }

    function renderFullPageStepState() {
      const totalTokens = state.pageTokens.length;
      if (state.pageCursor >= totalTokens) {
        finishSurahSession();
        return;
      }

      const activeTok = state.pageTokens[state.pageCursor];
      state.ayahIndex = activeTok.ayahIdx;
      const activeVerse = state.verses[activeTok.ayahIdx];

      const totalPages = state.mushafPages.length || 1;
      const currentPage = state.mushafPages.find(
        p => state.pageCursor >= p.startTokenIdx && state.pageCursor < p.endTokenIdx
      ) || { pageNo: 1, startTokenIdx: 0, endTokenIdx: totalTokens, startAyahNo: 1, endAyahNo: state.verses.length };

      const pageBar = document.getElementById('mushafPageBar');
      if (totalPages > 1) {
        pageBar.classList.remove('hidden');
        document.getElementById('mushafPageLabel').innerHTML = `<i class="fa-solid fa-book-open mr-1 text-amber-600"></i> Lembar Mushaf ${currentPage.pageNo} / ${totalPages}`;
        document.getElementById('mushafPageRange').textContent = `Ayat ${currentPage.startAyahNo}–${currentPage.endAyahNo}`;
        document.getElementById('mushafModeBadge').textContent = `Mode 1 • Hal ${currentPage.pageNo}/${totalPages}`;
      } else {
        pageBar.classList.add('hidden');
        document.getElementById('mushafModeBadge').textContent = "Mode 1: 1 Halaman";
      }

      const hideBasmalah = !state.activeSurah || state.activeSurah.no === 1 || state.activeSurah.no === 9 || currentPage.pageNo > 1;
      document.getElementById('basmalahBanner').classList.toggle('hidden', hideBasmalah);

      const pct = Math.max(3, Math.round((state.pageCursor / totalTokens) * 100));
      document.getElementById('ayahProgressBar').style.width = `${pct}%`;
      document.getElementById('gameProgressLabel').textContent = `Ayat ${activeTok.ayahNo} dari ${state.verses.length}`;
      document.getElementById('wordStepCounter').textContent = `Ayat ${activeTok.ayahNo} • Kata ${activeTok.wordIdxInAyah + 1}/${activeTok.totalInAyah}`;
      document.getElementById('translationHintBox').textContent = activeVerse && activeVerse.id ? `"${activeVerse.id}"` : "";

      const slotsBox = document.getElementById('activeAyahSlots');
      slotsBox.className = "min-h-[150px] max-h-[44vh] sm:max-h-[52vh] overflow-y-auto rounded-2xl bg-emerald-50/35 border-2 border-emerald-200 p-3.5 sm:p-5 text-right leading-[2.5] flex flex-wrap items-center justify-start gap-x-2 gap-y-2.5";
      slotsBox.innerHTML = '';

      let activeCursorEl = null;
      for (let idx = currentPage.startTokenIdx; idx < currentPage.endTokenIdx; idx++) {
        const tok = state.pageTokens[idx];
        if (idx < state.pageCursor) {
          const wordSpan = document.createElement('span');
          wordSpan.className = "font-arabic text-2xl sm:text-3xl text-emerald-950 px-1.5 py-0.5 rounded-lg bg-emerald-100/70";
          wordSpan.textContent = tok.word;
          slotsBox.appendChild(wordSpan);
        } else if (idx === state.pageCursor) {
          const activeSlot = document.createElement('span');
          activeSlot.id = "activePageCursorSlot";
          activeSlot.dir = "ltr";
          activeSlot.className = "inline-flex items-center px-3 py-1 rounded-xl bg-amber-100 border-2 border-amber-400 text-amber-950 text-xs sm:text-sm font-black shadow-xs animate-pulse";
          activeSlot.textContent = `Kata ${tok.wordIdxInAyah + 1}?`;
          slotsBox.appendChild(activeSlot);
          activeCursorEl = activeSlot;
        } else {
          const blankSpan = document.createElement('span');
          blankSpan.className = "inline-block w-9 sm:w-12 h-6 sm:h-7 rounded-lg bg-slate-100 border border-dashed border-slate-300 align-middle opacity-70";
          slotsBox.appendChild(blankSpan);
        }

        if (tok.isLastInAyah) {
          const marker = document.createElement('span');
          marker.className = `font-arabic text-xl sm:text-2xl px-1 select-none ${idx < state.pageCursor ? 'text-emerald-600 font-bold' : 'text-slate-400'}`;
          marker.textContent = `﴿${toArabicNumber(tok.ayahNo)}﴾`;
          slotsBox.appendChild(marker);
        }
      }

      if (activeCursorEl) {
        setTimeout(() => {
          try {
            activeCursorEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          } catch (e) {}
        }, 40);
      }

      const choices = buildStepChoices(activeTok.word);
      const choicesBox = document.getElementById('wordChoicesContainer');
      choicesBox.innerHTML = '';

      choices.forEach(wordText => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = "word-choice-btn px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-2xl font-arabic text-2xl sm:text-3xl text-slate-800";
        btn.textContent = wordText;
        btn.addEventListener('click', () => handleStepWordPick(wordText, btn));
        choicesBox.appendChild(btn);
      });
    }

    function handleStepWordPick(pickedWord, btnEl) {
      const activeTok = state.pageTokens[state.pageCursor];
      if (!activeTok) return;

      if (pickedWord === activeTok.word) {
        state.pageCursor += 1;

        if (activeTok.isLastInAyah) {
          state.sessionCompletedAyahs = Math.max(state.sessionCompletedAyahs, activeTok.ayahIdx + 1);
          saveAyahProgress(state.activeSurah.no, state.sessionCompletedAyahs, 'step');
          playSfx('ayahDone');
        } else {
          playSfx('pop');
        }
        renderFullPageStepState();
      } else {
        playSfx('wrong');
        state.hearts = Math.max(0, state.hearts - 1);
        document.getElementById('mistakesLeft').textContent = state.hearts;
        if (btnEl) {
          btnEl.classList.add('animate-shake', 'border-rose-400', 'bg-rose-50');
          setTimeout(() => {
            btnEl.classList.remove('animate-shake', 'border-rose-400', 'bg-rose-50');
          }, 360);
        }
        if (state.hearts <= 0) {
          finishSurahSession();
        }
      }
    }

    function loadSingleAyahFullMode(ayahIdx) {
      stopActiveAudio();
      state.ayahIndex = ayahIdx;
      const verse = state.verses[ayahIdx];
      if (!verse) {
        finishSurahSession();
        return;
      }

      document.getElementById('mushafModeBadge').textContent = "Mode 2: Per Ayat";
      document.getElementById('mushafPageBar').classList.add('hidden');
      document.getElementById('basmalahBanner').classList.toggle(
        'hidden',
        !state.activeSurah || state.activeSurah.no === 1 || state.activeSurah.no === 9
      );
      document.getElementById('ayahCompleteBanner').classList.add('hidden');
      document.getElementById('wordBankCard').classList.remove('hidden');
      document.getElementById('fullModeActions').classList.remove('hidden');
      document.getElementById('bankInstruction').innerHTML = `<i class="fa-solid fa-layer-group text-emerald-600"></i> Pilih kata satu per satu sesuai urutan ayat:`;

      const pct = Math.max(4, Math.round((ayahIdx / state.verses.length) * 100));
      document.getElementById('ayahProgressBar').style.width = `${pct}%`;
      document.getElementById('gameProgressLabel').textContent = `Ayat ${verse.no} dari ${state.verses.length}`;
      document.getElementById('translationHintBox').textContent = verse.id ? `"${verse.id}"` : "";

      const completedBox = document.getElementById('completedVersesBox');
      if (state.completedVersesList.length > 0) {
        const recentCompleted = state.completedVersesList.slice(-8);
        completedBox.innerHTML = recentCompleted.join('');
        completedBox.classList.remove('hidden');
        completedBox.scrollTop = completedBox.scrollHeight;
      } else {
        completedBox.classList.add('hidden');
      }

      state.targetWords = tokenizeArabicWords(verse.ar);
      state.pickedWords = [];
      state.choicePool = shuffle(
        state.targetWords.map((w, idx) => ({ id: idx, word: w, used: false }))
      );

      renderFullModeBoard();
    }

    function renderFullModeBoard() {
      const total = state.targetWords.length;
      const pickedCount = state.pickedWords.length;

      document.getElementById('wordStepCounter').textContent = pickedCount < total
        ? `Kata ke-${pickedCount + 1} dari ${total}`
        : `Lengkap ${total} Kata`;

      document.getElementById('undoWordBtn').classList.toggle('hidden', pickedCount === 0);
      document.getElementById('checkFullAyahBtn').disabled = pickedCount !== total;

      const slotsBox = document.getElementById('activeAyahSlots');
      slotsBox.className = "min-h-[110px] max-h-[42vh] overflow-y-auto rounded-2xl bg-emerald-50/40 border-2 border-dashed border-emerald-300 p-4 flex flex-wrap items-center justify-center gap-2.5";
      slotsBox.innerHTML = '';

      for (let i = 0; i < total; i++) {
        if (i < pickedCount) {
          const item = state.pickedWords[i];
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.title = 'Ketuk untuk melepas kata ini';
          chip.className = "picked-word-chip px-4 py-1.5 rounded-2xl font-arabic text-2xl sm:text-3xl text-emerald-950";
          chip.textContent = item.word;
          chip.addEventListener('click', () => removePickedWordAt(i));
          slotsBox.appendChild(chip);
        } else {
          const slot = document.createElement('div');
          slot.dir = "ltr";
          const isNext = i === pickedCount;
          slot.className = isNext
            ? "px-3.5 py-2 rounded-2xl bg-amber-100/90 border-2 border-amber-400 text-amber-950 text-xs font-black shadow-xs"
            : "px-3.5 py-2 rounded-2xl bg-white/80 border border-dashed border-slate-300 text-slate-400 text-xs font-bold";
          slot.textContent = `Kata ${i + 1}?`;
          slotsBox.appendChild(slot);
        }
      }

      const endBadge = document.createElement('span');
      endBadge.className = "w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-arabic text-lg flex items-center justify-center";
      endBadge.textContent = toArabicNumber(state.verses[state.ayahIndex].no);
      slotsBox.appendChild(endBadge);

      const choicesBox = document.getElementById('wordChoicesContainer');
      choicesBox.innerHTML = '';
      const isLongAyah = total > 10;
      const btnSizeClass = isLongAyah
        ? "px-3 py-1 sm:px-4 sm:py-2 text-xl sm:text-2xl"
        : "px-3.5 py-1.5 sm:px-5 sm:py-2.5 text-2xl sm:text-3xl";

      state.choicePool.forEach(tile => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.disabled = tile.used;
        btn.className = `word-choice-btn ${btnSizeClass} rounded-2xl font-arabic text-slate-800 ${tile.used ? 'used-word' : ''}`;
        btn.textContent = tile.word;
        btn.addEventListener('click', () => pickTileInFullMode(tile.id));
        choicesBox.appendChild(btn);
      });
    }

    function pickTileInFullMode(tileId) {
      const tile = state.choicePool.find(t => t.id === tileId);
      if (!tile || tile.used) return;
      playSfx('pop');
      tile.used = true;
      state.pickedWords.push(tile);
      renderFullModeBoard();
    }

    function removePickedWordAt(pickedIdx) {
      const removed = state.pickedWords.splice(pickedIdx, 1)[0];
      if (removed) {
        const tile = state.choicePool.find(t => t.id === removed.id);
        if (tile) tile.used = false;
      }
      playSfx('pop');
      renderFullModeBoard();
    }

    function checkFullModeAnswer() {
      if (state.pickedWords.length !== state.targetWords.length) return;
      const isCorrect = state.pickedWords.every((item, idx) => item.word === state.targetWords[idx]);

      if (isCorrect) {
        playSfx('ayahDone');
        const verse = state.verses[state.ayahIndex];
        state.sessionCompletedAyahs = Math.max(state.sessionCompletedAyahs, state.ayahIndex + 1);
        saveAyahProgress(state.activeSurah.no, state.sessionCompletedAyahs, 'full');

        state.completedVersesList.push(`<span class="inline">${verse.ar} <span class="text-emerald-600 font-bold">﴿${toArabicNumber(verse.no)}﴾</span> </span>`);

        document.getElementById('wordBankCard').classList.add('hidden');
        const banner = document.getElementById('ayahCompleteBanner');
        banner.classList.remove('hidden');
        document.getElementById('ayahCompleteSub').textContent = `Ayat ke-${verse.no} selesai disusun dengan benar.`;
        document.getElementById('ayahCompleteArabicText').innerHTML = `${verse.ar} <span class="text-emerald-600">﴿${toArabicNumber(verse.no)}﴾</span>`;

        const nextBtn = document.getElementById('nextAyahBtn');
        if (state.ayahIndex + 1 >= state.verses.length) {
          nextBtn.innerHTML = `Lihat Hasil Surah <i class="fa-solid fa-trophy ml-1"></i>`;
        } else {
          nextBtn.innerHTML = `Ayat Berikutnya <i class="fa-solid fa-arrow-right ml-1"></i>`;
        }
      } else {
        playSfx('wrong');
        state.hearts = Math.max(0, state.hearts - 1);
        document.getElementById('mistakesLeft').textContent = state.hearts;

        const slotsBox = document.getElementById('activeAyahSlots');
        slotsBox.classList.add('animate-shake', 'border-rose-400', 'bg-rose-50/50');
        setTimeout(() => {
          slotsBox.classList.remove('animate-shake', 'border-rose-400', 'bg-rose-50/50');
        }, 380);

        if (state.hearts <= 0) {
          finishSurahSession();
        }
      }
    }

    function triggerHintWord() {
      if (state.playMode === 'step') {
        const activeTok = state.pageTokens[state.pageCursor];
        if (!activeTok) return;
        const buttons = Array.from(document.querySelectorAll('#wordChoicesContainer button'));
        const rightBtn = buttons.find(b => b.textContent === activeTok.word);
        if (rightBtn) {
          playSfx('pop');
          rightBtn.classList.add('ring-4', 'ring-amber-400', 'bg-amber-50', 'border-amber-500');
          setTimeout(() => {
            rightBtn.classList.remove('ring-4', 'ring-amber-400', 'bg-amber-50', 'border-amber-500');
          }, 1100);
        }
      } else {
        let mismatchIdx = -1;
        for (let i = 0; i < state.pickedWords.length; i++) {
          if (state.pickedWords[i].word !== state.targetWords[i]) {
            mismatchIdx = i;
            break;
          }
        }
        if (mismatchIdx !== -1) {
          while (state.pickedWords.length > mismatchIdx) {
            const removed = state.pickedWords.pop();
            const tile = state.choicePool.find(t => t.id === removed.id);
            if (tile) tile.used = false;
          }
        }

        const nextIdx = state.pickedWords.length;
        if (nextIdx >= state.targetWords.length) return;
        const neededWord = state.targetWords[nextIdx];
        const matchingTile = state.choicePool.find(t => !t.used && t.word === neededWord);
        if (matchingTile) {
          pickTileInFullMode(matchingTile.id);
        }
      }
    }

    function finishSurahSession() {
      stopActiveAudio();
      const totalAyahs = state.verses.length;
      const completedAll = state.hearts > 0;

      if (completedAll) {
        state.sessionCompletedAyahs = totalAyahs;
        saveAyahProgress(state.activeSurah.no, totalAyahs, state.playMode);
        document.getElementById('ayahProgressBar').style.width = '100%';
        playSfx('ayahDone');
      } else {
        saveAyahProgress(state.activeSurah.no, state.sessionCompletedAyahs, state.playMode);
        playSfx('wrong');
      }

      const doneAyahs = completedAll ? totalAyahs : state.sessionCompletedAyahs;
      const visualFill = getVisualStarFillPct(doneAyahs, totalAyahs);

      const starsBox = document.getElementById('resultStarsBox');
      starsBox.innerHTML = `
        <div class="flex flex-col items-center gap-1.5">
          <span dir="ltr" class="star-progress-wrap star-lg">
            <i class="fa-solid fa-star star-bg"></i>
            <span class="star-fg-mask" style="width: ${visualFill}%;">
              <i class="fa-solid fa-star star-fg ${completedAll ? 'star-full-glow' : ''}"></i>
            </span>
          </span>
          <span class="text-xs font-black px-3 py-0.5 rounded-full ${
            completedAll ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-600'
          }">${doneAyahs} / ${totalAyahs} Ayat</span>
        </div>
      `;

      const nextResumeAyahNo = Math.min(totalAyahs, doneAyahs + 1);
      const modeName = state.playMode === 'step' ? 'Mode 1' : 'Mode 2';

      document.getElementById('resultSurahBadge').textContent = `QS. ${state.activeSurah.name} • ${modeName}`;
      document.getElementById('resultTitle').textContent = completedAll
        ? "Alhamdulillah, Selesai!"
        : "Kesempatan Hati Habis!";
      document.getElementById('resultDesc').textContent = completedAll
        ? `Kamu menuntaskan seluruh ayat QS. ${state.activeSurah.name} dan meraih ★ 1 Bintang Penuh di ${modeName}!`
        : `Progresmu tersimpan (${doneAyahs}/${totalAyahs} ayat). Kamu bisa langsung lanjut dari Ayat ke-${nextResumeAyahNo}!`;

      const { doneCount, totalTarget } = getTargetSurahStats(state.playMode);
      document.getElementById('finalScoreText').textContent = `${doneCount}/${totalTarget}`;
      document.getElementById('finalAyahCountText').textContent = `${doneAyahs}/${totalAyahs}`;
      document.getElementById('finalHeartsText').textContent = state.hearts;

      const replayBtn = document.getElementById('replaySurahBtn');
      if (completedAll) {
        replayBtn.innerHTML = `<i class="fa-solid fa-rotate-right mr-1"></i> Ulangi dari Awal`;
      } else {
        replayBtn.innerHTML = `<i class="fa-solid fa-play mr-1"></i> Lanjut Ayat ke-${nextResumeAyahNo}`;
      }

      renderSurahGrid();
      showView('resultView');
    }

    // ==================== MODUL IQRA — HURUF HIJAIYAH, TAJWID, BACA QUR'AN & KUIS ====================
    const HIJAIYAH_LETTERS = [
      {
        id: 'alif', name: 'Alif', arabic: 'ا', transliteration: 'a / i / u',
        makhrajGroup: 'Al-Jauf (Rongga Mulut)',
        makhrajDetail: 'Keluar dari rongga mulut dan tenggorokan secara ringan tanpa hambatan udara.',
        forms: { isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا' },
        harakat: {
          fathah: { glyph: 'أَ', sound: 'a', note: 'Dibuka ringan sesuai harakat fathah.' },
          kasrah: { glyph: 'إِ', sound: 'i', note: 'Turun ringan sesuai harakat kasrah.' },
          dhammah: { glyph: 'أُ', sound: 'u', note: 'Bibir membulat ringan sesuai dhammah.' },
          sukun: { glyph: 'اْ', sound: '-', note: 'Alif sukun berfungsi sebagai pemanjang mad setelah fathah.' },
        },
        tip: 'Saat berharakat, suara alif tipis dan jelas tanpa memantul.',
      },
      {
        id: 'ba', name: 'Ba', arabic: 'ب', transliteration: 'b',
        makhrajGroup: 'Asy-Syafatain (Dua Bibir)',
        makhrajDetail: 'Merapatkan kedua bibir bagian dalam lalu dilepas dengan lembut.',
        forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' },
        harakat: {
          fathah: { glyph: 'بَ', sound: 'ba', note: 'Bibir terkatup lalu terbuka dengan bunyi "ba".' },
          kasrah: { glyph: 'بِ', sound: 'bi', note: 'Bibir sedikit tertarik ke bawah dengan bunyi "bi".' },
          dhammah: { glyph: 'بُ', sound: 'bu', note: 'Bibir dimonyongkan lembut dengan bunyi "bu".' },
          sukun: { glyph: 'بْ', sound: 'ab', note: 'Memiliki sifat qalqalah sughra (pantulan kecil) saat sukun.' },
        },
        tip: 'Pastikan titik berada tepat di bawah badan huruf.',
      },
      {
        id: 'ta', name: 'Ta', arabic: 'ت', transliteration: 't',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah menyentuh pangkal gigi seri atas bagian dalam.',
        forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' },
        harakat: {
          fathah: { glyph: 'تَ', sound: 'ta', note: 'Bunyi "ta" tipis dan bersih.' },
          kasrah: { glyph: 'تِ', sound: 'ti', note: 'Bunyi "ti" tipis tanpa mendesis.' },
          dhammah: { glyph: 'تُ', sound: 'tu', note: 'Bunyi "tu" tipis dengan bibir membulat.' },
          sukun: { glyph: 'تْ', sound: 'at', note: 'Disertai hembusan nafas halus (hams).' },
        },
        tip: 'Memiliki dua titik di atas; bedakan dengan Tsa yang bertitik tiga.',
      },
      {
        id: 'tsa', name: 'Tsa', arabic: 'ث', transliteration: 'ts',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah menyentuh ujung gigi seri atas dengan sedikit aliran udara.',
        forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' },
        harakat: {
          fathah: { glyph: 'ثَ', sound: 'tsa', note: 'Ujung lidah sedikit menyembul di antara gigi atas dan bawah.' },
          kasrah: { glyph: 'ثِ', sound: 'tsi', note: 'Bunyi desis lembut "tsi".' },
          dhammah: { glyph: 'ثُ', sound: 'tsu', note: 'Bunyi "tsu" tipis dan jelas.' },
          sukun: { glyph: 'ثْ', sound: 'ats', note: 'Mengalirkan suara dan nafas lembut.' },
        },
        tip: 'Jangan tertukar dengan huruf Sin (س) yang berbunyi "s" tajam.',
      },
      {
        id: 'jim', name: 'Jim', arabic: 'ج', transliteration: 'j',
        makhrajGroup: 'Al-Lisan (Tengah Lidah)',
        makhrajDetail: 'Tengah lidah menekan ke langit-langit tengah.',
        forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' },
        harakat: {
          fathah: { glyph: 'جَ', sound: 'ja', note: 'Bunyi "ja" tegas dari tengah lidah.' },
          kasrah: { glyph: 'جِ', sound: 'ji', note: 'Bunyi "ji" jelas dari tengah lidah.' },
          dhammah: { glyph: 'جُ', sound: 'ju', note: 'Bunyi "ju" dengan bibir membulat.' },
          sukun: { glyph: 'جْ', sound: 'aj', note: 'Memantul (qalqalah) saat sukun atau waqaf.' },
        },
        tip: 'Titik tunggal berada tepat di tengah perut huruf.',
      },
      {
        id: 'ha-besar', name: 'Ha', arabic: 'ح', transliteration: 'h (tenggorokan)',
        makhrajGroup: 'Al-Halq (Tenggorokan Tengah)',
        makhrajDetail: 'Keluar dari tenggorokan bagian tengah dengan hembusan nafas hangat.',
        forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' },
        harakat: {
          fathah: { glyph: 'حَ', sound: 'ha', note: 'Hembusan halus dari tengah tenggorokan, bukan "ha" dada biasa.' },
          kasrah: { glyph: 'حِ', sound: 'hi', note: 'Jernih dan tipis dari tengah tenggorokan.' },
          dhammah: { glyph: 'حُ', sound: 'hu', note: 'Bibir membulat lembut dengan aliran dari tenggorokan tengah.' },
          sukun: { glyph: 'حْ', sound: 'ah', note: 'Mengalirkan nafas halus tanpa tercekik.' },
        },
        tip: 'Tidak bertitik; bedakan dengan Kha yang bertitik di atas.',
      },
      {
        id: 'kha', name: 'Kha', arabic: 'خ', transliteration: 'kh',
        makhrajGroup: 'Al-Halq (Ujung Tenggorokan)',
        makhrajDetail: 'Keluar dari tenggorokan paling atas (dekat pangkal lidah) dengan karakter tebal.',
        forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' },
        harakat: {
          fathah: { glyph: 'خَ', sound: 'kha', note: 'Tebal (isti\'la) dengan gesekan halus di tenggorokan atas.' },
          kasrah: { glyph: 'خِ', sound: 'khi', note: 'Tetap menjaga nuansa tebal meski berharakat kasrah.' },
          dhammah: { glyph: 'خُ', sound: 'khu', note: 'Tebal dengan bibir membulat.' },
          sukun: { glyph: 'خْ', sound: 'akh', note: 'Mengalirkan suara dan nafas dengan jelas.' },
        },
        tip: 'Satu titik berada di atas badan huruf.',
      },
      {
        id: 'dal', name: 'Dal', arabic: 'د', transliteration: 'd',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah menyentuh pangkal gigi seri atas bagian dalam.',
        forms: { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد' },
        harakat: {
          fathah: { glyph: 'دَ', sound: 'da', note: 'Bunyi "da" jelas dan ringan.' },
          kasrah: { glyph: 'دِ', sound: 'di', note: 'Bunyi "di" jelas.' },
          dhammah: { glyph: 'دُ', sound: 'du', note: 'Bunyi "du" dengan bibir membulat.' },
          sukun: { glyph: 'دْ', sound: 'ad', note: 'Memiliki pantulan ringan (qalqalah sughra) saat sukun.' },
        },
        tip: 'Huruf non-penyambung ke kiri: tidak menyambung ke huruf setelahnya.',
      },
      {
        id: 'dzal', name: 'Dzal', arabic: 'ذ', transliteration: 'dz',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah menyentuh ujung gigi seri atas.',
        forms: { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ' },
        harakat: {
          fathah: { glyph: 'ذَ', sound: 'dza', note: 'Ujung lidah menyentuh ujung gigi seri atas dengan suara bergetar.' },
          kasrah: { glyph: 'ذِ', sound: 'dzi', note: 'Bunyi "dzi" lembut.' },
          dhammah: { glyph: 'ذُ', sound: 'dzu', note: 'Bunyi "dzu" lembut.' },
          sukun: { glyph: 'ذْ', sound: 'adz', note: 'Suara mengalir lembut tanpa pantulan.' },
        },
        tip: 'Satu titik di atas dan tidak menyambung ke huruf setelahnya.',
      },
      {
        id: 'ra', name: 'Ra', arabic: 'ر', transliteration: 'r',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah sedikit melengkung ke arah gusi atas bagian depan.',
        forms: { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر' },
        harakat: {
          fathah: { glyph: 'رَ', sound: 'ra', note: 'Dibaca tebal (tafkhim) saat fathah.' },
          kasrah: { glyph: 'رِ', sound: 'ri', note: 'Umumnya dibaca tipis (tarqiq) saat kasrah.' },
          dhammah: { glyph: 'رُ', sound: 'ru', note: 'Dibaca tebal saat dhammah.' },
          sukun: { glyph: 'رْ', sound: 'ar', note: 'Tebal atau tipis bergantung harakat huruf sebelumnya.' },
        },
        tip: 'Hindari getaran lidah yang berlebihan (cukup satu getaran lembut).',
      },
      {
        id: 'zai', name: 'Zai', arabic: 'ز', transliteration: 'z',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah mendekati gigi seri bawah dengan desis bersuara.',
        forms: { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز' },
        harakat: {
          fathah: { glyph: 'زَ', sound: 'za', note: 'Bunyi "za" dengan desis halus.' },
          kasrah: { glyph: 'زِ', sound: 'zi', note: 'Bunyi "zi" dengan desis halus.' },
          dhammah: { glyph: 'زُ', sound: 'zu', note: 'Bunyi "zu" dengan desis halus.' },
          sukun: { glyph: 'زْ', sound: 'az', note: 'Desis bersuara mengalir stabil.' },
        },
        tip: 'Bentuknya mirip Ra tetapi memiliki satu titik di atas dan tidak menyambung ke kiri.',
      },
      {
        id: 'sin', name: 'Sin', arabic: 'س', transliteration: 's',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah dekat dengan gigi seri bawah dengan aliran udara mendesis tipis.',
        forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' },
        harakat: {
          fathah: { glyph: 'سَ', sound: 'sa', note: 'Bunyi "sa" tipis dan jernih.' },
          kasrah: { glyph: 'سِ', sound: 'si', note: 'Bunyi "si" tipis dan jernih.' },
          dhammah: { glyph: 'سُ', sound: 'su', note: 'Bunyi "su" tipis.' },
          sukun: { glyph: 'سْ', sound: 'as', note: 'Desis tipis mengalir (shafir).' },
        },
        tip: 'Tidak bertitik; memiliki tiga lengkungan kecil sebelum ekor.',
      },
      {
        id: 'syin', name: 'Syin', arabic: 'ش', transliteration: 'sy',
        makhrajGroup: 'Al-Lisan (Tengah Lidah)',
        makhrajDetail: 'Tengah lidah terangkat ke langit-langit tengah dengan penyebaran angin.',
        forms: { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش' },
        harakat: {
          fathah: { glyph: 'شَ', sound: 'sya', note: 'Bunyi "sya" menyebar lembut.' },
          kasrah: { glyph: 'شِ', sound: 'syi', note: 'Bunyi "syi" menyebar lembut.' },
          dhammah: { glyph: 'شُ', sound: 'syu', note: 'Bunyi "syu" menyebar lembut.' },
          sukun: { glyph: 'شْ', sound: 'asy', note: 'Memiliki sifat tafasysyi (angin menyebar di mulut).' },
        },
        tip: 'Memiliki tiga titik di atas badan huruf.',
      },
      {
        id: 'shad', name: 'Shad', arabic: 'ص', transliteration: 'sh',
        makhrajGroup: 'Al-Lisan (Ujung Lidah Tebal)',
        makhrajDetail: 'Ujung lidah dekat gigi seri bawah disertai pangkal lidah terangkat (tebal).',
        forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' },
        harakat: {
          fathah: { glyph: 'صَ', sound: 'sha', note: 'Bunyi tebal penuh di mulut.' },
          kasrah: { glyph: 'صِ', sound: 'shi', note: 'Tetap tebal walau berharakat kasrah.' },
          dhammah: { glyph: 'صُ', sound: 'shu', note: 'Tebal dengan bibir membulat.' },
          sukun: { glyph: 'صْ', sound: 'ash', note: 'Desis tebal yang mantap.' },
        },
        tip: 'Bedakan dengan Sin (س) yang tipis.',
      },
      {
        id: 'dhad', name: 'Dhad', arabic: 'ض', transliteration: 'dh',
        makhrajGroup: 'Al-Lisan (Sisi Lidah)',
        makhrajDetail: 'Sisi lidah (kiri atau kanan) menekan ke gigi geraham atas bagian dalam.',
        forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' },
        harakat: {
          fathah: { glyph: 'ضَ', sound: 'dha', note: 'Tebal dan memanjang lembut di sisi lidah (istithalah).' },
          kasrah: { glyph: 'ضِ', sound: 'dhi', note: 'Tebal dan jelas.' },
          dhammah: { glyph: 'ضُ', sound: 'dhu', note: 'Tebal dengan bibir membulat.' },
          sukun: { glyph: 'ضْ', sound: 'adh', note: 'Menahan suara sejenak lalu mengalir lembut.' },
        },
        tip: 'Satu titik di atas; ciri khas pelafalan Arab.',
      },
      {
        id: 'tha-besar', name: 'Tha', arabic: 'ط', transliteration: 'th',
        makhrajGroup: 'Al-Lisan (Ujung Lidah Tebal)',
        makhrajDetail: 'Ujung lidah menyentuh pangkal gigi seri atas dengan pangkal lidah terangkat.',
        forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' },
        harakat: {
          fathah: { glyph: 'طَ', sound: 'tha', note: 'Bunyi "tha" tebal dan bulat.' },
          kasrah: { glyph: 'طِ', sound: 'thi', note: 'Tebal meski berharakat kasrah.' },
          dhammah: { glyph: 'طُ', sound: 'thu', note: 'Tebal dengan bibir membulat.' },
          sukun: { glyph: 'طْ', sound: 'ath', note: 'Memiliki pantulan tebal (qalqalah kubra/sughra).' },
        },
        tip: 'Tidak bertitik; bedakan dengan Zha yang bertitik satu di atas.',
      },
      {
        id: 'zha', name: 'Zha', arabic: 'ظ', transliteration: 'zh',
        makhrajGroup: 'Al-Lisan (Ujung Lidah Tebal)',
        makhrajDetail: 'Ujung lidah menyentuh ujung gigi seri atas dengan karakter tebal.',
        forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' },
        harakat: {
          fathah: { glyph: 'ظَ', sound: 'zha', note: 'Bunyi "zha" tebal.' },
          kasrah: { glyph: 'ظِ', sound: 'zhi', note: 'Bunyi "zhi" tebal.' },
          dhammah: { glyph: 'ظُ', sound: 'zhu', note: 'Bunyi "zhu" tebal.' },
          sukun: { glyph: 'ظْ', sound: 'azh', note: 'Suara mengalir tebal tanpa memantul.' },
        },
        tip: 'Memiliki satu titik di atas badan huruf.',
      },
      {
        id: 'ain', name: 'Ain', arabic: 'ع', transliteration: "' (ain)",
        makhrajGroup: 'Al-Halq (Tenggorokan Tengah)',
        makhrajDetail: 'Keluar dari tenggorokan bagian tengah dengan kontrol otot tenggorokan yang jernih.',
        forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' },
        harakat: {
          fathah: { glyph: 'عَ', sound: "'a", note: 'Buka tenggorokan tengah dengan lembut tanpa tercekik.' },
          kasrah: { glyph: 'عِ', sound: "'i", note: 'Jernih dari tenggorokan tengah.' },
          dhammah: { glyph: 'عُ', sound: "'u", note: 'Jernih dengan bibir membulat.' },
          sukun: { glyph: 'عْ', sound: "a'", note: 'Pertengahan antara mengalir dan tertahan.' },
        },
        tip: 'Tidak bertitik; bedakan dengan Ghain yang bertitik satu di atas.',
      },
      {
        id: 'ghain', name: 'Ghain', arabic: 'غ', transliteration: 'gh',
        makhrajGroup: 'Al-Halq (Ujung Tenggorokan)',
        makhrajDetail: 'Keluar dari tenggorokan paling atas dengan gesekan tebal.',
        forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' },
        harakat: {
          fathah: { glyph: 'غَ', sound: 'gha', note: 'Tebal dengan gesekan halus di tenggorokan atas.' },
          kasrah: { glyph: 'غِ', sound: 'ghi', note: 'Tebal dan jelas.' },
          dhammah: { glyph: 'غُ', sound: 'ghu', note: 'Tebal dengan bibir membulat.' },
          sukun: { glyph: 'غْ', sound: 'agh', note: 'Mengalirkan suara dengan jelas.' },
        },
        tip: 'Satu titik di atas; bentuknya sama seperti Ain kecuali ada titik.',
      },
      {
        id: 'fa', name: 'Fa', arabic: 'ف', transliteration: 'f',
        makhrajGroup: 'Asy-Syafatain (Bibir & Gigi)',
        makhrajDetail: 'Ujung gigi seri atas menyentuh bagian dalam bibir bawah.',
        forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' },
        harakat: {
          fathah: { glyph: 'فَ', sound: 'fa', note: 'Bunyi "fa" ringan dengan aliran udara.' },
          kasrah: { glyph: 'فِ', sound: 'fi', note: 'Bunyi "fi" ringan.' },
          dhammah: { glyph: 'فُ', sound: 'fu', note: 'Bunyi "fu" ringan.' },
          sukun: { glyph: 'فْ', sound: 'af', note: 'Mengalirkan nafas halus saat sukun.' },
        },
        tip: 'Satu titik di atas; kepala huruf bulat lonjong.',
      },
      {
        id: 'qaf', name: 'Qaf', arabic: 'ق', transliteration: 'q',
        makhrajGroup: 'Al-Lisan (Pangkal Lidah)',
        makhrajDetail: 'Pangkal lidah diangkat ke langit-langit lunak bagian paling belakang (tebal).',
        forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' },
        harakat: {
          fathah: { glyph: 'قَ', sound: 'qa', note: 'Tebal dari pangkal lidah belakang.' },
          kasrah: { glyph: 'قِ', sound: 'qi', note: 'Tebal walau berharakat kasrah.' },
          dhammah: { glyph: 'قُ', sound: 'qu', note: 'Tebal dengan bibir membulat.' },
          sukun: { glyph: 'قْ', sound: 'aq', note: 'Memiliki pantulan tebal (qalqalah) saat sukun.' },
        },
        tip: 'Dua titik di atas; ekor huruf turun ke bawah garis.',
      },
      {
        id: 'kaf', name: 'Kaf', arabic: 'ك', transliteration: 'k',
        makhrajGroup: 'Al-Lisan (Pangkal Lidah)',
        makhrajDetail: 'Pangkal lidah sedikit ke depan dibanding Qaf, menyentuh langit-langit dengan sifat tipis.',
        forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' },
        harakat: {
          fathah: { glyph: 'كَ', sound: 'ka', note: 'Bunyi "ka" tipis dan bersih.' },
          kasrah: { glyph: 'كِ', sound: 'ki', note: 'Bunyi "ki" tipis.' },
          dhammah: { glyph: 'كُ', sound: 'ku', note: 'Bunyi "ku" tipis.' },
          sukun: { glyph: 'كْ', sound: 'ak', note: 'Disertai hembusan nafas halus (hams) tanpa memantul.' },
        },
        tip: 'Tidak bertitik; bentuk tunggal memiliki hamzah kecil di dalamnya.',
      },
      {
        id: 'lam', name: 'Lam', arabic: 'ل', transliteration: 'l',
        makhrajGroup: 'Al-Lisan (Tepi Lidah)',
        makhrajDetail: 'Sisi depan lidah menyentuh gusi atas tepat di atas gigi seri.',
        forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' },
        harakat: {
          fathah: { glyph: 'لَ', sound: 'la', note: 'Umumnya tipis ("la"); tebal pada lafaz Allah setelah fathah/dhammah.' },
          kasrah: { glyph: 'لِ', sound: 'li', note: 'Tipis dan jelas.' },
          dhammah: { glyph: 'لُ', sound: 'lu', note: 'Tipis dengan bibir membulat.' },
          sukun: { glyph: 'لْ', sound: 'al', note: 'Mengalirkan suara dengan jelas.' },
        },
        tip: 'Tangkai vertikalnya menjulang ke atas.',
      },
      {
        id: 'mim', name: 'Mim', arabic: 'م', transliteration: 'm',
        makhrajGroup: 'Asy-Syafatain (Dua Bibir)',
        makhrajDetail: 'Merapatkan kedua bibir dengan lembut disertai dengung alami (ghunnah).',
        forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' },
        harakat: {
          fathah: { glyph: 'مَ', sound: 'ma', note: 'Bunyi "ma" lembut.' },
          kasrah: { glyph: 'مِ', sound: 'mi', note: 'Bunyi "mi" lembut.' },
          dhammah: { glyph: 'مُ', sound: 'mu', note: 'Bunyi "mu" lembut.' },
          sukun: { glyph: 'مْ', sound: 'am', note: 'Bibir tertutup rapat dengan jelas.' },
        },
        tip: 'Saat bertasydid (مّ), tahan dengung sekitar 2 harakat.',
      },
      {
        id: 'nun', name: 'Nun', arabic: 'ن', transliteration: 'n',
        makhrajGroup: 'Al-Lisan (Ujung Lidah)',
        makhrajDetail: 'Ujung lidah menyentuh gusi atas sedikit di bawah makhraj Lam.',
        forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' },
        harakat: {
          fathah: { glyph: 'نَ', sound: 'na', note: 'Bunyi "na" tipis.' },
          kasrah: { glyph: 'نِ', sound: 'ni', note: 'Bunyi "ni" tipis.' },
          dhammah: { glyph: 'نُ', sound: 'nu', note: 'Bunyi "nu" tipis.' },
          sukun: { glyph: 'نْ', sound: 'an', note: 'Menjadi hukum Nun Sukun jika bertemu huruf hijaiyah.' },
        },
        tip: 'Satu titik di atas; saat bertasydid (نّ) wajib didengungkan 2 harakat.',
      },
      {
        id: 'wau', name: 'Wau', arabic: 'و', transliteration: 'w / u',
        makhrajGroup: 'Asy-Syafatain (Dua Bibir)',
        makhrajDetail: 'Membulatkan kedua bibir ke depan tanpa saling merapatkan penuh.',
        forms: { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو' },
        harakat: {
          fathah: { glyph: 'وَ', sound: 'wa', note: 'Bibir membulat lalu terbuka tipis.' },
          kasrah: { glyph: 'وِ', sound: 'wi', note: 'Bibir membulat lalu ke posisi kasrah.' },
          dhammah: { glyph: 'وُ', sound: 'wu', note: 'Bibir membulat stabil.' },
          sukun: { glyph: 'وْ', sound: 'aw / u', note: 'Menjadi mad setelah dhammah atau huruf lin setelah fathah.' },
        },
        tip: 'Tidak menyambung ke huruf setelahnya.',
      },
      {
        id: 'ha-kecil', name: 'Ha', arabic: 'هـ', transliteration: 'h (dada)',
        makhrajGroup: 'Al-Halq (Pangkal Tenggorokan)',
        makhrajDetail: 'Keluar dari tenggorokan paling bawah (pangkal tenggorokan) dengan nafas mengalir.',
        forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' },
        harakat: {
          fathah: { glyph: 'هَ', sound: 'ha', note: 'Hembusan halus dari pangkal tenggorokan.' },
          kasrah: { glyph: 'هِ', sound: 'hi', note: 'Lembut dan jernih.' },
          dhammah: { glyph: 'هُ', sound: 'hu', note: 'Lembut dengan bibir membulat.' },
          sukun: { glyph: 'هْ', sound: 'ah', note: 'Mengalirkan nafas halus.' },
        },
        tip: 'Bentuknya berubah-ubah sesuai posisi sambung (awal, tengah, akhir).',
      },
      {
        id: 'lam-alif', name: 'Lam Alif', arabic: 'لا', transliteration: 'laa',
        makhrajGroup: 'Gabungan Lam & Alif',
        makhrajDetail: 'Rangkaian huruf Lam yang bersambung dengan Alif (dibaca panjang 2 harakat saat mad).',
        forms: { isolated: 'لا', initial: 'لا', medial: 'ـلا', final: 'ـلا' },
        harakat: {
          fathah: { glyph: 'لَا', sound: 'laa', note: 'Dibaca panjang 2 harakat sebagai mad thabi\'i.' },
          kasrah: { glyph: 'لِا', sound: 'lii', note: 'Bentuk khusus gabungan lam dan alif.' },
          dhammah: { glyph: 'لُو', sound: 'luu', note: 'Bentuk gabungan dengan harakat dhammah/mad.' },
          sukun: { glyph: 'لاْ', sound: 'laa', note: 'Diperhatikan panjang pendeknya sesuai konteks kata.' },
        },
        tip: 'Sering dihitung sebagai huruf ke-29 dalam metode belajar Iqra.',
      },
      {
        id: 'hamzah', name: 'Hamzah', arabic: 'ء', transliteration: "' (hamzah)",
        makhrajGroup: 'Al-Halq (Pangkal Tenggorokan)',
        makhrajDetail: 'Keluar dari pangkal tenggorokan dengan penekanan tegas dan jelas (tidak memantul).',
        forms: { isolated: 'ء', initial: 'أ / إ', medial: 'ـؤـ / ـئـ', final: 'ء / ـء' },
        harakat: {
          fathah: { glyph: 'أَ', sound: 'a', note: 'Tegas dan jelas.' },
          kasrah: { glyph: 'إِ', sound: 'i', note: 'Tegas dan jelas.' },
          dhammah: { glyph: 'أُ', sound: 'u', note: 'Tegas dengan bibir membulat.' },
          sukun: { glyph: 'أْ', sound: "a'", note: 'Suara berhenti tegas tanpa pantulan qalqalah.' },
        },
        tip: 'Hamzah dapat menumpang pada Alif, Wau, Ya, atau berdiri sendiri.',
      },
      {
        id: 'ya', name: 'Ya', arabic: 'ي', transliteration: 'y / i',
        makhrajGroup: 'Al-Lisan (Tengah Lidah)',
        makhrajDetail: 'Tengah lidah terangkat ke arah langit-langit tengah.',
        forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' },
        harakat: {
          fathah: { glyph: 'يَ', sound: 'ya', note: 'Bunyi "ya" tipis dan ringan.' },
          kasrah: { glyph: 'يِ', sound: 'yi', note: 'Bunyi "yi" tipis.' },
          dhammah: { glyph: 'يُ', sound: 'yu', note: 'Bunyi "yu" tipis.' },
          sukun: { glyph: 'يْ', sound: 'ay / i', note: 'Menjadi mad setelah kasrah atau huruf lin setelah fathah.' },
        },
        tip: 'Dua titik berada di bawah; saat di awal/tengah tetap memiliki dua titik.',
      },
    ];

    const TAJWID_CATEGORIES = [
      { id: 'nun-sukun', label: 'Nun Sukun & Tanwin' },
      { id: 'mim-sukun', label: 'Mim Sukun' },
      { id: 'qalqalah-ghunnah', label: 'Qalqalah & Ghunnah' },
      { id: 'mad', label: 'Mad Thabi\'i' },
      { id: 'alif-lam', label: 'Alif Lam' },
      { id: 'tafkhim-tarqiq', label: 'Tebal & Tipis' },
      { id: 'waqaf', label: 'Waqaf & Tanda Baca' },
    ];

    const TAJWID_RULES = {
      'nun-sukun': [
        {
          name: 'Izhar Halqi (Jelas)',
          letters: 'ء ، هـ ، ع ، ح ، غ ، خ',
          exampleArabic: 'مِنْ عِلْمٍ',
          exampleLatin: "min 'ilmin",
          explanation: 'Nun sukun atau tanwin dibaca jelas tanpa dengung ketika bertemu salah satu dari 6 huruf tenggorokan (halqi).',
        },
        {
          name: 'Idgham Bighunnah (Melebur + Dengung)',
          letters: 'ي ، ن ، م ، و',
          exampleArabic: 'مَنْ يَقُوْلُ',
          exampleLatin: 'may yaquulu',
          explanation: 'Suara dileburkan ke huruf berikutnya sambil mendengung (2 harakat) jika berada di lain kata.',
        },
        {
          name: 'Idgham Bilaghunnah (Melebur Tanpa Dengung)',
          letters: 'ل ، ر',
          exampleArabic: 'مِنْ رَبِّهِمْ',
          exampleLatin: 'mir rabbihim',
          explanation: 'Suara nun sukun/tanwin dileburkan ke Lam atau Ra tanpa disertai dengung.',
        },
        {
          name: 'Iqlab (Mengubah ke Bunyi Mim)',
          letters: 'ب',
          exampleArabic: 'مِنْ بَعْدِ',
          exampleLatin: "mim ba'di",
          explanation: 'Nun sukun atau tanwin berubah menjadi bunyi "m" yang didengungkan saat bertemu huruf Ba.',
        },
        {
          name: 'Ikhfa Haqiqi (Samar + Dengung)',
          letters: '15 huruf selain izhar, idgham, dan iqlab',
          exampleArabic: 'مِنْ قَبْلُ',
          exampleLatin: 'min qablu',
          explanation: 'Bacaan disamarkan antara jelas dan lebur dengan dengung 2 harakat serta menyesuaikan tebal/tipis huruf berikutnya.',
        },
      ],
      'mim-sukun': [
        {
          name: 'Ikhfa Syafawi',
          letters: 'ب',
          exampleArabic: 'تَرْمِيْهِمْ بِحِجَارَةٍ',
          exampleLatin: 'tarmiihim bihijaarah',
          explanation: 'Mim sukun bertemu Ba dibaca samar dengan dengung sekitar 2 harakat.',
        },
        {
          name: 'Idgham Mitslain / Mimi',
          letters: 'م',
          exampleArabic: 'لَهُمْ مَا',
          exampleLatin: 'lahum maa',
          explanation: 'Mim sukun bertemu Mim berharakat disatukan menjadi satu Mim bertasydid dengan dengung 2 harakat.',
        },
        {
          name: 'Izhar Syafawi',
          letters: 'Selain huruf م dan ب',
          exampleArabic: 'هُمْ فِيْهَا',
          exampleLatin: 'hum fiihaa',
          explanation: 'Mim sukun dibaca jelas di bibir tanpa mendengung panjang.',
        },
      ],
      'qalqalah-ghunnah': [
        {
          name: 'Qalqalah Sughra & Kubra',
          letters: 'ق ، ط ، ب ، ج ، د',
          exampleArabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
          exampleLatin: 'qul huwallahu ahad',
          explanation: 'Pantulan suara pada huruf qalqalah yang bersukun: pantulan kecil di tengah kata (sughra) dan lebih tegas saat waqaf (kubra).',
        },
        {
          name: 'Ghunnah Musyaddadah',
          letters: 'نّ ، مّ',
          exampleArabic: 'إِنَّ ، ثُمَّ',
          exampleLatin: 'inna, tsumma',
          explanation: 'Huruf Nun dan Mim yang bertasydid wajib ditahan dengungnya selama 2 harakat.',
        },
      ],
      'mad': [
        {
          name: 'Mad Thabi\'i (Mad Asli)',
          letters: 'ا (setelah fathah) ، وْ (setelah dhammah) ، يْ (setelah kasrah)',
          exampleArabic: 'قَالَ ، يَقُوْلُ ، قِيْلَ',
          exampleLatin: 'qaala, yaquulu, qiila',
          explanation: 'Panjang bacaan standar 2 harakat (sekitar 1 ayunan ketukan normal) selama tidak diikuti hamzah atau sukun.',
        },
      ],
      'alif-lam': [
        {
          name: 'Alif Lam Qamariyah (Izhar Qamari)',
          letters: 'ء ، ب ، غ ، ح ، ج ، ك ، و ، خ ، ف ، ع ، ق ، ي ، م ، هـ (ابْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ)',
          exampleArabic: 'الْحَمْدُ ، الْكَوْثَرُ',
          exampleLatin: 'al-hamdu, al-kawtsaru',
          explanation: 'Lam sukun pada ال dibaca jelas (izhar) dengan tanda sukun tertulis dan diikuti huruf yang tidak bertasydid.',
        },
        {
          name: 'Alif Lam Syamsiyah (Idgham Syamsi)',
          letters: 'ط ، ث ، ص ، ر ، ت ، ض ، ذ ، ن ، د ، س ، ظ ، ز ، ش ، ل (14 huruf)',
          exampleArabic: 'الشَّمْسُ ، النَّاسُ',
          exampleLatin: 'asy-syamsu, an-naasu',
          explanation: 'Bunyi "al" melebur langsung ke huruf syamsiyah setelahnya yang umumnya bertasydid, sehingga bunyi "l" tidak terdengar.',
        },
      ],
      'tafkhim-tarqiq': [
        {
          name: 'Hukum Ra (Tebal & Tipis)',
          letters: 'ر',
          exampleArabic: 'رَبُّنَا ، رِزْقًا',
          exampleLatin: 'rabbunaa (tebal), rizqan (tipis)',
          explanation: 'Ra dibaca tebal (tafkhim) jika berharakat fathah/dhammah atau sukun setelah fathah/dhammah; dibaca tipis (tarqiq) jika berharakat kasrah atau sukun setelah kasrah asli.',
        },
        {
          name: 'Lafadz Allah (Jalalah)',
          letters: 'اللّٰه',
          exampleArabic: 'هُوَ اللَّهُ ، بِسْمِ اللَّهِ',
          exampleLatin: 'huwallahu (tebal), bismillahi (tipis)',
          explanation: 'Lam pada lafaz Allah dibaca tebal jika didahului fathah atau dhammah, dan dibaca tipis jika didahului kasrah.',
        },
      ],
      'waqaf': [
        {
          name: 'Waqaf & Sukun Akhir Ayat',
          letters: 'مـ ، لا ، ج ، صلى ، قلى',
          exampleArabic: 'الْعَالَمِينَ ← الْعَالَمِينْ',
          exampleLatin: 'al-\'aalamiina → al-\'aalamiin',
          explanation: 'Saat berhenti (waqaf) di akhir kata/ayat, harakat terakhir umumnya disukunkan (atau mengikuti kaidah mad \'aridh lissukun / qalqalah kubra bila huruf qalqalah).',
        },
        {
          name: 'Tanda Waqaf Umum',
          letters: 'مـ (wajib berhenti) ، لا (jangan berhenti) ، ج (boleh berhenti/lanjut)',
          exampleArabic: 'قَالَ ۖ ثُمَّ',
          exampleLatin: 'perhatikan tanda di atas/akhir lafaz',
          explanation: 'Tanda مـ menandakan waqaf lazim (lebih baik berhenti agar makna tidak berubah), sedangkan لا menandakan larangan berhenti pada tanda tersebut bila kalimat bersambung.',
        },
      ],
    };

    const QURAN_STAGES = [
      {
        id: 'stage-1',
        shortTitle: 'Tahap 1',
        title: 'Tahap 1: Huruf & Harakat',
        goal: 'Membiasakan bunyi huruf dasar berharakat fathah (-a), kasrah (-i), dan dhammah (-u) tanpa terputus.',
        lessons: [
          {
            id: 's1-l1',
            title: 'Latihan 1 • Fathah Dasar',
            focus: 'Bunyi -a pendek & jelas',
            variants: [
              { label: 'Latihan 1', arabic: 'كَتَبَ', latin: 'ka - ta - ba', meaning: 'Rangkaian 3 huruf berharakat fathah', parts: ['كَ', 'تَ', 'بَ'] },
              { label: 'Latihan 2', arabic: 'سَجَدَ', latin: 'sa - ja - da', meaning: 'Latihan fathah huruf tipis & jim', parts: ['سَ', 'جَ', 'دَ'] },
              { label: 'Latihan 3', arabic: 'ذَهَبَ', latin: 'dza - ha - ba', meaning: 'Latihan dzal, ha, dan ba fathah', parts: ['ذَ', 'هَ', 'بَ'] },
              { label: 'Latihan 4', arabic: 'نَصَرَ', latin: 'na - sha - ra', meaning: 'Latihan nun, shad tebal, dan ra fathah', parts: ['نَ', 'صَ', 'رَ'] },
            ],
          },
          {
            id: 's1-l2',
            title: 'Latihan 2 • Gabungan Fathah & Kasrah',
            focus: 'Pindah bunyi -a ke -i',
            variants: [
              { label: 'Latihan 1', arabic: 'عَلِمَ', latin: "'a - li - ma", meaning: 'Latihan ain fathah, lam kasrah, mim fathah', parts: ['عَ', 'لِ', 'مَ'] },
              { label: 'Latihan 2', arabic: 'حَمِدَ', latin: 'ha - mi - da', meaning: 'Latihan ha, mim kasrah, dan dal fathah', parts: ['حَ', 'مِ', 'دَ'] },
              { label: 'Latihan 3', arabic: 'رَحِمَ', latin: 'ra - hi - ma', meaning: 'Latihan ra, ha kasrah, dan mim fathah', parts: ['رَ', 'حِ', 'مَ'] },
            ],
          },
          {
            id: 's1-l3',
            title: 'Latihan 3 • Fathah, Kasrah & Dhammah',
            focus: 'Bibir membulat pada bunyi -u',
            variants: [
              { label: 'Latihan 1', arabic: 'كُتِبَ', latin: 'ku - ti - ba', meaning: 'Dhammah pada kaf, kasrah pada ta, fathah pada ba', parts: ['كُ', 'تِ', 'بَ'] },
              { label: 'Latihan 2', arabic: 'رُزِقَ', latin: 'ru - zi - qa', meaning: 'Dhammah pada ra, kasrah pada zai, fathah pada qaf', parts: ['رُ', 'زِ', 'قَ'] },
              { label: 'Latihan 3', arabic: 'ضُرِبَ', latin: 'dhu - ri - ba', meaning: 'Dhammah tebal pada dhad, kasrah pada ra, fathah pada ba', parts: ['ضُ', 'رِ', 'بَ'] },
            ],
          },
        ],
      },
      {
        id: 'stage-2',
        shortTitle: 'Tahap 2',
        title: 'Tahap 2: Huruf Bersambung',
        goal: 'Mengenali bentuk huruf yang berubah di awal, tengah, dan akhir kata serta huruf non-penyambung.',
        lessons: [
          {
            id: 's2-l1',
            title: 'Latihan 1 • Sambung Awal & Tengah',
            focus: 'Menjaga titik & bentuk huruf',
            variants: [
              { label: 'Latihan 1', arabic: 'يَكْتُبُ', latin: 'yak - tu - bu', meaning: 'Huruf ya di awal, kaf-ta di tengah, ba di akhir', parts: ['يَـ', 'ـكْـ', 'ـتُـ', 'ـبُ'] },
              { label: 'Latihan 2', arabic: 'يَسْمَعُ', latin: "yas - ma - 'u", meaning: 'Huruf ya di awal, sin-mim di tengah, ain di akhir', parts: ['يَـ', 'ـسْـ', 'ـمَـ', 'ـعُ'] },
              { label: 'Latihan 3', arabic: 'يَنْصُرُ', latin: 'yan - shu - ru', meaning: 'Huruf ya di awal, nun-shad di tengah, ra di akhir', parts: ['يَـ', 'ـنْـ', 'ـصُـ', 'ـرُ'] },
            ],
          },
          {
            id: 's2-l2',
            title: 'Latihan 2 • Huruf Lepas di Tengah',
            focus: 'Alif, Dal, Dzal, Ra, Zai, Wau',
            variants: [
              { label: 'Latihan 1', arabic: 'خَلَقَ', latin: 'kha - la - qa', meaning: 'Huruf sambung hingga qaf di akhir', parts: ['خَـ', 'ـلَـ', 'ـقَ'] },
              { label: 'Latihan 2', arabic: 'قَدَرَ', latin: 'qa - da - ra', meaning: 'Dal dan ra tidak menyambung ke huruf setelahnya', parts: ['قَـ', 'دَ', 'رَ'] },
              { label: 'Latihan 3', arabic: 'وَرَدَ', latin: 'wa - ra - da', meaning: 'Wau dan ra lepas ke kiri, dal di akhir', parts: ['وَ', 'رَ', 'دَ'] },
            ],
          },
        ],
      },
      {
        id: 'stage-3',
        shortTitle: 'Tahap 3',
        title: 'Tahap 3: Mad, Sukun & Tasydid',
        goal: 'Melatih panjang bacaan 2 harakat (Mad Thabi\'i), huruf sukun/qalqalah, dan tasydid.',
        lessons: [
          {
            id: 's3-l1',
            title: 'Latihan 1 • Mad Thabi\'i (2 Harakat)',
            focus: 'Panjang alif, wau sukun & ya sukun',
            variants: [
              { label: 'Latihan 1', arabic: 'قَالَ', latin: 'qaa - la', meaning: 'Qaf fathah + alif dibaca panjang 2 harakat', parts: ['قَا', 'لَ'] },
              { label: 'Latihan 2', arabic: 'يَقُوْلُ', latin: 'ya - quu - lu', meaning: 'Qaf dhammah + wau sukun dibaca panjang 2 harakat', parts: ['يَـ', 'قُو', 'لُ'] },
              { label: 'Latihan 3', arabic: 'قِيْلَ', latin: 'qii - la', meaning: 'Qaf kasrah + ya sukun dibaca panjang 2 harakat', parts: ['قِي', 'لَ'] },
            ],
          },
          {
            id: 's3-l2',
            title: 'Latihan 2 • Sukun, Qalqalah & Tasydid',
            focus: 'Pantulan sukun & dengung tasydid',
            variants: [
              { label: 'Latihan 1', arabic: 'اِقْرَأْ', latin: "iq - ra'", meaning: 'Qaf sukun memantul tipis, ra fathah, hamzah sukun', parts: ['اِقْـ', 'ـرَأْ'] },
              { label: 'Latihan 2', arabic: 'رَبَّنَا', latin: 'rab - ba - naa', meaning: 'Ba bertasydid ditekan, nun fathah + alif mad 2 harakat', parts: ['رَبَّـ', 'ـنَا'] },
              { label: 'Latihan 3', arabic: 'مِنْ رَبِّهِمْ', latin: 'mir - rab - bi - him', meaning: 'Idgham bilaghunnah & ba bertasydid', parts: ['مِنْ', 'رَبِّـ', 'ـهِمْ'] },
            ],
          },
        ],
      },
      {
        id: 'stage-4',
        shortTitle: 'Tahap 4',
        title: 'Tahap 4: Rangkai Kata Ayat',
        goal: 'Merangkai beberapa kata pendek berurutan dari kanan ke kiri sebelum membaca ayat penuh.',
        lessons: [
          {
            id: 's4-l1',
            title: 'Latihan 1 • Rangkaian 2 Kata',
            focus: 'Menyambung bunyi antar-kata',
            variants: [
              { label: 'Latihan 1', arabic: 'رَبِّ الْعَالَمِينَ', latin: "rab - bil - 'aa - la - mii - na", meaning: 'Tuhan seluruh alam', parts: ['رَبِّ', 'الْعَالَمِينَ'] },
              { label: 'Latihan 2', arabic: 'مَالِكِ يَوْمِ الدِّينِ', latin: 'maa - li - ki yaw - mid - diin', meaning: 'Pemilik hari pembalasan', parts: ['مَالِكِ', 'يَوْمِ', 'الدِّينِ'] },
              { label: 'Latihan 3', arabic: 'قُلْ هُوَ اللَّهُ', latin: 'qul hu - wal - laa - hu', meaning: 'Katakanlah: Dialah Allah', parts: ['قُلْ', 'هُوَ', 'اللَّهُ'] },
            ],
          },
          {
            id: 's4-l2',
            title: 'Latihan 2 • Rangkaian 3 Kata',
            focus: 'Menjaga kesinambungan harakat & mad',
            variants: [
              { label: 'Latihan 1', arabic: 'إِيَّاكَ نَعْبُدُ', latin: "iy - yaa - ka na' - bu - du", meaning: 'Hanya kepada-Mu kami menyembah', parts: ['إِيَّاكَ', 'نَعْبُدُ'] },
              { label: 'Latihan 2', arabic: 'مِنْ شَرِّ مَا خَلَقَ', latin: 'min syar - ri maa kha - la - qa', meaning: 'Dari kejahatan makhluk yang Dia ciptakan', parts: ['مِنْ شَرِّ', 'مَا', 'خَلَقَ'] },
              { label: 'Latihan 3', arabic: 'إِذَا جَاءَ نَصْرُ اللَّهِ', latin: 'i - dzaa jaa - a nash - rul - laa - hi', meaning: 'Apabila telah datang pertolongan Allah', parts: ['إِذَا جَاءَ', 'نَصْرُ', 'اللَّهِ'] },
            ],
          },
        ],
      },
      {
        id: 'stage-5',
        shortTitle: 'Tahap 5',
        title: 'Tahap 5: Baca Ayat Utuh',
        goal: 'Membaca ayat Al-Qur\'an secara utuh dengan memperhatikan panjang pendek dan tanda baca.',
        lessons: [
          {
            id: 's5-l1',
            title: 'Latihan 1 • Ayat Pendek Pilihan (Al-Ikhlas)',
            focus: 'Membaca ayat utuh dengan tenang',
            variants: [
              { label: 'Ayat 1', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', latin: 'qul hu - wal - laa - hu a - had', meaning: 'QS. Al-Ikhlas: 1 — Katakanlah: Dialah Allah, Yang Maha Esa.', parts: ['قُلْ', 'هُوَ اللَّهُ', 'أَحَدٌ'] },
              { label: 'Ayat 2', arabic: 'اللَّهُ الصَّمَدُ', latin: 'al - laa - hush - sha - mad', meaning: 'QS. Al-Ikhlas: 2 — Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu.', parts: ['اللَّهُ', 'الصَّمَدُ'] },
              { label: 'Ayat 3', arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', latin: 'lam ya - lid wa - lam yuu - lad', meaning: 'QS. Al-Ikhlas: 3 — Dia tiada beranak dan tidak pula diperanakkan.', parts: ['لَمْ يَلِدْ', 'وَلَمْ', 'يُولَدْ'] },
            ],
          },
          {
            id: 's5-l2',
            title: 'Latihan 2 • Ayat Pendek Pilihan (Al-\'Asr & Al-Kautsar)',
            focus: 'Kelancaran bacaan sebelum masuk hafalan surah',
            variants: [
              { label: 'Al-\'Asr : 1', arabic: 'وَالْعَصْرِ', latin: "wal - 'ash - ri", meaning: 'QS. Al-\'Asr: 1 — Demi masa.', parts: ['وَالْعَصْرِ'] },
              { label: 'Al-Kautsar : 1', arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', latin: "in - naa a' - thay - naa - kal - kaw - tsar", meaning: 'QS. Al-Kautsar: 1 — Sungguh, Kami telah memberimu nikmat yang banyak.', parts: ['إِنَّا', 'أَعْطَيْنَاكَ', 'الْكَوْثَرَ'] },
              { label: 'Al-Kautsar : 2', arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', latin: 'fa - shal - li li - rab - bi - ka wan - har', meaning: 'QS. Al-Kautsar: 2 — Maka laksanakanlah salat karena Tuhanmu, dan berkurbanlah.', parts: ['فَصَلِّ', 'لِرَبِّكَ', 'وَانْحَرْ'] },
            ],
          },
        ],
      },
    ];

    const QUIZ_QUESTIONS = [
      {
        prompt: 'ث',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ta', 'Tsa', 'Ba', 'Jim'],
        answer: 1,
        explanation: 'Huruf ث adalah Tsa, memiliki 3 titik di atas dan keluar dari ujung lidah.',
      },
      {
        prompt: 'صَ',
        question: 'Bagaimana pelafalan huruf berharakat di atas?',
        options: ['Sa', 'Sya', 'Sha', 'Za'],
        answer: 2,
        explanation: 'صَ dibaca "Sha" secara tebal, berbeda dengan سَ (Sa) yang tipis.',
      },
      {
        prompt: 'ـعـ',
        question: 'Ini adalah bentuk tengah dari huruf apa?',
        options: ['Ghain', 'Ain', 'Fa', 'Qaf'],
        answer: 1,
        explanation: 'ـعـ adalah bentuk tengah dari huruf Ain (ع) yang tidak bertitik.',
      },
      {
        prompt: 'مِنْ عِلْمٍ',
        question: 'Apakah nama hukum bacaan pada lafaz di atas?',
        options: ['Ikhfa Haqiqi', 'Idgham Bighunnah', 'Izhar Halqi', 'Iqlab'],
        answer: 2,
        explanation: 'Nun sukun bertemu ع (salah satu huruf halqi) dibaca jelas (Izhar Halqi).',
      },
      {
        prompt: 'قْ',
        question: 'Sifat apa yang muncul saat huruf Qaf berharakat sukun?',
        options: ['Qalqalah (pantulan)', 'Mad panjang 6 harakat', 'Idgham bilaghunnah', 'Iqlab'],
        answer: 0,
        explanation: 'Qaf termasuk huruf qalqalah sehingga memiliki pantulan saat sukun.',
      },
      {
        prompt: 'نّ',
        question: 'Berapa harakat panjang dengung pada huruf di atas?',
        options: ['1 harakat', '2 harakat', '4 harakat', 'Tanpa dengung'],
        answer: 1,
        explanation: 'Nun atau Mim bertasydid (ghunnah musyaddadah) dibaca dengung 2 harakat.',
      },
      {
        prompt: 'ظ',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Tha', 'Zha', 'Dhad', 'Shad'],
        answer: 1,
        explanation: 'Huruf ظ adalah Zha, berkarakter tebal dan memiliki 1 titik di atas.',
      },
      {
        prompt: 'غ',
        question: 'Bagaimana membedakan huruf Ghain (غ) dengan Ain (ع)?',
        options: ['Ghain memiliki 1 titik di atas', 'Ghain memiliki 2 titik di bawah', 'Ghain tidak punya tangkai', 'Ghain dibaca tipis'],
        answer: 0,
        explanation: 'Bentuk dasar Ghain dan Ain mirip, tetapi Ghain memiliki 1 titik di atas dan dibaca tebal.',
      },
      {
        prompt: 'ـبـ',
        question: 'Posisi penulisan manakah yang ditunjukkan oleh potongan huruf di atas?',
        options: ['Tunggal', 'Awal kata', 'Tengah kata', 'Akhir kata'],
        answer: 2,
        explanation: 'ـبـ memiliki garis sambung di kanan dan kiri sehingga merupakan bentuk tengah dari Ba.',
      },
      {
        prompt: 'رِ',
        question: 'Bagaimana bacaan huruf Ra berharakat kasrah di atas?',
        options: ['Ri (tipis / tarqiq)', 'Ra (tebal / tafkhim)', 'Ru (tebal)', 'Ar (memantul)'],
        answer: 0,
        explanation: 'Ra berharakat kasrah (رِ) umumnya dibaca tipis (tarqiq).',
      },
      {
        prompt: 'قَا',
        question: 'Berapa harakat panjang bacaan huruf pada contoh di atas?',
        options: ['1 harakat', '2 harakat', '4 harakat', '6 harakat'],
        answer: 1,
        explanation: 'Qaf fathah diikuti Alif merupakan Mad Thabi\'i yang dibaca panjang 2 harakat.',
      },
      {
        prompt: 'مَنْ يَقُوْلُ',
        question: 'Apakah hukum bacaan ketika nun sukun bertemu huruf Ya (ي) pada contoh di atas?',
        options: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Izhar Halqi', 'Izhar Syafawi'],
        answer: 0,
        explanation: 'Nun sukun bertemu Ya (salah satu huruf ي ، ن ، م ، و) dibaca melebur disertai dengung (Idgham Bighunnah).',
      },
      {
        prompt: 'مِنْ رَبِّهِمْ',
        question: 'Apakah hukum bacaan ketika nun sukun bertemu huruf Ra (ر) pada contoh di atas?',
        options: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Iqlab', 'Ikhfa Haqiqi'],
        answer: 1,
        explanation: 'Nun sukun bertemu Ra termasuk Idgham Bilaghunnah: melebur ke Ra tanpa dengung.',
      },
      {
        prompt: 'مِنْ بَعْدِ',
        question: 'Bunyi apa yang muncul saat nun sukun bertemu huruf Ba (ب) pada hukum Iqlab?',
        options: ['Bunyi Mim mendengung', 'Bunyi Nun jelas', 'Bunyi Sin mendesis', 'Tanpa dengung'],
        answer: 0,
        explanation: 'Pada hukum Iqlab, nun sukun/tanwin bertemu Ba berubah menjadi bunyi "m" yang didengungkan.',
      },
      {
        prompt: 'مِنْ قَبْلُ',
        question: 'Apakah hukum bacaan pada lafaz di atas saat nun sukun bertemu Qaf (ق)?',
        options: ['Izhar Halqi', 'Ikhfa Haqiqi', 'Idgham Bilaghunnah', 'Izhar Syafawi'],
        answer: 1,
        explanation: 'Qaf termasuk huruf Ikhfa Haqiqi sehingga dibaca samar dengan dengung 2 harakat dan bernuansa tebal.',
      },
      {
        prompt: 'لَهُمْ مَا',
        question: 'Apakah nama hukum bacaan ketika mim sukun bertemu mim berharakat?',
        options: ['Ikhfa Syafawi', 'Idgham Mitslain / Mimi', 'Izhar Syafawi', 'Qalqalah Kubra'],
        answer: 1,
        explanation: 'Mim sukun bertemu Mim berharakat disatukan menjadi satu Mim bertasydid dengan dengung 2 harakat.',
      },
      {
        prompt: 'هُمْ فِيْهَا',
        question: 'Bagaimana cara membaca mim sukun saat bertemu huruf Fa (ف) pada contoh di atas?',
        options: ['Dibaca jelas (Izhar Syafawi)', 'Dilebur ke Fa', 'Diubah jadi bunyi Ba', 'Dipantulkan'],
        answer: 0,
        explanation: 'Fa bukan huruf Mim maupun Ba, sehingga mim sukun dibaca jelas di bibir (Izhar Syafawi).',
      },
      {
        prompt: 'ثُمَّ',
        question: 'Huruf bertasydid pada kata di atas adalah huruf apa?',
        options: ['Nun bertasydid', 'Mim bertasydid', 'Tsa bertasydid', 'Ba bertasydid'],
        answer: 1,
        explanation: 'ثُمَّ memiliki Mim bertasydid (مّ) yang wajib ditahan dengungnya selama 2 harakat.',
      },
      {
        prompt: 'حَ',
        question: 'Dari manakah makhraj huruf Ha (ح) keluar?',
        options: ['Tenggorokan tengah (Al-Halq)', 'Dua bibir (Asy-Syafatain)', 'Ujung lidah', 'Rongga mulut'],
        answer: 0,
        explanation: 'Huruf Ha (ح) keluar dari tenggorokan bagian tengah dengan hembusan nafas hangat.',
      },
      {
        prompt: 'بْ',
        question: 'Apa jenis pantulan yang terjadi pada huruf Ba sukun di tengah kata?',
        options: ['Qalqalah Sughra (pantulan kecil)', 'Mad Lazim', 'Ghunnah', 'Idgham'],
        answer: 0,
        explanation: 'Huruf qalqalah yang bersukun di tengah kata memiliki pantulan ringan yang disebut Qalqalah Sughra.',
      },
      {
        prompt: 'ا',
        question: 'Apakah nama huruf hijaiyah pertama di atas?',
        options: ['Alif', 'Lam', 'Hamzah', 'Ba'],
        answer: 0,
        explanation: 'Huruf ا adalah Alif, huruf pertama dalam urutan hijaiyah.',
      },
      {
        prompt: 'ب',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ta', 'Ba', 'Tsa', 'Nun'],
        answer: 1,
        explanation: 'Huruf ب adalah Ba, memiliki satu titik di bawah badan huruf.',
      },
      {
        prompt: 'ت',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Tsa', 'Ta', 'Jim', 'Ya'],
        answer: 1,
        explanation: 'Huruf ت adalah Ta, memiliki dua titik di atas.',
      },
      {
        prompt: 'ج',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ha', 'Kha', 'Jim', 'Dal'],
        answer: 2,
        explanation: 'Huruf ج adalah Jim, memiliki satu titik di tengah perut huruf.',
      },
      {
        prompt: 'ح',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Jim', 'Ha', 'Kha', 'Ain'],
        answer: 1,
        explanation: 'Huruf ح adalah Ha tanpa titik yang keluar dari tenggorokan tengah.',
      },
      {
        prompt: 'خ',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ha', 'Kha', 'Ghain', 'Dal'],
        answer: 1,
        explanation: 'Huruf خ adalah Kha, memiliki satu titik di atas dan berbunyi tebal.',
      },
      {
        prompt: 'د',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Dzal', 'Dal', 'Ra', 'Zai'],
        answer: 1,
        explanation: 'Huruf د adalah Dal tanpa titik dan tidak menyambung ke kiri.',
      },
      {
        prompt: 'ذ',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Dal', 'Dzal', 'Zai', 'Ra'],
        answer: 1,
        explanation: 'Huruf ذ adalah Dzal, memiliki satu titik di atas dan tidak menyambung ke kiri.',
      },
      {
        prompt: 'ر',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Zai', 'Ra', 'Wau', 'Dal'],
        answer: 1,
        explanation: 'Huruf ر adalah Ra tanpa titik dan tidak menyambung ke kiri.',
      },
      {
        prompt: 'ز',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ra', 'Zai', 'Dzal', 'Sin'],
        answer: 1,
        explanation: 'Huruf ز adalah Zai, memiliki satu titik di atas dan berdesis lembut.',
      },
      {
        prompt: 'س',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Syin', 'Sin', 'Shad', 'Dhad'],
        answer: 1,
        explanation: 'Huruf س adalah Sin tanpa titik dan dibaca tipis.',
      },
      {
        prompt: 'ش',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Sin', 'Syin', 'Shad', 'Kaf'],
        answer: 1,
        explanation: 'Huruf ش adalah Syin, memiliki tiga titik di atas dengan angin menyebar.',
      },
      {
        prompt: 'ص',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Sin', 'Dhad', 'Shad', 'Tha'],
        answer: 2,
        explanation: 'Huruf ص adalah Shad, berbunyi tebal tanpa titik.',
      },
      {
        prompt: 'ض',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Shad', 'Dhad', 'Zha', 'Ghain'],
        answer: 1,
        explanation: 'Huruf ض adalah Dhad, memiliki satu titik di atas dan keluar dari sisi lidah.',
      },
      {
        prompt: 'ط',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Zha', 'Tha', 'Kaf', 'Lam'],
        answer: 1,
        explanation: 'Huruf ط adalah Tha, tebal tanpa titik dan termasuk huruf qalqalah.',
      },
      {
        prompt: 'ع',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ghain', 'Ain', 'Fa', 'Qaf'],
        answer: 1,
        explanation: 'Huruf ع adalah Ain tanpa titik yang keluar dari tenggorokan tengah.',
      },
      {
        prompt: 'ف',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Qaf', 'Fa', 'Kaf', 'Wau'],
        answer: 1,
        explanation: 'Huruf ف adalah Fa, memiliki satu titik di atas dengan kepala bulat lonjong.',
      },
      {
        prompt: 'ق',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Fa', 'Qaf', 'Kaf', 'Lam'],
        answer: 1,
        explanation: 'Huruf ق adalah Qaf, memiliki dua titik di atas dan berbunyi tebal.',
      },
      {
        prompt: 'ك',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Qaf', 'Kaf', 'Lam', 'Mim'],
        answer: 1,
        explanation: 'Huruf ك adalah Kaf tanpa titik dan dibaca tipis.',
      },
      {
        prompt: 'ل',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Kaf', 'Lam', 'Alif', 'Nun'],
        answer: 1,
        explanation: 'Huruf ل adalah Lam dengan tangkai menjulang ke atas.',
      },
      {
        prompt: 'م',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Nun', 'Mim', 'Ha', 'Wau'],
        answer: 1,
        explanation: 'Huruf م adalah Mim yang keluar dari dua bibir.',
      },
      {
        prompt: 'ن',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ba', 'Nun', 'Ya', 'Lam'],
        answer: 1,
        explanation: 'Huruf ن adalah Nun, memiliki satu titik di atas.',
      },
      {
        prompt: 'و',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ra', 'Zai', 'Wau', 'Ya'],
        answer: 2,
        explanation: 'Huruf و adalah Wau, tidak menyambung ke kiri dan membulatkan bibir.',
      },
      {
        prompt: 'هـ',
        question: 'Apakah nama huruf hijaiyah di atas?',
        options: ['Ha (tenggorokan tengah)', 'Ha (pangkal tenggorokan)', 'Hamzah', 'Mim'],
        answer: 1,
        explanation: 'Huruf هـ adalah Ha yang keluar dari pangkal tenggorokan.',
      },
      {
        prompt: 'لا',
        question: 'Apakah nama gabungan huruf di atas?',
        options: ['Lam Alif', 'Alif Lam', 'Lam Hamzah', 'Nun Alif'],
        answer: 0,
        explanation: 'لا adalah gabungan huruf Lam dan Alif (Lam Alif).',
      },
      {
        prompt: 'ء',
        question: 'Apakah nama huruf di atas?',
        options: ['Alif', 'Hamzah', 'Ain', 'Ghain'],
        answer: 1,
        explanation: 'ء adalah Hamzah yang keluar tegas dari pangkal tenggorokan.',
      },
      {
        prompt: 'ي',
        question: 'Apakah nama huruf hijaiyah terakhir pada urutan standar di atas?',
        options: ['Nun', 'Ta', 'Ya', 'Jim'],
        answer: 2,
        explanation: 'Huruf ي adalah Ya, memiliki dua titik di bawah.',
      },
      {
        prompt: 'بَ',
        question: 'Bagaimana bunyi huruf berharakat fathah di atas?',
        options: ['Ba', 'Bi', 'Bu', 'Ab'],
        answer: 0,
        explanation: 'Ba berharakat fathah (بَ) dibaca "Ba".',
      },
      {
        prompt: 'بِ',
        question: 'Bagaimana bunyi huruf berharakat kasrah di atas?',
        options: ['Ba', 'Bi', 'Bu', 'Ib'],
        answer: 1,
        explanation: 'Ba berharakat kasrah (بِ) dibaca "Bi".',
      },
      {
        prompt: 'بُ',
        question: 'Bagaimana bunyi huruf berharakat dhammah di atas?',
        options: ['Ba', 'Bi', 'Bu', 'Ub'],
        answer: 2,
        explanation: 'Ba berharakat dhammah (بُ) dibaca "Bu".',
      },
      {
        prompt: 'تَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ta', 'Ti', 'Tu', 'Tsa'],
        answer: 0,
        explanation: 'تَ dibaca "Ta".',
      },
      {
        prompt: 'تِ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ta', 'Ti', 'Tu', 'Tsi'],
        answer: 1,
        explanation: 'تِ dibaca "Ti".',
      },
      {
        prompt: 'تُ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ta', 'Ti', 'Tu', 'Tsu'],
        answer: 2,
        explanation: 'تُ dibaca "Tu".',
      },
      {
        prompt: 'ثَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ta', 'Tsa', 'Tsi', 'Tsu'],
        answer: 1,
        explanation: 'ثَ dibaca "Tsa" dengan ujung lidah menyentuh ujung gigi seri atas.',
      },
      {
        prompt: 'جَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ja', 'Ji', 'Ju', 'Ha'],
        answer: 0,
        explanation: 'جَ dibaca "Ja".',
      },
      {
        prompt: 'جِ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ja', 'Ji', 'Ju', 'Hi'],
        answer: 1,
        explanation: 'جِ dibaca "Ji".',
      },
      {
        prompt: 'جُ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ja', 'Ji', 'Ju', 'Hu'],
        answer: 2,
        explanation: 'جُ dibaca "Ju".',
      },
      {
        prompt: 'خَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ha', 'Kha', 'Khi', 'Khu'],
        answer: 1,
        explanation: 'خَ dibaca "Kha" secara tebal.',
      },
      {
        prompt: 'دَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Da', 'Di', 'Du', 'Dza'],
        answer: 0,
        explanation: 'دَ dibaca "Da".',
      },
      {
        prompt: 'ذَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Da', 'Dza', 'Za', 'Ra'],
        answer: 1,
        explanation: 'ذَ dibaca "Dza".',
      },
      {
        prompt: 'رَ',
        question: 'Bagaimana bacaan Ra berharakat fathah di atas?',
        options: ['Ra (tebal)', 'Ri (tipis)', 'Ru (tebal)', 'Za'],
        answer: 0,
        explanation: 'Ra berharakat fathah (رَ) dibaca tebal (tafkhim).',
      },
      {
        prompt: 'رُ',
        question: 'Bagaimana bacaan Ra berharakat dhammah di atas?',
        options: ['Ra', 'Ri', 'Ru (tebal)', 'Zu'],
        answer: 2,
        explanation: 'Ra berharakat dhammah (رُ) dibaca tebal (tafkhim).',
      },
      {
        prompt: 'زَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ra', 'Za', 'Sa', 'Sya'],
        answer: 1,
        explanation: 'زَ dibaca "Za".',
      },
      {
        prompt: 'سَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Sa (tipis)', 'Sya', 'Sha (tebal)', 'Za'],
        answer: 0,
        explanation: 'سَ dibaca "Sa" tipis.',
      },
      {
        prompt: 'شَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Sa', 'Sya', 'Sha', 'Ja'],
        answer: 1,
        explanation: 'شَ dibaca "Sya".',
      },
      {
        prompt: 'ضَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Sha', 'Dha', 'Zha', 'Da'],
        answer: 1,
        explanation: 'ضَ dibaca "Dha" secara tebal.',
      },
      {
        prompt: 'طَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ta', 'Tha', 'Zha', 'Ka'],
        answer: 1,
        explanation: 'طَ dibaca "Tha" secara tebal.',
      },
      {
        prompt: 'ظَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Tha', 'Zha', 'Dza', 'Dha'],
        answer: 1,
        explanation: 'ظَ dibaca "Zha" secara tebal.',
      },
      {
        prompt: 'عَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ["'A (tenggorokan tengah)", 'Gha', 'A', 'Ha'],
        answer: 0,
        explanation: "عَ dibaca 'A dari tenggorokan tengah.",
      },
      {
        prompt: 'غَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ["'A", 'Gha', 'Qa', 'Ka'],
        answer: 1,
        explanation: 'غَ dibaca "Gha" secara tebal.',
      },
      {
        prompt: 'فَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Fa', 'Qa', 'Ka', 'Wa'],
        answer: 0,
        explanation: 'فَ dibaca "Fa".',
      },
      {
        prompt: 'قَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ka', 'Qa', 'Fa', 'Gha'],
        answer: 1,
        explanation: 'قَ dibaca "Qa" dari pangkal lidah belakang.',
      },
      {
        prompt: 'كَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Qa', 'Ka', 'La', 'Ma'],
        answer: 1,
        explanation: 'كَ dibaca "Ka" secara tipis.',
      },
      {
        prompt: 'لَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ka', 'La', 'Na', 'Ra'],
        answer: 1,
        explanation: 'لَ dibaca "La".',
      },
      {
        prompt: 'مَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Na', 'Ma', 'Ba', 'Wa'],
        answer: 1,
        explanation: 'مَ dibaca "Ma".',
      },
      {
        prompt: 'نَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Ma', 'Na', 'Ba', 'Ya'],
        answer: 1,
        explanation: 'نَ dibaca "Na".',
      },
      {
        prompt: 'وَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Wa', 'Wu', 'Wi', 'Ya'],
        answer: 0,
        explanation: 'وَ dibaca "Wa".',
      },
      {
        prompt: 'يَ',
        question: 'Bagaimana bunyi huruf berharakat di atas?',
        options: ['Wa', 'Ya', 'Yi', 'Yu'],
        answer: 1,
        explanation: 'يَ dibaca "Ya".',
      },
      {
        prompt: 'بـ',
        question: 'Posisi penulisan manakah yang ditunjukkan oleh potongan huruf di atas?',
        options: ['Awal kata', 'Tengah kata', 'Akhir kata', 'Tunggal'],
        answer: 0,
        explanation: 'بـ adalah bentuk awal huruf Ba yang menyambung ke huruf berikutnya.',
      },
      {
        prompt: 'ـب',
        question: 'Posisi penulisan manakah yang ditunjukkan oleh potongan huruf di atas?',
        options: ['Awal kata', 'Tengah kata', 'Akhir kata', 'Harakat sukun'],
        answer: 2,
        explanation: 'ـب adalah bentuk akhir huruf Ba yang tersambung dari huruf sebelumnya.',
      },
      {
        prompt: 'ـسـ',
        question: 'Ini adalah bentuk tengah dari huruf apa?',
        options: ['Syin', 'Sin', 'Shad', 'Ta'],
        answer: 1,
        explanation: 'ـسـ adalah bentuk tengah huruf Sin.',
      },
      {
        prompt: 'ـمـ',
        question: 'Ini adalah bentuk tengah dari huruf apa?',
        options: ['Nun', 'Mim', 'Fa', 'Qaf'],
        answer: 1,
        explanation: 'ـمـ adalah bentuk tengah huruf Mim.',
      },
      {
        prompt: 'ـنـ',
        question: 'Ini adalah bentuk tengah dari huruf apa?',
        options: ['Ba', 'Ta', 'Nun', 'Ya'],
        answer: 2,
        explanation: 'ـنـ adalah bentuk tengah huruf Nun (bertitik satu di atas).',
      },
      {
        prompt: 'ـيـ',
        question: 'Ini adalah bentuk tengah dari huruf apa?',
        options: ['Nun', 'Ba', 'Ya', 'Tsa'],
        answer: 2,
        explanation: 'ـيـ adalah bentuk tengah huruf Ya (bertitik dua di bawah).',
      },
      {
        prompt: 'ـهـ',
        question: 'Ini adalah bentuk tengah dari huruf apa?',
        options: ['Ha (pangkal tenggorokan)', 'Ta', 'Mim', 'Ain'],
        answer: 0,
        explanation: 'ـهـ adalah bentuk tengah huruf Ha.',
      },
      {
        prompt: 'قُو',
        question: 'Berapa harakat panjang bacaan Mad Thabi\'i pada contoh di atas?',
        options: ['1 harakat', '2 harakat', '4 harakat', '6 harakat'],
        answer: 1,
        explanation: 'Qaf dhammah diikuti Wau sukun dibaca panjang 2 harakat.',
      },
      {
        prompt: 'قِي',
        question: 'Berapa harakat panjang bacaan Mad Thabi\'i pada contoh di atas?',
        options: ['1 harakat', '2 harakat', '5 harakat', 'Tanpa panjang'],
        answer: 1,
        explanation: 'Qaf kasrah diikuti Ya sukun dibaca panjang 2 harakat.',
      },
      {
        prompt: 'مّ',
        question: 'Berapa harakat dengung yang ditahan pada huruf Mim bertasydid di atas?',
        options: ['1 harakat', '2 harakat', '3 harakat', 'Tidak dengung'],
        answer: 1,
        explanation: 'Mim bertasydid (ghunnah musyaddadah) ditahan dengungnya selama 2 harakat.',
      },
      {
        prompt: 'طْ',
        question: 'Sifat apa yang muncul saat huruf Tha berharakat sukun?',
        options: ['Qalqalah (pantulan)', 'Izhar', 'Iqlab', 'Mad'],
        answer: 0,
        explanation: 'Tha (ط) termasuk huruf qalqalah sehingga memantul saat sukun.',
      },
      {
        prompt: 'دْ',
        question: 'Sifat apa yang muncul saat huruf Dal berharakat sukun?',
        options: ['Qalqalah (pantulan)', 'Ghunnah', 'Ikhfa', 'Idgham'],
        answer: 0,
        explanation: 'Dal (د) termasuk huruf qalqalah sehingga memantul saat sukun.',
      },
      {
        prompt: 'جْ',
        question: 'Sifat apa yang muncul saat huruf Jim berharakat sukun?',
        options: ['Qalqalah (pantulan)', 'Iqlab', 'Mad Thabi\'i', 'Tarqiq'],
        answer: 0,
        explanation: 'Jim (ج) termasuk huruf qalqalah sehingga memantul saat sukun.',
      },
      {
        prompt: 'مِنْ هَادٍ',
        question: 'Hukum bacaan apakah yang terjadi saat nun sukun bertemu Ha (هـ)?',
        options: ['Izhar Halqi', 'Idgham Bighunnah', 'Iqlab', 'Ikhfa Haqiqi'],
        answer: 0,
        explanation: 'Ha termasuk huruf halqi (tenggorokan) sehingga dibaca jelas (Izhar Halqi).',
      },
      {
        prompt: 'مَنْ يَعْمَلْ',
        question: 'Hukum bacaan apakah yang terjadi saat nun sukun bertemu Ya (ي)?',
        options: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Izhar Halqi', 'Ikhfa Syafawi'],
        answer: 0,
        explanation: 'Nun sukun bertemu Ya dibaca melebur disertai dengung 2 harakat (Idgham Bighunnah).',
      },
      {
        prompt: 'مِنْ لَدُنْهُ',
        question: 'Hukum bacaan apakah yang terjadi saat nun sukun bertemu Lam (ل)?',
        options: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Izhar Halqi', 'Iqlab'],
        answer: 1,
        explanation: 'Nun sukun bertemu Lam termasuk Idgham Bilaghunnah (melebur tanpa dengung).',
      },
      {
        prompt: 'مِنْ بَعْدِهِ',
        question: 'Hukum bacaan apakah yang terjadi saat nun sukun bertemu Ba (ب)?',
        options: ['Iqlab', 'Izhar Halqi', 'Idgham Bilaghunnah', 'Izhar Syafawi'],
        answer: 0,
        explanation: 'Nun sukun bertemu Ba dibaca dengan mengubah bunyi menjadi Mim mendengung (Iqlab).',
      },
      {
        prompt: 'مِنْ تَحْتِهَا',
        question: 'Hukum bacaan apakah yang terjadi saat nun sukun bertemu Ta (ت)?',
        options: ['Ikhfa Haqiqi', 'Izhar Halqi', 'Idgham Bighunnah', 'Iqlab'],
        answer: 0,
        explanation: 'Ta termasuk huruf Ikhfa Haqiqi sehingga dibaca samar dengan dengung 2 harakat.',
      },
      {
        prompt: 'تَرْمِيهِمْ بِحِجَارَةٍ',
        question: 'Hukum bacaan apakah yang terjadi saat mim sukun bertemu Ba (ب)?',
        options: ['Ikhfa Syafawi', 'Idgham Mitslain', 'Izhar Syafawi', 'Izhar Halqi'],
        answer: 0,
        explanation: 'Mim sukun bertemu Ba disebut Ikhfa Syafawi dan dibaca samar dengan dengung.',
      },
      {
        prompt: 'لَهُمْ مَا يَشَاءُونَ',
        question: 'Hukum bacaan apakah yang terjadi saat mim sukun bertemu Mim (م)?',
        options: ['Idgham Mitslain / Mimi', 'Ikhfa Syafawi', 'Izhar Syafawi', 'Qalqalah'],
        answer: 0,
        explanation: 'Mim sukun bertemu Mim berharakat disebut Idgham Mitslain/Mimi dengan dengung 2 harakat.',
      },
      {
        prompt: 'إِنَّ',
        question: 'Hukum bacaan apakah pada huruf Nun bertasydid di atas?',
        options: ['Ghunnah Musyaddadah (dengung 2 harakat)', 'Izhar Halqi', 'Iqlab', 'Qalqalah'],
        answer: 0,
        explanation: 'Nun bertasydid dibaca dengan menahan dengung selama 2 harakat.',
      },
      {
        prompt: 'الْحَمْدُ',
        question: 'Apakah jenis bacaan Alif Lam pada kata di atas?',
        options: ['Alif Lam Qamariyah (dibaca jelas)', 'Alif Lam Syamsiyah (melebur)', 'Iqlab', 'Idgham Bilaghunnah'],
        answer: 0,
        explanation: 'Lam sukun bertemu huruf Ha (ح) yang termasuk huruf qamariyah sehingga dibaca jelas (al-hamdu).',
      },
      {
        prompt: 'الشَّمْسُ',
        question: 'Apakah jenis bacaan Alif Lam pada kata di atas?',
        options: ['Alif Lam Qamariyah', 'Alif Lam Syamsiyah (melebur ke Syin)', 'Izhar Halqi', 'Ikhfa Syafawi'],
        answer: 1,
        explanation: 'Syin termasuk huruf syamsiyah sehingga bunyi Lam melebur ke huruf Syin bertasydid (asy-syamsu).',
      },
      {
        prompt: 'رَبُّنَا',
        question: 'Bagaimana cara membaca huruf Ra pada awal kata di atas?',
        options: ['Tebal (Tafkhim)', 'Tipis (Tarqiq)', 'Mendengung 2 harakat', 'Dipantulkan sukun'],
        answer: 0,
        explanation: 'Ra berharakat fathah (رَ) dibaca tebal (tafkhim).',
      },
      {
        prompt: 'رِزْقًا',
        question: 'Bagaimana cara membaca huruf Ra pada awal kata di atas?',
        options: ['Tebal (Tafkhim)', 'Tipis (Tarqiq)', 'Ghunnah', 'Iqlab'],
        answer: 1,
        explanation: 'Ra berharakat kasrah (رِ) dibaca tipis (tarqiq).',
      },
      {
        prompt: 'بِسْمِ اللَّهِ',
        question: 'Bagaimana bunyi huruf Lam pada lafaz Allah setelah harakat kasrah (بِسْمِ)?',
        options: ['Tipis (tarqiq)', 'Tebal (tafkhim)', 'Didengungkan panjang', 'Dipantulkan'],
        answer: 0,
        explanation: 'Lafaz Allah yang didahului harakat kasrah dibaca tipis (bismillahi).',
      },
      {
        prompt: 'هُوَ اللَّهُ',
        question: 'Bagaimana bunyi huruf Lam pada lafaz Allah setelah harakat fathah (هُوَ)?',
        options: ['Tipis (tarqiq)', 'Tebal (tafkhim)', 'Disamarkan', 'Dilebur tanpa dengung'],
        answer: 1,
        explanation: 'Lafaz Allah yang didahului harakat fathah atau dhammah dibaca tebal (huwallahu).',
      },
      {
        prompt: 'مـ (Tanda Waqaf)',
        question: 'Apa arti tanda waqaf (مـ) pada bacaan Al-Qur\'an?',
        options: ['Waqaf lazim (lebih baik berhenti)', 'Dilarang berhenti di situ', 'Wajib terus tanpa nafas', 'Bacaan panjang 6 harakat'],
        answer: 0,
        explanation: 'Tanda مـ menunjukkan waqaf lazim agar makna kalimat tetap terjaga.',
      },
      {
        prompt: 'لا (Tanda Waqaf)',
        question: 'Apa maksud tanda waqaf (لا) bila muncul di tengah susunan bacaan?',
        options: ['Tidak berhenti pada tanda tersebut', 'Wajib berhenti lama', 'Dibaca dengung 2 harakat', 'Huruf bertasydid'],
        answer: 0,
        explanation: 'Tanda لا menandakan tidak berhenti pada tanda tersebut (terutama bila melanjutkan kalimat).',
      },
    ];

    function loadIqraVisitedStorage() {
      try {
        const raw = localStorage.getItem(IQRA_VISITED_KEY);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length > 0) {
            return new Set(arr.filter(id => HIJAIYAH_LETTERS.some(l => l.id === id)));
          }
        }
      } catch (e) {}
      return new Set(['alif']);
    }

    function saveIqraVisitedStorage() {
      try {
        localStorage.setItem(IQRA_VISITED_KEY, JSON.stringify(Array.from(iqraState.visitedIds)));
      } catch (e) {}
    }

    const iqraState = {
      activeTab: 'hijaiyah',
      listDisplayMode: 'card',
      gridHarakat: 'base',
      selectedLetterId: 'alif',
      selectedHarakat: 'fathah',
      visitedIds: loadIqraVisitedStorage(),
      activeTajwidCategory: 'nun-sukun',
      quranStageId: 'stage-1',
      quranLessonIdx: 0,
      quranVariantIdx: 0,
      quranPracticeMode: 'read',
      quranPickedParts: [],
      quranReadDoneMap: {},
      quizOrder: [],
      quizCursor: 0,
      quizIndex: 0,
      quizSelected: null,
      quizScore: 0,
      quizAnswered: 0,
    };

    function buildShuffledQuizOrder() {
      const indices = QUIZ_QUESTIONS.map((_, idx) => idx);
      const shuffled = shuffle(indices);
      if (iqraState.quizOrder.length > 0 && shuffled[0] === iqraState.quizOrder[iqraState.quizCursor]) {
        const swapIdx = shuffled.length > 1 ? 1 : 0;
        [shuffled[0], shuffled[swapIdx]] = [shuffled[swapIdx], shuffled[0]];
      }
      iqraState.quizOrder = shuffled;
      iqraState.quizCursor = 0;
      iqraState.quizIndex = shuffled[0] || 0;
    }

    function ensureIqraQuizOrder() {
      if (!Array.isArray(iqraState.quizOrder) || iqraState.quizOrder.length !== QUIZ_QUESTIONS.length) {
        buildShuffledQuizOrder();
      } else {
        iqraState.quizIndex = iqraState.quizOrder[iqraState.quizCursor % iqraState.quizOrder.length];
      }
    }

    function updateIqraHeaderSummary() {}

    function switchIqraTab(tabName) {
      iqraState.activeTab = tabName;
      playSfx('pop');

      const sections = {
        hijaiyah: document.getElementById('iqra-section-hijaiyah'),
        tajwid: document.getElementById('iqra-section-tajwid'),
        quran: document.getElementById('iqra-section-quran'),
        kuis: document.getElementById('iqra-section-kuis'),
      };

      Object.entries(sections).forEach(([key, el]) => {
        if (el) el.classList.toggle('hidden', key !== tabName);
      });

      const tabButtons = {
        hijaiyah: document.getElementById('iqra-tab-hijaiyah'),
        tajwid: document.getElementById('iqra-tab-tajwid'),
        quran: document.getElementById('iqra-tab-quran'),
        kuis: document.getElementById('iqra-tab-kuis'),
      };

      Object.entries(tabButtons).forEach(([key, btn]) => {
        if (!btn) return;
        if (key === tabName) {
          btn.className = 'shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition bg-amber-400 text-amber-950 shadow-xs';
        } else {
          btn.className = 'shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition bg-emerald-950/50 text-emerald-100 hover:bg-emerald-950/80 border border-white/15';
        }
      });

      if (tabName === 'hijaiyah') {
        renderIqraHijaiyahGrid();
        renderIqraLetterDetail();
      } else if (tabName === 'tajwid') {
        renderIqraTajwidSection();
      } else if (tabName === 'quran') {
        renderIqraQuranSection();
      } else if (tabName === 'kuis') {
        renderIqraQuizArena();
      }
    }

    function setIqraListDisplayMode(mode) {
      iqraState.listDisplayMode = mode;
      playSfx('pop');
      const cardBtn = document.getElementById('iqra-mode-card-btn');
      const compactBtn = document.getElementById('iqra-mode-compact-btn');

      if (cardBtn && compactBtn) {
        if (mode === 'card') {
          cardBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-emerald-950 shadow-2xs';
          compactBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-stone-600 hover:text-emerald-950';
        } else {
          compactBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-emerald-950 shadow-2xs';
          cardBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-stone-600 hover:text-emerald-950';
        }
      }

      renderIqraHijaiyahGrid();
    }

    function setIqraGridHarakat(harakat) {
      iqraState.gridHarakat = harakat;
      playSfx('pop');
      document.querySelectorAll('.iqra-harakat-btn').forEach(btn => {
        const active = btn.getAttribute('data-harakat') === harakat;
        btn.className = active
          ? 'iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-emerald-700 text-white shadow-2xs'
          : 'iqra-harakat-btn px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-stone-700 hover:bg-emerald-100/70';
      });
      renderIqraHijaiyahGrid();
    }

    function getIqraGridDisplayInfo(letter) {
      if (iqraState.gridHarakat === 'base') {
        return { glyph: letter.arabic, subLabel: letter.transliteration };
      }
      const h = letter.harakat[iqraState.gridHarakat];
      return {
        glyph: h ? h.glyph : letter.arabic,
        subLabel: h ? h.sound : letter.transliteration,
      };
    }

    function renderIqraHijaiyahGrid() {
      const grid = document.getElementById('iqra-hijaiyah-grid');
      if (!grid) return;

      grid.innerHTML = HIJAIYAH_LETTERS.map((letter) => {
        const isSelected = letter.id === iqraState.selectedLetterId;
        const display = getIqraGridDisplayInfo(letter);

        const activeClasses = isSelected
          ? 'bg-emerald-800 text-white border-emerald-900 ring-2 ring-amber-400 shadow-md'
          : 'bg-white hover:bg-emerald-50/50 text-emerald-950 border-emerald-100 hover:border-amber-400 shadow-2xs';

        const subTextClasses = isSelected ? 'text-amber-200' : 'text-stone-500';
        const nameTextClasses = isSelected ? 'text-emerald-100' : 'text-stone-600';

        if (iqraState.listDisplayMode === 'compact') {
          return `
            <button
              type="button"
              onclick="selectIqraLetter('${letter.id}')"
              class="rounded-2xl border-2 p-3 text-center transition flex flex-col items-center justify-center min-w-0 overflow-hidden ${activeClasses}"
            >
              <span class="iqra-arabic-glyph text-3xl sm:text-4xl font-bold block leading-[1.85] max-w-full">
                ${display.glyph}
              </span>
              <span class="text-[11px] font-extrabold mt-0.5 truncate max-w-full ${subTextClasses}">
                ${display.subLabel}
              </span>
            </button>
          `;
        }

        return `
          <button
            type="button"
            onclick="selectIqraLetter('${letter.id}')"
            class="rounded-2xl border-2 p-3 sm:p-3.5 text-center transition flex flex-col items-center justify-between min-w-0 overflow-hidden ${activeClasses}"
          >
            <span class="iqra-arabic-glyph text-3xl sm:text-4xl font-bold block leading-[1.85] max-w-full">
              ${display.glyph}
            </span>
            <div class="mt-1 w-full min-w-0">
              <span class="block text-xs sm:text-sm font-black truncate ${isSelected ? 'text-white' : 'text-emerald-950'}">
                ${letter.name}
              </span>
              <span class="block text-[11px] font-semibold truncate ${nameTextClasses}">
                ${display.subLabel}
              </span>
            </div>
          </button>
        `;
      }).join('');
    }

    function selectIqraLetter(letterId) {
      iqraState.selectedLetterId = letterId;
      iqraState.visitedIds.add(letterId);
      playSfx('pop');
      saveIqraVisitedStorage();
      renderIqraHijaiyahGrid();
      renderIqraLetterDetail();
    }

    function selectIqraHarakat(harakatKey) {
      iqraState.selectedHarakat = harakatKey;
      playSfx('pop');
      renderIqraLetterDetail();
    }

    function renderIqraLetterDetail() {
      const panel = document.getElementById('iqra-letter-detail-panel');
      if (!panel) return;

      const letter = HIJAIYAH_LETTERS.find((l) => l.id === iqraState.selectedLetterId) || HIJAIYAH_LETTERS[0];
      const currentHarakatObj = letter.harakat[iqraState.selectedHarakat] || letter.harakat.fathah;

      const harakatOptions = [
        { key: 'fathah', label: 'Fathah' },
        { key: 'kasrah', label: 'Kasrah' },
        { key: 'dhammah', label: 'Dhammah' },
        { key: 'sukun', label: 'Sukun' },
      ];

      panel.innerHTML = `
        <div class="flex items-center justify-between gap-4 pb-4 border-b border-emerald-100">
          <div class="min-w-0">
            <span class="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
              Huruf Hijaiyah
            </span>
            <h3 class="text-2xl font-black text-emerald-950 mt-1.5 truncate">
              ${letter.name}
            </h3>
            <p class="text-xs sm:text-sm text-stone-600 mt-0.5 font-semibold">
              Simbol bacaan: <strong class="text-emerald-800">${letter.transliteration}</strong>
            </p>
          </div>

          <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 flex items-center justify-center shrink-0 overflow-hidden">
            <span class="iqra-arabic-glyph text-5xl sm:text-6xl font-bold text-emerald-950 leading-[1.8]">
              ${letter.arabic}
            </span>
          </div>
        </div>

        <div class="mt-4 bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5">
          <p class="text-[11px] font-black uppercase tracking-wider text-amber-800">
            Makhraj • ${letter.makhrajGroup}
          </p>
          <p class="text-xs sm:text-sm text-stone-700 mt-1 leading-relaxed font-medium">
            ${letter.makhrajDetail}
          </p>
        </div>

        <div class="mt-4">
          <h4 class="text-xs font-black uppercase tracking-wider text-stone-500 mb-2.5">
            Bentuk Penulisan Huruf
          </h4>
          <div class="grid grid-cols-4 gap-2 text-center">
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-2 min-w-0 overflow-hidden">
              <span class="block text-[10px] font-bold text-stone-500">Tunggal</span>
              <span class="iqra-arabic-glyph text-2xl font-bold text-emerald-950 block mt-0.5 leading-[1.85]">
                ${letter.forms.isolated}
              </span>
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-2 min-w-0 overflow-hidden">
              <span class="block text-[10px] font-bold text-stone-500">Awal</span>
              <span class="iqra-arabic-glyph text-2xl font-bold text-emerald-950 block mt-0.5 leading-[1.85]">
                ${letter.forms.initial}
              </span>
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-2 min-w-0 overflow-hidden">
              <span class="block text-[10px] font-bold text-stone-500">Tengah</span>
              <span class="iqra-arabic-glyph text-2xl font-bold text-emerald-950 block mt-0.5 leading-[1.85]">
                ${letter.forms.medial}
              </span>
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-2 min-w-0 overflow-hidden">
              <span class="block text-[10px] font-bold text-stone-500">Akhir</span>
              <span class="iqra-arabic-glyph text-2xl font-bold text-emerald-950 block mt-0.5 leading-[1.85]">
                ${letter.forms.final}
              </span>
            </div>
          </div>
        </div>

        <div class="mt-5">
          <h4 class="text-xs font-black uppercase tracking-wider text-stone-500 mb-2.5">
            Latihan Harakat
          </h4>

          <div class="grid grid-cols-4 gap-1.5 mb-3">
            ${harakatOptions
              .map((opt) => {
                const active = opt.key === iqraState.selectedHarakat;
                return `
                  <button
                    type="button"
                    onclick="selectIqraHarakat('${opt.key}')"
                    class="py-2 px-1.5 rounded-xl text-xs font-extrabold transition border ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                        : 'bg-slate-50 text-stone-700 border-slate-200 hover:border-emerald-400'
                    }"
                  >
                    ${opt.label}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-4 min-w-0">
            <div class="w-16 h-16 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0 overflow-hidden">
              <span class="iqra-arabic-glyph text-4xl font-bold text-emerald-950 leading-[1.85]">
                ${currentHarakatObj.glyph}
              </span>
            </div>
            <div class="min-w-0">
              <p class="text-sm font-black text-emerald-950">
                Bacaan: <span class="underline decoration-amber-400 decoration-2">${currentHarakatObj.sound}</span>
              </p>
              <p class="text-xs text-stone-600 mt-1 leading-relaxed font-medium">
                ${currentHarakatObj.note}
              </p>
            </div>
          </div>
        </div>

        <div class="mt-4 text-xs text-stone-700 bg-amber-50 border border-amber-200 rounded-2xl p-3.5 leading-relaxed">
          <strong class="text-emerald-950 font-black">Catatan:</strong> ${letter.tip}
        </div>
      `;
    }

    function setIqraTajwidCategory(categoryId) {
      iqraState.activeTajwidCategory = categoryId;
      playSfx('pop');
      renderIqraTajwidSection();
    }

    function renderIqraTajwidSection() {
      const tabsEl = document.getElementById('iqra-tajwid-category-tabs');
      const cardsEl = document.getElementById('iqra-tajwid-cards-container');
      if (!tabsEl || !cardsEl) return;

      tabsEl.innerHTML = TAJWID_CATEGORIES.map((cat) => {
        const active = cat.id === iqraState.activeTajwidCategory;
        return `
          <button
            type="button"
            onclick="setIqraTajwidCategory('${cat.id}')"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition border ${
              active
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                : 'bg-slate-50 text-stone-700 border-slate-200 hover:border-emerald-400'
            }"
          >
            ${cat.label}
          </button>
        `;
      }).join('');

      const rules = TAJWID_RULES[iqraState.activeTajwidCategory] || [];
      cardsEl.innerHTML = rules
        .map(
          (rule) => `
            <article class="bg-white border-2 border-emerald-100 rounded-3xl p-5 shadow-2xs flex flex-col justify-between gap-4 min-w-0">
              <div>
                <h4 class="text-base sm:text-lg font-black text-emerald-950">
                  ${rule.name}
                </h4>
                <p class="text-xs text-stone-600 mt-1 font-semibold">
                  Huruf: <span class="iqra-arabic-glyph text-base font-bold text-emerald-800">${rule.letters}</span>
                </p>
                <p class="text-xs sm:text-sm text-stone-700 mt-2.5 leading-relaxed font-medium">
                  ${rule.explanation}
                </p>
              </div>

              <div class="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                <div class="min-w-0">
                  <span class="block text-[10px] font-black uppercase tracking-wider text-stone-500">Contoh Bacaan</span>
                  <span class="text-xs sm:text-sm font-bold text-emerald-950 block mt-0.5 truncate">
                    ${rule.exampleLatin}
                  </span>
                </div>
                <span class="iqra-arabic-glyph text-2xl sm:text-3xl font-bold text-emerald-950 shrink-0 leading-[1.85]">
                  ${rule.exampleArabic}
                </span>
              </div>
            </article>
          `
        )
        .join('');
    }

    function getActiveQuranStage() {
      return QURAN_STAGES.find(s => s.id === iqraState.quranStageId) || QURAN_STAGES[0];
    }

    function getActiveQuranLesson() {
      const stage = getActiveQuranStage();
      const idx = Math.min(stage.lessons.length - 1, Math.max(0, iqraState.quranLessonIdx));
      return { stage, lesson: stage.lessons[idx], lessonIdx: idx };
    }

    function getActiveQuranVariant(lesson) {
      const variants = lesson.variants || [];
      const vIdx = Math.min(variants.length - 1, Math.max(0, iqraState.quranVariantIdx));
      return { variant: variants[vIdx] || variants[0], variantIdx: vIdx };
    }

    function getShuffledQuranLessonWords(variant) {
      const rawParts = (variant && Array.isArray(variant.parts) && variant.parts.length > 0)
        ? variant.parts
        : tokenizeArabicWords(variant ? variant.arabic : '');
      const indexed = rawParts.map((word, idx) => ({ id: idx, word }));
      if (indexed.length <= 1) return indexed;

      let shuffled = shuffle(indexed);
      if (shuffled.every((item, i) => item.id === i)) {
        shuffled = [...indexed.slice(1), indexed[0]];
      }
      return shuffled;
    }

    function selectIqraQuranStage(stageId) {
      iqraState.quranStageId = stageId;
      iqraState.quranLessonIdx = 0;
      iqraState.quranVariantIdx = 0;
      iqraState.quranPickedParts = [];
      playSfx('pop');
      renderIqraQuranSection();
    }

    function selectIqraQuranLesson(lessonIdx) {
      const stage = getActiveQuranStage();
      iqraState.quranLessonIdx = Math.min(stage.lessons.length - 1, Math.max(0, lessonIdx));
      iqraState.quranVariantIdx = 0;
      iqraState.quranPickedParts = [];
      playSfx('pop');
      renderIqraQuranSection();
    }

    function selectIqraQuranVariant(variantIdx) {
      const { lesson } = getActiveQuranLesson();
      const totalV = (lesson.variants || []).length;
      iqraState.quranVariantIdx = Math.min(totalV - 1, Math.max(0, variantIdx));
      iqraState.quranPickedParts = [];
      playSfx('pop');
      renderIqraQuranPracticePanel();
    }

    function setIqraQuranPracticeMode(mode) {
      iqraState.quranPracticeMode = mode;
      iqraState.quranPickedParts = [];
      playSfx('pop');
      const readBtn = document.getElementById('iqra-qmode-read-btn');
      const arrangeBtn = document.getElementById('iqra-qmode-arrange-btn');

      if (readBtn && arrangeBtn) {
        if (mode === 'read') {
          readBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-emerald-950 shadow-2xs';
          arrangeBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-stone-600 hover:text-emerald-950';
        } else {
          arrangeBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-white text-emerald-950 shadow-2xs';
          readBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-stone-600 hover:text-emerald-950';
        }
      }
      renderIqraQuranPracticePanel();
    }

    function renderIqraQuranSection() {
      const stageTabsEl = document.getElementById('iqra-quran-stage-tabs');
      const lessonListEl = document.getElementById('iqra-quran-lesson-list');
      if (!stageTabsEl || !lessonListEl) return;

      const { stage, lesson, lessonIdx } = getActiveQuranLesson();

      stageTabsEl.innerHTML = QURAN_STAGES.map((st, idx) => {
        const active = st.id === stage.id;
        const isFifthOddMobile = idx === QURAN_STAGES.length - 1 ? 'col-span-2 sm:col-span-1' : '';
        return `
          <button
            type="button"
            onclick="selectIqraQuranStage('${st.id}')"
            class="${isFifthOddMobile} px-2.5 py-2 sm:p-2.5 rounded-xl sm:rounded-2xl border-2 text-left transition ${
              active
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                : 'bg-slate-50 text-stone-700 border-slate-200 hover:border-emerald-400'
            }"
          >
            <div class="text-[9px] sm:text-[10px] font-black uppercase tracking-wider ${active ? 'text-amber-300' : 'text-emerald-700'}">
              ${st.shortTitle}
            </div>
            <div class="text-[11px] sm:text-xs font-extrabold truncate mt-0.5">
              ${st.title.replace(/^Tahap \d+:\s*/, '')}
            </div>
          </button>
        `;
      }).join('');

      lessonListEl.innerHTML = `
        <div class="bg-amber-50/80 border border-amber-200 rounded-2xl p-3">
          <div class="text-xs font-black text-amber-950">${stage.title}</div>
          <p class="text-[11px] sm:text-xs text-stone-600 mt-0.5 leading-snug sm:leading-relaxed font-medium">${stage.goal}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          ${stage.lessons.map((item, idx) => {
            const active = idx === lessonIdx;
            const vCount = (item.variants || []).length;
            const isRead = Boolean(iqraState.quranReadDoneMap[`${item.id}_0`]);
            return `
              <button
                type="button"
                onclick="selectIqraQuranLesson(${idx})"
                class="w-full px-3.5 py-2.5 sm:p-3.5 rounded-2xl border-2 text-left transition flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-2xs'
                    : 'bg-white border-emerald-100 text-stone-700 hover:border-emerald-300'
                }"
              >
                <div class="min-w-0">
                  <div class="text-xs sm:text-sm font-black truncate">${item.title}</div>
                  <div class="text-[11px] font-semibold text-stone-500 truncate mt-0.5">${item.focus} • ${vCount} contoh</div>
                </div>
                ${isRead
                  ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black shrink-0">Dibaca</span>'
                  : '<i class="fa-solid fa-chevron-left text-xs text-emerald-600 shrink-0"></i>'
                }
              </button>
            `;
          }).join('')}
        </div>
      `;

      renderIqraQuranPracticePanel();
    }

    function renderIqraQuranPracticePanel() {
      const panel = document.getElementById('iqra-quran-practice-panel');
      if (!panel) return;

      const { stage, lesson } = getActiveQuranLesson();
      const variants = lesson.variants || [];
      const { variant, variantIdx } = getActiveQuranVariant(lesson);
      if (!variant) return;

      const readKey = `${lesson.id}_${variantIdx}`;
      const isReadMarked = Boolean(iqraState.quranReadDoneMap[readKey]);
      const targetParts = variant.parts && variant.parts.length > 0
        ? variant.parts
        : tokenizeArabicWords(variant.arabic);

      const variantSwitcherHtml = variants.length > 1
        ? `
          <div class="flex flex-wrap items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-2xl p-2">
            <span class="text-[11px] font-black text-stone-500 px-1.5">Contoh Latihan:</span>
            ${variants.map((v, idx) => {
              const active = idx === variantIdx;
              return `
                <button
                  type="button"
                  onclick="selectIqraQuranVariant(${idx})"
                  class="px-3 py-1 rounded-xl text-xs font-extrabold transition border ${
                    active
                      ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-2xs'
                      : 'bg-white text-stone-700 border-slate-200 hover:border-emerald-400'
                  }"
                >
                  ${v.label || `Contoh ${idx + 1}`}
                </button>
              `;
            }).join('')}
          </div>
        `
        : '';

      if (iqraState.quranPracticeMode === 'read') {
        const syllables = variant.latin ? variant.latin.split(/\s*-\s*/) : [];
        panel.innerHTML = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-3">
              <div>
                <span class="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                  ${stage.shortTitle} • ${lesson.focus}
                </span>
                <h4 class="text-base sm:text-lg font-black text-emerald-950 mt-1">${lesson.title}</h4>
              </div>
              <span class="text-xs font-bold text-stone-500">${variant.label || `Contoh ${variantIdx + 1}`}</span>
            </div>

            ${variantSwitcherHtml}

            <div class="bg-emerald-50/50 border-2 border-emerald-200 rounded-3xl p-5 sm:p-6 text-center space-y-2">
              <div class="iqra-arabic-glyph text-4xl sm:text-5xl font-bold text-emerald-950 leading-[1.9]">
                ${variant.arabic}
              </div>
              <div class="text-sm sm:text-base font-extrabold text-emerald-800">
                ${variant.latin}
              </div>
              <p class="text-xs text-stone-600 font-medium max-w-md mx-auto">
                ${variant.meaning}
              </p>
            </div>

            ${syllables.length > 0 ? `
              <div>
                <div class="text-[11px] font-black uppercase tracking-wider text-stone-500 mb-2">
                  Ejaan / Ketukan Bacaan:
                </div>
                <div class="flex flex-wrap gap-2">
                  ${syllables.map((syl, sIdx) => `
                    <span class="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-950">
                      ${sIdx + 1}. ${syl}
                    </span>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="pt-2 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onclick="markIqraQuranReadChecked('${readKey}')"
                class="btn-3d-green text-white font-black text-xs sm:text-sm px-4 py-2.5 rounded-2xl inline-flex items-center gap-1.5"
              >
                <i class="fa-solid ${isReadMarked ? 'fa-check-double' : 'fa-check'}"></i>
                <span>${isReadMarked ? 'Sudah Dibaca ✓' : 'Tandai Sudah Dibaca'}</span>
              </button>

              <button
                type="button"
                onclick="nextIqraQuranLesson()"
                class="btn-3d-gold text-amber-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-2xl inline-flex items-center gap-1.5"
              >
                <span>Latihan Berikutnya</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        `;
      } else {
        const picked = iqraState.quranPickedParts;
        const isComplete = picked.length === targetParts.length;
        const isAllCorrect = isComplete && picked.every((p, i) => p.word === targetParts[i]);
        const shuffledPool = getShuffledQuranLessonWords(variant);

        panel.innerHTML = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-3">
              <div>
                <span class="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950">
                  Mode Susun Urutan • ${stage.shortTitle}
                </span>
                <h4 class="text-base sm:text-lg font-black text-emerald-950 mt-1">${lesson.title}</h4>
              </div>
              <button
                type="button"
                onclick="resetIqraQuranLesson()"
                class="text-xs font-extrabold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl"
              >
                <i class="fa-solid fa-rotate-left mr-1"></i> Ulangi
              </button>
            </div>

            ${variantSwitcherHtml}

            <p class="text-xs text-stone-600 font-semibold">
              Susun potongan bacaan berikut dari kanan ke kiri sesuai bunyi: <strong class="text-emerald-900">${variant.latin}</strong>
            </p>

            <div dir="rtl" class="min-h-[84px] rounded-2xl bg-emerald-50/40 border-2 border-dashed border-emerald-300 p-3.5 flex flex-wrap items-center justify-center gap-2">
              ${picked.length > 0
                ? picked.map((item, idx) => `
                    <button
                      type="button"
                      onclick="removeIqraQuranPicked(${idx})"
                      class="picked-word-chip px-3.5 py-1.5 rounded-2xl iqra-arabic-glyph text-2xl sm:text-3xl font-bold text-emerald-950"
                      title="Ketuk untuk melepas"
                    >
                      ${item.word}
                    </button>
                  `).join('')
                : `<span dir="ltr" class="text-xs font-bold text-stone-400">Ketuk potongan di bawah untuk menyusun...</span>`
              }
            </div>

            <div dir="rtl" class="flex flex-wrap items-center justify-center gap-2 pt-1">
              ${shuffledPool.map(tile => {
                const used = picked.some(p => p.id === tile.id);
                return `
                  <button
                    type="button"
                    ${used ? 'disabled' : ''}
                    onclick="pickIqraQuranWord(${tile.id}, '${tile.word.replace(/'/g, "\\'")}')"
                    class="word-choice-btn px-3.5 py-1.5 rounded-2xl iqra-arabic-glyph text-2xl sm:text-3xl font-bold text-slate-800 ${used ? 'used-word' : ''}"
                  >
                    ${tile.word}
                  </button>
                `;
              }).join('')}
            </div>

            ${isComplete ? `
              <div class="rounded-2xl p-4 border-2 ${
                isAllCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
              } flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="text-xs sm:text-sm font-extrabold">
                  ${isAllCorrect
                    ? `MasyaAllah! Susunan tepat (${variant.arabic} — ${variant.latin}).`
                    : 'Urutan belum tepat. Ketuk potongan di atas untuk melepas atau tekan Ulangi.'
                  }
                </div>
                ${isAllCorrect ? `
                  <button
                    type="button"
                    onclick="nextIqraQuranLesson()"
                    class="btn-3d-green text-white font-black text-xs px-4 py-2 rounded-xl shrink-0"
                  >
                    Latihan Berikutnya <i class="fa-solid fa-arrow-right ml-1"></i>
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    function pickIqraQuranWord(id, word) {
      if (iqraState.quranPickedParts.some(p => p.id === id)) return;
      playSfx('pop');
      iqraState.quranPickedParts.push({ id, word });
      renderIqraQuranPracticePanel();
    }

    function removeIqraQuranPicked(idx) {
      playSfx('pop');
      iqraState.quranPickedParts.splice(idx, 1);
      renderIqraQuranPracticePanel();
    }

    function markIqraQuranReadChecked(readKey) {
      iqraState.quranReadDoneMap[readKey] = true;
      playSfx('ayahDone');
      renderIqraQuranSection();
    }

    function resetIqraQuranLesson() {
      iqraState.quranPickedParts = [];
      playSfx('pop');
      renderIqraQuranPracticePanel();
    }

    function nextIqraQuranLesson() {
      const { stage, lesson, lessonIdx } = getActiveQuranLesson();
      const variants = lesson.variants || [];
      playSfx('pop');

      if (iqraState.quranVariantIdx + 1 < variants.length) {
        iqraState.quranVariantIdx += 1;
        iqraState.quranPickedParts = [];
        renderIqraQuranPracticePanel();
        return;
      }

      iqraState.quranVariantIdx = 0;
      iqraState.quranPickedParts = [];
      if (lessonIdx + 1 < stage.lessons.length) {
        iqraState.quranLessonIdx = lessonIdx + 1;
        renderIqraQuranSection();
        return;
      }

      const stageIdx = QURAN_STAGES.findIndex(s => s.id === stage.id);
      if (stageIdx + 1 < QURAN_STAGES.length) {
        iqraState.quranStageId = QURAN_STAGES[stageIdx + 1].id;
        iqraState.quranLessonIdx = 0;
        renderIqraQuranSection();
      } else {
        switchIqraTab('kuis');
      }
    }

    function renderIqraQuizArena() {
      const arena = document.getElementById('iqra-quiz-arena');
      if (!arena) return;

      ensureIqraQuizOrder();
      const q = QUIZ_QUESTIONS[iqraState.quizIndex] || QUIZ_QUESTIONS[0];
      const hasAnswered = iqraState.quizSelected !== null;

      arena.innerHTML = `
        <div class="text-center bg-amber-50/70 border-2 border-amber-200 rounded-3xl p-6 mb-6">
          <div class="iqra-arabic-glyph text-5xl sm:text-6xl font-bold text-emerald-950 leading-[1.85]">
            ${q.prompt}
          </div>
          <h4 class="text-base sm:text-lg font-black text-emerald-950 mt-3">
            ${q.question}
          </h4>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${q.options
            .map((opt, idx) => {
              let btnClass =
                'bg-slate-50 hover:bg-emerald-50/60 text-emerald-950 border-slate-200 hover:border-emerald-400';

              if (hasAnswered) {
                if (idx === q.answer) {
                  btnClass = 'bg-emerald-700 text-white border-emerald-700 shadow-2xs';
                } else if (idx === iqraState.quizSelected) {
                  btnClass = 'bg-rose-100 text-rose-900 border-rose-300';
                } else {
                  btnClass = 'bg-slate-50/70 text-stone-400 border-slate-200';
                }
              }

              return `
                <button
                  type="button"
                  ${hasAnswered ? 'disabled' : ''}
                  onclick="submitIqraQuizAnswer(${idx})"
                  class="w-full text-left px-4 py-3.5 rounded-2xl border-2 text-xs sm:text-sm font-extrabold transition flex items-center justify-between gap-2 ${
                    hasAnswered ? 'cursor-default' : ''
                  } ${btnClass}"
                >
                  <span>${opt}</span>
                  ${
                    hasAnswered && idx === q.answer
                      ? '<span class="text-xs font-black">Benar</span>'
                      : hasAnswered && idx === iqraState.quizSelected && idx !== q.answer
                      ? '<span class="text-xs font-black">Kurang tepat</span>'
                      : ''
                  }
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          hasAnswered
            ? `
              <div class="mt-5 bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p class="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
                  <strong class="text-emerald-950 font-black">Pembahasan:</strong> ${q.explanation}
                </p>
                <button
                  type="button"
                  onclick="nextIqraQuizQuestion()"
                  class="shrink-0 btn-3d-green text-white px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black"
                >
                  Latihan Berikutnya
                </button>
              </div>
            `
            : ''
        }
      `;
    }

    function submitIqraQuizAnswer(optionIdx) {
      if (iqraState.quizSelected !== null) return;
      ensureIqraQuizOrder();
      const q = QUIZ_QUESTIONS[iqraState.quizIndex] || QUIZ_QUESTIONS[0];
      iqraState.quizSelected = optionIdx;
      iqraState.quizAnswered += 1;

      if (optionIdx === q.answer) {
        iqraState.quizScore += 10;
        playSfx('ayahDone');
      } else {
        playSfx('wrong');
      }

      renderIqraQuizArena();
    }

    function nextIqraQuizQuestion() {
      ensureIqraQuizOrder();
      iqraState.quizCursor += 1;
      if (iqraState.quizCursor >= iqraState.quizOrder.length) {
        buildShuffledQuizOrder();
      } else {
        iqraState.quizIndex = iqraState.quizOrder[iqraState.quizCursor];
      }
      iqraState.quizSelected = null;
      playSfx('pop');
      renderIqraQuizArena();
    }

    function resetIqraQuiz() {
      buildShuffledQuizOrder();
      iqraState.quizSelected = null;
      iqraState.quizScore = 0;
      iqraState.quizAnswered = 0;
      playSfx('pop');
      renderIqraQuizArena();
    }

    // ==================== PWA & DIAGNOSTIK ====================
    const MANIFEST_JSON_TEXT = JSON.stringify({
      name: "Hafidz Play — Susun Urutan Kata Ayat",
      short_name: "Hafidz Play",
      description: "Aplikasi latihan hafalan 114 Surah Al-Qur'an dengan menyusun urutan kata demi kata.",
      start_url: "./index.html",
      scope: "./",
      display: "standalone",
      orientation: "portrait",
      background_color: "#FFFFFF",
      theme_color: "#059669",
      icons: [
        { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }
      ]
    }, null, 2);

    const SW_JS_TEXT = [
      "const CACHE_NAME = 'hafidz-play-v31';",
      "const CORE_ASSETS = [",
      "  './',",
      "  './index.html',",
      "  './manifest.json',",
      "  './icon-192.png',",
      "  './icon-512.png',",
      "  'https://cdn.tailwindcss.com',",
      "  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',",
      "  'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Nunito:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Scheherazade+New:wght@500;700&display=swap',",
      "  'https://cdn.jsdelivr.net/gh/lpmq-kemenag/lpmq-isep-misbah@master/LPMQIsepMisbah.woff2',",
      "  'https://cdn.jsdelivr.net/gh/lpmq-kemenag/lpmq-isep-misbah@master/LPMQIsepMisbah.woff'",
      "];",
      "self.addEventListener('install', (event) => {",
      "  self.skipWaiting();",
      "  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {}));",
      "});",
      "self.addEventListener('activate', (event) => {",
      "  event.waitUntil(",
      "    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())",
      "  );",
      "});",
      "self.addEventListener('fetch', (event) => {",
      "  if (event.request.method !== 'GET') return;",
      "  event.respondWith(",
      "    fetch(event.request).then((res) => {",
      "      if (res && (res.status === 200 || res.type === 'opaque')) {",
      "        const clone = res.clone();",
      "        caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});",
      "      }",
      "      return res;",
      "    }).catch(() => caches.match(event.request).then((cached) => {",
      "      if (cached) return cached;",
      "      if (event.request.mode === 'navigate') return caches.match('./index.html');",
      "      return new Response('', { status: 503, statusText: 'Offline' });",
      "    }))",
      "  );",
      "});"
    ].join('\n');

    function isRunningStandalone() {
      return (
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches ||
        window.navigator.standalone === true ||
        document.referrer.includes('android-app://')
      );
    }

    function hideInstallOptionFromCapsule() {
      const tube = document.getElementById('capsuleTube');
      const installBtn = document.getElementById('installAppBtn');
      const installLabelRow = document.getElementById('installLabelRow');
      const installModal = document.getElementById('installModal');

      if (tube) tube.setAttribute('data-installed', 'true');
      if (installBtn) installBtn.classList.add('hidden');
      if (installLabelRow) installLabelRow.classList.add('hidden');
      if (installModal) installModal.classList.add('hidden');
    }

    function showInstallOptionInCapsule() {
      if (isRunningStandalone()) return;
      const tube = document.getElementById('capsuleTube');
      const installBtn = document.getElementById('installAppBtn');
      const installLabelRow = document.getElementById('installLabelRow');

      if (tube) tube.setAttribute('data-installed', 'false');
      if (installBtn) installBtn.classList.remove('hidden');
      if (installLabelRow) installLabelRow.classList.remove('hidden');
    }

    function generateLogoDataUrl(size) {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, size, size);

      const scale = size / 160;
      ctx.save();
      ctx.translate(20 * scale, 22 * scale);
      ctx.scale(scale, scale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle = '#065F46';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(12, 55);
      ctx.quadraticCurveTo(38, 56, 60, 71);
      ctx.moveTo(108, 55);
      ctx.quadraticCurveTo(82, 56, 60, 71);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(18, 23);
      ctx.lineTo(14, 23);
      ctx.lineTo(4, 62);
      ctx.quadraticCurveTo(34, 64, 54, 77);
      ctx.quadraticCurveTo(60, 83, 66, 77);
      ctx.quadraticCurveTo(86, 64, 116, 62);
      ctx.lineTo(106, 23);
      ctx.lineTo(102, 23);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#EAB308';
      ctx.lineWidth = 6.5;

      ctx.beginPath();
      ctx.moveTo(60, 65);
      ctx.lineTo(60, 27);
      ctx.quadraticCurveTo(44, 15, 25, 14);
      ctx.lineTo(15, 48);
      ctx.quadraticCurveTo(38, 50, 60, 65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(60, 65);
      ctx.lineTo(60, 27);
      ctx.quadraticCurveTo(76, 15, 95, 14);
      ctx.lineTo(105, 48);
      ctx.quadraticCurveTo(82, 50, 60, 65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#064E3B';
      ctx.font = `900 ${Math.round(15.5 * scale)}px Nunito, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('HAFIDZ PLAY', size / 2, 128 * scale);

      return canvas.toDataURL('image/png');
    }

    function downloadTextFile(filename, textContent, mimeType) {
      const blob = new Blob([textContent], { type: mimeType || 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function downloadLogoPng(size, filename) {
      const dataUrl = generateLogoDataUrl(size);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    function copyHelperText(text, btnEl, defaultHtml) {
      const onCopied = () => {
        btnEl.innerHTML = `<i class="fa-solid fa-check text-emerald-600 mr-1"></i>Tersalin!`;
        setTimeout(() => { btnEl.innerHTML = defaultHtml; }, 1600);
      };
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        onCopied();
      } catch (e) {}
    }

    let deferredInstallPrompt = null;

    async function checkSinglePwaFile(path, elId) {
      const row = document.getElementById(elId);
      if (!row) return false;
      const statusSpan = row.querySelector('span:last-child');
      try {
        const res = await fetch(`${path}?t=${Date.now()}`, { method: 'HEAD', cache: 'no-store' });
        if (res.ok) {
          statusSpan.className = "text-emerald-600 font-extrabold";
          statusSpan.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i>OK / Aktif`;
          return true;
        }
      } catch (e) {}
      statusSpan.className = "text-rose-600 font-extrabold";
      statusSpan.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1"></i>Belum Ada`;
      return false;
    }

    async function runPwaDiagnostics() {
      const badge = document.getElementById('pwaStatusBadge');
      const devDetails = document.getElementById('devPwaDetails');
      const alreadyCard = document.getElementById('alreadyInstalledCard');

      const host = window.location.hostname || '';
      if (host.endsWith('.github.io')) {
        const username = host.replace('.github.io', '');
        const parts = window.location.pathname.split('/').filter(Boolean);
        const repo = parts[0] || '';
        if (username && repo) {
          const uploadBox = document.getElementById('githubUploadBox');
          const uploadLink = document.getElementById('githubUploadLink');
          if (uploadBox && uploadLink) {
            uploadLink.href = `https://github.com/${username}/${repo}/upload/main`;
            uploadBox.classList.remove('hidden');
          }
        }
      }

      const results = await Promise.all([
        checkSinglePwaFile('./manifest.json', 'diagManifest'),
        checkSinglePwaFile('./sw.js', 'diagSw'),
        checkSinglePwaFile('./icon-192.png', 'diagIcon192'),
        checkSinglePwaFile('./icon-512.png', 'diagIcon512')
      ]);

      const allOk = results.every(Boolean);
      let wasInstalledBefore = false;
      try {
        wasInstalledBefore = localStorage.getItem(INSTALLED_FLAG_KEY) === '1';
      } catch (e) {}

      if (allOk) {
        if (devDetails) devDetails.open = false;
        if (wasInstalledBefore && !deferredInstallPrompt) {
          if (alreadyCard) alreadyCard.classList.remove('hidden');
          if (badge) {
            badge.className = "text-xs font-bold text-emerald-600";
            badge.textContent = "Hafidz Play sudah terpasang di perangkat ini.";
          }
        } else {
          if (alreadyCard) alreadyCard.classList.add('hidden');
          if (badge) {
            badge.className = "text-xs font-bold text-emerald-600";
            badge.textContent = "Siap dipasang ke layar utama HP kamu.";
          }
        }
      } else {
        if (devDetails) devDetails.open = true;
        if (alreadyCard) alreadyCard.classList.add('hidden');
        if (badge) {
          badge.className = "text-xs font-bold text-rose-600";
          badge.textContent = "Masih ada file PWA yang belum lengkap.";
        }
      }
    }

    function initQrisImageHandler() {
      const qrisImg = document.getElementById('qrisImage');
      const fallback = document.getElementById('qrisFallbackNotice');
      if (!qrisImg) return;

      let triedJpg = false;
      qrisImg.addEventListener('load', () => {
        qrisImg.classList.remove('hidden');
        if (fallback) fallback.classList.add('hidden');
        const ratio = qrisImg.naturalHeight / (qrisImg.naturalWidth || 1);
        if (ratio > 1.22) {
          qrisImg.className = "w-full h-full object-cover select-none scale-[1.52] translate-y-[-3%]";
        } else {
          qrisImg.className = "w-full h-full object-contain select-none";
        }
      });

      qrisImg.addEventListener('error', () => {
        if (!triedJpg) {
          triedJpg = true;
          qrisImg.src = './qris.jpg';
        } else {
          qrisImg.classList.add('hidden');
          if (fallback) fallback.classList.remove('hidden');
        }
      });
    }

    function initApp() {
      try {
        const favUrl = generateLogoDataUrl(192);
        const favLink = document.querySelector('link[rel="icon"]');
        if (favLink && window.location.protocol !== 'https:') {
          favLink.href = favUrl;
        }
      } catch (e) {}

      if (isRunningStandalone()) {
        try { localStorage.setItem(INSTALLED_FLAG_KEY, '1'); } catch (e) {}
        hideInstallOptionFromCapsule();
      } else {
        try {
          if (localStorage.getItem(INSTALLED_FLAG_KEY) === '1') {
            hideInstallOptionFromCapsule();
          }
        } catch (e) {}
        if ('getInstalledRelatedApps' in navigator) {
          navigator.getInstalledRelatedApps().then((apps) => {
            if (Array.isArray(apps) && apps.length > 0) {
              try { localStorage.setItem(INSTALLED_FLAG_KEY, '1'); } catch (e) {}
              hideInstallOptionFromCapsule();
            }
          }).catch(() => {});
        }
      }

      window.matchMedia('(display-mode: standalone)').addEventListener('change', (evt) => {
        if (evt.matches) {
          try { localStorage.setItem(INSTALLED_FLAG_KEY, '1'); } catch (e) {}
          hideInstallOptionFromCapsule();
        }
      });

      loadSavedProgress();
      renderSurahGrid();
      loadCachedSurahsFromIdb().then(() => {
        syncAll114SurahsOffline();
      });
      initQrisImageHandler();

      window.addEventListener('online', () => {
        updateOfflineBadge();
        syncAll114SurahsOffline();
      });
      window.addEventListener('offline', updateOfflineBadge);

      document.getElementById('brandHomeBtn').addEventListener('click', () => {
        saveCurrentSessionProgressBeforeExit();
        stopActiveAudio();
        showView('homeView');
      });
      document.getElementById('backToMenuBtn').addEventListener('click', () => {
        saveCurrentSessionProgressBeforeExit();
        stopActiveAudio();
        showView('homeView');
      });
      document.getElementById('openIqraAppBtn').addEventListener('click', () => {
        stopActiveAudio();
        playSfx('pop');
        showView('iqraView');
      });
      document.getElementById('backFromIqraBtn').addEventListener('click', () => {
        playSfx('pop');
        showView('homeView');
      });

      document.getElementById('modeStepBtn').addEventListener('click', () => setPlayMode('step'));
      document.getElementById('modeFullBtn').addEventListener('click', () => setPlayMode('full'));
      document.getElementById('searchSurahInput').addEventListener('input', renderSurahGrid);
      document.getElementById('filterSurahSelect').addEventListener('change', () => {
        playSfx('pop');
        renderSurahGrid();
      });
      document.getElementById('inProgressQuickBtn').addEventListener('click', () => {
        playSfx('pop');
        const filterSelect = document.getElementById('filterSurahSelect');
        filterSelect.value = filterSelect.value === 'in_progress' ? 'all' : 'in_progress';
        renderSurahGrid();
      });

      const headerMenuWrap = document.getElementById('headerMenuWrap');
      const capsuleTube = document.getElementById('capsuleTube');
      const capsuleToggleBtn = document.getElementById('capsuleToggleBtn');
      const capsuleToggleIcon = document.getElementById('capsuleToggleIcon');
      const soundLabelPill = document.getElementById('soundLabelPill');

      function setCapsuleMenuOpen(isOpen) {
        if (!capsuleTube || !headerMenuWrap) return;
        capsuleTube.setAttribute('data-open', isOpen ? 'true' : 'false');
        capsuleToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        headerMenuWrap.classList.toggle('capsule-open', isOpen);
        if (capsuleToggleIcon) {
          capsuleToggleIcon.className = isOpen
            ? 'fa-solid fa-xmark text-lg'
            : 'fa-solid fa-sliders text-base';
        }
      }

      capsuleToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const currentlyOpen = capsuleTube.getAttribute('data-open') === 'true';
        playSfx('pop');
        setCapsuleMenuOpen(!currentlyOpen);
      });

      document.querySelectorAll('[data-capsule-proxy]').forEach((proxyBtn) => {
        proxyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetId = proxyBtn.getAttribute('data-capsule-proxy');
          const targetEl = document.getElementById(targetId);
          if (targetEl) targetEl.click();
        });
      });

      document.addEventListener('click', (e) => {
        if (capsuleTube && capsuleTube.getAttribute('data-open') === 'true') {
          if (!headerMenuWrap.contains(e.target)) {
            setCapsuleMenuOpen(false);
          }
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && capsuleTube && capsuleTube.getAttribute('data-open') === 'true') {
          setCapsuleMenuOpen(false);
        }
      });

      document.getElementById('soundBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        state.sound = !state.sound;
        document.getElementById('soundIcon').className = state.sound
          ? "fa-solid fa-volume-high text-base"
          : "fa-solid fa-volume-xmark text-base opacity-60";
        if (soundLabelPill) {
          soundLabelPill.textContent = state.sound ? 'Suara: Aktif' : 'Suara: Mati';
        }
        if (state.sound) playSfx('pop');
      });

      document.getElementById('offlineReadyBadge').addEventListener('click', (e) => {
        e.stopPropagation();
        playSfx('pop');
        syncAll114SurahsOffline();
      });

      document.getElementById('listenAyahBtn').addEventListener('click', playCurrentAyahAudio);
      document.getElementById('listenCompleteAyahBtn').addEventListener('click', playCurrentAyahAudio);
      document.getElementById('hintBtn').addEventListener('click', triggerHintWord);
      document.getElementById('undoWordBtn').addEventListener('click', () => {
        if (state.pickedWords.length > 0) {
          removePickedWordAt(state.pickedWords.length - 1);
        }
      });
      document.getElementById('checkFullAyahBtn').addEventListener('click', checkFullModeAnswer);
      document.getElementById('nextAyahBtn').addEventListener('click', () => {
        if (state.ayahIndex + 1 >= state.verses.length) {
          finishSurahSession();
        } else {
          loadSingleAyahFullMode(state.ayahIndex + 1);
        }
      });

      document.getElementById('replaySurahBtn').addEventListener('click', () => {
        if (!state.activeSurah) return;
        const resumeIdx = state.hearts <= 0 && state.sessionCompletedAyahs < state.verses.length
          ? state.sessionCompletedAyahs
          : 0;
        startSurahGame(state.activeSurah.no, resumeIdx);
      });
      document.getElementById('resultHomeBtn').addEventListener('click', () => {
        stopActiveAudio();
        showView('homeView');
      });

      const resetModal = document.getElementById('resetModal');
      document.getElementById('openResetBtn').addEventListener('click', () => {
        setCapsuleMenuOpen(false);
        resetModal.classList.remove('hidden');
      });
      document.getElementById('cancelResetBtn').addEventListener('click', () => {
        resetModal.classList.add('hidden');
      });
      document.getElementById('confirmResetBtn').addEventListener('click', () => {
        progressByMode = { step: {}, full: {} };
        try {
          localStorage.removeItem(PROGRESS_STORAGE_KEY);
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(LEGACY_STORAGE_KEY);
        } catch (e) {}
        refreshHeaderStats();
        renderSurahGrid();
        resetModal.classList.add('hidden');
      });

      const supportModal = document.getElementById('supportModal');
      const closeSupport = () => supportModal.classList.add('hidden');
      document.getElementById('supportHeaderBtn').addEventListener('click', () => {
        playSfx('pop');
        supportModal.classList.remove('hidden');
      });
      document.getElementById('closeSupportTopBtn').addEventListener('click', closeSupport);
      document.getElementById('closeSupportModalBtn').addEventListener('click', closeSupport);
      supportModal.addEventListener('click', (e) => {
        if (e.target === supportModal) closeSupport();
      });

      const installModal = document.getElementById('installModal');
      const directInstallBtn = document.getElementById('directInstallModalBtn');

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        try { localStorage.removeItem(INSTALLED_FLAG_KEY); } catch (err) {}
        showInstallOptionInCapsule();
        directInstallBtn.classList.remove('hidden');
      });

      window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        try { localStorage.setItem(INSTALLED_FLAG_KEY, '1'); } catch (e) {}
        directInstallBtn.classList.add('hidden');
        hideInstallOptionFromCapsule();
      });

      document.getElementById('installAppBtn').addEventListener('click', async () => {
        setCapsuleMenuOpen(false);
        if (isRunningStandalone()) {
          hideInstallOptionFromCapsule();
          return;
        }
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') {
            deferredInstallPrompt = null;
            try { localStorage.setItem(INSTALLED_FLAG_KEY, '1'); } catch (e) {}
            hideInstallOptionFromCapsule();
            return;
          }
        }
        installModal.classList.remove('hidden');
        runPwaDiagnostics();
      });

      directInstallBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        directInstallBtn.classList.add('hidden');
        installModal.classList.add('hidden');
        if (choice && choice.outcome === 'accepted') {
          try { localStorage.setItem(INSTALLED_FLAG_KEY, '1'); } catch (e) {}
          hideInstallOptionFromCapsule();
        }
      });

      document.getElementById('recheckPwaBtn').addEventListener('click', runPwaDiagnostics);
      document.getElementById('closeInstallModalBtn').addEventListener('click', () => {
        installModal.classList.add('hidden');
      });
      installModal.addEventListener('click', (e) => {
        if (e.target === installModal) installModal.classList.add('hidden');
      });

      document.getElementById('dlManifestBtn').addEventListener('click', () => {
        downloadTextFile('manifest.json', MANIFEST_JSON_TEXT, 'application/json');
      });
      document.getElementById('dlSwBtn').addEventListener('click', () => {
        downloadTextFile('sw.js', SW_JS_TEXT, 'application/javascript');
      });
      document.getElementById('dlIcon192Btn').addEventListener('click', () => {
        downloadLogoPng(192, 'icon-192.png');
      });
      document.getElementById('dlIcon512Btn').addEventListener('click', () => {
        downloadLogoPng(512, 'icon-512.png');
      });

      const copyManifestBtn = document.getElementById('copyManifestBtn');
      copyManifestBtn.addEventListener('click', () => {
        copyHelperText(MANIFEST_JSON_TEXT, copyManifestBtn, `<i class="fa-solid fa-copy mr-1"></i>Salin manifest`);
      });
      const copySwBtn = document.getElementById('copySwBtn');
      copySwBtn.addEventListener('click', () => {
        copyHelperText(SW_JS_TEXT, copySwBtn, `<i class="fa-solid fa-copy mr-1"></i>Salin sw.js`);
      });

      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
      }
    }

    document.addEventListener('DOMContentLoaded', initApp);
  </script>
</body>
</html>
