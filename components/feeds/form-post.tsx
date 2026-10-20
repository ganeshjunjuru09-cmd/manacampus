'use client';

import { useState, useCallback } from 'react';
import { Check, Send, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight, hapticMedium } from '@/lib/haptics';
import { type FormData, type FormField } from '@/lib/feeds-data';

interface FormPostProps {
  form: FormData;
}

export function FormPost({ form }: FormPostProps) {
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((field: FormField, value: string | boolean) => {
    hapticLight();
    setValues((prev) => ({ ...prev, [field.id]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    hapticMedium();
    setSubmitted(true);
  }, []);

  const isFieldValid = (field: FormField): boolean => {
    if (!field.required) return true;
    const val = values[field.id];
    if (field.type === 'checkbox') return val === true;
    return typeof val === 'string' && val.trim().length > 0;
  };

  const allValid = form.fields.every(isFieldValid);

  if (submitted) {
    return (
      <div className="ls-form-success" data-interactive="true">
        <div className="ls-form-success-icon">
          <Check className="h-6 w-6 text-success" />
        </div>
        <p className="text-sm font-semibold text-foreground">{form.successMessage}</p>
      </div>
    );
  }

  return (
    <form className="ls-form-container" onSubmit={handleSubmit} data-interactive="true">
      <div className="ls-form-header">
        <p className="text-sm font-semibold text-foreground">{form.title}</p>
        <p className="text-2xs text-muted-foreground">{form.description}</p>
      </div>

      <div className="ls-form-fields">
        {form.fields.map((field) => (
          <div key={field.id} className="ls-form-field">
            {field.type === 'checkbox' ? (
              <label className="ls-form-checkbox-label">
                <input
                  type="checkbox"
                  checked={values[field.id] === true}
                  onChange={(e) => handleChange(field, e.target.checked)}
                  className="ls-form-checkbox"
                />
                <span className="text-2xs text-foreground">{field.label}</span>
              </label>
            ) : field.type === 'select' ? (
              <>
                <label className="ls-form-field-label" htmlFor={`field-${field.id}`}>
                  {field.label}
                  {field.required && <span className="text-destructive"> *</span>}
                </label>
                <div className="ls-form-select-wrapper">
                  <select
                    id={`field-${field.id}`}
                    value={(values[field.id] as string) ?? ''}
                    onChange={(e) => handleChange(field, e.target.value)}
                    className="ls-form-select"
                  >
                    <option value="">Select...</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <ChevronDown className="h-4 w-4 text-muted-foreground ls-form-select-icon" />
                </div>
              </>
            ) : (
              <>
                <label className="ls-form-field-label" htmlFor={`field-${field.id}`}>
                  {field.label}
                  {field.required && <span className="text-destructive"> *</span>}
                </label>
                <input
                  id={`field-${field.id}`}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={(values[field.id] as string) ?? ''}
                  onChange={(e) => handleChange(field, e.target.value)}
                  className="ls-form-input"
                />
              </>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={!allValid}
        className="ls-form-submit-btn"
      >
        <Send className="h-3.5 w-3.5" />
        {form.submitLabel}
      </button>
    </form>
  );
}
