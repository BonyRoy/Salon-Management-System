import type { ServicePlan } from './types';

type ServicePlanTableProps = {
  plans: ServicePlan[];
  onEdit: (plan: ServicePlan) => void;
  onDelete: (plan: ServicePlan) => void;
};

const ServicePlanTable = ({ plans, onEdit, onDelete }: ServicePlanTableProps) => {
  if (plans.length === 0) {
    return (
      <div className="um-empty">
        No services yet. Add a plan to get started.
      </div>
    );
  }

  return (
    <div className="um-table-wrap">
      <table className="um-table svc-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Old price</th>
            <th>Price</th>
            <th>Tone</th>
            <th>Starting</th>
            <th>Icon</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan) => (
            <tr key={plan.id}>
              <td data-label="Name">{plan.name}</td>
              <td data-label="Old price">
                <span className="svc-old">{plan.oldPrice}</span>
              </td>
              <td data-label="Price">
                <span
                  className={`um-role-pill ${plan.tone === 'pink' ? 'svc-price-pink' : ''}`}
                >
                  {plan.starting ? 'From ' : ''}
                  {plan.price}
                </span>
              </td>
              <td data-label="Tone" className="svc-capitalize">
                {plan.tone}
              </td>
              <td data-label="Starting">{plan.starting ? 'Yes' : 'No'}</td>
              <td data-label="Icon" className="svc-capitalize">
                {plan.icon}
              </td>
              <td data-label="Actions">
                <div className="um-row-actions">
                  <button
                    type="button"
                    className="um-action-btn um-action-btn--edit"
                    onClick={() => onEdit(plan)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="um-action-btn um-action-btn--delete"
                    onClick={() => onDelete(plan)}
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
  );
};

export default ServicePlanTable;
