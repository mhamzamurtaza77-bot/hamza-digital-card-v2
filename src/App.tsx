/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { QrCodeBox } from './components/QrCodeBox';
import {
  buildInquiryMessage,
  buildWhatsAppUrl,
  Currency,
  DEFAULT_PACKAGE_ID,
  PACKAGE_OPTIONS,
  PackageOption,
  PROFILE,
} from './data/cardData';

type CardView = 'card' | 'rates';

export default function App() {
  const [view, setView] = useState<CardView>('card');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedPackageId, setSelectedPackageId] =
    useState<PackageOption['id']>(DEFAULT_PACKAGE_ID);
  const [businessType, setBusinessType] = useState('');

  const selectedPackage = useMemo(
    () =>
      PACKAGE_OPTIONS.find((item) => item.id === selectedPackageId) ??
      PACKAGE_OPTIONS[1],
    [selectedPackageId]
  );

  const directWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        `Hi Mohammad Hamza, I saw your digital business card and would like to discuss a project.`
      ),
    []
  );

  const inquiryWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        buildInquiryMessage(selectedPackage, currency, businessType)
      ),
    [selectedPackage, currency, businessType]
  );

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#f6f3ed] px-4 py-10 sm:px-6 lg:px-8">
      {view === 'card' ? (
        <section
          aria-label="Digital Business Card"
          className="relative w-full max-w-[790px] overflow-hidden rounded-2xl bg-[#fdfbf7] shadow-[0_24px_60px_-20px_rgba(14,17,23,0.22),0_4px_16px_-4px_rgba(14,17,23,0.06)] transition-opacity duration-200"
        >
          {/* Thin metallic gold spine along the left edge */}
          <span
            aria-hidden="true"
            className="card-gold-spine pointer-events-none absolute inset-y-0 left-0 z-10 w-[4px]"
          />

          <div className="flex flex-col md:flex-row">
            {/* Left obsidian identity panel */}
            <div className="card-obsidian-surface flex flex-col justify-between p-8 pl-9 sm:p-10 sm:pl-11 md:w-[56.5%]">
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c9a45c]/55 bg-[#161a23] text-[0.98rem] font-bold tracking-[0.06em] text-[#d5b268]">
                    {PROFILE.initials}
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-[#c9a45c]/45 via-[#c9a45c]/15 to-transparent"
                  />
                </div>

                <h1 className="mt-7 text-[2.05rem] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[2.3rem] [text-wrap:balance]">
                  Mohammad Hamza
                  <br />
                  Murtaza
                </h1>

                <p className="mt-3 text-[0.98rem] font-medium tracking-[0.01em] text-[#d5b268]">
                  {PROFILE.role}
                </p>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <ul className="space-y-3.5 text-[0.93rem] text-[#f1efe9]">
                  <li className="flex items-center gap-3">
                    <MapPin
                      className="h-[18px] w-[18px] shrink-0 text-[#c9a45c]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="truncate">{PROFILE.location}</span>
                  </li>
                  <li>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 transition-colors hover:text-[#d5b268] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a45c]/60 focus-visible:rounded"
                    >
                      <Instagram
                        className="h-[18px] w-[18px] shrink-0 text-[#c9a45c]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="truncate group-hover:underline underline-offset-4">
                        {PROFILE.instagramHandle}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 transition-colors hover:text-[#d5b268] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a45c]/60 focus-visible:rounded"
                    >
                      <Globe
                        className="h-[18px] w-[18px] shrink-0 text-[#c9a45c]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="truncate group-hover:underline underline-offset-4">
                        {PROFILE.portfolioLabel}
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right cream QR & action panel */}
            <div className="flex flex-col items-center justify-center bg-[#fdfbf7] px-6 py-9 sm:px-8 sm:py-10 md:w-[43.5%]">
              <QrCodeBox value={PROFILE.portfolioUrl} size={172} />

              <p className="mt-4 text-[0.82rem] font-medium tracking-[0.01em] text-[#4b5563]">
                Scan to View Portfolio
              </p>

              <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-3 sm:flex-nowrap">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#12a84b] px-5 text-[0.88rem] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(18,168,75,0.45)] transition-colors duration-150 hover:bg-[#0e9341] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12a84b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfbf7]"
                >
                  <MessageCircle className="h-[17px] w-[17px]" strokeWidth={2.1} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setView('rates')}
                  className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#e4dfd5] bg-white px-5 text-[0.88rem] font-semibold text-[#0e1117] shadow-[0_2px_6px_rgba(14,17,23,0.04)] transition-colors duration-150 hover:border-[#c9a45c] hover:bg-[#faf8f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a45c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfbf7]"
                >
                  <Sparkles className="h-[16px] w-[16px] text-[#c9a45c]" strokeWidth={1.9} aria-hidden="true" />
                  <span>Rates &amp; Book</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section
          aria-label="Rates and Booking"
          className="relative w-full max-w-[960px] overflow-hidden rounded-2xl bg-[#faf8f4] shadow-[0_24px_60px_-20px_rgba(14,17,23,0.22),0_4px_16px_-4px_rgba(14,17,23,0.06)] transition-opacity duration-200"
        >
          {/* Thin metallic gold spine along the left edge */}
          <span
            aria-hidden="true"
            className="card-gold-spine pointer-events-none absolute inset-y-0 left-0 z-10 w-[4px]"
          />

          {/* Top obsidian navigation & currency toggle bar */}
          <div className="card-obsidian-surface flex items-center justify-between gap-4 px-6 py-4 pl-7 sm:px-8 sm:pl-9">
            <button
              type="button"
              onClick={() => setView('card')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[0.9rem] font-semibold text-white transition-colors duration-150 hover:text-[#d5b268] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a45c] focus-visible:rounded"
            >
              <ArrowLeft className="h-4 w-4 text-[#c9a45c]" strokeWidth={2} aria-hidden="true" />
              <span>Back to Card</span>
            </button>

            <div
              role="group"
              aria-label="Currency selector"
              className="inline-flex shrink-0 items-center rounded-full border border-white/15 bg-[#151922] p-1"
            >
              {(['USD', 'PKR'] as Currency[]).map((code) => {
                const isActive = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    aria-pressed={isActive}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-[0.78rem] font-bold tracking-[0.02em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a45c] ${
                      isActive
                        ? 'bg-[#c5a059] text-[#0e1117]'
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rates selection body */}
          <div className="px-6 py-7 pl-7 sm:px-8 sm:py-8 sm:pl-9">
            <div
              role="radiogroup"
              aria-label="Select a project package"
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {PACKAGE_OPTIONS.map((pkg) => {
                const isSelected = pkg.id === selectedPackageId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`group flex h-full cursor-pointer flex-col justify-between rounded-xl bg-white p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a45c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] ${
                      isSelected
                        ? 'border-[1.5px] border-[#0e1117] shadow-[0_8px_24px_-12px_rgba(14,17,23,0.18)]'
                        : 'border border-[#e5e1d8] hover:border-[#c9a45c]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[0.8rem] font-semibold text-[#b8903d]">
                          {pkg.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-150 ${
                            isSelected
                              ? 'bg-[#16a34a] text-white'
                              : 'border border-[#d4cfc4] bg-white group-hover:border-[#c9a45c]'
                          }`}
                        >
                          {isSelected && (
                            <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                          )}
                        </span>
                      </div>

                      <h2 className="mt-1.5 text-[1.02rem] font-bold leading-[1.35] text-[#0e1117]">
                        {pkg.title}
                      </h2>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-t border-[#efece4] pt-4">
                      <span className="font-mono text-[1.22rem] font-bold tracking-[-0.02em] text-[#0e1117] tabular-nums whitespace-nowrap lg:text-[1.3rem]">
                        {pkg.prices[currency]}
                      </span>
                      <span className="whitespace-nowrap text-[0.76rem] font-medium text-[#4b5563]">
                        {pkg.delivery}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label htmlFor="business-type" className="sr-only">
                Business Type or Problem
              </label>
              <input
                id="business-type"
                type="text"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                placeholder="Business Type / Problem (e.g. Clinic needing online booking)"
                className="w-full rounded-xl border border-[#e2ddd3] bg-white px-4 py-3 text-[0.92rem] text-[#0e1117] placeholder:text-[#8b93a1] transition-colors duration-150 focus:border-[#0e1117] focus:outline-none focus:ring-2 focus:ring-[#c9a45c]/25"
              />
            </div>

            <a
              href={inquiryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#12a84b] px-6 py-3.5 text-[0.98rem] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(18,168,75,0.48)] transition-colors duration-150 hover:bg-[#0e9341] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12a84b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              <MessageCircle className="h-[19px] w-[19px]" strokeWidth={2.1} aria-hidden="true" />
              <span>Send Inquiry on WhatsApp</span>
            </a>

            <p className="mt-3 text-center text-[0.8rem] font-medium text-[#4b5563]">
              50% Advance <span aria-hidden="true">•</span> 50% on Delivery
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
