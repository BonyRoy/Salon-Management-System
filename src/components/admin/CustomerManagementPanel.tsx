import { useCallback, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { useAdminData } from '../../context/AdminDataContext';
import ConfirmModal from './user-management/ConfirmModal';
import CustomerForm from './customer-management/CustomerForm';
import CustomerTable from './customer-management/CustomerTable';
import {
  formatAmount,
  getKnownCustomers,
} from './customer-management/types';
import type {
  RegistryEntry,
  RegistryFormValues,
} from './customer-management/types';
import { useScrollToEditOnMobile } from './useScrollToEditOnMobile';
import './user-management/UserManagement.css';
import './user-management/CustomDropdown.css';
import './customer-management/CustomerManagement.css';

type PendingAction =
  | { type: 'delete'; entry: RegistryEntry }
  | { type: 'update'; id: string; values: RegistryFormValues }
  | null;

const CustomerManagementPanel = () => {
  const {
    state,
    addRegistryEntry,
    updateRegistryEntry,
    deleteRegistryEntry,
  } = useAdminData();
  const entries = state.registryEntries;

  const [editing, setEditing] = useState<RegistryEntry | null>(null);
  const [pending, setPending] = useState<PendingAction>(null);
  const formSectionRef = useRef<HTMLElement>(null);

  useScrollToEditOnMobile(editing, formSectionRef);

  const knownCustomers = useMemo(() => getKnownCustomers(entries), [entries]);

  const formInitialValues = useMemo<RegistryFormValues | undefined>(
    () =>
      editing
        ? {
            name: editing.name,
            phone: editing.phone,
            email: editing.email,
            visitDate: editing.visitDate,
            visitType: editing.visitType,
            activity: editing.activity,
            amountSpent: editing.amountSpent,
            rating: editing.rating,
            enquiry: editing.enquiry,
          }
        : undefined,
    [editing],
  );

  const totals = useMemo(() => {
    const visitCount = entries.length;
    const serviceCount = entries.filter((entry) => entry.visitType === 'service').length;
    const enquiryCount = entries.filter((entry) => entry.visitType === 'enquiry').length;
    const spent = entries.reduce((sum, entry) => sum + entry.amountSpent, 0);
    const avgRating =
      visitCount === 0
        ? 0
        : entries.reduce((sum, entry) => sum + entry.rating, 0) / visitCount;

    return { visitCount, serviceCount, enquiryCount, spent, avgRating };
  }, [entries]);

  const handleSubmit = useCallback(
    (values: RegistryFormValues) => {
      if (values.visitType === 'service' && !values.activity.trim()) {
        toast.error('Add what the customer did for this service visit.');
        return;
      }

      if (values.visitType === 'enquiry' && !values.enquiry.trim()) {
        toast.error('Add enquiry details for an enquiry visit.');
        return;
      }

      if (editing) {
        setPending({ type: 'update', id: editing.id, values });
        return;
      }

      addRegistryEntry(values);
      toast.success(
        values.visitType === 'service'
          ? `Service visit logged for ${values.name}.`
          : `Enquiry visit logged for ${values.name}.`,
      );
    },
    [editing, addRegistryEntry],
  );

  const handleDeleteRequest = useCallback((entry: RegistryEntry) => {
    setPending({ type: 'delete', entry });
  }, []);

  const handleConfirm = useCallback(() => {
    if (!pending) return;

    if (pending.type === 'delete') {
      deleteRegistryEntry(pending.entry.id);
      if (editing?.id === pending.entry.id) setEditing(null);
      toast.success(`Registry entry for ${pending.entry.name} removed.`);
    }

    if (pending.type === 'update') {
      updateRegistryEntry(pending.id, pending.values);
      setEditing(null);
      toast.success('Registry entry updated.');
    }

    setPending(null);
  }, [pending, editing, deleteRegistryEntry, updateRegistryEntry]);

  const handleCancelPending = useCallback(() => setPending(null), []);

  const modalCopy =
    pending?.type === 'delete'
      ? {
          title: 'Delete registry entry?',
          message: `Remove the visit log for ${pending.entry.name}? This cannot be undone.`,
          confirmLabel: 'Delete',
          tone: 'danger' as const,
        }
      : pending?.type === 'update'
        ? {
            title: 'Save changes?',
            message: `Update the visit registry for ${pending.values.name}?`,
            confirmLabel: 'Save',
            tone: 'default' as const,
          }
        : null;

  return (
    <div className="admin-panel um-panel">
      <section
        ref={formSectionRef}
        className={`um-section um-section--form ${editing ? 'um-section--editing' : ''}`}
      >
        <h3 className="um-section-title">
          {editing ? 'Edit visit entry' : 'Log customer visit'}
        </h3>
        <p className="um-section-hint">
          Registry for each visit — what they did, how much they spent, and rating.
        </p>

        <CustomerForm
          key={editing?.id ?? 'create'}
          initialValues={formInitialValues}
          knownCustomers={knownCustomers}
          submitLabel={editing ? 'Save changes' : 'Add to registry'}
          onSubmit={handleSubmit}
          onCancelEdit={editing ? () => setEditing(null) : undefined}
        />
      </section>

      <section className="um-section">
        <div className="cm-registry-head">
          <div>
            <h3 className="um-section-title">Visit registry</h3>
            <p className="um-section-hint">
              All logged customer visits in one place.
            </p>
          </div>
          <div className="cm-summary">
            <span>
              <strong>{totals.visitCount}</strong> visits
            </span>
            <span>
              <strong>{totals.serviceCount}</strong> services
            </span>
            <span>
              <strong>{totals.enquiryCount}</strong> enquiries
            </span>
            <span>
              <strong>{formatAmount(totals.spent)}</strong> spent
            </span>
            <span>
              <strong>
                {totals.visitCount === 0 ? '—' : totals.avgRating.toFixed(1)}
              </strong>{' '}
              avg rating
            </span>
          </div>
        </div>

        <CustomerTable
          entries={entries}
          onEdit={setEditing}
          onDelete={handleDeleteRequest}
        />
      </section>

      <ConfirmModal
        open={Boolean(pending && modalCopy)}
        title={modalCopy?.title ?? ''}
        message={modalCopy?.message ?? ''}
        confirmLabel={modalCopy?.confirmLabel}
        tone={modalCopy?.tone}
        onConfirm={handleConfirm}
        onCancel={handleCancelPending}
      />
    </div>
  );
};

export default CustomerManagementPanel;
