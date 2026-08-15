import { useState } from 'react';
import type { FormEvent } from 'react';
import CustomerNameField from './CustomerNameField';
import StarRating from './StarRating';
import { emptyRegistryForm, parseAmount, VISIT_TYPE_OPTIONS } from './types';
import type { KnownCustomer, RegistryFormValues } from './types';

type CustomerFormProps = {
  initialValues?: RegistryFormValues;
  knownCustomers?: KnownCustomer[];
  submitLabel: string;
  onSubmit: (values: RegistryFormValues) => void;
  onCancelEdit?: () => void;
};

const CustomerForm = ({
  initialValues,
  knownCustomers = [],
  submitLabel,
  onSubmit,
  onCancelEdit,
}: CustomerFormProps) => {
  const [values, setValues] = useState<RegistryFormValues>(
    initialValues ?? emptyRegistryForm(),
  );

  const isEditing = Boolean(initialValues && onCancelEdit);

  const updateField = <K extends keyof RegistryFormValues>(
    key: K,
    value: RegistryFormValues[K],
  ) => {
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (key === 'visitType' && value === 'enquiry') {
        next.amountSpent = 0;
      }
      return next;
    });
  };

  const handleSelectCustomer = (customer: KnownCustomer) => {
    setValues((current) => ({
      ...current,
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const activity = values.activity.trim();
    const enquiry = values.enquiry.trim();

    if (values.visitType === 'service' && !activity) {
      return;
    }

    if (values.visitType === 'enquiry' && !enquiry) {
      return;
    }

    onSubmit({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      activity:
        activity ||
        (values.visitType === 'enquiry' ? 'Enquiry visit' : activity),
      enquiry,
      amountSpent: values.visitType === 'enquiry' ? 0 : values.amountSpent,
    });

    if (!isEditing) setValues(emptyRegistryForm());
  };

  return (
    <form className="um-form" onSubmit={handleSubmit}>
      <div className="um-form-grid">
        <div className="um-field">
          <span>Name</span>
          <CustomerNameField
            value={values.name}
            knownCustomers={knownCustomers}
            onNameChange={(name) => updateField('name', name)}
            onSelectCustomer={handleSelectCustomer}
          />
        </div>

        <label className="um-field">
          <span>Phone</span>
          <input
            type="tel"
            inputMode="numeric"
            value={values.phone}
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, '').slice(0, 10);
              updateField('phone', digits);
            }}
            placeholder="10 digits"
            required
            minLength={10}
            maxLength={10}
            pattern="[0-9]{10}"
            title="10 digits"
            autoComplete="tel"
          />
        </label>

        <label className="um-field">
          <span>Email</span>
          <input
            type="email"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="name@email.com"
            autoComplete="email"
          />
        </label>

        <label className="um-field">
          <span>Visit date</span>
          <input
            type="date"
            value={values.visitDate}
            onChange={(event) => updateField('visitDate', event.target.value)}
            required
          />
        </label>

        <fieldset className="um-field um-field--full cm-visit-type">
          <legend>Visit type</legend>
          <p className="cm-visit-type-hint">Both options still count as a visit.</p>
          <div className="cm-visit-type-options">
            {VISIT_TYPE_OPTIONS.map((option) => (
              <label
                key={option.value}
                className={`cm-visit-type-option ${values.visitType === option.value ? 'is-active' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={values.visitType === option.value}
                  onChange={() => updateField('visitType', option.value)}
                />
                <span>
                  <strong>{option.label}</strong>
                  <small>{option.hint}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={`um-field ${values.visitType === 'enquiry' ? 'is-disabled' : ''}`}>
          <span>Amount spent</span>
          <input
            type="text"
            inputMode="numeric"
            value={
              values.visitType === 'enquiry'
                ? '0'
                : values.amountSpent === 0
                  ? ''
                  : String(values.amountSpent)
            }
            onChange={(event) => {
              if (values.visitType === 'enquiry') return;
              const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 8);
              updateField('amountSpent', parseAmount(digitsOnly));
            }}
            placeholder="0"
            pattern="[0-9]*"
            title="Numbers only"
            autoComplete="off"
            disabled={values.visitType === 'enquiry'}
          />
        </label>

        <div className="um-field">
          <span>Rating</span>
          <StarRating
            value={values.rating}
            onChange={(rating) => updateField('rating', rating)}
            aria-label="Visit rating"
          />
        </div>

        <label className="um-field um-field--full">
          <span>
            {values.visitType === 'service' ? 'What they did' : 'Visit note'}
          </span>
          <textarea
            className="um-textarea"
            value={values.activity}
            onChange={(event) => updateField('activity', event.target.value)}
            placeholder={
              values.visitType === 'service'
                ? 'Gel polish, hair spa, clean-up…'
                : 'Optional short note about the visit'
            }
            rows={3}
            required={values.visitType === 'service'}
          />
        </label>

        <label className="um-field um-field--full">
          <span>Enquiry notes</span>
          <textarea
            className="um-textarea"
            value={values.enquiry}
            onChange={(event) => updateField('enquiry', event.target.value)}
            placeholder="What did they ask about?"
            rows={2}
            required={values.visitType === 'enquiry'}
          />
        </label>
      </div>

      <div className="um-form-actions">
        <button type="submit" className="btn btn-primary um-btn">
          {submitLabel}
        </button>

        {isEditing ? (
          <button
            type="button"
            className="btn um-btn um-btn-ghost"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
};

export default CustomerForm;
