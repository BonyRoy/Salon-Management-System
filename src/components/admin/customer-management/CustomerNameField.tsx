import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import type { KnownCustomer } from './types';

type CustomerNameFieldProps = {
  value: string;
  knownCustomers: KnownCustomer[];
  onNameChange: (name: string) => void;
  onSelectCustomer: (customer: KnownCustomer) => void;
  disabled?: boolean;
};

const CustomerNameField = ({
  value,
  knownCustomers,
  onNameChange,
  onSelectCustomer,
  disabled = false,
}: CustomerNameFieldProps) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const hasRecords = knownCustomers.length > 0;

  const filtered = useMemo(() => {
    const query = value.trim().toLowerCase();
    if (!query) return knownCustomers;
    return knownCustomers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.phone.includes(query),
    );
  }, [knownCustomers, value]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) setActiveIndex(filtered.length > 0 ? 0 : -1);
  }, [open, filtered.length]);

  const selectCustomer = (customer: KnownCustomer) => {
    onSelectCustomer(customer);
    setOpen(false);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!hasRecords) return;

    if (!open && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      event.preventDefault();
      setOpen(true);
      return;
    }

    if (!open) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) =>
        Math.min(filtered.length - 1, Math.max(0, current + 1)),
      );
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => Math.max(0, current - 1));
    }

    if (event.key === 'Enter' && activeIndex >= 0 && filtered[activeIndex]) {
      event.preventDefault();
      selectCustomer(filtered[activeIndex]);
    }
  };

  return (
    <div
      className={`custom-dropdown cm-name-combo ${open ? 'custom-dropdown--open' : ''} ${disabled ? 'custom-dropdown--disabled' : ''}`}
      ref={rootRef}
    >
      <div className="cm-name-combo-row">
        <input
          type="text"
          className="cm-name-combo-input"
          value={value}
          onChange={(event) => {
            onNameChange(event.target.value);
            if (hasRecords) setOpen(true);
          }}
          onFocus={() => {
            if (hasRecords) setOpen(true);
          }}
          onKeyDown={onInputKeyDown}
          placeholder={hasRecords ? 'Search or type new name' : 'Customer name'}
          required
          autoComplete="off"
          disabled={disabled}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={hasRecords ? listId : undefined}
        />
        {hasRecords ? (
          <button
            type="button"
            className="cm-name-combo-toggle"
            aria-label="Show known customers"
            disabled={disabled}
            onClick={() => setOpen((current) => !current)}
          >
            <FaChevronDown className="custom-dropdown-chevron" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {open && hasRecords ? (
        <ul id={listId} className="custom-dropdown-menu" role="listbox">
          {filtered.length === 0 ? (
            <li className="custom-dropdown-option cm-name-combo-empty">
              No match — keep typing to add new
            </li>
          ) : (
            filtered.map((customer, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={customer.phone}
                  role="option"
                  aria-selected={isActive}
                  className={`custom-dropdown-option ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectCustomer(customer)}
                >
                  <span className="cm-name-option-main">{customer.name}</span>
                  <span className="cm-name-option-meta">
                    {customer.phone}
                    {customer.email ? ` · ${customer.email}` : ''}
                  </span>
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
};

export default CustomerNameField;
