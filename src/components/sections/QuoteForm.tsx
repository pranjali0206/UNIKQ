import { useReducedMotion } from 'framer-motion';
import { CircleCheck, LoaderCircle, TriangleAlert } from 'lucide-react';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { quoteForm } from '../../data/site';
import { products } from '../../data/products';
import { submitEnquiry } from '../../lib/submitEnquiry';
import { emptyEnquiry, fieldOrder, validateEnquiry } from '../../lib/validation';
import type { EnquiryErrors, EnquiryField, EnquiryValues } from '../../lib/validation';
import Button from '../ui/Button';
import RoughBorder from '../ui/RoughBorder';
import SelectField from '../ui/SelectField';
import TextAreaField from '../ui/TextAreaField';
import TextField from '../ui/TextField';

type Status = 'idle' | 'invalid' | 'sending' | 'sent' | 'not-configured' | 'failed';

const shake = (el: Element | null) =>
  el?.animate(
    [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-6px)' },
      { transform: 'translateX(6px)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(0)' },
    ],
    { duration: 360, easing: 'cubic-bezier(.2,.7,.2,1)' },
  );

export default function QuoteForm() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const structureRef = useRef<HTMLSelectElement>(null);
  const areaRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const refs = {
    name: nameRef,
    phone: phoneRef,
    structure: structureRef,
    area: areaRef,
    message: messageRef,
  };

  const f = quoteForm.fields;
  const id = (field: EnquiryField) => `quote-${field}`;

  const set = (field: EnquiryField) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validateEnquiry(values);
    setErrors(found);
    const invalid = fieldOrder.filter((field) => found[field]);

    if (invalid.length) {
      setStatus('invalid');
      if (!reduce) invalid.forEach((field) => shake(document.getElementById(`${id(field)}-wrap`)));
      refs[invalid[0]].current?.focus();
      return;
    }

    setStatus('sending');
    const result = await submitEnquiry(values);
    setStatus(result.status);
    if (result.status === 'sent') setValues(emptyEnquiry);
  };

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="quote-title"
      className="rounded-card bg-paper/85 shadow-soft relative p-5 backdrop-blur-[2px] sm:p-8"
    >
      <RoughBorder className="text-navy/55" />
      <h3 id="quote-title" className="text-h3 text-navy">
        {quoteForm.title}
      </h3>
      <p className="text-muted mt-1 text-sm">{quoteForm.intro}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <TextField
          ref={nameRef}
          id={id('name')}
          label={f.name.label}
          value={values.name}
          onValueChange={set('name')}
          error={errors.name}
          autoComplete="name"
          required
        />
        <TextField
          ref={phoneRef}
          id={id('phone')}
          label={f.phone.label}
          value={values.phone}
          onValueChange={set('phone')}
          error={errors.phone}
          hint={f.phone.hint}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
        />
        <SelectField
          ref={structureRef}
          id={id('structure')}
          label={f.structure.label}
          placeholder={f.structure.placeholder}
          options={products.map((p) => p.name)}
          value={values.structure}
          onValueChange={set('structure')}
          error={errors.structure}
        />
        <TextField
          ref={areaRef}
          id={id('area')}
          label={f.area.label}
          value={values.area}
          onValueChange={set('area')}
          error={errors.area}
          hint={f.area.hint}
          inputMode="decimal"
        />
        <div className="sm:col-span-2">
          <TextAreaField
            ref={messageRef}
            id={id('message')}
            label={f.message.label}
            value={values.message}
            onValueChange={set('message')}
            error={errors.message}
          />
        </div>
      </div>

      <div className="mt-6">
        <Button
          type="submit"
          arrow={status !== 'sending'}
          disabled={status === 'sending'}
          className="w-full sm:w-auto"
          icon={
            status === 'sending' ? (
              <LoaderCircle aria-hidden="true" className="relative size-4 animate-spin" />
            ) : undefined
          }
        >
          {status === 'sending' ? quoteForm.sending : quoteForm.submit}
        </Button>
      </div>

      <div role="status" aria-live="polite" className="mt-4 empty:hidden">
        {status === 'invalid' && (
          <p className="text-error flex items-center gap-2 font-semibold">
            <TriangleAlert aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
            {quoteForm.errors.summary}
          </p>
        )}
        {status === 'sent' && (
          <p className="rounded-card bg-sky-soft text-navy flex items-start gap-2 p-4 font-semibold">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2} />
            {quoteForm.status.sent}
          </p>
        )}
        {(status === 'not-configured' || status === 'failed') && (
          <div className="rounded-card border-line bg-mist border p-4">
            <p className="text-navy font-semibold">
              {status === 'failed' ? quoteForm.status.failed : quoteForm.status.notConnected}
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
