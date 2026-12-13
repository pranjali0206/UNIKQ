import { TriangleAlert } from 'lucide-react';

export default function FieldMessage({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string;
  hint?: string;
}) {
  if (error) {
    return (
      <p id={id} className="text-error mt-1.5 flex items-center gap-1.5 text-sm font-semibold">
        <TriangleAlert aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={id} className="text-muted mt-1.5 text-sm">
        {hint}
      </p>
    );
  }
  return null;
}
