import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  ENQUIRY_SERVICE_OPTIONS,
  getWhatsAppUrl,
  STORE_INFO,
  SUPPORTED_BRANDS,
} from '../data/storeData';

interface EnquirySectionProps {
  preselectedBrand?: string;
  preselectedService?: string;
  onWhatsApp: (message: string, label?: string) => void;
}

interface FormErrors {
  name?: string;
  brand?: string;
  model?: string;
  service?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  preselectedBrand,
  preselectedService,
  onWhatsApp,
}) => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('Samsung');
  const [model, setModel] = useState('');
  const [service, setService] = useState<string>(ENQUIRY_SERVICE_OPTIONS[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedBrand) {
      setBrand(preselectedBrand);
      setErrors((prev) => ({ ...prev, brand: undefined }));
    }
  }, [preselectedBrand]);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const buildFormattedMessage = () => {
    const cleanName = name.trim() || 'Customer';
    const cleanModel = model.trim() || 'Not specified';
    return [
      'Hello AL-SABA MOBILE SALES & SERVICE,',
      'I would like an instant repair / price quote:',
      '',
      `• Customer Name: ${cleanName}`,
      `• Mobile Brand: ${brand}`,
      `• Model Name: ${cleanModel}`,
      `• Service Needed: ${service}`,
      '',
      'Please share estimated price and time required. Thank you!',
    ].join('\n');
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!brand) {
      nextErrors.brand = 'Please select a mobile brand.';
    }
    if (model.trim().length < 2) {
      nextErrors.model = 'Please enter your phone model (e.g., Redmi Note 12, iPhone 13).';
    }
    if (!service) {
      nextErrors.service = 'Please select the service you need.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const formattedMessage = buildFormattedMessage();
    const url = getWhatsAppUrl(formattedMessage);
    setSubmittedUrl(url);
    onWhatsApp(formattedMessage, `${brand} ${model.trim()} — ${service}`);
  };

  return (
    <section id="enquiry" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Panel: Store Direct Context & Live WhatsApp Preview */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0A0A0A] p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#FACC15]">
                Fast Counter Response
              </p>
              <h2
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Instant Repair &amp; Price Enquiry Calculator
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Fill in your device details and send a ready-formatted enquiry straight to
                our WhatsApp desk for same-day pricing and part availability.
              </p>

              {/* Live Message Preview Box */}
              <div className="mt-7 rounded-xl border border-white/10 bg-[#141417] p-4">
                <p className="text-xs font-semibold text-[#FACC15]">
                  WhatsApp Message Preview
                </p>
                <div className="mt-2.5 space-y-1 font-mono text-xs leading-relaxed text-slate-300">
                  <p>
                    <span className="text-slate-500">Name:</span>{' '}
                    <span className="text-white">{name.trim() || 'Your Name'}</span>
                  </p>
                  <p>
                    <span className="text-slate-500">Brand:</span>{' '}
                    <span className="text-white">{brand}</span>
                  </p>
                  <p>
                    <span className="text-slate-500">Model:</span>{' '}
                    <span className="text-white">{model.trim() || 'e.g., Redmi Note 12'}</span>
                  </p>
                  <p>
                    <span className="text-slate-500">Service:</span>{' '}
                    <span className="text-[#FACC15]">{service}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Phone Helplines */}
            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                <span>{STORE_INFO.timings}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`tel:+${STORE_INFO.primaryPhoneRaw}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-yellow-300 font-mono tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{STORE_INFO.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:+${STORE_INFO.secondaryPhoneRaw}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#FACC15] hover:text-white font-mono tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{STORE_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Validated Form */}
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Field 1: Your Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Your Name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    className={`mt-2 h-12 w-full rounded-xl border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15] ${
                      errors.name
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0A0A0A]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Field 2: Mobile Brand */}
                <div>
                  <label
                    htmlFor="enquiry-brand"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Mobile Brand <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enquiry-brand"
                    value={brand}
                    onChange={(e) => {
                      setBrand(e.target.value);
                      if (errors.brand) setErrors((prev) => ({ ...prev, brand: undefined }));
                    }}
                    aria-invalid={Boolean(errors.brand)}
                    className={`mt-2 h-12 w-full rounded-xl border bg-white px-4 text-sm font-medium text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15] ${
                      errors.brand
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0A0A0A]'
                    }`}
                  >
                    {SUPPORTED_BRANDS.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                    <option value="Realme / Motorola / Other">
                      Realme / Motorola / Other
                    </option>
                  </select>
                  {errors.brand && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.brand}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Field 3: Model Name */}
              <div>
                <label
                  htmlFor="enquiry-model"
                  className="block text-sm font-bold text-slate-900"
                >
                  Model Name <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <input
                  id="enquiry-model"
                  type="text"
                  value={model}
                  onChange={(e) => {
                    setModel(e.target.value);
                    if (errors.model) setErrors((prev) => ({ ...prev, model: undefined }));
                  }}
                  placeholder="e.g., Redmi Note 12, iPhone 13, Samsung A54"
                  aria-invalid={Boolean(errors.model)}
                  aria-describedby={errors.model ? 'enquiry-model-error' : undefined}
                  className={`mt-2 h-12 w-full rounded-xl border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15] ${
                    errors.model
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0A0A0A]'
                  }`}
                />
                {errors.model && (
                  <p
                    id="enquiry-model-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.model}</span>
                  </p>
                )}
              </div>

              {/* Field 4: Service Needed */}
              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-sm font-bold text-slate-900"
                >
                  Service Needed <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <select
                  id="enquiry-service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition-colors focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                >
                  {ENQUIRY_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                {/* Quick Tap Service Presets */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {ENQUIRY_SERVICE_OPTIONS.map((option) => {
                    const active = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setService(option)}
                        className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#0A0A0A] text-[#FACC15]'
                            : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#10B981] px-6 py-3.5 text-base font-bold text-white transition-all duration-150 hover:bg-emerald-600 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Send Enquiry on WhatsApp</span>
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* Post-Submit Confirmation State */}
              {submittedUrl && (
                <div
                  role="status"
                  className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed text-emerald-950 sm:text-sm">
                      <p className="font-bold">Enquiry prepared for AL-SABA WhatsApp Desk!</p>
                      <p className="text-emerald-800">
                        If WhatsApp did not open automatically, click the direct button.
                      </p>
                    </div>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
