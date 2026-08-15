import { useCallback, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import ConfirmModal from './user-management/ConfirmModal';
import EmployeeForm from './user-management/EmployeeForm';
import EmployeeTable from './user-management/EmployeeTable';
import type { Employee, EmployeeFormValues } from './user-management/types';
import { getInitialEmployees } from '../../data/sampleData';
import { useScrollToEditOnMobile } from './useScrollToEditOnMobile';
import './user-management/UserManagement.css';

type PendingAction =
  | { type: 'delete'; employee: Employee }
  | { type: 'update'; id: string; values: EmployeeFormValues }
  | null;

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `emp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const UserManagementPanel = () => {
  const [employees, setEmployees] = useState<Employee[]>(() => getInitialEmployees());
  const [editing, setEditing] = useState<Employee | null>(null);
  const [pending, setPending] = useState<PendingAction>(null);
  const formSectionRef = useRef<HTMLElement>(null);

  useScrollToEditOnMobile(editing, formSectionRef);

  const formInitialValues = useMemo<EmployeeFormValues | undefined>(
    () =>
      editing
        ? {
            name: editing.name,
            email: editing.email,
            phone: editing.phone,
            role: editing.role,
          }
        : undefined,
    [editing],
  );

  const handleSubmit = useCallback(
    (values: EmployeeFormValues) => {
      if (editing) {
        setPending({ type: 'update', id: editing.id, values });
        return;
      }

      const duplicate = employees.some(
        (employee) => employee.email.toLowerCase() === values.email.toLowerCase(),
      );
      if (duplicate) {
        toast.error('An employee with this email already exists.');
        return;
      }

      setEmployees((current) => [{ id: createId(), ...values }, ...current]);
      toast.success(`${values.name} onboarded successfully.`);
    },
    [editing, employees],
  );

  const handleDeleteRequest = useCallback((employee: Employee) => {
    setPending({ type: 'delete', employee });
  }, []);

  const handleConfirm = useCallback(() => {
    if (!pending) return;

    if (pending.type === 'delete') {
      setEmployees((current) =>
        current.filter((employee) => employee.id !== pending.employee.id),
      );
      if (editing?.id === pending.employee.id) setEditing(null);
      toast.success(`${pending.employee.name} removed.`);
    }

    if (pending.type === 'update') {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === pending.id ? { ...employee, ...pending.values } : employee,
        ),
      );
      setEditing(null);
      toast.success('Employee details updated.');
    }

    setPending(null);
  }, [pending, editing]);

  const handleCancelPending = useCallback(() => setPending(null), []);

  const handleGoogleAuth = useCallback(() => {
    toast.info('Google Auth coming soon (dummy for now).');
  }, []);

  const modalCopy =
    pending?.type === 'delete'
      ? {
          title: 'Delete employee?',
          message: `Remove ${pending.employee.name} from the team? This cannot be undone.`,
          confirmLabel: 'Delete',
          tone: 'danger' as const,
        }
      : pending?.type === 'update'
        ? {
            title: 'Save changes?',
            message: `Update details for ${pending.values.name}?`,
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
          {editing ? 'Edit employee' : 'Onboard employee'}
        </h3>
        <p className="um-section-hint">
          Add owner, store manager, or staff with contact details.
        </p>

        <EmployeeForm
          key={editing?.id ?? 'create'}
          initialValues={formInitialValues}
          submitLabel={editing ? 'Save changes' : 'Onboard employee'}
          onSubmit={handleSubmit}
          onCancelEdit={editing ? () => setEditing(null) : undefined}
          onGoogleAuth={handleGoogleAuth}
        />
      </section>

      <section className="um-section">
        <h3 className="um-section-title">Team directory</h3>
        <EmployeeTable
          employees={employees}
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

export default UserManagementPanel;
