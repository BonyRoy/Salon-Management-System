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

export const INITIAL_SERVICE_PLANS: ServicePlan[] = [
  {
    id: 'svc-1',
    name: 'Gel Polish (Hands)',
    oldPrice: '₹999',
    price: '₹599',
    tone: 'green',
    starting: false,
    icon: 'polish',
  },
  {
    id: 'svc-2',
    name: 'Gel Polish (Feet)',
    oldPrice: '₹1,199',
    price: '₹699',
    tone: 'green',
    starting: false,
    icon: 'feet',
  },
  {
    id: 'svc-3',
    name: 'Temporary Nail Ext.',
    oldPrice: '₹1,499',
    price: '₹999',
    tone: 'green',
    starting: false,
    icon: 'nails',
  },
  {
    id: 'svc-4',
    name: 'Clean-up',
    oldPrice: '₹799',
    price: '₹499',
    tone: 'pink',
    starting: true,
    icon: 'cleanup',
  },
  {
    id: 'svc-5',
    name: 'Hair Spa',
    oldPrice: '₹1,299',
    price: '₹899',
    tone: 'pink',
    starting: true,
    icon: 'spa',
  },
  {
    id: 'svc-6',
    name: 'Hair Smoothening',
    oldPrice: '₹4,999',
    price: '₹2,999',
    tone: 'green',
    starting: false,
    icon: 'smooth',
  },
  {
    id: 'svc-7',
    name: 'Hair Botox',
    oldPrice: '₹5,999',
    price: '₹3,499',
    tone: 'pink',
    starting: true,
    icon: 'botox',
  },
];

export const INITIAL_BANNERS: BannerSlide[] = [
  { id: 'ban-1', imageUrl: '/carosoul/IMG_9195.jpg', label: 'Offer 1' },
  { id: 'ban-2', imageUrl: '/carosoul/IMG_9197.jpg', label: 'Offer 2' },
  { id: 'ban-3', imageUrl: '/carosoul/IMG_9198.jpg', label: 'Offer 3' },
];

export const INITIAL_EXCLUSIVE: ExclusiveCard = {
  eyebrow: 'Exclusive',
  title: 'Nails Combo',
  price: '₹ 1,199/-',
  includes: [
    { id: 'inc-1', label: 'Temporary Nail Extensions (Hands)', icon: 'nails' },
    { id: 'inc-2', label: 'Cuticle Care & Nail Shaping', icon: 'cleanup' },
    { id: 'inc-3', label: '2 Fingers Cat Eye', icon: 'polish' },
    { id: 'inc-4', label: 'Chrome / Glitter Accent', icon: 'feet' },
    { id: 'inc-5', label: 'Hand Massage Finish', icon: 'spa' },
  ],
};

export const createId = (prefix: string) =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? `${prefix}-${crypto.randomUUID()}`
    : `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
