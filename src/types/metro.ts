export type MetroTheme = 'dark' | 'midnight' | 'light';

export type MetroAccentId =
  | 'cyan'
  | 'teal'
  | 'cobalt'
  | 'emerald'
  | 'crimson'
  | 'amber'
  | 'violet'
  | 'magenta';

export interface MetroAccentOption {
  id: MetroAccentId;
  name: string;
  hex: string;
  darkHex: string;
}

export type IdentityCategory = 'esport' | 'education' | 'tech' | 'other';

export interface IdentityItem {
  id: number;
  title: string;
  organization: string;
  category: IdentityCategory;
}

export type SocialIconKey =
  | 'github'
  | 'gitee'
  | 'steam'
  | 'twitter'
  | 'weibo'
  | 'wechat'
  | 'linkedin'
  | 'facebook';

export type MetroIconName =
  | SocialIconKey
  | 'studio'
  | 'game'
  | 'blog'
  | 'butterfly'
  | 'crystal'
  | 'gallery'
  | 'code'
  | 'globe'
  | 'palette'
  | 'copy'
  | 'back';

export interface SocialLink {
  key: SocialIconKey;
  name: string;
  shortName: string;
  handle: string;
  url: string;
  tileClass: string;
  isWeChatModal?: boolean;
}

export interface PivotCategoryTab {
  id: 'all' | IdentityCategory;
  label: string;
}

export interface SiteConfig {
  locale: 'en-US' | 'zh-CN';
  htmlLang: 'en' | 'zh-CN';
  siteUrl: string;
  siteHost: string;
  alternateUrl: string;
  alternateHost: string;
  alternateLocale: 'zh-CN' | 'en-US';
  alternateHrefLang: 'zh-CN' | 'en';
  selfHrefLang: 'en' | 'zh-CN';
  repoName: string;
  repoUrl: string;
  pageTitle: string;
  metaDescription: string;
  defaultTheme: MetroTheme;
  defaultAccent: MetroAccentId;
}

export interface ProfileData {
  name: string;
  nativeName: string;
  handle: string;
  monogram: string;
  startTitle: string;
  primaryTitle: string;
  profession: string;
  gameRole: string;
  tagline: string;
  headerSubtitle: string;
  userBadgeSub: string;
  groups: {
    core: string;
    universe: string;
    network: string;
  };
  profileTile: {
    label: string;
    liveLabel: string;
    activeRolesLabel: string;
    studioRole: string;
    primaryOrgRole: string;
    tapHint: string;
  };
  clockTile: {
    label: string;
    timezoneLabel: string;
    statusOnline: string;
  };
  studio: {
    label: string;
    name: string;
    domain: string;
    description: string;
    url: string;
  };
  competitive: {
    label: string;
    clubName: string;
    managerRole: string;
    gameTitle: string;
    gameSub: string;
    clubFooter: string;
  };
  careerTile: {
    label: string;
    countSuffix: string;
  };
  xiuMoe: {
    domain: string;
    title: string;
    subtitle: string;
    secondaryTitle: string;
    secondarySub: string;
    badge: string;
    url: string;
    linche: {
      title: string;
      subtitle: string;
      badge: string;
      url: string;
    };
    gallery: {
      title: string;
      subtitle: string;
      altTitle: string;
      altSubtitle: string;
      count: string;
      url: string;
    };
  };
  blog: {
    label: string;
    domain: string;
    description: string;
    url: string;
  };
  codeTile: {
    label: string;
    title: string;
    description: string;
  };
  contact: {
    label: string;
    copyHint: string;
    email: string;
    emailLabel: string;
    qq: string;
    qqLabel: string;
    mobile: string;
    mobileLabel: string;
  };
  socials: SocialLink[];
  languageTile: {
    label: string;
    title: string;
    subtitle: string;
  };
  themeTile: {
    label: string;
    title: string;
    subtitle: string;
  };
  identities: IdentityItem[];
  pivotTabs: PivotCategoryTab[];
  overlays: {
    backToStart: string;
    careerTitle: string;
    careerSubtitle: string;
    wechatTitle: string;
    wechatSubtitle: string;
    wechatHint: string;
    codeTitle: string;
    codeSubtitle: string;
    copyCodeBtn: string;
  };
  toasts: {
    copiedTitle: string;
    accentChangedTitle: string;
    themeChangedTitle: string;
  };
  themeLabels: {
    dark: string;
    midnight: string;
    light: string;
  };
  footer: {
    copyright: string;
    deployedPrefix: string;
    viewSource: string;
    englishLabel: string;
    chineseLabel: string;
    wp8AllRolesLink: string;
  };
  notFound: {
    title: string;
    heading: string;
    description: string;
    code: string;
    backButton: string;
  };
  codeSnippetLabels: {
    name: string;
    id: string;
    email: string;
    title: string;
    profession: string;
    game: string;
    sites: string;
    portal: string;
    blog: string;
    studio: string;
    contacts: string;
    qq: string;
    mobile: string;
    identities: string;
    roleTitle: string;
    organization: string;
  };
}

export const METRO_ACCENTS: MetroAccentOption[] = [
  { id: 'cyan', name: 'Cyan', hex: '#1BA1E2', darkHex: '#137BAE' },
  { id: 'teal', name: 'Teal', hex: '#00ABA9', darkHex: '#008280' },
  { id: 'cobalt', name: 'Cobalt', hex: '#0050EF', darkHex: '#003BB3' },
  { id: 'emerald', name: 'Emerald', hex: '#008A00', darkHex: '#006600' },
  { id: 'crimson', name: 'Crimson', hex: '#A20025', darkHex: '#7A001C' },
  { id: 'amber', name: 'Amber', hex: '#F0A30A', darkHex: '#B87A04' },
  { id: 'violet', name: 'Violet', hex: '#AA00FF', darkHex: '#7E00BF' },
  { id: 'magenta', name: 'Magenta', hex: '#D80073', darkHex: '#A60058' },
];
