// ==UserScript==
// @name         WeLib — thème recherche
// @name:fr      WeLib — thème recherche
// @name:en      WeLib — research theme
// @namespace    l-atelier.welib-theme
// @version      1.5
// @description  Nettoie l'interface WeLib et applique un thème de lecture Baskervville, noir et #953932, compatible clair et sombre.
// @description:fr Nettoie l'interface WeLib et applique un thème de lecture Baskervville, noir et #953932, compatible clair et sombre. Masque les blocs promotionnels, simplifie les résultats de recherche et centre la recherche sur l'accueil.
// @description:en Cleans the WeLib interface and applies a Baskervville reading theme in black and #953932, with light and dark support. Hides promotional blocks, simplifies search results, and centers search on the homepage.
// @author       l'Atelier
// @license      MIT
// @match        https://welib.gl/*
// @match        https://*.welib.gl/*
// @grant        none
// @run-at       document-start
// @compatible   chrome
// @compatible   firefox
// @compatible   edge
// ==/UserScript==

(function () {
    'use strict';

    const STYLE_ID = 'atr-welib-theme';
    const FONT_ID = 'atr-welib-font';
    const FONT_PRECONNECT_ID = 'atr-welib-font-preconnect';
    const FONT_PRECONNECT_GSTATIC_ID = 'atr-welib-font-preconnect-gstatic';

    const CSS = `
html.atr-welib {
    background: #f6f3ee !important;
    --atr-accent: #953932;
    --atr-accent-hover: #7a2e28;
    --atr-accent-soft: #f3e6e4;
    --atr-link: #953932;
    --atr-link-hover: #7a2e28;
    --atr-bg: #f6f3ee;
    --atr-surface: #fffdf9;
    --atr-surface-2: #efeae3;
    --atr-fg: #111111;
    --atr-muted: #4a4540;
    --atr-border: #d4cdc3;
    --atr-header-bg: #fffdf9;
    --atr-header-fg: #111111;
    --atr-header-muted: #4a4540;
    --atr-header-input-bg: #fffdf9;
    --atr-header-input-border: #d4cdc3;
    --atr-input-bg: #fffdf9;
    --atr-shadow: 0 1px 0 rgba(17, 17, 17, 0.08);
    --atr-font: "Baskervville", "Palatino Linotype", Palatino, "Times New Roman", serif;
    color-scheme: light;
}

html.atr-welib.dark {
    background: #000000 !important;
    --atr-accent: #953932;
    --atr-accent-hover: #b34a42;
    --atr-accent-soft: #2a1816;
    --atr-link: #d47870;
    --atr-link-hover: #e8a39d;
    --atr-bg: #000000;
    --atr-surface: #111111;
    --atr-surface-2: #1a1a1a;
    --atr-fg: #f3efe9;
    --atr-muted: #c8c2b8;
    --atr-border: #2e2e2e;
    --atr-header-bg: #000000;
    --atr-header-fg: #f3efe9;
    --atr-header-muted: #c8c2b8;
    --atr-header-input-bg: #1a1a1a;
    --atr-header-input-border: #3a3a3a;
    --atr-input-bg: #111111;
    --atr-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);
    color-scheme: dark;
}

html.atr-welib:not(.atr-welib-ready) body {
    visibility: hidden !important;
}

html.atr-welib,
html.atr-welib body {
    font-family: var(--atr-font) !important;
    background: var(--atr-bg) !important;
    background-image: none !important;
    color: var(--atr-fg) !important;
}

html.atr-welib body,
html.atr-welib input,
html.atr-welib button,
html.atr-welib select,
html.atr-welib textarea,
html.atr-welib optgroup {
    font-family: var(--atr-font) !important;
}

html.atr-welib .fa,
html.atr-welib .fas,
html.atr-welib .far,
html.atr-welib .fab,
html.atr-welib .fal,
html.atr-welib [class^="fa-"],
html.atr-welib [class*=" fa-"] {
    font-family: "Font Awesome 6 Free", "Font Awesome 6 Brands", "FontAwesome" !important;
}

/* Chrome commun */
html.atr-welib .header-inner-top > div.flex.text-center,
html.atr-welib .header-links a[href="/donate"],
html.atr-welib .header-bar a[href="/donate"],
html.atr-welib #moved-banner,
html.atr-welib #intro,
html.atr-welib #floatingFeedbackBtn,
html.atr-welib #feedbackWidgetContainer,
html.atr-welib .blob,
html.atr-welib .blob1,
html.atr-welib .blob2,
html.atr-welib .blob3 {
    display: none !important;
}

html.atr-welib-home,
html.atr-welib-home body {
    min-height: 100vh !important;
}

html.atr-welib-home body {
    display: flex !important;
    flex-direction: column !important;
}

html.atr-welib-home body > .header {
    order: -3 !important;
}

html.atr-welib-home body > #header-sticky-container {
    order: -2 !important;
}

html.atr-welib-home body > main.main {
    order: -1 !important;
}

html.atr-welib-home body > #atr-home-search {
    order: 1 !important;
}

html.atr-welib-home body > footer {
    order: 2 !important;
}

html.atr-welib-home main.main {
    display: none !important;
}

html.atr-welib-home footer {
    margin-top: auto !important;
}

html.atr-welib-home #header-sticky-container {
    display: none !important;
}

html.atr-welib-home .atr-home-search {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 2.5rem 1.25rem;
    box-sizing: border-box;
}

html.atr-welib-home .atr-home-search .header-search {
    display: block !important;
    width: min(640px, 100%);
    margin: 0 !important;
}

html.atr-welib-home .atr-home-search .header-search > span {
    display: block;
    width: 100%;
}

html.atr-welib-home .atr-home-search #header-search-q {
    width: 100% !important;
    min-height: 54px;
    padding-top: 0.85rem !important;
    padding-bottom: 0.85rem !important;
    font-size: 1.15rem !important;
    background: var(--atr-input-bg) !important;
    color: var(--atr-fg) !important;
    border: 1px solid var(--atr-border) !important;
}

html.atr-welib-search #aarecord-list span[onclick*="openSummarize"],
html.atr-welib-search #aarecord-list .share-btn,
html.atr-welib-search #aarecord-list .save-btn,
html.atr-welib-search #aarecord-list .save-btn-logged-out,
html.atr-welib-search #aarecord-list .save-btn-logged-in,
html.atr-welib-search #aarecord-list .save-list-btn-container,
html.atr-welib-md5 #md5-panel-downloads > div.mt-2.mb-4.rounded-md,
html.atr-welib-md5 #md5-panel-downloads > div.mt-8.mb-4.rounded-md > .p-4,
html.atr-welib-md5 #share-prompt-container,
html.atr-welib-md5 .aarecord-h-wrap,
html.atr-welib-md5 span[onclick*="openSummarize"],
html.atr-welib main a[href="/giftcards"],
html.atr-welib div.w-full.mt-8.mb-8:has(#question),
html.atr-welib div.w-full.mt-8.mb-8:has(button[onclick*="nextQuestion"]),
html.atr-welib div.fixed:has(#closePushBanner),
html.atr-welib div.fixed:has(#enableNotifications),
html.atr-welib .atr-welib-hide {
    display: none !important;
}

/* Surfaces */
html.atr-welib .bg-white,
html.atr-welib .bg-indigo-50,
html.atr-welib .bg-indigo-100,
html.atr-welib .bg-slate-50,
html.atr-welib .bg-slate-100,
html.atr-welib .bg-gray-50,
html.atr-welib .bg-gray-100,
html.atr-welib .hover\\:bg-white:hover,
html.atr-welib .hover\\:bg-gray-50:hover,
html.atr-welib .hover\\:bg-slate-50:hover {
    background-color: var(--atr-surface) !important;
    background-image: none !important;
}

html.atr-welib .bg-slate-200,
html.atr-welib .bg-gray-200,
html.atr-welib .bg-blue-100,
html.atr-welib .file-badge {
    background-color: var(--atr-surface-2) !important;
    background-image: none !important;
    color: var(--atr-fg) !important;
}

html.atr-welib.dark .dark\\:bg-black,
html.atr-welib.dark .dark\\:bg-slate-950,
html.atr-welib.dark .dark\\:bg-gray-900,
html.atr-welib.dark .dark\\:bg-gray-950 {
    background-color: var(--atr-bg) !important;
    background-image: none !important;
}

html.atr-welib.dark .dark\\:bg-slate-700,
html.atr-welib.dark .dark\\:bg-slate-800,
html.atr-welib.dark .dark\\:bg-gray-700,
html.atr-welib.dark .dark\\:bg-gray-800,
html.atr-welib.dark .dark\\:bg-slate-300,
html.atr-welib.dark .dark\\:hover\\:bg-slate-700:hover,
html.atr-welib.dark .dark\\:hover\\:bg-gray-800:hover,
html.atr-welib.dark .dark\\:hover\\:bg-gray-500:hover {
    background-color: var(--atr-surface) !important;
    background-image: none !important;
}

html.atr-welib .text-slate-900,
html.atr-welib .text-gray-900,
html.atr-welib .text-black,
html.atr-welib .text-gray-700,
html.atr-welib .text-gray-600,
html.atr-welib .text-slate-700 {
    color: var(--atr-fg) !important;
}

html.atr-welib .text-gray-500,
html.atr-welib .text-gray-400,
html.atr-welib .text-slate-500,
html.atr-welib .text-slate-400,
html.atr-welib .text-slate-300 {
    color: var(--atr-muted) !important;
}

html.atr-welib.dark .dark\\:text-slate-200,
html.atr-welib.dark .dark\\:text-slate-300,
html.atr-welib.dark .dark\\:text-white,
html.atr-welib.dark .dark\\:text-gray-200,
html.atr-welib.dark .dark\\:focus\\:text-white:focus {
    color: var(--atr-fg) !important;
}

html.atr-welib.dark .dark\\:text-slate-400,
html.atr-welib.dark .dark\\:text-gray-400 {
    color: var(--atr-muted) !important;
}

html.atr-welib.dark .dark\\:text-blue-400,
html.atr-welib.dark .dark\\:text-blue-500 {
    color: var(--atr-link) !important;
}

/* Header */
html.atr-welib .header,
html.atr-welib .bg-header,
html.atr-welib #header-sticky-container,
html.atr-welib.dark .dark .bg-header,
html.atr-welib.dark .bg-header {
    background: var(--atr-header-bg) !important;
    background-image: none !important;
    color: var(--atr-header-fg) !important;
    box-shadow: none !important;
    border-bottom: 2px solid var(--atr-accent) !important;
}

html.atr-welib .header,
html.atr-welib .header a,
html.atr-welib .header p,
html.atr-welib .header h2,
html.atr-welib .header span,
html.atr-welib .header button,
html.atr-welib #header-sticky-container,
html.atr-welib #header-sticky-container a,
html.atr-welib #header-sticky-container h2,
html.atr-welib #header-sticky-container span {
    color: var(--atr-header-fg) !important;
}

html.atr-welib .header-logo,
html.atr-welib .welib,
html.atr-welib #header-sticky-logo h2,
html.atr-welib .text-\\[\\#143693\\] {
    background: none !important;
    background-image: none !important;
    -webkit-background-clip: border-box !important;
    background-clip: border-box !important;
    color: var(--atr-header-fg) !important;
    -webkit-text-fill-color: var(--atr-header-fg) !important;
    font-weight: 700 !important;
    letter-spacing: 0.02em;
}

html.atr-welib .header button.flex.items-center {
    background-color: var(--atr-accent) !important;
    background-image: none !important;
    color: #ffffff !important;
    border-radius: 2px !important;
    border: 1px solid var(--atr-accent) !important;
}

html.atr-welib .bg-\\[\\#143693\\] {
    background-color: var(--atr-accent) !important;
    color: #ffffff !important;
    border-radius: 2px !important;
    border: 1px solid var(--atr-accent) !important;
}

html.atr-welib .header button.flex.items-center svg,
html.atr-welib.dark .header button.flex.items-center svg {
    color: #ffffff !important;
}

html.atr-welib #header-search-q,
html.atr-welib .header-search input[type="search"],
html.atr-welib input[type="search"],
html.atr-welib input[type="text"],
html.atr-welib input[type="email"],
html.atr-welib textarea,
html.atr-welib select {
    background-color: var(--atr-input-bg) !important;
    color: var(--atr-fg) !important;
    border: 1px solid var(--atr-border) !important;
    border-radius: 2px !important;
    box-shadow: none !important;
}

html.atr-welib .header #header-search-q,
html.atr-welib .header .header-search input[type="search"],
html.atr-welib #header-sticky-container #header-search-q,
html.atr-welib #header-sticky-container .header-search input[type="search"] {
    background: var(--atr-header-input-bg) !important;
    color: var(--atr-header-fg) !important;
    border: 1px solid var(--atr-header-input-border) !important;
}

html.atr-welib .header .lang-globe select,
html.atr-welib .header select,
html.atr-welib #header-sticky-container .lang-globe select,
html.atr-welib #header-sticky-container select {
    background-color: var(--atr-accent) !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18'/%3E%3Cpath d='M12 3a14 14 0 0 1 0 18'/%3E%3Cpath d='M12 3a14 14 0 0 0 0 18'/%3E%3C/svg%3E") !important;
    background-repeat: no-repeat !important;
    background-position: center !important;
    background-size: 16px 16px !important;
    color: #ffffff !important;
    border: 1px solid var(--atr-accent) !important;
}

html.atr-welib #header-search-q:focus,
html.atr-welib input:focus,
html.atr-welib textarea:focus,
html.atr-welib select:focus {
    outline: 2px solid var(--atr-accent) !important;
    outline-offset: 1px;
    border-color: var(--atr-accent) !important;
}

html.atr-welib .rounded-full {
    border-radius: 2px !important;
}

/* Liens et accents */
html.atr-welib a,
html.atr-welib .custom-a,
html.atr-welib .text-blue-400,
html.atr-welib .text-blue-500,
html.atr-welib .text-blue-600,
html.atr-welib .text-indigo-600,
html.atr-welib .text-indigo-800,
html.atr-welib .text-violet-900,
html.atr-welib .\\!text-blue-600,
html.atr-welib .hover\\:text-indigo-600:hover,
html.atr-welib .hover\\:text-blue-600:hover {
    color: var(--atr-link) !important;
}

html.atr-welib a:hover,
html.atr-welib .custom-a:hover {
    color: var(--atr-link-hover) !important;
}

html.atr-welib .header a,
html.atr-welib .header .custom-a,
html.atr-welib #header-sticky-container a {
    color: var(--atr-header-fg) !important;
}

html.atr-welib .header a:hover,
html.atr-welib #header-sticky-container a:hover,
html.atr-welib.dark .header a:hover,
html.atr-welib.dark #header-sticky-container a:hover {
    color: var(--atr-accent) !important;
    -webkit-text-fill-color: var(--atr-accent) !important;
}

html.atr-welib footer a,
html.atr-welib footer .custom-a {
    color: var(--atr-link) !important;
}

html.atr-welib .border-indigo-400,
html.atr-welib .border-blue-200,
html.atr-welib .border-blue-300,
html.atr-welib .border-slate-300,
html.atr-welib .border-gray-300,
html.atr-welib .border-amber-100,
html.atr-welib .border-amber-200 {
    border-color: var(--atr-border) !important;
}

html.atr-welib .border-l-4 {
    border-left-color: var(--atr-accent) !important;
}

/* Boutons */
html.atr-welib .bg-blue-600,
html.atr-welib .bg-blue-500,
html.atr-welib .bg-indigo-600,
html.atr-welib .bg-indigo-500,
html.atr-welib .bg-\\[\\#0195ff\\],
html.atr-welib .hover\\:bg-blue-700:hover,
html.atr-welib .hover\\:bg-blue-600:hover,
html.atr-welib button.bg-blue-600,
html.atr-welib input[type="submit"] {
    background: var(--atr-accent) !important;
    background-image: none !important;
    color: #ffffff !important;
    border-color: var(--atr-accent) !important;
    border-radius: 2px !important;
}

html.atr-welib .bg-blue-600:hover,
html.atr-welib .bg-\\[\\#0195ff\\]:hover,
html.atr-welib button.bg-blue-600:hover {
    background: var(--atr-accent-hover) !important;
}

html.atr-welib .js-search-top-tab {
    background: transparent !important;
    color: var(--atr-muted) !important;
    border-radius: 0 !important;
}

html.atr-welib .js-search-top-tab.bg-white {
    color: var(--atr-fg) !important;
    box-shadow: inset 0 -2px 0 var(--atr-accent);
}

html.atr-welib.dark .js-search-top-tab.bg-white {
    background: var(--atr-surface) !important;
}

/* Footer */
html.atr-welib footer,
html.atr-welib footer.bg-indigo-100,
html.atr-welib.dark footer.dark\\:bg-slate-800 {
    background: var(--atr-surface-2) !important;
    background-image: none !important;
    color: var(--atr-fg) !important;
    box-shadow: none !important;
    border-top: 2px solid var(--atr-accent) !important;
}

html.atr-welib.dark footer {
    background: #0a0a0a !important;
}

/* Cartes / panneaux */
html.atr-welib main .rounded-md,
html.atr-welib main .rounded-lg,
html.atr-welib main .rounded-2xl,
html.atr-welib main .rounded-r-lg,
html.atr-welib main .rounded-b-lg {
    border-radius: 2px !important;
}

html.atr-welib .shadow-sm,
html.atr-welib .shadow-md,
html.atr-welib .shadow-lg,
html.atr-welib .shadow {
    box-shadow: none !important;
}

html.atr-welib .file-badge,
html.atr-welib .preview {
    border: 1px solid var(--atr-border) !important;
    border-radius: 2px !important;
    background: var(--atr-surface-2) !important;
    color: var(--atr-fg) !important;
}

html.atr-welib .file-badge i,
html.atr-welib .preview i,
html.atr-welib i.text-blue-600,
html.atr-welib .text-indigo-800 i {
    color: var(--atr-accent) !important;
}

html.atr-welib.dark .file-badge i,
html.atr-welib.dark i.text-blue-600 {
    color: var(--atr-link) !important;
}

/* Dégradés */
html.atr-welib [class*="bg-gradient"],
html.atr-welib [class*="from-indigo"],
html.atr-welib [class*="from-purple"],
html.atr-welib [class*="from-amber"],
html.atr-welib [class*="to-indigo"],
html.atr-welib [class*="to-cyan"],
html.atr-welib [class*="via-"],
html.atr-welib .rainbow-read,
html.atr-welib .rainbow-read::after,
html.atr-welib .rainbow-read::before {
    background-image: none !important;
}

html.atr-welib .rainbow-read::after,
html.atr-welib .rainbow-read::before {
    display: none !important;
    animation: none !important;
}

html.atr-welib #load-more-button {
    background: var(--atr-accent) !important;
    background-image: none !important;
    color: #ffffff !important;
}

html.atr-welib .autocomplete-suggestions,
html.atr-welib #suggestions-container {
    background: var(--atr-surface) !important;
    color: var(--atr-fg) !important;
    border: 1px solid var(--atr-border) !important;
}

html.atr-welib ::selection {
    background: var(--atr-accent);
    color: #ffffff;
}

/* Compte : icone compacte a cote du selecteur de langue */
html.atr-welib .header-links-right {
    display: flex !important;
    align-items: center !important;
    margin-left: 0 !important;
    padding-left: 0 !important;
}

html.atr-welib .header-links-right a.header-link-first {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 32px !important;
    height: 32px !important;
    min-width: 32px !important;
    padding: 0 !important;
    margin: 0 !important;
    background-color: var(--atr-accent) !important;
    border: 1px solid var(--atr-accent) !important;
    border-radius: 2px !important;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
    position: relative !important;
}

html.atr-welib:not(.aa-logged-in) .header-links-right a.header-link-first[onclick*="topMenuToggle"],
html.atr-welib.aa-logged-in .header-links-right a.header-link-first[onclick*="/account"] {
    display: none !important;
}

html.atr-welib .header-links-right .header-link-normal,
html.atr-welib .header-links-right .header-link-bold,
html.atr-welib .header-links-right .icon-\[material-symbols--arrow-drop-down\] {
    display: none !important;
}

html.atr-welib .atr-account-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    color: #ffffff;
}

html.atr-welib .atr-account-icon svg {
    width: 16px;
    height: 16px;
    display: block;
}

html.atr-welib .header-links-right .js-top-menu-login,
html.atr-welib .header-links-right .js-top-menu-account {
    right: 0;
    left: auto;
}

/* Couvertures : pas d'agrandissement au survol */
html.atr-welib .book-cover,
html.atr-welib .book-cover:hover,
html.atr-welib .book-cover img,
html.atr-welib .book-cover:hover img {
    transform: none !important;
    box-shadow: none !important;
    transition: none !important;
}

@media (min-width: 768px) {
    html.atr-welib .book-cover:hover {
        transform: none !important;
        box-shadow: none !important;
        z-index: 10 !important;
    }
}

/* Cartes de recherche */
html.atr-welib-search #aarecord-list .book-card {
    cursor: pointer;
}

html.atr-welib-search #aarecord-list .book-card p:has([title*="/ 5"]) {
    display: none !important;
}

html.atr-welib-search #aarecord-list .book-card > div.overflow-x-auto {
    display: none !important;
}

html.atr-welib-search #aarecord-list .atr-title-link {
    display: flex !important;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
}

html.atr-welib-search #aarecord-list .atr-title-link h2 {
    flex: 1 1 auto;
    min-width: 0;
}

html.atr-welib-search #aarecord-list .atr-card-source {
    flex: 0 0 auto;
    max-width: 34%;
    margin-top: -2px;
    color: var(--atr-muted) !important;
    -webkit-text-fill-color: var(--atr-muted) !important;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.3;
    text-align: right;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

html.atr-welib-search #aarecord-list .atr-meta-row {
    display: flex !important;
    align-items: center;
    gap: 6px;
}

html.atr-welib-search #aarecord-list .atr-preview-open {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    padding: 0;
    margin: 0;
    border: 0;
    border-radius: 2px;
    background: transparent !important;
    color: var(--atr-accent) !important;
    cursor: pointer;
    flex: 0 0 auto;
}

html.atr-welib-search #aarecord-list .atr-preview-open:hover {
    color: var(--atr-accent-hover) !important;
}

html.atr-welib-search #aarecord-list .atr-preview-open svg {
    width: 16px;
    height: 16px;
    display: block;
}
`;

    function detectPage() {
        const path = (location.pathname || '/').replace(/\/+$/, '') || '/';
        if (path === '/') return 'home';
        if (path === '/search' || path.indexOf('/search/') === 0) return 'search';
        if (path.indexOf('/md5/') === 0) return 'md5';
        return 'other';
    }

    function applyRootClass() {
        const html = document.documentElement;
        if (!html) return;
        html.classList.add('atr-welib');
        html.classList.remove('atr-welib-home', 'atr-welib-search', 'atr-welib-md5');
        const kind = detectPage();
        if (kind !== 'other') html.classList.add('atr-welib-' + kind);
    }

    function injectFont() {
        const root = document.head || document.documentElement;
        if (!root) return;

        if (!document.getElementById(FONT_PRECONNECT_ID)) {
            const pre = document.createElement('link');
            pre.id = FONT_PRECONNECT_ID;
            pre.rel = 'preconnect';
            pre.href = 'https://fonts.googleapis.com';
            root.appendChild(pre);
        }

        if (!document.getElementById(FONT_PRECONNECT_GSTATIC_ID)) {
            const pre = document.createElement('link');
            pre.id = FONT_PRECONNECT_GSTATIC_ID;
            pre.rel = 'preconnect';
            pre.href = 'https://fonts.gstatic.com';
            pre.crossOrigin = 'anonymous';
            root.appendChild(pre);
        }

        if (!document.getElementById(FONT_ID)) {
            const link = document.createElement('link');
            link.id = FONT_ID;
            link.rel = 'stylesheet';
            link.href = 'https://fonts.googleapis.com/css2?family=Baskervville:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap';
            root.appendChild(link);
        }
    }

    function injectStyle() {
        let style = document.getElementById(STYLE_ID);
        if (!style) {
            style = document.createElement('style');
            style.id = STYLE_ID;
        }
        if (style.textContent !== CSS) style.textContent = CSS;

        const root = document.head || document.documentElement;
        if (root && style.parentNode !== root) root.appendChild(style);
        else if (!style.parentNode && document.documentElement) {
            document.documentElement.appendChild(style);
        }

        if (!document.documentElement) return;
        if (document.getElementById(STYLE_ID)) {
            document.documentElement.classList.add('atr-welib-ready');
        } else {
            document.documentElement.classList.remove('atr-welib-ready');
        }
    }

    function hidePushBanner() {
        document.querySelectorAll('#closePushBanner, #enableNotifications, #closePushBannerBtn').forEach((el) => {
            const banner = el.closest('div.fixed') || el.parentElement;
            if (banner) banner.classList.add('atr-welib-hide');
        });
    }

    function hideDynamicBlocks() {
        hidePushBanner();
        if (detectPage() !== 'md5') return;

        const fastDownloads = document.querySelector('#md5-panel-downloads > div.mt-2.mb-4.rounded-md');
        if (fastDownloads) fastDownloads.classList.add('atr-welib-hide');

        document.querySelectorAll('#question, button[onclick*="nextQuestion"]').forEach((el) => {
            const block = el.closest('div.w-full.mt-8.mb-8') || el.closest('div.w-full');
            if (block) block.classList.add('atr-welib-hide');
        });

        document.querySelectorAll('main a[href="/giftcards"]').forEach((el) => {
            el.classList.add('atr-welib-hide');
        });

        const share = document.getElementById('share-prompt-container');
        if (share) share.classList.add('atr-welib-hide');

        document.querySelectorAll('.aarecord-h-wrap').forEach((wrap) => {
            const section = wrap.parentElement;
            if (section) section.classList.add('atr-welib-hide');
        });

        document.querySelectorAll('main .flex.justify-between').forEach((row) => {
            const text = (row.textContent || '').replace(/\s+/g, ' ').trim();
            if (/^Goodreads:/i.test(text)) {
                row.classList.add('atr-welib-hide');
            }
        });

        document.querySelectorAll('main span[onclick*="openSummarize"]').forEach((el) => {
            el.classList.add('atr-welib-hide');
            const row = el.closest('.flex.justify-between');
            if (row) row.classList.add('atr-welib-hide');
        });

        const slowHeader = document.querySelector('#md5-panel-downloads > div.mt-8.mb-4.rounded-md > .p-4');
        if (slowHeader) slowHeader.classList.add('atr-welib-hide');
    }

    const SOURCE_LABELS = {
        lgrs: 'Libgen',
        lgrsnf: 'Libgen',
        lgrsfic: 'Libgen',
        lgrsf: 'Libgen',
        lgli: 'Libgen.li',
        zlib: 'Z-Library',
        zlib3: 'Z-Library',
        ia: 'Internet Archive',
        ia2: 'Internet Archive',
        scihub: 'Sci-Hub',
        duxiu: 'DuXiu',
        cadal: 'CADAL',
        magz: 'Magz',
        nexusstc: 'Nexus/STC',
        upload: 'Upload',
        hathi: 'HathiTrust',
        czech: 'Libgen',
        ol: 'Open Library'
    };

    function previewIconSvg() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>';
    }

    function getCardDescription(card) {
        const desc = card.querySelector('p.line-clamp-2, p.relative.owa');
        if (!desc) return { desc: null, text: '' };
        const text = Array.from(desc.childNodes)
            .filter((node) => node.nodeType === 3)
            .map((node) => node.textContent.trim())
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
        return { desc: desc, text: text };
    }

    function extractCardSource(text) {
        const match = String(text || '').match(/^([a-z][a-z0-9_]{1,24})\/(.+)$/i);
        if (!match) return null;
        const rest = match[2];
        const looksLikePath = /[\\/]/.test(rest)
            || /\.(pdf|epub|mobi|djvu|azw3|fb2|cbr|cbz|txt|zip|rar|doc|docx)$/i.test(rest)
            || rest.length > 8;
        if (!looksLikePath) return null;
        const prefix = match[1].toLowerCase();
        return {
            prefix: prefix,
            label: SOURCE_LABELS[prefix] || prefix,
            path: text
        };
    }

    function findCardMeta(card) {
        return Array.from(card.querySelectorAll('div.overflow-x-auto')).find((el) => {
            return !el.querySelector('.preview, .file-badge');
        }) || null;
    }

    function enhanceSearchCard(card) {
        if (!card || card.dataset.atrEnhanced === '1') return;
        card.dataset.atrEnhanced = '1';

        const title = card.querySelector('h2');
        const titleLink = title && title.closest('a');
        const info = getCardDescription(card);
        const source = extractCardSource(info.text);

        if (titleLink) {
            titleLink.classList.add('atr-title-link');
            if (source && !titleLink.querySelector('.atr-card-source')) {
                const badge = document.createElement('span');
                badge.className = 'atr-card-source';
                badge.textContent = source.label;
                badge.title = source.path;
                titleLink.appendChild(badge);
            }
        }

        if (source && info.desc) info.desc.classList.add('atr-welib-hide');

        const meta = findCardMeta(card);
        const preview = card.querySelector('.preview');
        if (meta) {
            meta.classList.add('atr-meta-row');
            if (preview && !meta.querySelector('.atr-preview-open')) {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'atr-preview-open';
                button.setAttribute('aria-label', 'Aperçu');
                button.setAttribute('title', 'Aperçu');
                button.innerHTML = previewIconSvg();
                meta.appendChild(button);
            }
        }
    }

    function enhanceSearchCards() {
        if (detectPage() !== 'search') return;
        bindSearchCardClicks();
        document.querySelectorAll('#aarecord-list .book-card').forEach(enhanceSearchCard);
    }

    function bindSearchCardClicks() {
        const html = document.documentElement;
        if (!html || html.dataset.atrSearchClicks === '1') return;
        html.dataset.atrSearchClicks = '1';

        document.addEventListener('click', (event) => {
            if (detectPage() !== 'search') return;

            const previewBtn = event.target.closest('.atr-preview-open');
            if (previewBtn) {
                event.preventDefault();
                event.stopPropagation();
                const card = previewBtn.closest('.book-card');
                const preview = card && card.querySelector('.preview');
                if (preview) preview.click();
                return;
            }

            const card = event.target.closest('#aarecord-list .book-card');
            if (!card) return;
            if (event.target.closest('a, button, input, textarea, select, .read-more-btn, .preview')) return;

            const link = card.querySelector('a[href*="/md5/"]');
            if (!link) return;

            if (event.metaKey || event.ctrlKey || event.shiftKey) {
                window.open(link.href, '_blank', 'noopener');
                return;
            }
            window.location.href = link.href;
        });
    }

    function accountIconSvg() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"></path><circle cx="12" cy="8" r="4"></circle></svg>';
    }

    function decorateAccountLinks() {
        document.querySelectorAll('.header-links-right a.header-link-first').forEach((link) => {
            const raw = ((link.querySelector('.header-link-normal') || link).textContent || '').replace(/\s+/g, ' ').trim();
            const label = raw || 'Compte';
            link.setAttribute('title', label);
            link.setAttribute('aria-label', label);
            if (!link.querySelector('.atr-account-icon')) {
                const icon = document.createElement('span');
                icon.className = 'atr-account-icon';
                icon.innerHTML = accountIconSvg();
                link.appendChild(icon);
            }
        });
    }

    function relocateAccountControls() {
        const topControls = document.querySelector('.header-inner-top > .flex.gap-2.items-center');
        if (!topControls) return;

        const blocks = Array.from(document.querySelectorAll('.header-links-right'));
        if (!blocks.length) return;

        const primary = blocks.find((block) => topControls.contains(block)) || blocks[0];
        if (!topControls.contains(primary)) topControls.appendChild(primary);
        primary.classList.add('atr-account-controls');

        blocks.forEach((block) => {
            if (block !== primary) block.classList.add('atr-welib-hide');
        });

        decorateAccountLinks();
    }

    function setupHomeSearch() {
        if (detectPage() !== 'home') return;

        const footer = document.querySelector('body > footer');
        if (!footer || !footer.parentNode) return;

        let wrap = document.getElementById('atr-home-search');
        if (!wrap) {
            wrap = document.createElement('div');
            wrap.id = 'atr-home-search';
            wrap.className = 'atr-home-search';
        }
        if (wrap.parentNode !== footer.parentNode || wrap.nextElementSibling !== footer) {
            footer.parentNode.insertBefore(wrap, footer);
        }

        const form = document.querySelector('.header .header-search, .header-bar .header-search, #atr-home-search .header-search');
        if (form && form.parentNode !== wrap) wrap.appendChild(form);

        const input = document.getElementById('header-search-q');
        if (input && document.activeElement !== input && !input.dataset.atrFocused) {
            input.dataset.atrFocused = '1';
            input.focus();
        }
    }

    function boot() {
        applyRootClass();
        injectFont();
        injectStyle();
        hideDynamicBlocks();
        relocateAccountControls();
        setupHomeSearch();
        enhanceSearchCards();
    }

    boot();

    const observer = new MutationObserver(() => {
        applyRootClass();
        injectFont();
        injectStyle();
        hideDynamicBlocks();
        relocateAccountControls();
        setupHomeSearch();
        enhanceSearchCards();
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });

    document.addEventListener('DOMContentLoaded', boot);
    window.addEventListener('load', boot);
})();
