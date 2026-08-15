import { useState } from 'react';
import type { FormEvent } from 'react';
import CustomDropdown from '../user-management/CustomDropdown';
import {
  ICON_OPTIONS,
  TONE_OPTIONS,
  emptyServicePlanForm,
} from './types';
import type { ServicePlanFormValues } from './types';

type ServicePlanFormProps = {
  initialValues?: ServicePlanFormValues;
  submitLabel: string;
  onSubmit: (values: ServicePlanFormValues) => void;
  onCancel: () => void;
};

const ServicePlanForm = ({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: ServicePlanFormProps) => {
  const [values, setValues] = useState<ServicePlanFormValues>(
    initialValues ?? emptyServicePlanForm(),
  );

  const updateField = <K extends keyof ServicePlanFormValues>(
    key: K,
    value: ServicePlanFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      ...values,
      name: values.name.trim(),
      oldPrice: values.oldPrice.trim(),
      price: values.price.trim(),
    });
  };

  return (
    <form className="um-form" onSubmit={handleSubmit}>
      <div className="um-form-grid">
        <label className="um-field um-field--full">
          <span>Service name</span>
          <input
            type="text"
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Gel Polish (Hands)"
            required
          />
        </label>

        <label className="um-field">
          <span>Old price</span>
          <input
            type="text"
            value={values.oldPrice}
            onChange={(event) => updateField('oldPrice', event.target.value)}
            placeholder="₹999"
            required
          />
        </label>

        <label className="um-field">
          <span>Current price</span>
          <input
            type="text"
            value={values.price}
            onChange={(event) => updateField('price', event.target.value)}
            placeholder="₹599"
            required
          />
        </label>

        <div className="um-field">
          <span>Tone</span>
          <CustomDropdown
            options={TONE_OPTIONS}
            value={values.tone}
            onChange={(tone) => updateField('tone', tone)}
            aria-label="Price tone"
          />
        </div>

        <div className="um-field">
          <span>Icon</span>
          <CustomDropdown
            options={ICON_OPTIONS}
            value={values.icon}
            onChange={(icon) => updateField('icon', icon)}
            aria-label="Service icon"
          />
        </div>

        <label className="um-field um-field--checkbox">
          <span>Starting at</span>
          <input
            type="checkbox"
            checked={values.starting}
            onChange={(event) => updateField('starting', event.target.checked)}
          />
          <em>Show “Starting at” on price pill</em>
        </label>
      </div>

      <div className="um-form-actions">
        <button type="submit" className="btn btn-primary um-btn">
          {submitLabel}
        </button>
        <button type="button" className="btn um-btn um-btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ServicePlanForm;
