import { useCallback, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import ConfirmModal from './user-management/ConfirmModal';
import BannerManager from './services-management/BannerManager';
import ExclusiveCardManager from './services-management/ExclusiveCardManager';
import FormModal from './services-management/FormModal';
import ServicePlanForm from './services-management/ServicePlanForm';
import ServicePlanTable from './services-management/ServicePlanTable';
import {
  createId,
} from './services-management/types';
import type {
  BannerSlide,
  ExclusiveCard,
  ServicePlan,
  ServicePlanFormValues,
} from './services-management/types';
import {
  getInitialBanners,
  getInitialExclusive,
  getInitialServicePlans,
} from '../../data/sampleData';
import './user-management/UserManagement.css';
import './services-management/ServicesManagement.css';

type PendingAction =
  | { type: 'delete'; plan: ServicePlan }
  | { type: 'save'; id?: string; values: ServicePlanFormValues }
  | null;

const ServicesPanel = () => {
  const [plans, setPlans] = useState<ServicePlan[]>(() => getInitialServicePlans());
  const [banners, setBanners] = useState<BannerSlide[]>(() => getInitialBanners());
  const [exclusive, setExclusive] = useState<ExclusiveCard>(() => getInitialExclusive());

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ServicePlan | null>(null);
  const [pending, setPending] = useState<PendingAction>(null);

  const formInitialValues = useMemo<ServicePlanFormValues | undefined>(
    () =>
      editing
        ? {
            name: editing.name,
            oldPrice: editing.oldPrice,
            price: editing.price,
            tone: editing.tone,
            starting: editing.starting,
            icon: editing.icon,
          }
        : undefined,
    [editing],
  );

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (plan: ServicePlan) => {
    setEditing(plan);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleFormSubmit = useCallback(
    (values: ServicePlanFormValues) => {
      const duplicate = plans.some(
        (plan) =>
          plan.name.toLowerCase() === values.name.toLowerCase() &&
          plan.id !== editing?.id,
      );
      if (duplicate) {
        toast.error('A service with this name already exists.');
        return;
      }

      setPending({
        type: 'save',
        id: editing?.id,
        values,
      });
    },
    [plans, editing],
  );

  const handleConfirm = useCallback(() => {
    if (!pending) return;

    if (pending.type === 'delete') {
      setPlans((current) => current.filter((plan) => plan.id !== pending.plan.id));
      toast.success(`${pending.plan.name} deleted.`);
    }

    if (pending.type === 'save') {
      if (pending.id) {
        setPlans((current) =>
          current.map((plan) =>
            plan.id === pending.id ? { ...plan, ...pending.values } : plan,
          ),
        );
        toast.success('Service plan updated.');
      } else {
        setPlans((current) => [
          { id: createId('svc'), ...pending.values },
          ...current,
        ]);
        toast.success('Service plan added.');
      }
      closeForm();
    }

    setPending(null);
  }, [pending]);

  const modalCopy =
    pending?.type === 'delete'
      ? {
          title: 'Delete service?',
          message: `Remove ${pending.plan.name} from the price list?`,
          confirmLabel: 'Delete',
          tone: 'danger' as const,
        }
      : pending?.type === 'save'
        ? {
            title: pending.id ? 'Save changes?' : 'Add service?',
            message: pending.id
              ? `Update ${pending.values.name} on the price list?`
              : `Add ${pending.values.name} to the price list?`,
            confirmLabel: pending.id ? 'Save' : 'Add',
            tone: 'default' as const,
          }
        : null;

  return (
    <div className="admin-panel um-panel">
      <section className="um-section">
        <div className="svc-section-head">
          <div>
            <h3 className="um-section-title">Prices &amp; plans</h3>
            <p className="um-section-hint">
              Manage all service prices shown on the home price list.
            </p>
          </div>
          <button type="button" className="btn btn-primary um-btn" onClick={openAdd}>
            Add new
          </button>
        </div>

        <ServicePlanTable
          plans={plans}
          onEdit={openEdit}
          onDelete={(plan) => setPending({ type: 'delete', plan })}
        />
      </section>

      <BannerManager banners={banners} onChange={setBanners} />

      <ExclusiveCardManager exclusive={exclusive} onChange={setExclusive} />

      <FormModal
        open={formOpen}
        title={editing ? 'Edit service plan' : 'Add service plan'}
        onClose={closeForm}
      >
        <ServicePlanForm
          key={editing?.id ?? 'create'}
          initialValues={formInitialValues}
          submitLabel={editing ? 'Save changes' : 'Add service'}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      </FormModal>

      <ConfirmModal
        open={Boolean(pending && modalCopy)}
        title={modalCopy?.title ?? ''}
        message={modalCopy?.message ?? ''}
        confirmLabel={modalCopy?.confirmLabel}
        tone={modalCopy?.tone}
        onConfirm={handleConfirm}
        onCancel={() => setPending(null)}
      />
    </div>
  );
};

export default ServicesPanel;
