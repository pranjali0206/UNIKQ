import { ChevronDown } from 'lucide-react';
import { forwardRef } from 'react';
import type { SelectHTMLAttributes } from 'react';
import FieldMessage from './FieldMessage';
import RoughBorder from './RoughBorder';
import { fieldBox, floatingLabel, sketchBorder, sketchSeed } from './fieldStyles';

type Props = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'value' | 'onChange'> & {
  id: string;
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onValueChange: (value: string) => void;
  error?: string;
  hint?: string;
};

/** Native select (best on phones) with the label kept floated above the value. */
const SelectField = forwardRef<HTMLSelectElement, Props>(function SelectField(
  { id, label, value, options, placeholder, onValueChange, error, hint, ...rest },
  ref,
) {
  const msgId = `${id}-msg`;
  const hasMsg = Boolean(error || hint);

  return (
    <div id={`${id}-wrap`}>
      <div className="relative">
        <select
          ref={ref}
          id={id}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMsg ? msgId : undefined}
          className={fieldBox(Boolean(error), 'min-h-14 cursor-pointer appearance-none pr-11')}
          {...rest}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <label htmlFor={id} className={floatingLabel(true)}>
          {label}
        </label>
        <RoughBorder seed={sketchSeed(id)} className={sketchBorder} />
        <ChevronDown
          aria-hidden="true"
          className="text-navy pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
          strokeWidth={2}
        />
      </div>
      <FieldMessage id={msgId} error={error} hint={hint} />
    </div>
  );
});

export default SelectField;
