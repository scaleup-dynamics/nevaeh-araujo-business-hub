import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BUDGET_RANGES, COLLAB_TYPES } from '@/data/storefront';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import { Field, Pill, inputClass } from '@/components/ui';

export function CollabForm({
  onSuccess,
  onSubmitDetails,
}: {
  onSuccess?: (brandName: string) => void;
  onSubmitDetails?: (info: {
    brandName: string;
    collabType: string;
    budget: string;
    contact: string;
  }) => void;
}) {
  const { t } = useLanguage();
  const [brandName, setBrandName] = useState('');
  const [collabType, setCollabType] = useState('');
  const [budget, setBudget] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isValid =
    brandName.trim().length > 1 &&
    Boolean(collabType) &&
    Boolean(budget) &&
    contact.trim().length > 3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const submittedBrand = brandName.trim();
    const submittedContact = contact.trim();
    setSubmitted(true);
    onSuccess?.(submittedBrand);
    onSubmitDetails?.({
      brandName: submittedBrand,
      collabType,
      budget,
      contact: submittedContact,
    });
  };

  const resetForm = () => {
    setSubmitted(false);
    setBrandName('');
    setCollabType('');
    setBudget('');
    setContact('');
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 animate-section-in">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <p className="text-sm font-semibold text-emerald-900">
              {t.gloss.sentTitle(brandName.trim())}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800">
              {t.gloss.sentBody}
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="mt-3 text-xs font-semibold text-emerald-900 underline underline-offset-2 hover:opacity-80"
            >
              {t.gloss.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label={t.gloss.brandName}>
        <input
          className={inputClass}
          value={brandName}
          onChange={(e) => setBrandName(e.target.value)}
          placeholder={t.gloss.brandPlaceholder}
        />
      </Field>

      <div>
        <span className="mb-1.5 block text-xs font-semibold text-taupe">
          {t.gloss.collabType}
        </span>
        <div className="flex flex-wrap gap-2">
          {COLLAB_TYPES.map((type) => (
            <Pill
              key={type}
              selected={collabType === type}
              onClick={() => setCollabType(type)}
            >
              {type}
            </Pill>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-xs font-semibold text-taupe">
          {t.gloss.budgetRange}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {BUDGET_RANGES.map((range) => (
            <Pill
              key={range}
              selected={budget === range}
              onClick={() => setBudget(range)}
              className="w-full justify-center"
            >
              {range}
            </Pill>
          ))}
        </div>
      </div>

      <Field label={t.gloss.contactLabel}>
        <input
          className={inputClass}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={t.gloss.contactPlaceholder}
        />
      </Field>

      <button
        type="submit"
        disabled={!isValid}
        className={cn(
          'min-h-[48px] w-full rounded-full py-3.5 text-sm font-semibold text-white transition-all',
          isValid
            ? 'bg-ink shadow-md hover:opacity-90 active:scale-[0.98]'
            : 'cursor-not-allowed bg-taupe/35'
        )}
      >
        {t.gloss.submitCollab}
      </button>
    </form>
  );
}
