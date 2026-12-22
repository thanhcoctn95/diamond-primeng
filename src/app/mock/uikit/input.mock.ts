/** Mock dữ liệu trang UI Kit / Input (1:1 với Diamond). */
import type { TreeNode } from 'primeng/api';

export interface Country {
  name: string;
  code: string;
}

/** Danh sách quốc gia cho AutoComplete/InputTags (Diamond không lộ dữ liệu này – tự soạn). */
export const COUNTRIES: Country[] = [
  { name: 'Argentina', code: 'AR' },
  { name: 'Australia', code: 'AU' },
  { name: 'Austria', code: 'AT' },
  { name: 'Bangladesh', code: 'BD' },
  { name: 'Belgium', code: 'BE' },
  { name: 'Brazil', code: 'BR' },
  { name: 'Canada', code: 'CA' },
  { name: 'Chile', code: 'CL' },
  { name: 'China', code: 'CN' },
  { name: 'Colombia', code: 'CO' },
  { name: 'Czech Republic', code: 'CZ' },
  { name: 'Denmark', code: 'DK' },
  { name: 'Egypt', code: 'EG' },
  { name: 'Finland', code: 'FI' },
  { name: 'France', code: 'FR' },
  { name: 'Germany', code: 'DE' },
  { name: 'Greece', code: 'GR' },
  { name: 'Hungary', code: 'HU' },
  { name: 'Iceland', code: 'IS' },
  { name: 'India', code: 'IN' },
  { name: 'Indonesia', code: 'ID' },
  { name: 'Ireland', code: 'IE' },
  { name: 'Israel', code: 'IL' },
  { name: 'Italy', code: 'IT' },
  { name: 'Japan', code: 'JP' },
  { name: 'Kenya', code: 'KE' },
  { name: 'Malaysia', code: 'MY' },
  { name: 'Mexico', code: 'MX' },
  { name: 'Morocco', code: 'MA' },
  { name: 'Netherlands', code: 'NL' },
  { name: 'New Zealand', code: 'NZ' },
  { name: 'Nigeria', code: 'NG' },
  { name: 'Norway', code: 'NO' },
  { name: 'Pakistan', code: 'PK' },
  { name: 'Peru', code: 'PE' },
  { name: 'Philippines', code: 'PH' },
  { name: 'Poland', code: 'PL' },
  { name: 'Portugal', code: 'PT' },
  { name: 'Romania', code: 'RO' },
  { name: 'Russia', code: 'RU' },
  { name: 'Saudi Arabia', code: 'SA' },
  { name: 'Singapore', code: 'SG' },
  { name: 'South Africa', code: 'ZA' },
  { name: 'South Korea', code: 'KR' },
  { name: 'Spain', code: 'ES' },
  { name: 'Sweden', code: 'SE' },
  { name: 'Switzerland', code: 'CH' },
  { name: 'Thailand', code: 'TH' },
  { name: 'Türkiye', code: 'TR' },
  { name: 'Ukraine', code: 'UA' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'United States', code: 'US' },
  { name: 'Vietnam', code: 'VN' },
];

/** RadioButton / Checkbox. */
export const RADIO_CITIES: { label: string; value: string }[] = [
  { label: 'Chicago', value: 'Chicago' },
  { label: 'Los Angeles', value: 'Los Angeles' },
  { label: 'New York', value: 'New York' },
];

/** Listbox (có cờ, quốc gia, múi giờ). `flag` là mã class của sprite cờ. */
export interface ListboxCity {
  name: string;
  country: string;
  flag: string;
  gmt: string;
}

export const LISTBOX_CITIES: ListboxCity[] = [
  { name: 'New York', country: 'United States', flag: 'us', gmt: 'GMT-5' },
  { name: 'Rome', country: 'Italy', flag: 'it', gmt: 'GMT+1' },
  { name: 'London', country: 'United Kingdom', flag: 'gb', gmt: 'GMT+0' },
  { name: 'Istanbul', country: 'Türkiye', flag: 'tr', gmt: 'GMT+3' },
  { name: 'Paris', country: 'France', flag: 'fr', gmt: 'GMT+1' },
  { name: 'Tokyo', country: 'Japan', flag: 'jp', gmt: 'GMT+9' },
];

/** Select – ngôn ngữ (có cờ). */
export const LANGUAGES: { label: string; value: string; flag: string }[] = [
  { label: 'English', value: 'en', flag: 'us' },
  { label: 'Deutsch', value: 'de', flag: 'de' },
  { label: 'Español', value: 'es', flag: 'es' },
  { label: 'Français', value: 'fr', flag: 'fr' },
  { label: 'Italiano', value: 'it', flag: 'it' },
  { label: 'Português', value: 'pt', flag: 'pt' },
  { label: 'Polski', value: 'pl', flag: 'pl' },
  { label: 'Türkçe', value: 'tr', flag: 'tr' },
  { label: 'Русский', value: 'ru', flag: 'ru' },
  { label: '한국어', value: 'ko', flag: 'kr' },
  { label: '日本語', value: 'ja', flag: 'jp' },
  { label: '中文', value: 'zh', flag: 'cn' },
];

/** Select Multiple – quốc gia (có cờ). */
export const MULTISELECT_COUNTRIES: Country[] = [
  { name: 'Australia', code: 'AU' },
  { name: 'Brazil', code: 'BR' },
  { name: 'China', code: 'CN' },
  { name: 'Egypt', code: 'EG' },
  { name: 'France', code: 'FR' },
  { name: 'Germany', code: 'DE' },
  { name: 'India', code: 'IN' },
  { name: 'Japan', code: 'JP' },
  { name: 'Spain', code: 'ES' },
  { name: 'United States', code: 'US' },
];

