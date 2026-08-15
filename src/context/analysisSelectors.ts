import { useMemo } from 'react';
import type { RegistryEntry } from '../components/admin/customer-management/types';

export type DailyMetric = {
  date: string;
  label: string;
  visits: number;
  services: number;
  enquiries: number;
  earned: number;
  cumulativeEarned: number;
  avgRating: number;
  footfall: number;
};

export type RatingBucket = {
  rating: string;
  count: number;
};

export type VisitMix = {
  name: string;
  value: number;
};

const formatDayLabel = (isoDate: string) => {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  });
};

export const buildDailyMetrics = (entries: RegistryEntry[]): DailyMetric[] => {
  const map = new Map<
    string,
    {
      visits: number;
      services: number;
      enquiries: number;
      earned: number;
      ratingSum: number;
    }
  >();

  for (const entry of entries) {
    const current = map.get(entry.visitDate) ?? {
      visits: 0,
      services: 0,
      enquiries: 0,
      earned: 0,
      ratingSum: 0,
    };

    current.visits += 1;
    current.earned += entry.amountSpent;
    current.ratingSum += entry.rating;
    if (entry.visitType === 'service') current.services += 1;
    else current.enquiries += 1;

    map.set(entry.visitDate, current);
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .reduce<DailyMetric[]>((rows, [date, stats], index) => {
      const earned = stats.earned;
      const previous = index > 0 ? rows[index - 1].cumulativeEarned : 0;
      rows.push({
        date,
        label: formatDayLabel(date),
        visits: stats.visits,
        services: stats.services,
        enquiries: stats.enquiries,
        earned,
        cumulativeEarned: previous + earned,
        avgRating:
          stats.visits === 0
            ? 0
            : Number((stats.ratingSum / stats.visits).toFixed(2)),
        footfall: stats.visits,
      });
      return rows;
    }, []);
};

export const buildVisitMix = (entries: RegistryEntry[]): VisitMix[] => {
  const services = entries.filter((entry) => entry.visitType === 'service').length;
  const enquiries = entries.filter((entry) => entry.visitType === 'enquiry').length;

  return [
    { name: 'Services', value: services },
    { name: 'Enquiries', value: enquiries },
  ].filter((item) => item.value > 0);
};

export const buildRatingDistribution = (
  entries: RegistryEntry[],
): RatingBucket[] => {
  const counts = [0, 0, 0, 0, 0];
  for (const entry of entries) {
    const index = Math.min(5, Math.max(1, entry.rating)) - 1;
    counts[index] += 1;
  }

  return counts.map((count, index) => ({
    rating: `${index + 1}★`,
    count,
  }));
};

export const buildAnalysisSummary = (entries: RegistryEntry[]) => {
  const visitCount = entries.length;
  const serviceCount = entries.filter((entry) => entry.visitType === 'service').length;
  const enquiryCount = entries.filter((entry) => entry.visitType === 'enquiry').length;
  const earned = entries.reduce((sum, entry) => sum + entry.amountSpent, 0);
  const avgRating =
    visitCount === 0
      ? 0
      : entries.reduce((sum, entry) => sum + entry.rating, 0) / visitCount;
  const uniqueCustomers = new Set(entries.map((entry) => entry.phone)).size;
  const avgTicket = serviceCount === 0 ? 0 : earned / serviceCount;

  return {
    visitCount,
    serviceCount,
    enquiryCount,
    earned,
    avgRating,
    uniqueCustomers,
    avgTicket,
    conversionRate:
      visitCount === 0 ? 0 : Number(((serviceCount / visitCount) * 100).toFixed(1)),
  };
};

export const useAnalysisDatasets = (entries: RegistryEntry[]) =>
  useMemo(
    () => ({
      daily: buildDailyMetrics(entries),
      mix: buildVisitMix(entries),
      ratings: buildRatingDistribution(entries),
      summary: buildAnalysisSummary(entries),
    }),
    [entries],
  );
