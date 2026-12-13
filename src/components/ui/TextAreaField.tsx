import { forwardRef, useState } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import FieldMessage from './FieldMessage';
import RoughBorder from './RoughBorder';
import { fieldBox, floatingLabel, sketchBorder, sketchSeed } from './fieldStyles';

type Props = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'value' | 'onChange'> & {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  error?: string;
  hint?: string;
};

const TextAreaField = forwardRef<HTMLTextAreaElement, Props>(function TextAreaField(
  { id, label, value, onValueChange, error, hint, ...rest },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const msgId = `${id}-msg`;
  const hasMsg = Boolean(error || hint);

  return (
    <div id={`${id}-wrap`}>
      <div className="relative">
        <textarea
          ref={ref}
          id={id}
          value={value}
          rows={4}
          onChange={(e) => onValueChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMsg ? msgId : undefined}
          className={fieldBox(Boolean(error), 'min-h-32 resize-y')}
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

export default TextAreaField;
