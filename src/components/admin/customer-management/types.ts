export type VisitType = 'service' | 'enquiry';

export type RegistryEntry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  visitDate: string;
  visitType: VisitType;
  activity: string;
  amountSpent: number;
  rating: number;
  enquiry: string;
};

export type RegistryFormValues = Omit<RegistryEntry, 'id'>;

export type KnownCustomer = {
  name: string;
  phone: string;
  email: string;
};

export type CustomerCardProfile = KnownCustomer & {
  visitCount: number;
  serviceCount: number;
  enquiryCount: number;
  totalSpent: number;
  avgRating: number;
};

export const VISIT_TYPE_OPTIONS: { value: VisitType; label: string; hint: string }[] = [
  { value: 'service', label: 'Took service', hint: 'Customer took a paid/service visit' },
  { value: 'enquiry', label: 'Just enquiry', hint: 'Customer only asked / enquired' },
];

export const todayISODate = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

export const emptyRegistryForm = (): RegistryFormValues => ({
  name: '',
  phone: '',
  email: '',
  visitDate: todayISODate(),
  visitType: 'service',
  activity: '',
  amountSpent: 0,
  rating: 5,
  enquiry: '',
});

export const visitTypeLabel = (type: VisitType) =>
  type === 'service' ? 'Service' : 'Enquiry';

export const RATING_OPTIONS = [
  { value: '1', label: '1 ★' },
  { value: '2', label: '2 ★★' },
  { value: '3', label: '3 ★★★' },
  { value: '4', label: '4 ★★★★' },
  { value: '5', label: '5 ★★★★★' },
] as const;

export const parseAmount = (value: string) => {
  const cleaned = value.replace(/[^\d.]/g, '');
  if (!cleaned) return 0;
  const amount = Number(cleaned);
  if (Number.isNaN(amount)) return 0;
  return Math.min(999999, Math.round(amount * 100) / 100);
};

export const formatAmount = (amount: number) =>
  `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

export const formatVisitDate = (isoDate: string) => {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const ratingStars = (rating: number) =>
  `${'★'.repeat(Math.max(0, Math.min(5, rating)))}${'☆'.repeat(Math.max(0, 5 - rating))}`;

/** Unique customers from registry history (latest contact details win). */
export const getKnownCustomers = (entries: RegistryEntry[]): KnownCustomer[] => {
  const map = new Map<string, KnownCustomer>();

  for (const entry of entries) {
    if (!map.has(entry.phone)) {
      map.set(entry.phone, {
        name: entry.name,
        phone: entry.phone,
        email: entry.email,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
  );
};

export const getCustomerCardProfile = (
  entries: RegistryEntry[],
  phone: string,
): CustomerCardProfile | null => {
  const customerEntries = entries.filter((entry) => entry.phone === phone);
  if (customerEntries.length === 0) return null;

  const latest = customerEntries[0];
  const totalSpent = customerEntries.reduce(
    (sum, entry) => sum + entry.amountSpent,
    0,
  );
  const serviceCount = customerEntries.filter(
    (entry) => entry.visitType === 'service',
  ).length;
  const enquiryCount = customerEntries.filter(
    (entry) => entry.visitType === 'enquiry',
  ).length;
  const avgRating =
    customerEntries.reduce((sum, entry) => sum + entry.rating, 0) /
    customerEntries.length;

  return {
    name: latest.name,
    phone: latest.phone,
    email: latest.email,
    visitCount: customerEntries.length,
    serviceCount,
    enquiryCount,
    totalSpent,
    avgRating,
  };
};
