import { renderNetVerseLogo } from './Logo.js';
import { t, SUPPORTED_LANGS, SUPPORTED_THEMES } from '../utils/i18n.js';
import { normalizeRole, getRoleBadgeInfo } from '../utils/userProfiles.js';

function getNavbarShortName(fullName, fallback) {
  const clean = (fullName || '').trim();
  if (!clean) return fallback;
  const parts = clean.split(/\s+/);
  if (parts.length >= 2 && /^(dr\.?|ir\.?|prof\.?|drs\.?|dra\.?|h\.?|hj\.?|a\.?|m\.?)$/i.test(parts[0])) {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

export function renderNavbar(activeTab, onNavigate, userProfile, session, theme = 'dark', lang = 'id') {
  const isAuthenticated = !!(session && userProfile && userProfile.id);
  const currentRole = isAuthenticated ? normalizeRole(userProfile?.role || 'siswa') : 'tamu';
  const roleBadge = getRoleBadgeInfo(currentRole, lang);

  const navItems = [
    { id: 'workbench', label: t('nav.workbench', lang) },
    { id: 'crimping', label: t('nav.crimping', lang) },
    { id: 'materi', label: t('nav.materi', lang) },
    { id: 'leaderboard', label: t('nav.leaderboard', lang) },
    { id: 'social', label: t('nav.social', lang) }
  ];

  // Dynamically inject Guru & Admin navigation tabs based on user role
  if (isAuthenticated && (currentRole === 'guru' || currentRole === 'admin')) {
    navItems.push({
      id: 'guru',
      label: lang === 'en' ? '👨‍🏫 Teacher Panel' : '👨‍🏫 Panel Guru',
      accent: 'emerald'
    });
  }
  if (isAuthenticated && currentRole === 'admin') {
    navItems.push({
      id: 'admin',
      label: lang === 'en' ? '🛡️ Admin Panel' : '🛡️ Panel Admin',
      accent: 'rose'
    });
  }

  const currentLangObj = SUPPORTED_LANGS.find(l => l.code === lang) || SUPPORTED_LANGS[0];
  const currentThemeObj = SUPPORTED_THEMES.find(th => th.code === theme) || SUPPORTED_THEMES[1];

  return `
    <header class="fixed top-0 left-0 right-0 z-40 px-2 sm:px-6 pt-2 sm:pt-4 pb-3 pointer-events-none" style="background: linear-gradient(to bottom, var(--bg-base) 0%, var(--bg-base) 62%, transparent 100%);">
      <div class="max-w-6xl xl:max-w-7xl mx-auto pointer-events-auto">
        <div class="rounded-xl px-2.5 sm:px-5 py-2 sm:py-2.5 bg-black/85 backdrop-blur-2xl border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] flex items-center justify-between transition-all">
          
          <!-- Brand Mark (Official Bespoke Vector Logo) -->
          <button type="button" class="flex items-center space-x-1.5 sm:space-x-2.5 cursor-pointer group shrink-0" data-nav="workbench" title="${t('nav.logoTitle', lang)}" aria-label="${t('nav.logoTitle', lang)}">
            ${renderNetVerseLogo({ size: 28, className: 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg shadow-md group-hover:scale-105 transition-transform shrink-0' })}
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-xs sm:text-sm font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors shrink-0">NetVerse</span>
              <span class="w-1.5 h-1.5 rounded-sm bg-emerald-400 animate-pulse shrink-0 hidden xs:inline-block" title="${t('auth.systemActive', lang)}"></span>
            </div>
          </button>

          <!-- Desktop Navigation (lg: 1024px+) -->
          <nav class="hidden lg:flex items-center space-x-1 shrink-0 overflow-x-auto no-scrollbar" aria-label="${t('nav.ariaLabel', lang)}">
            ${navItems.map(item => {
              const isActive = activeTab === item.id;
              let btnClasses = isActive
                ? 'bg-white/15 text-white font-semibold border border-white/15 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.05]';

              if (item.accent === 'emerald') {
                btnClasses = isActive
                  ? 'bg-emerald-500/25 text-emerald-200 font-bold border border-emerald-400/50 shadow-sm'
                  : 'text-emerald-300/90 hover:text-emerald-200 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 font-medium';
              } else if (item.accent === 'rose') {
                btnClasses = isActive
                  ? 'bg-rose-500/25 text-rose-200 font-bold border border-rose-400/50 shadow-sm'
                  : 'text-rose-300/90 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 font-medium';
              }

              return `
                <button 
                  data-nav="${item.id}"
                  aria-current="${isActive ? 'page' : 'false'}"
                  class="min-h-9 xl:min-h-10 px-2 xl:px-3 rounded-lg text-xs transition-all shrink-0 whitespace-nowrap cursor-pointer ${btnClasses}"
                >
                  ${item.label}
                </button>
              `;
            }).join('')}
          </nav>

          <!-- Account & Controls access -->
          <div class="flex items-center space-x-1 sm:space-x-2 shrink-0">
            
            <!-- Language Switcher Dropdown Trigger -->
            <div class="relative shrink-0">
              <button 
                id="btn-lang-toggle"
                type="button"
                class="lang-switcher-btn min-h-9 sm:min-h-10 h-9 sm:h-10 px-1.5 sm:px-3 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/15 transition-all inline-flex items-center gap-1 sm:gap-1.5 cursor-pointer text-xs font-semibold text-slate-200 shrink-0 whitespace-nowrap shadow-sm"
                title="${t('lang.label', lang)}"
                aria-label="${t('lang.label', lang)}"
                aria-expanded="false"
              >
                <span class="inline-flex items-center gap-1 shrink-0 whitespace-nowrap select-none text-xs sm:text-sm leading-none"><span class="shrink-0">🌐</span><span class="shrink-0">${currentLangObj.flag}</span></span>
                <span class="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider shrink-0 uppercase">${currentLangObj.short}</span>
                <svg class="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-400 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              <!-- Language Dropdown Popover (16 Languages) -->
              <div 
                id="lang-dropdown-menu" 
                class="hidden fixed sm:absolute top-16 sm:top-auto left-4 right-4 sm:left-auto sm:right-0 mt-2 sm:w-80 max-h-80 overflow-y-auto custom-scrollbar rounded-xl bg-black/95 dark:bg-black/95 backdrop-blur-2xl border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.7)] p-2 space-y-1 z-50 text-xs"
              >
                ${SUPPORTED_LANGS.map(l => {
                  const isSelected = l.code === lang;
                  return `
                    <button 
                      type="button"
                      data-select-lang="${l.code}"
                      class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected 
                          ? 'bg-amber-400/15 text-amber-300 font-bold border border-amber-400/30' 
                          : 'text-slate-300 hover:text-white hover:bg-white/10'
                      }"
                    >
                      <div class="flex items-center gap-2.5 min-w-0">
                        <span class="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap select-none text-sm leading-none"><span class="shrink-0">🌐</span><span class="shrink-0">${l.flag}</span></span>
                        <span class="text-xs font-medium tracking-wide">${l.label}</span>
                      </div>
                      <div class="flex items-center gap-2 shrink-0 ml-3">
                        <span class="font-mono text-[10px] text-slate-400 uppercase tracking-wider">${l.short}</span>
                        ${isSelected ? '<span class="text-amber-400 font-bold text-xs">✓</span>' : ''}
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Theme Dropdown Selector Trigger (Desktop & Tablet: sm+) -->
            <div class="relative shrink-0 hidden sm:block">
              <button 
                id="btn-theme-toggle"
                type="button"
                class="theme-toggle-btn min-h-9 sm:min-h-10 h-9 sm:h-10 px-2 sm:px-2.5 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/15 transition-all flex items-center gap-1 sm:gap-1.5 cursor-pointer text-xs font-semibold text-slate-200 shrink-0 whitespace-nowrap"
                title="${t('theme.label', lang)}"
                aria-label="${t('theme.label', lang)}"
                aria-expanded="false"
                data-theme="${theme}"
              >
                <span class="text-sm leading-none shrink-0">${currentThemeObj.icon}</span>
                <span class="font-medium text-[11px] hidden xl:inline shrink-0">${t(`theme.${theme}`, lang)}</span>
                <svg class="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              <!-- Theme Dropdown Popover (6 Colors) -->
              <div 
                id="theme-dropdown-menu" 
                class="hidden fixed sm:absolute top-16 sm:top-auto left-4 right-4 sm:left-auto sm:right-0 mt-2 sm:w-56 rounded-xl bg-black/95 dark:bg-black/95 backdrop-blur-2xl border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.7)] p-1.5 space-y-1 z-50 text-xs"
              >
                ${SUPPORTED_THEMES.map(th => {
                  const isSelected = th.code === theme;
                  return `
                    <button 
                      type="button"
                      data-set-theme="${th.code}"
                      class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected 
                          ? 'bg-amber-400/15 text-amber-300 font-bold border border-amber-400/30' 
                          : 'text-slate-300 hover:text-white hover:bg-white/10'
                      }"
                    >
                      <div class="flex items-center gap-2">
                        <span class="text-base shrink-0">${th.icon}</span>
                        <span class="text-xs font-medium">${t(`theme.${th.code}`, lang)}</span>
                      </div>
                      ${isSelected ? '<span class="text-amber-400 font-bold">✓</span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Profile / Login Button -->
            ${isAuthenticated ? `
              <button 
                id="btn-open-auth-modal"
                class="min-h-9 sm:min-h-10 h-9 sm:h-10 flex items-center gap-1.5 sm:gap-2 px-1.5 sm:pl-1.5 sm:pr-2.5 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/15 transition-colors cursor-pointer group shrink-0 whitespace-nowrap"
                title="${t('auth.profile', lang)} (${roleBadge.label}): ${t('auth.level', lang)} ${userProfile?.level || 1}, ${userProfile?.total_xp || 0} XP"
                aria-label="${t('auth.profile', lang)}, ${t('auth.level', lang)} ${userProfile?.level || 1}, ${userProfile?.total_xp || 0} XP"
              >
                <div class="w-6 h-6 rounded-md bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-xs font-bold text-amber-400 shrink-0">
                  ${(userProfile?.nama_lengkap || 'U').charAt(0).toUpperCase()}
                </div>
                <span class="hidden xl:flex flex-col items-start leading-tight">
                  <span class="text-xs font-medium text-white max-w-[130px] truncate flex items-center gap-1">
                    <span class="truncate">${getNavbarShortName(userProfile?.nama_lengkap, t('auth.profile', lang))}</span>
                    <span class="text-[9px] font-bold px-1 py-0.2 rounded border shrink-0 ${roleBadge.badgeClass}">${roleBadge.label}</span>
                  </span>
                  <span class="text-[10px] text-slate-400">
                    ${t('auth.level', lang)} ${userProfile?.level || 1} · ${userProfile?.total_xp || 0} XP
                  </span>
                </span>
              </button>
            ` : `
              <button 
                id="btn-open-auth-modal"
                class="min-h-9 sm:min-h-10 h-9 sm:h-10 px-2.5 sm:px-3 rounded-lg bg-white text-black hover:bg-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>${t('auth.login', lang)}</span>
                <span class="w-1.5 h-1.5 rounded-sm bg-amber-400 shrink-0"></span>
              </button>
            `}

            <!-- Mobile & Tablet Menu Toggle (lg:hidden) -->
            <button id="mobile-menu-btn" class="lg:hidden min-h-9 sm:min-h-10 h-9 sm:h-10 w-9 sm:w-10 flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.05] shrink-0" aria-label="${lang === 'en' ? 'Open navigation menu' : (lang === 'jp' ? 'ナビゲーションメニューを開く' : (lang === 'cn' ? '打开导航菜单' : 'Buka menu navigasi'))}" aria-expanded="false" aria-controls="mobile-menu">
              <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>

        </div>

        <!-- Mobile & Tablet Drawer Menu -->
        <div id="mobile-menu" class="hidden lg:hidden mt-2 p-2.5 sm:p-3 rounded-xl bg-black/95 backdrop-blur-2xl border border-white/10 space-y-2.5 max-h-[85vh] overflow-y-auto custom-scrollbar">
          ${navItems.map(item => {
            const isActive = activeTab === item.id;
            return `
              <button 
                data-nav="${item.id}"
                aria-current="${isActive ? 'page' : 'false'}"
                class="min-h-10 sm:min-h-11 w-full text-left px-3.5 py-2 rounded-lg text-xs transition-colors ${
                  isActive 
                    ? 'bg-white/15 text-white font-semibold' 
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                }"
              >
                ${item.label}
              </button>
            `;
          }).join('')}

          <!-- Theme Selection in Mobile Menu -->
          <div class="pt-2 border-t border-white/[0.08] space-y-1.5 px-1">
            <span class="text-[11px] font-medium text-slate-400">${t('theme.label', lang)}</span>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              ${SUPPORTED_THEMES.map(th => {
                const isSelected = th.code === theme;
                return `
                  <button 
                    type="button"
                    data-set-theme="${th.code}"
                    class="px-2 py-1.5 rounded-lg text-[11px] font-medium border text-center transition-all flex items-center justify-center gap-1 ${
                      isSelected 
                        ? 'bg-amber-400/20 text-amber-300 font-bold border-amber-400/50' 
                        : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/10'
                    }"
                  >
                    <span>${th.icon}</span>
                    <span class="truncate">${t(`theme.${th.code}`, lang)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Language Selection in Mobile Menu (16 World Languages) -->
          <div class="pt-2.5 border-t border-white/[0.08] space-y-2 px-1">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-400">${t('lang.label', lang)}</span>
              <span class="text-[10px] font-mono text-amber-400 uppercase tracking-wider font-semibold">16 Languages</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto custom-scrollbar p-0.5">
              ${SUPPORTED_LANGS.map(l => `
                <button 
                  type="button"
                  data-select-lang="${l.code}"
                  class="px-3 py-2 rounded-lg text-xs font-medium border text-left transition-all flex items-center justify-between cursor-pointer whitespace-nowrap min-w-0 ${
                    l.code === lang 
                      ? 'bg-amber-400/20 text-amber-300 font-bold border-amber-400/50 shadow-sm' 
                      : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/10'
                  }"
                >
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap select-none text-sm leading-none"><span class="shrink-0">🌐</span><span class="shrink-0">${l.flag}</span></span>
                    <span class="text-xs font-medium truncate">${l.label}</span>
                  </div>
                  <span class="font-mono text-[10px] font-bold shrink-0 opacity-70 uppercase ml-1">${l.short}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Mobile Auth Row -->
          <div class="pt-2.5 border-t border-white/[0.08] flex items-center justify-between gap-2 px-1.5">
            ${isAuthenticated ? `
              <div class="flex items-center gap-2 min-w-0">
                <div class="w-7 h-7 rounded-md bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-xs font-bold text-amber-400 shrink-0">
                  ${(userProfile?.nama_lengkap || 'U').charAt(0).toUpperCase()}
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-white truncate">${userProfile?.nama_lengkap || t('auth.profile', lang)}</span>
                    <span class="text-[9px] font-bold px-1 py-0.2 rounded border shrink-0 ${roleBadge.badgeClass}">${roleBadge.label}</span>
                  </div>
                  <div class="text-[10px] text-slate-400">${t('auth.level', lang)} ${userProfile?.level || 1} · ${userProfile?.total_xp || 0} XP</div>
                </div>
              </div>
            ` : `
              <span class="text-xs text-slate-400">${t('auth.guestNote', lang)}</span>
            `}
            <button 
              id="mobile-auth-trigger"
              class="px-2.5 py-1.5 rounded-lg bg-amber-400/15 border border-amber-400/35 text-xs font-semibold text-amber-300 hover:bg-amber-400/25 shrink-0 cursor-pointer"
            >
              ${isAuthenticated ? (lang === 'en' ? 'Profile / Sign Out' : 'Profil / Keluar') : t('auth.login', lang)}
            </button>
          </div>

        </div>
      </div>
    </header>
  `;
}
