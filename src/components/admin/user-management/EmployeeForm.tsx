import { useState } from 'react';
import type { FormEvent } from 'react';
import { FcGoogle } from 'react-icons/fc';
import CustomDropdown from './CustomDropdown';
import { ROLE_OPTIONS, emptyEmployeeForm } from './types';
import type { EmployeeFormValues } from './types';

type EmployeeFormProps = {
  initialValues?: EmployeeFormValues;
  submitLabel: string;
  onSubmit: (values: EmployeeFormValues) => void;
  onCancelEdit?: () => void;
  onGoogleAuth?: () => void;
};

const EmployeeForm = ({
  initialValues,
  submitLabel,
  onSubmit,
  onCancelEdit,
  onGoogleAuth,
}: EmployeeFormProps) => {
  const [values, setValues] = useState<EmployeeFormValues>(
    initialValues ?? emptyEmployeeForm(),
  );

  const isEditing = Boolean(initialValues && onCancelEdit);

  const updateField = <K extends keyof EmployeeFormValues>(
    key: K,
    value: EmployeeFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
    if (!isEditing) setValues(emptyEmployeeForm());
  };

  return (
    <form className="um-form" onSubmit={handleSubmit}>
      <div className="um-form-grid">
        <div className="um-field">
          <span>Role</span>
          <CustomDropdown
            options={ROLE_OPTIONS}
            value={values.role}
            onChange={(role) => updateField('role', role)}
            aria-label="Employee role"
          />
        </div>

        <label className="um-field">
          <span>Name</span>
          <input
            type="text"
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Full name"
            required
            autoComplete="name"
          />
        </label>

        <label className="um-field">
          <span>Email</span>
          <input
            type="email"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="name@studio.com"
            required
            autoComplete="email"
          />
        </label>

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

        <button
          type="button"
          className="um-google-btn"
          onClick={onGoogleAuth}
        >
          <FcGoogle aria-hidden="true" size={18} />
          Continue with Google
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
