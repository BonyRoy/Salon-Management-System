import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'react-toastify';
import CustomDropdown from '../user-management/CustomDropdown';
import ConfirmModal from '../user-management/ConfirmModal';
import FormModal from './FormModal';
import { ICON_OPTIONS, createId } from './types';
import type { ExclusiveCard, ExclusiveInclude, ServiceIconType } from './types';

type ExclusiveCardManagerProps = {
  exclusive: ExclusiveCard;
  onChange: (exclusive: ExclusiveCard) => void;
};

const ExclusiveCardManager = ({ exclusive, onChange }: ExclusiveCardManagerProps) => {
  const [eyebrow, setEyebrow] = useState(exclusive.eyebrow);
  const [title, setTitle] = useState(exclusive.title);
  const [price, setPrice] = useState(exclusive.price);

  const [includeOpen, setIncludeOpen] = useState(false);
  const [editingInclude, setEditingInclude] = useState<ExclusiveInclude | null>(null);
  const [includeLabel, setIncludeLabel] = useState('');
  const [includeIcon, setIncludeIcon] = useState<ServiceIconType>('nails');
  const [pendingDelete, setPendingDelete] = useState<ExclusiveInclude | null>(null);

  const currentCard = (): ExclusiveCard => ({
    eyebrow: eyebrow.trim() || 'Exclusive',
    title: title.trim() || 'Nails Combo',
    price: price.trim() || '₹ 1,199/-',
    includes: exclusive.includes,
  });

  const saveCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onChange(currentCard());
    toast.success('Exclusive card saved.');
  };

  const openAddInclude = () => {
    setEditingInclude(null);
    setIncludeLabel('');
    setIncludeIcon('nails');
    setIncludeOpen(true);
  };

  const openEditInclude = (item: ExclusiveInclude) => {
    setEditingInclude(item);
    setIncludeLabel(item.label);
    setIncludeIcon(item.icon);
    setIncludeOpen(true);
  };

  const closeInclude = () => {
    setIncludeOpen(false);
    setEditingInclude(null);
  };

  const saveInclude = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const label = includeLabel.trim();
    if (!label) {
      toast.error('Include label is required.');
      return;
    }

    if (editingInclude) {
      onChange({
        ...currentCard(),
        includes: exclusive.includes.map((item) =>
          item.id === editingInclude.id
            ? { ...item, label, icon: includeIcon }
            : item,
        ),
      });
      toast.success('Include item updated.');
    } else {
      onChange({
        ...currentCard(),
        includes: [
          ...exclusive.includes,
          { id: createId('inc'), label, icon: includeIcon },
        ],
      });
      toast.success('Include item added.');
    }

    closeInclude();
  };

  return (
    <section className="um-section">
      <h3 className="um-section-title">Exclusive card</h3>
      <p className="um-section-hint">
        Maintain the nails combo exclusive card shown beside the price list.
      </p>

      <form className="um-form" onSubmit={saveCard}>
        <div className="um-form-grid">
          <label className="um-field">
            <span>Eyebrow</span>
            <input
              type="text"
              value={eyebrow}
              onChange={(event) => setEyebrow(event.target.value)}
              placeholder="Exclusive"
              required
            />
          </label>
          <label className="um-field">
            <span>Title</span>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Nails Combo"
              required
            />
          </label>
          <label className="um-field um-field--full">
            <span>Price</span>
            <input
              type="text"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="₹ 1,199/-"
              required
            />
          </label>
        </div>
        <div className="um-form-actions">
          <button type="submit" className="btn btn-primary um-btn">
            Save exclusive card
          </button>
        </div>
      </form>

      <div className="svc-section-head svc-section-head--tight">
        <h4 className="svc-subtitle">Combo includes</h4>
        <button type="button" className="btn btn-secondary um-btn" onClick={openAddInclude}>
          Add include
        </button>
      </div>

      {exclusive.includes.length === 0 ? (
        <div className="um-empty">No include items yet.</div>
      ) : (
        <div className="um-table-wrap">
          <table className="um-table">
            <thead>
              <tr>
                <th>Label</th>
                <th>Icon</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {exclusive.includes.map((item) => (
                <tr key={item.id}>
                  <td data-label="Label">{item.label}</td>
                  <td data-label="Icon" className="svc-capitalize">
                    {item.icon}
                  </td>
                  <td data-label="Actions">
                    <div className="um-row-actions">
                      <button
                        type="button"
                        className="um-action-btn um-action-btn--edit"
                        onClick={() => openEditInclude(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="um-action-btn um-action-btn--delete"
                        onClick={() => setPendingDelete(item)}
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

      <FormModal
        open={includeOpen}
        title={editingInclude ? 'Edit include' : 'Add include'}
        onClose={closeInclude}
      >
        <form className="um-form" onSubmit={saveInclude}>
          <div className="um-form-grid">
            <label className="um-field um-field--full">
              <span>Label</span>
              <input
                type="text"
                value={includeLabel}
                onChange={(event) => setIncludeLabel(event.target.value)}
                placeholder="Temporary Nail Extensions (Hands)"
                required
              />
            </label>
            <div className="um-field um-field--full">
              <span>Icon</span>
              <CustomDropdown
                options={ICON_OPTIONS}
                value={includeIcon}
                onChange={setIncludeIcon}
                aria-label="Include icon"
              />
            </div>
          </div>
          <div className="um-form-actions">
            <button type="submit" className="btn btn-primary um-btn">
              {editingInclude ? 'Save include' : 'Add include'}
            </button>
            <button type="button" className="btn um-btn um-btn-ghost" onClick={closeInclude}>
              Cancel
            </button>
          </div>
        </form>
      </FormModal>

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete include?"
        message={`Remove “${pendingDelete?.label ?? 'this item'}” from the exclusive card?`}
        confirmLabel="Delete"
        tone="danger"
        onConfirm={() => {
          if (!pendingDelete) return;
          onChange({
            ...currentCard(),
            includes: exclusive.includes.filter((item) => item.id !== pendingDelete.id),
          });
          toast.success('Include item deleted.');
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
};

export default ExclusiveCardManager;
