"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  Award,
  CheckCircle2,
  FileUp,
  Loader2,
  Lock,
  ShieldCheck,
  Star,
  Trash2,
  Truck,
} from "lucide-react";
import { useCurrency } from "./CurrencyContext";
import type { AttachmentRef } from "@/db/schema";

interface CustomQuoteFormProps {
  compact?: boolean;
  defaultProductId?: number | null;
  defaultProductName?: string;
  defaultBoxStyle?: string;
  stockOptions?: string[];
  printingOptions?: string[];
  finishOptions?: string[];
  heading?: string;
}

const OXO_BOX_STYLES = [
  "Custom Rigid Boxes",
  "Custom Mylar Bags",
  "Custom Mailer Boxes",
  "Custom Tuck Boxes",
  "Custom Kraft Boxes",
  "Custom Cosmetic Boxes",
  "Custom Gable Boxes",
  "Custom Candle Boxes",
  "Custom Soap Boxes",
  "Custom Bakery Boxes",
  "Custom Display Boxes",
  "Custom Pillow Boxes",
  "Custom Trays and Sleeves",
  "Custom Window Packaging",
  "Custom Gift Boxes",
  "Custom CBD Boxes",
  "Custom Tin Packaging",
  "Custom Tube Packaging",
];

const OXO_STOCKS = [
  "10pt to 28pt Cardstock (SBS)",
  "Eco-Friendly Natural Kraft",
  "E-Flute Corrugated Board",
  "B-Flute Heavy Corrugated",
  "1200gsm Rigid Chipboard",
  "Custom Mylar Film (4–7 mil)",
  "Bux Board",
  "Tinplate / Paper Tube",
];

// Exact OXO Packaging color options
const OXO_COLORS = [
  "4 Color (CMYK Outside)",
  "4/4 Color (Inside & Outside)",
  "4/1 Color",
  "4/2 Color",
  "4/3 Color",
  "1 Color",
  "2 Color",
  "3 Color",
  "CMYK + 1 PMS Spot Color",
  "CMYK + 2 PMS Spot Colors",
  "No Printing",
];

const OXO_FINISHES = [
  "Gold Foiling",
  "Silver Foiling",
  "Holographic Foiling",
  "Spot UV",
  "Embossing",
  "Debossing",
  "Matte Lamination",
  "Gloss Lamination",
  "Die-Cut Window",
  "Custom Inserts",
];

