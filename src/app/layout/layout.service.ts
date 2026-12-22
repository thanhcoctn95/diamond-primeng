import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { $t, updatePreset, updateSurfacePalette } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';

export type MenuMode = 'static' | 'overlay' | 'slim' | 'compact' | 'reveal' | 'drawer' | 'horizontal';
export type MenuTheme = 'light' | 'dark' | 'primary';
export type CardStyle = 'transparent' | 'filled';
export type PresetName = 'Aura' | 'Lara' | 'Nora';
export type FilterPosition = 'left' | 'top' | 'icon';

export interface LayoutConfig {
  preset: PresetName;
  primary: string;
  surface: string;
  darkTheme: boolean;
  cardStyle: CardStyle;
  menuTheme: MenuTheme;
  menuMode: MenuMode;
  /** Vị trí khung lọc của màn danh sách (dùng bởi shared list-detail-layout / table-filter) */
  filterPosition: FilterPosition;
  searchCardVisible: boolean;
}

interface LayoutState {
  /** static: đã thu sidebar */
  staticMenuInactive: boolean;
  /** overlay: sidebar đang mở */
  overlayMenuActive: boolean;
  mobileMenuActive: boolean;
  configSidebarVisible: boolean;
  rightMenuVisible: boolean;
  searchVisible: boolean;
  /** reveal/drawer: đang rê chuột vào sidebar */
  sidebarExpanded: boolean;
  /** reveal/drawer: đã ghim sidebar */
  anchored: boolean;
  /** slim/compact/horizontal: đã mở 1 popup → rê sang nhóm khác thì tự chuyển */
  menuHoverActive: boolean;
  /**
   * Đường dẫn nhóm menu đang mở (vd. '/apps/cms'). Mục có `path` là active khi activePath bắt đầu bằng fullPath của nó.
   * slim/compact/horizontal (desktop): null = không popup nào mở.
   */
  activePath: string | null;
  /** Drawer chứa bộ lọc (khi filterPosition = icon) */
  filterDrawerVisible: boolean;
}

const STORAGE_KEY = 'layout_config';

export const PRESETS: Record<PresetName, any> = { Aura, Lara, Nora };

const DEFAULT_CONFIG: LayoutConfig = {
  preset: 'Aura',
  primary: 'blue',
  surface: 'slate',
  darkTheme: false,
  cardStyle: 'transparent',
  menuTheme: 'dark',
  menuMode: 'static',
  filterPosition: 'left',
  searchCardVisible: true,
};

