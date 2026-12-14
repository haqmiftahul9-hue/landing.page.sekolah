import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

interface VisitModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormErrors {
  parentName?: string;
  whatsapp?: string;
}

export function VisitModal({ open, onClose }: VisitModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const nameId = useId();
  const nameErrorId = useId();
  const phoneId = useId();
  const phoneErrorId = useId();
  const unitId = useId();

  const [parentName, setParentName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [unitChoice, setUnitChoice] = useState('TK / PAUD (Usia 4–6 Tahun)');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync React open prop with native top-layer <dialog> showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const validateName = (value: string) => {
    if (!value.trim()) return 'Mohon isi nama lengkap orang tua atau wali.';
    if (value.trim().length < 3) return 'Nama minimal terdiri dari 3 karakter.';
    return undefined;
  };

  const validateWhatsapp = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (!digits) return 'Mohon isi nomor WhatsApp aktif untuk konfirmasi jadwal.';
    if (digits.length < 9 || digits.length > 15) {
      return 'Gunakan nomor telepon yang valid (9–15 digit).';
    }
    return undefined;
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nameError = validateName(parentName);
    const phoneError = validateWhatsapp(whatsapp);

    if (nameError || phoneError) {
      setErrors({ parentName: nameError, whatsapp: phoneError });
      if (nameError) nameInputRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleResetForNewRequest = () => {
    setSubmitted(false);
    setParentName('');
    setWhatsapp('');
    setErrors({});
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={handleClose}
      className="visit-dialog"
    >
      <div className="bg-surface border border-on-surface/10 rounded-2xl w-full p-6 lg:p-8 flex flex-col gap-gutter-lg text-on-surface">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-sm uppercase tracking-widest text-accent">
              PPDB &amp; Tur Kampus
            </span>
            <h1 id={titleId} className="font-headline text-headline-md text-on-surface mt-1">
              Jadwalkan Kunjungan Kampus
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Tutup formulir"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-stone text-on-surface hover:bg-surface-sage transition-colors duration-state-change shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div
            role="status"
            aria-live="polite"
            className="bg-surface-sage border border-on-surface/10 rounded-xl p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2 text-on-surface-sage font-title text-title-md">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Permintaan Kunjungan Tercatat</span>
            </div>
            <p className="font-body text-body-md text-on-surface-sage/90">
              Terima kasih, {parentName.trim()}. Tim Admisi Yayasan Aksara Hikmah Indonesia akan
              menghubungi Ayah/Bunda melalui WhatsApp dalam 1&times;24 jam kerja untuk konfirmasi
              jadwal tur privat jenjang <strong>{unitChoice}</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleResetForNewRequest}
                className="inline-flex items-center justify-center rounded-full bg-surface-card text-on-surface border border-on-surface/10 px-5 py-2.5 font-label text-label-md hover:bg-surface-stone transition-colors duration-state-change min-h-[44px]"
              >
                Buat Jadwal Lain
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-md hover:bg-primary-hover transition-colors duration-state-change min-h-[44px]"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={nameId} className="font-label text-label-md text-on-surface">
                Nama Lengkap Orang Tua <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameInputRef}
                id={nameId}
                name="parentName"
                type="text"
                autoComplete="name"
                autoFocus
                required
                value={parentName}
                onChange={(e) => {
                  const val = e.target.value;
                  setParentName(val);
                  if (errors.parentName && !validateName(val)) {
                    setErrors((prev) => ({ ...prev, parentName: undefined }));
                  }
                }}
                onBlur={() => {
                  if (parentName) {
                    setErrors((prev) => ({ ...prev, parentName: validateName(parentName) }));
                  }
                }}
                aria-invalid={Boolean(errors.parentName)}
                aria-describedby={errors.parentName ? nameErrorId : undefined}
                placeholder="Contoh: Ibu Nadia Permatasari"
                className="rounded-md border border-outline bg-surface-card px-4 py-2.5 min-h-[48px] font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
              {errors.parentName && (
                <p id={nameErrorId} role="alert" className="font-body text-body-sm text-red-700">
                  {errors.parentName}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={phoneId} className="font-label text-label-md text-on-surface">
                Nomor WhatsApp Aktif <span aria-hidden="true">*</span>
              </label>
              <input
                id={phoneId}
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={whatsapp}
                onChange={(e) => {
                  const val = e.target.value;
                  setWhatsapp(val);
                  if (errors.whatsapp && !validateWhatsapp(val)) {
                    setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                  }
                }}
                onBlur={() => {
                  if (whatsapp) {
                    setErrors((prev) => ({ ...prev, whatsapp: validateWhatsapp(whatsapp) }));
                  }
                }}
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={errors.whatsapp ? phoneErrorId : undefined}
                placeholder="0812-xxxx-xxxx"
                className="rounded-md border border-outline bg-surface-card px-4 py-2.5 min-h-[48px] font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
              {errors.whatsapp && (
                <p id={phoneErrorId} role="alert" className="font-body text-body-sm text-red-700">
                  {errors.whatsapp}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={unitId} className="font-label text-label-md text-on-surface">
                Jenjang yang Diminati
              </label>
              <select
                id={unitId}
                name="unit"
                value={unitChoice}
                onChange={(e) => setUnitChoice(e.target.value)}
                className="rounded-md border border-outline bg-surface-card px-4 py-2.5 min-h-[48px] font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              >
                <option value="TK / PAUD (Usia 4–6 Tahun)">TK / PAUD (Usia 4–6 Tahun)</option>
                <option value="SD (Usia 7–12 Tahun)">SD (Usia 7–12 Tahun)</option>
                <option value="SMP (Usia 13–15 Tahun)">SMP (Usia 13–15 Tahun)</option>
                <option value="SMA / Boarding (Usia 16–18 Tahun)">
                  SMA / Boarding (Usia 16–18 Tahun)
                </option>
              </select>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change min-h-[48px]"
            >
              <span>Kirim Permintaan Kunjungan</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
