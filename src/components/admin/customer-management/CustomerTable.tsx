import { useMemo, useState } from 'react';
import PreviewModal from '../user-management/PreviewModal';
import CustomerIdCard from './CustomerIdCard';
import {
  formatAmount,
  formatVisitDate,
  getCustomerCardProfile,
  ratingStars,
  visitTypeLabel,
} from './types';
import type { CustomerCardProfile, RegistryEntry } from './types';

type CustomerTableProps = {
  entries: RegistryEntry[];
  onEdit: (entry: RegistryEntry) => void;
  onDelete: (entry: RegistryEntry) => void;
};

type PreviewState = {
  title: string;
  content: string;
} | null;

const CustomerTable = ({ entries, onEdit, onDelete }: CustomerTableProps) => {
  const [preview, setPreview] = useState<PreviewState>(null);
  const [cardProfile, setCardProfile] = useState<CustomerCardProfile | null>(null);
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const hasFilters = Boolean(search.trim() || fromDate || toDate);

  const filteredEntries = useMemo(() => {
    const query = search.trim().toLowerCase();

    return entries.filter((entry) => {
      if (fromDate && entry.visitDate < fromDate) return false;
      if (toDate && entry.visitDate > toDate) return false;

      if (!query) return true;

      const haystack = [
        entry.name,
        entry.phone,
        entry.email,
        entry.activity,
        entry.enquiry,
        entry.visitType,
        visitTypeLabel(entry.visitType),
        formatVisitDate(entry.visitDate),
        formatAmount(entry.amountSpent),
        String(entry.rating),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [entries, search, fromDate, toDate]);

  const openCustomerCard = (phone: string) => {
    setCardProfile(getCustomerCardProfile(entries, phone));
  };

  const clearFilters = () => {
    setSearch('');
    setFromDate('');
    setToDate('');
  };

  if (entries.length === 0) {
    return (
      <div className="um-empty">
        No registry entries yet. Log a customer visit with the form above.
      </div>
    );
  }

  return (
    <>
      <div className="cm-search-bar">
        <label className="um-field cm-search-field">
          <span>Search registry</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Name, phone, activity…"
            autoComplete="off"
          />
        </label>

        <label className="um-field cm-date-field">
          <span>From date</span>
          <input
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => setFromDate(event.target.value)}
          />
        </label>

        <label className="um-field cm-date-field">
          <span>To date</span>
          <input
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => setToDate(event.target.value)}
          />
        </label>

        {hasFilters ? (
          <div className="cm-filter-meta">
            <p className="cm-search-meta">
              Showing {filteredEntries.length} of {entries.length}
            </p>
            <button
              type="button"
              className="um-action-btn um-action-btn--edit"
              onClick={clearFilters}
            >
              Clear
            </button>
          </div>
        ) : null}
      </div>

      {filteredEntries.length === 0 ? (
        <div className="um-empty">No visits match the current filters.</div>
      ) : (
        <div className="um-table-wrap">
          <table className="um-table cm-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Visit</th>
                <th>Type</th>
                <th>What they did</th>
                <th>Spent</th>
                <th>Rating</th>
                <th>Enquiry</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map((entry) => (
                <tr key={entry.id}>
                  <td data-label="Customer">
                    <button
                      type="button"
                      className="cm-name-cell cm-name-cell--button"
                      onClick={() => openCustomerCard(entry.phone)}
                    >
                      <strong>{entry.name}</strong>
                      <small>{entry.phone}</small>
                      {entry.email ? <small>{entry.email}</small> : null}
                    </button>
                  </td>
                  <td data-label="Visit">{formatVisitDate(entry.visitDate)}</td>
                  <td data-label="Type">
                    <span
                      className={`um-role-pill cm-type-pill ${
                        entry.visitType === 'enquiry' ? 'cm-type-pill--enquiry' : 'cm-type-pill--service'
                      }`}
                    >
                      {visitTypeLabel(entry.visitType)}
                    </span>
                  </td>
                  <td data-label="What they did" className="cm-enquiry-cell">
                    <button
                      type="button"
                      className="cm-enquiry-preview-btn"
                      onClick={() =>
                        setPreview({
                          title: `Visit · ${entry.name}`,
                          content: entry.activity,
                        })
                      }
                    >
                      {entry.activity}
                    </button>
                  </td>
                  <td data-label="Spent">
                    <span className="um-role-pill cm-stat cm-stat--spent">
                      {formatAmount(entry.amountSpent)}
                    </span>
                  </td>
                  <td data-label="Rating">
                    <span className="cm-rating" title={`${entry.rating}/5`}>
                      {ratingStars(entry.rating)}
                    </span>
                  </td>
                  <td data-label="Enquiry" className="cm-enquiry-cell">
                    {entry.enquiry ? (
                      <button
                        type="button"
                        className="cm-enquiry-preview-btn"
                        onClick={() =>
                          setPreview({
                            title: `Enquiry · ${entry.name}`,
                            content: entry.enquiry,
                          })
                        }
                      >
                        {entry.enquiry}
                      </button>
                    ) : (
                      <span className="cm-muted">—</span>
                    )}
                  </td>
                  <td data-label="Actions">
                    <div className="um-row-actions">
                      <button
                        type="button"
                        className="um-action-btn um-action-btn--edit"
                        onClick={() => onEdit(entry)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="um-action-btn um-action-btn--delete"
                        onClick={() => onDelete(entry)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <PreviewModal
        open={Boolean(preview)}
        title={preview?.title ?? 'Details'}
        content={preview?.content ?? ''}
        onClose={() => setPreview(null)}
      />

      <CustomerIdCard
        open={Boolean(cardProfile)}
        profile={cardProfile}
        onClose={() => setCardProfile(null)}
      />
    </>
  );
};

export default CustomerTable;