/** Palette surface bổ sung (ngoài các palette có sẵn trong preset). */
export const SURFACES: { name: string; palette: Record<string, string> }[] = [
  { name: 'slate', palette: { 0: '#ffffff', 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' } },
  { name: 'gray', palette: { 0: '#ffffff', 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827', 950: '#030712' } },
  { name: 'zinc', palette: { 0: '#ffffff', 50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#a1a1aa', 500: '#71717a', 600: '#52525b', 700: '#3f3f46', 800: '#27272a', 900: '#18181b', 950: '#09090b' } },
  { name: 'neutral', palette: { 0: '#ffffff', 50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4', 400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717', 950: '#0a0a0a' } },
  { name: 'stone', palette: { 0: '#ffffff', 50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e', 500: '#78716c', 600: '#57534e', 700: '#44403c', 800: '#292524', 900: '#1c1917', 950: '#0c0a09' } },
  { name: 'soho', palette: { 0: '#ffffff', 50: '#ececec', 100: '#dedfdf', 200: '#c4c4c6', 300: '#adaeb0', 400: '#97979b', 500: '#7f8084', 600: '#6a6b70', 700: '#55565b', 800: '#3f4046', 900: '#2c2c34', 950: '#16161d' } },
  { name: 'viva', palette: { 0: '#ffffff', 50: '#f3f3f3', 100: '#e7e7e8', 200: '#cfd0d0', 300: '#b7b8b9', 400: '#9fa1a1', 500: '#87898a', 600: '#6e7173', 700: '#565a5b', 800: '#3e4244', 900: '#262b2c', 950: '#0e1315' } },
  { name: 'ocean', palette: { 0: '#ffffff', 50: '#fbfcfc', 100: '#F7F9F8', 200: '#EFF3F2', 300: '#DADEDD', 400: '#B1B7B6', 500: '#828787', 600: '#5F7274', 700: '#415B61', 800: '#29444E', 900: '#183240', 950: '#0c1920' } },
];

/** Danh sách màu primary (noir + các palette màu của preset). */
export const PRIMARY_COLORS = ['noir', 'emerald', 'green', 'lime', 'orange', 'amber', 'yellow', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose'];

const MENU_MODES: MenuMode[] = ['static', 'overlay', 'slim', 'compact', 'reveal', 'drawer', 'horizontal'];
const MENU_THEMES: MenuTheme[] = ['light', 'dark', 'primary'];
const CARD_STYLES: CardStyle[] = ['transparent', 'filled'];
const FILTER_POSITIONS: FilterPosition[] = ['left', 'top', 'icon'];

/** Đọc cấu hình đã lưu; giá trị cũ/không hợp lệ (vd. preset đã bỏ) quay về mặc định. */
function loadConfig(): LayoutConfig {
  let saved: Partial<Record<keyof LayoutConfig, unknown>> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object') saved = parsed;
  } catch {}
  const pick = <T,>(v: unknown, ok: (x: unknown) => boolean, d: T): T => (ok(v) ? (v as T) : d);
  const D = DEFAULT_CONFIG;
  return {
    preset: pick(saved.preset, (x) => typeof x === 'string' && x in PRESETS, D.preset),
    primary: pick(saved.primary, (x) => PRIMARY_COLORS.includes(x as string), D.primary),
    surface: pick(saved.surface, (x) => SURFACES.some((s) => s.name === x), D.surface),
    darkTheme: pick(saved.darkTheme, (x) => typeof x === 'boolean', D.darkTheme),
    cardStyle: pick(saved.cardStyle, (x) => CARD_STYLES.includes(x as CardStyle), D.cardStyle),
    menuTheme: pick(saved.menuTheme, (x) => MENU_THEMES.includes(x as MenuTheme), D.menuTheme),
    menuMode: pick(saved.menuMode, (x) => MENU_MODES.includes(x as MenuMode), D.menuMode),
    filterPosition: pick(saved.filterPosition, (x) => FILTER_POSITIONS.includes(x as FilterPosition), D.filterPosition),
    searchCardVisible: pick(saved.searchCardVisible, (x) => typeof x === 'boolean', D.searchCardVisible),
  };
}

@Injectable({ providedIn: 'root' })
export class LayoutService {
  readonly config = signal<LayoutConfig>(loadConfig());

  readonly state = signal<LayoutState>({
    staticMenuInactive: false,
    overlayMenuActive: false,
    mobileMenuActive: false,
    configSidebarVisible: false,
    rightMenuVisible: false,
    searchVisible: false,
    sidebarExpanded: false,
    anchored: false,
    menuHoverActive: false,
    activePath: null,
    filterDrawerVisible: false,
  });

  readonly isDark = computed(() => this.config().darkTheme);
  readonly menuMode = computed(() => this.config().menuMode);
  readonly isSlim = computed(() => this.menuMode() === 'slim');
  readonly isCompact = computed(() => this.menuMode() === 'compact');
  readonly isHorizontal = computed(() => this.menuMode() === 'horizontal');
  readonly isOverlay = computed(() => this.menuMode() === 'overlay');
  readonly isReveal = computed(() => this.menuMode() === 'reveal');
  readonly isDrawer = computed(() => this.menuMode() === 'drawer');
  readonly isStatic = computed(() => this.menuMode() === 'static');
  /** Kiểu menu mở menu con dạng popup nổi. */
  readonly hasOverlaySubmenu = computed(() => this.isSlim() || this.isCompact() || this.isHorizontal());
  readonly hasOpenOverlaySubmenu = computed(() => this.hasOverlaySubmenu() && !!this.state().activePath);
  readonly hasOpenOverlay = computed(() => this.state().overlayMenuActive || this.hasOpenOverlaySubmenu());

  /** URL hiện tại (sau redirect), dùng chung cho toàn bộ cây menu thay vì mỗi mục tự nghe router. */
  private readonly router = inject(Router);
  readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split('?')[0].split('#')[0]),
    ),
    { initialValue: this.router.url.split('?')[0].split('#')[0] },
  );

  /** Thay đổi theo kích thước cửa sổ. */
  readonly viewportWidth = signal(window.innerWidth);
  /** Đọc thẳng window.innerWidth như Diamond (không phụ thuộc sự kiện resize đã tới hay chưa); viewportWidth chỉ để signal theo dõi. */
  readonly isDesktop = (): boolean => {
    this.viewportWidth();
    return window.innerWidth > 991;
  };
  /** Sidebar đang bị đẩy ra ngoài màn hình → không cho focus/đọc (inert). */
  readonly sidebarHidden = computed(() => {
    const s = this.state();
    if (!this.isDesktop()) return !s.mobileMenuActive;
    if (this.isOverlay()) return !s.overlayMenuActive;
    return this.isStatic() && s.staticMenuInactive;
  });

  constructor() {
    // Breakpoint desktop ↔ mobile do AppSidebar xử lý (matchMedia), giống Diamond.
    window.addEventListener('resize', () => this.viewportWidth.set(window.innerWidth));

    effect(() => {
      const cfg = this.config();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
      } catch {}
    });

    // Đổi sáng/tối: Diamond chuyển bằng View Transition (crossfade toàn trang).
    let darkInit = false;
    effect(() => {
      const dark = this.isDark();
      const apply = () => document.documentElement.classList.toggle('app-dark', dark);
      if (!darkInit) {
        darkInit = true;
        apply();
        return;
      }
      const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
      if (doc.startViewTransition) doc.startViewTransition(apply);
      else apply();
    });

    this.applyTheme(this.config(), true);
  }

  // ---------- Bộ lọc (shared list/table) ----------
  readonly isSearchCardVisible = computed(() => this.config().searchCardVisible !== false);
  readonly filterPosition = computed(() => this.config().filterPosition || 'left');
  readonly isFilterLeft = computed(() => this.filterPosition() === 'left');
  readonly isFilterTop = computed(() => this.filterPosition() === 'top');
  readonly isFilterIcon = computed(() => this.filterPosition() === 'icon');
  readonly isFilterDrawerVisible = computed(() => this.state().filterDrawerVisible);

  setFilterPosition(position: FilterPosition): void {
    this.config.update((c) => ({ ...c, filterPosition: position, searchCardVisible: position !== 'icon' }));
    this.closeFilterDrawer();
  }

  toggleSearchCard(): void {
    this.config.update((c) => ({ ...c, searchCardVisible: !c.searchCardVisible }));
    this.closeFilterDrawer();
  }

  openFilterDrawer(): void {
    this.patch({ filterDrawerVisible: true });
  }

  toggleFilterDrawer(): void {
    this.patch({ filterDrawerVisible: !this.state().filterDrawerVisible });
  }

  closeFilterDrawer(): void {
    this.patch({ filterDrawerVisible: false });
  }

  // ---------- Menu ----------
  /** Nút menu ở topbar: static thu/mở, overlay mở/đóng, mobile mở/đóng. */
  toggleMenu(): void {
    if (this.isDesktop()) {
      if (this.isStatic()) this.patch({ staticMenuInactive: !this.state().staticMenuInactive });
      if (this.isOverlay()) this.patch({ overlayMenuActive: !this.state().overlayMenuActive });
    } else {
      this.patch({ mobileMenuActive: !this.state().mobileMenuActive });
    }
  }

  hideMobileMenu(): void {
    this.patch({ mobileMenuActive: false });
  }

  toggleAnchor(): void {
    this.patch({ anchored: !this.state().anchored });
  }

  patch(p: Partial<LayoutState>): void {
    this.state.update((s) => ({ ...s, ...p }));
  }

  // ---------- Config ----------
  update(p: Partial<LayoutConfig>): void {
    const prev = this.config();
    const next = { ...prev, ...p };
    this.config.set(next);
    if (p.menuMode && p.menuMode !== prev.menuMode) {
      // Diamond changeMenuMode: reset trạng thái; desktop mở lại nhóm chứa route hiện tại (trừ kiểu popup)
      this.patch({ staticMenuInactive: false, overlayMenuActive: false, mobileMenuActive: false, sidebarExpanded: false, menuHoverActive: false, anchored: false });
      if (this.isDesktop()) this.patch({ activePath: this.hasOverlaySubmenu() ? null : this.router.url });
    }
    if (p.preset && p.preset !== prev.preset) this.applyTheme(next, true);
    else if (p.primary && p.primary !== prev.primary) this.applyTheme(next, false);
    else if (p.surface && p.surface !== prev.surface) updateSurfacePalette(this.surfacePalette(next.surface));
  }

  private surfacePalette(name: string) {
    return SURFACES.find((s) => s.name === name)?.palette;
  }

  /** Tạo phần mở rộng preset cho màu primary (giống configurator chuẩn của PrimeNG). */
  private presetExt(cfg: LayoutConfig) {
    const presetPalette = PRESETS[cfg.preset].primitive;
    if (cfg.primary === 'noir') {
      return {
        semantic: {
          primary: {
            50: '{surface.50}', 100: '{surface.100}', 200: '{surface.200}', 300: '{surface.300}', 400: '{surface.400}',
            500: '{surface.500}', 600: '{surface.600}', 700: '{surface.700}', 800: '{surface.800}', 900: '{surface.900}', 950: '{surface.950}',
          },
          colorScheme: {
            light: {
              primary: { color: '{primary.950}', contrastColor: '#ffffff', hoverColor: '{primary.800}', activeColor: '{primary.700}' },
              highlight: { background: '{primary.950}', focusBackground: '{primary.700}', color: '#ffffff', focusColor: '#ffffff' },
            },
            dark: {
              primary: { color: '{primary.50}', contrastColor: '{primary.950}', hoverColor: '{primary.200}', activeColor: '{primary.300}' },
              highlight: { background: '{primary.50}', focusBackground: '{primary.300}', color: '{primary.950}', focusColor: '{primary.950}' },
            },
          },
        },
      };
    }
    return {
      semantic: {
        primary: presetPalette[cfg.primary],
        colorScheme: {
          light: {
            primary: { color: '{primary.500}', contrastColor: '#ffffff', hoverColor: '{primary.600}', activeColor: '{primary.700}' },
            highlight: { background: '{primary.50}', focusBackground: '{primary.100}', color: '{primary.700}', focusColor: '{primary.800}' },
          },
          dark: {
            primary: { color: '{primary.400}', contrastColor: '{surface.900}', hoverColor: '{primary.300}', activeColor: '{primary.200}' },
            highlight: {
              background: 'color-mix(in srgb, {primary.400}, transparent 84%)',
              focusBackground: 'color-mix(in srgb, {primary.400}, transparent 76%)',
              color: 'rgba(255,255,255,.87)',
              focusColor: 'rgba(255,255,255,.87)',
            },
          },
        },
      },
    };
  }

  private applyTheme(cfg: LayoutConfig, full: boolean): void {
    if (full) {
      $t()
        .preset(PRESETS[cfg.preset])
        .preset(this.presetExt(cfg))
        .surfacePalette(this.surfacePalette(cfg.surface))
        .use({ useDefaultOptions: true });
    } else {
      updatePreset(this.presetExt(cfg));
    }
  }
}