export function CustomQuoteForm({
  compact = false,
  defaultProductId = null,
  defaultProductName = "Custom Packaging Box",
  defaultBoxStyle = "Custom Rigid Boxes",
  stockOptions = OXO_STOCKS,
  printingOptions = OXO_COLORS,
  finishOptions = OXO_FINISHES,
  heading = "GET CUSTOM QUOTE",
}: CustomQuoteFormProps) {
  const formId = useId();
  const { currency, setCurrency } = useCurrency();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [boxStyle, setBoxStyle] = useState(defaultBoxStyle);
  const [stockType, setStockType] = useState(stockOptions[0] || OXO_STOCKS[0]);
  const [quantity, setQuantity] = useState("100");
  const [printingSide, setPrintingSide] = useState(printingOptions[0] || OXO_COLORS[0]);
  const [unit, setUnit] = useState<"in" | "cm" | "mm">("in");
  const [length, setLength] = useState("8");
  const [width, setWidth] = useState("6");
  const [height, setHeight] = useState("3");
  const [finishes, setFinishes] = useState<string[]>([]);
  const [shippingCountry, setShippingCountry] = useState<"US" | "CA">(
    currency === "CAD" ? "CA" : "US"
  );
  const [shippingRegion, setShippingRegion] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [artworkFiles, setArtworkFiles] = useState<AttachmentRef[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const toggleFinish = (finish: string) => {
    setFinishes((prev) =>
      prev.includes(finish) ? prev.filter((f) => f !== finish) : [...prev, finish]
    );
  };

  const handleCountryChange = (nextCountry: "US" | "CA") => {
    setShippingCountry(nextCountry);
    setCurrency(nextCountry === "CA" ? "CAD" : "USD");
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/uploads/artwork", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Could not upload artwork file.");
      } else {
        setArtworkFiles((prev) => [...prev.slice(0, 4), data as AttachmentRef]);
      }
    } catch {
      setUploadError("Network error while uploading artwork.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          companyName,
          shippingCountry,
          shippingRegion,
          currency,
          productId: defaultProductId,
          productName: defaultProductName,
          boxStyle,
          length: Number(length),
          width: Number(width),
          height: Number(height),
          unit,
          quantity: Number(quantity),
          stockType,
          printingSide,
          finishes,
          projectNotes,
          artworkFiles,
          websiteHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Please review the highlighted quote fields.");
      } else {
        setConfirmedRef(data.referenceCode);
      }
    } catch {
      setSubmitError("Could not submit quote right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-[#141C2B] shadow-md sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600" aria-hidden="true" />
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-[#141C2B]">
              Custom Quote Request Received!
            </h3>
            <p className="text-sm text-slate-700">
              Our packaging specialists are calculating your tailored <strong>{currency}</strong>{" "}
              wholesale price and preparing your complimentary 3D mockup.
            </p>
            <div className="inline-block rounded-xl border border-emerald-300 bg-white px-4 py-2.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Quote Reference ID
              </span>
              <span className="font-mono text-lg font-extrabold text-[#0D9488]">
                {confirmedRef}
              </span>
            </div>
            <p className="text-xs text-slate-600">
              {boxStyle} &bull; {length} &times; {width} &times; {height} {unit} &bull; Qty:{" "}
              {Number(quantity).toLocaleString()} &bull; {printingSide} &bull;{" "}
              {shippingCountry === "CA" ? "Canada (CAD)" : "USA (USD)"}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/track-order?ref=${encodeURIComponent(confirmedRef)}&email=${encodeURIComponent(customerEmail)}`}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-bold text-white hover:bg-[#0F766E]"
              >
                Track Quote Status
              </Link>
              <button
                type="button"
                onClick={() => {
                  setConfirmedRef(null);
                  setArtworkFiles([]);
                  setProjectNotes("");
                }}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#141C2B] hover:bg-slate-50"
              >
                Submit Another Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={`${formId}-title`}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
    >
      {/* OXO-Style Form Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#141C2B] px-5 py-4 text-white sm:px-6">
        <div>
          <h2 id={`${formId}-title`} className="font-display text-lg font-extrabold tracking-wide uppercase">
            {heading}
          </h2>
          <p className="text-xs text-slate-300">
            Starting from 50 boxes &bull; Free 3D mockup &bull; No die &amp; plate charges
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0D9488] px-3 py-1 text-xs font-bold text-white">
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
            Free Shipping
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        {/* Honeypot anti-spam field matching OXO "Leave this field empty" */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${formId}-hp`}>Leave this field empty</label>
          <input
            id={`${formId}-hp`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHoneypot}
            onChange={(e) => setWebsiteHoneypot(e.target.value)}
          />
        </div>

        {/* Contact Row (Name, Phone, Email) */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor={`${formId}-name`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Name *
            </label>
            <input
              id={`${formId}-name`}
              name="customerName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor={`${formId}-phone`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Phone
            </label>
            <input
              id={`${formId}-phone`}
              name="customerPhone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 234-5678"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor={`${formId}-email`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Email *
            </label>
            <input
              id={`${formId}-email`}
              name="customerEmail"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@brand.com"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Qty + Color + Product + Stock (EXACT OXO fields) */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-qty`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Qty (Min 50 Boxes) *
            </label>
            <input
              id={`${formId}-qty`}
              name="quantity"
              type="text"
              inputMode="numeric"
              required
              pattern="^\d+$"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 100, 250, 500, 1000"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor={`${formId}-color`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Color *
            </label>
            <select
              id={`${formId}-color`}
              name="printingSide"
              value={printingSide}
              onChange={(e) => setPrintingSide(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {Array.from(new Set([...printingOptions, ...OXO_COLORS])).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${formId}-style`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Product / Box Style *
            </label>
            <select
              id={`${formId}-style`}
              name="boxStyle"
              value={boxStyle}
              onChange={(e) => setBoxStyle(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {Array.from(new Set([defaultBoxStyle, ...OXO_BOX_STYLES])).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${formId}-stock`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Material / Stock *
            </label>
            <select
              id={`${formId}-stock`}
              name="stockType"
              value={stockType}
              onChange={(e) => setStockType(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {Array.from(new Set([...stockOptions, ...OXO_STOCKS])).map((stock) => (
                <option key={stock} value={stock}>
                  {stock}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Size: L x W x H + inch/cm/mm selector */}
        <fieldset className="space-y-2">
          <div className="flex items-center justify-between">
            <legend className="text-xs font-bold text-[#141C2B]">
              Size (Length &times; Width &times; Depth) *
            </legend>
            <div className="inline-flex rounded-md border border-slate-300 bg-slate-50 p-0.5">
              {(
                [
                  { id: "in", label: "inch" },
                  { id: "cm", label: "cm" },
                  { id: "mm", label: "mm" },
                ] as const
              ).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUnit(u.id)}
                  aria-pressed={unit === u.id}
                  className={`rounded px-2.5 py-0.5 text-xs font-bold transition ${
                    unit === u.id
                      ? "bg-[#0D9488] text-white"
                      : "text-slate-600 hover:text-[#141C2B]"
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label htmlFor={`${formId}-l`} className="mb-1 block text-[11px] font-medium text-slate-600">
                Length ({unit})
              </label>
              <input
                id={`${formId}-l`}
                name="length"
                type="text"
                inputMode="decimal"
                required
                pattern="^\d+(\.\d{1,2})?$"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-w`} className="mb-1 block text-[11px] font-medium text-slate-600">
                Width ({unit})
              </label>
              <input
                id={`${formId}-w`}
                name="width"
                type="text"
                inputMode="decimal"
                required
                pattern="^\d+(\.\d{1,2})?$"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-h`} className="mb-1 block text-[11px] font-medium text-slate-600">
                Depth ({unit})
              </label>
              <input
                id={`${formId}-h`}
                name="height"
                type="text"
                inputMode="decimal"
                required
                pattern="^\d+(\.\d{1,2})?$"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
        </fieldset>

        {/* Delivery Country (USA / Canada) & Company */}
        <div className="grid gap-3 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-1 text-xs font-bold text-[#141C2B]">
              Destination &amp; Currency *
            </legend>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border text-xs font-bold transition ${
                  shippingCountry === "US"
                    ? "border-[#0D9488] bg-[#0D9488] text-white"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name={`${formId}-country`}
                  value="US"
                  checked={shippingCountry === "US"}
                  onChange={() => handleCountryChange("US")}
                  className="visually-hidden"
                />
                <span>USA (USD $)</span>
              </label>
              <label
                className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border text-xs font-bold transition ${
                  shippingCountry === "CA"
                    ? "border-[#0D9488] bg-[#0D9488] text-white"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name={`${formId}-country`}
                  value="CA"
                  checked={shippingCountry === "CA"}
                  onChange={() => handleCountryChange("CA")}
                  className="visually-hidden"
                />
                <span>Canada (CAD C$)</span>
              </label>
            </div>
          </fieldset>

          <div>
            <label htmlFor={`${formId}-company`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Company / State or Province
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                id={`${formId}-company`}
                type="text"
                autoComplete="organization"
                placeholder="Company"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-2.5 text-xs"
              />
              <input
                aria-label="State or Province"
                type="text"
                autoComplete="address-level1"
                placeholder={shippingCountry === "CA" ? "Province" : "State"}
                value={shippingRegion}
                onChange={(e) => setShippingRegion(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 px-2.5 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Premium Finishes */}
        {!compact && (
          <fieldset className="space-y-1.5">
            <legend className="text-xs font-bold text-[#141C2B]">
              Premium Finishes &amp; Add-Ons (Optional)
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {finishOptions.map((fin) => {
                const checked = finishes.includes(fin);
                return (
                  <label
                    key={fin}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                      checked
                        ? "border-[#0D9488] bg-teal-50 text-[#0F766E]"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFinish(fin)}
                      className="h-3.5 w-3.5 accent-[#0D9488]"
                    />
                    <span>{fin}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Artwork Upload + Message */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <label
              htmlFor={`${formId}-artwork`}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#141C2B] transition hover:border-[#0D9488] hover:bg-teal-50"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#0D9488]" />
              ) : (
                <FileUp className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Logo / Artwork (PDF, AI, PNG, JPG, ZIP)"}</span>
            </label>
            <input
              id={`${formId}-artwork`}
              type="file"
              accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.webp,.zip"
              onChange={handleFileChange}
              className="visually-hidden"
            />
            {artworkFiles.map((f) => (
              <span
                key={f.mediaId}
                className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-[#0F766E]"
              >
                {f.filename}
                <button
                  type="button"
                  onClick={() =>
                    setArtworkFiles((prev) => prev.filter((item) => item.mediaId !== f.mediaId))
                  }
                  aria-label={`Remove ${f.filename}`}
                  className="text-slate-500 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
          {uploadError && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {uploadError}
            </p>
          )}

          <div>
            <label htmlFor={`${formId}-notes`} className="mb-1 block text-xs font-bold text-[#141C2B]">
              Additional Details / Specification Notes
            </label>
            <textarea
              id={`${formId}-notes`}
              rows={compact ? 2 : 3}
              value={projectNotes}
              onChange={(e) => setProjectNotes(e.target.value)}
              placeholder="Tell us about inserts, foiling, Pantone colors, or delivery deadline..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {submitError && (
          <div role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting || uploading}
          className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#C2410C] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Quote...</span>
            </>
          ) : (
            <span>Submit — Get Free Quote in {currency}</span>
          )}
        </button>

        {/* OXO Trust & Money Back Guarantee Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Award className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
            Shop with Confidence &bull; Money Back Guarantee
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            4.9/5 Verified Reviews
          </span>
          <span className="inline-flex items-center gap-1">
            <Lock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            SSL Encrypted
          </span>
          <span className="hidden items-center gap-1 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
            Free 3D Proof
          </span>
        </div>
      </div>
    </form>
  );
}