/** SelectButton. */
export const SELECT_BUTTON_OPTIONS: { name: string }[] = [
  { name: 'Option 1' },
  { name: 'Option 2' },
  { name: 'Option 3' },
];

/** CascadeSelect – Quốc gia > Bang > Thành phố. */
export const CASCADE_COUNTRIES = [
  {
    name: 'Australia',
    code: 'AU',
    states: [
      { name: 'New South Wales', cities: [ { cname: 'Sydney', code: 'A-SY' }, { cname: 'Newcastle', code: 'A-NE' }, { cname: 'Wollongong', code: 'A-WO' } ] },
      { name: 'Queensland', cities: [ { cname: 'Brisbane', code: 'A-BR' }, { cname: 'Townsville', code: 'A-TO' } ] },
    ],
  },
  {
    name: 'Canada',
    code: 'CA',
    states: [
      { name: 'Quebec', cities: [ { cname: 'Montreal', code: 'C-MO' }, { cname: 'Quebec City', code: 'C-QU' } ] },
      { name: 'Ontario', cities: [ { cname: 'Ottawa', code: 'C-OT' }, { cname: 'Toronto', code: 'C-TO' } ] },
    ],
  },
  {
    name: 'United States',
    code: 'US',
    states: [
      { name: 'California', cities: [ { cname: 'Los Angeles', code: 'US-LA' }, { cname: 'San Diego', code: 'US-SD' }, { cname: 'San Francisco', code: 'US-SF' } ] },
      { name: 'Florida', cities: [ { cname: 'Jacksonville', code: 'US-JA' }, { cname: 'Miami', code: 'US-MI' }, { cname: 'Tampa', code: 'US-TA' }, { cname: 'Orlando', code: 'US-OR' } ] },
      { name: 'Texas', cities: [ { cname: 'Austin', code: 'US-AU' }, { cname: 'Dallas', code: 'US-DA' }, { cname: 'Houston', code: 'US-HO' } ] },
    ],
  },
];

/** TreeSelect – Documents / Events / Movies. */
export const TREE_SELECT_NODES: TreeNode[] = [
  {
    key: '0', label: 'Documents', data: 'Documents Folder', icon: 'pi pi-fw pi-inbox',
    children: [
      { key: '0-0', label: 'Work', data: 'Work Folder', icon: 'pi pi-fw pi-cog', children: [
        { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
        { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' },
      ] },
      { key: '0-1', label: 'Home', data: 'Home Folder', icon: 'pi pi-fw pi-home', children: [
        { key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' },
      ] },
    ],
  },
  {
    key: '1', label: 'Events', data: 'Events Folder', icon: 'pi pi-fw pi-calendar',
    children: [
      { key: '1-0', label: 'Meeting', icon: 'pi pi-fw pi-calendar-plus', data: 'Meeting' },
      { key: '1-1', label: 'Product Launch', icon: 'pi pi-fw pi-calendar-plus', data: 'Product Launch' },
      { key: '1-2', label: 'Report Review', icon: 'pi pi-fw pi-calendar-plus', data: 'Report Review' },
    ],
  },
  {
    key: '2', label: 'Movies', data: 'Movies Folder', icon: 'pi pi-fw pi-star-fill',
    children: [
      { key: '2-0', icon: 'pi pi-fw pi-star-fill', label: 'Al Pacino', data: 'Pacino Movies', children: [
        { key: '2-0-0', label: 'Scarface', icon: 'pi pi-fw pi-video', data: 'Scarface Movie' },
        { key: '2-0-1', label: 'Serpico', icon: 'pi pi-fw pi-video', data: 'Serpico Movie' },
      ] },
      { key: '2-1', label: 'Robert De Niro', icon: 'pi pi-fw pi-star-fill', data: 'De Niro Movies', children: [
        { key: '2-1-0', label: 'Goodfellas', icon: 'pi pi-fw pi-video', data: 'Goodfellas Movie' },
        { key: '2-1-1', label: 'Untouchables', icon: 'pi pi-fw pi-video', data: 'Untouchables Movie' },
      ] },
    ],
  },
];

/** Giá trị khởi tạo của các control trên trang (khớp Diamond). */
export const INPUT_DEFAULTS = {
  sliderValue: 50,
  knobValue: 50,
  knobMin: -50,
  knobMax: 50,
  knobStep: 10,
  colorValue: '#0099ff',
};

/** Vị trí nền của sprite cờ (flags_responsive.png) – lấy từ CSS của Diamond. */
export const FLAG_SPRITE_URL = 'https://primefaces.org/cdn/primevue/images/flag/flags_responsive.png';
export const FLAG_PLACEHOLDER_URL = 'https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png';
export const FLAG_POSITIONS: Record<string, string> = {
  au: '0px 5.78512%', br: '0px 11.9835%', ca: '0px 14.876%', cn: '0px 19.0083%',
  de: '0px 22.3141%', eg: '0px 25.6198%', es: '0px 26.8595%', fr: '0px 29.7521%',
  gb: '0px 92.562%', in: '0px 40.9091%', it: '0px 42.9752%', jp: '0px 44.2149%',
  kr: '0px 47.5207%', pl: '0px 70.6612%', pt: '0px 72.314%', ru: '0px 75.2066%',
  tr: '0px 89.2562%', us: '0px 93.3884%',
};
