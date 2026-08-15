export type ServiceTone = 'green' | 'pink';

export type ServiceIconType =
  | 'polish'
  | 'feet'
  | 'nails'
  | 'cleanup'
  | 'spa'
  | 'smooth'
  | 'botox';

export type ServicePlan = {
  id: string;
  name: string;
  oldPrice: string;
  price: string;
  tone: ServiceTone;
  starting: boolean;
  icon: ServiceIconType;
};

export type ServicePlanFormValues = Omit<ServicePlan, 'id'>;

export type BannerSlide = {
  id: string;
  imageUrl: string;
  label: string;
};

export type ExclusiveInclude = {
  id: string;
  label: string;
  icon: ServiceIconType;
};

export type ExclusiveCard = {
  eyebrow: string;
  title: string;
  price: string;
  includes: ExclusiveInclude[];
};

export const TONE_OPTIONS: { value: ServiceTone; label: string }[] = [
  { value: 'green', label: 'Green' },
  { value: 'pink', label: 'Pink' },
];

export const ICON_OPTIONS: { value: ServiceIconType; label: string }[] = [
  { value: 'polish', label: 'Polish' },
  { value: 'feet', label: 'Feet' },
  { value: 'nails', label: 'Nails' },
  { value: 'cleanup', label: 'Clean-up' },
  { value: 'spa', label: 'Spa' },
  { value: 'smooth', label: 'Smooth' },
  { value: 'botox', label: 'Botox' },
];

export const emptyServicePlanForm = (): ServicePlanFormValues => ({
  name: '',
  oldPrice: '',
  price: '',
  tone: 'green',
  starting: false,
  icon: 'polish',
});

export const createId = (prefix: string) =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? `${prefix}-${crypto.randomUUID()}`
    : `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
