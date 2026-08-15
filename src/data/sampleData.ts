import type {
  BannerSlide,
  ExclusiveCard,
  ServicePlan,
} from '../components/admin/services-management/types';
import type { RegistryEntry } from '../components/admin/customer-management/types';
import type { Employee } from '../components/admin/user-management/types';
import sampleJson from './sample/adminSampleData.json';

/** localStorage key — override Vite default at runtime (refresh after change). */
export const USE_SAMPLE_DATA_STORAGE_KEY = 'kmn-use-sample-data';

/** Build-time default from `vite.config.ts` (`use_sample_data`). */
export const USE_SAMPLE_DATA_DEFAULT = __USE_SAMPLE_DATA__;

export type AdminSampleData = {
  services: {
    plans: ServicePlan[];
    banners: BannerSlide[];
    exclusive: ExclusiveCard;
  };
  registry: RegistryEntry[];
  employees: Employee[];
};

export const EMPTY_EXCLUSIVE: ExclusiveCard = {
  eyebrow: '',
  title: '',
  price: '',
  includes: [],
};

const sampleData = sampleJson as AdminSampleData;

const parseFlag = (raw: string | null): boolean | null => {
  if (raw === 'true' || raw === '1') return true;
  if (raw === 'false' || raw === '0') return false;
  return null;
};

/** Resolve flag: localStorage override → Vite config default. */
export const getUseSampleData = (): boolean => {
  if (typeof window === 'undefined') return USE_SAMPLE_DATA_DEFAULT;

  try {
    const stored = parseFlag(localStorage.getItem(USE_SAMPLE_DATA_STORAGE_KEY));
    if (stored !== null) return stored;

    // Seed so the flag is visible/editable in DevTools.
    localStorage.setItem(USE_SAMPLE_DATA_STORAGE_KEY, String(USE_SAMPLE_DATA_DEFAULT));
  } catch {
    // Ignore private-mode / blocked storage.
  }

  return USE_SAMPLE_DATA_DEFAULT;
};

/** Persist override. Reload the page for panels to re-seed. */
export const setUseSampleData = (value: boolean) => {
  localStorage.setItem(USE_SAMPLE_DATA_STORAGE_KEY, String(value));
};

export const getInitialServicePlans = (): ServicePlan[] =>
  getUseSampleData() ? sampleData.services.plans : [];

export const getInitialBanners = (): BannerSlide[] =>
  getUseSampleData() ? sampleData.services.banners : [];

export const getInitialExclusive = (): ExclusiveCard =>
  getUseSampleData() ? sampleData.services.exclusive : EMPTY_EXCLUSIVE;

export const getInitialRegistryEntries = (): RegistryEntry[] =>
  getUseSampleData() ? sampleData.registry : [];

export const getInitialEmployees = (): Employee[] =>
  getUseSampleData() ? sampleData.employees : [];

export const getAdminSampleData = (): AdminSampleData | null =>
  getUseSampleData() ? sampleData : null;
