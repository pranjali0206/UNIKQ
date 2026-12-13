import { forwardRef, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import FieldMessage from './FieldMessage';
import RoughBorder from './RoughBorder';
import { fieldBox, floatingLabel, sketchBorder, sketchSeed } from './fieldStyles';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'value' | 'onChange'> & {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  error?: string;
  hint?: string;
};

const TextField = forwardRef<HTMLInputElement, Props>(function TextField(
  { id, label, value, onValueChange, error, hint, onFocus, onBlur, ...rest },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const msgId = `${id}-msg`;
  const hasMsg = Boolean(error || hint);

  return (
    <div id={`${id}-wrap`}>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMsg ? msgId : undefined}
          className={fieldBox(Boolean(error), 'min-h-14')}
          {...rest}
        />
        <label htmlFor={id} className={floatingLabel(focused || value !== '')}>
          {label}
        </label>
        <RoughBorder seed={sketchSeed(id)} className={sketchBorder} />
      </div>
      <FieldMessage id={msgId} error={error} hint={hint} />
    </div>
  );
});

export default TextField;
