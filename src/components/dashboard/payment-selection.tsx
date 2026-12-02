"use client";

import { Check, CreditCard, HandCoins, ReceiptText } from "lucide-react";
import { PaymentSelectionProps } from "@/types/order.types";

export function PaymentSelection({
  paymentMethod,
  onSelectPaymentMethod,
  allowCredit,
  creditLimit,
  allowCod,
  codLimit,
}: PaymentSelectionProps) {
  const isCreditAvailable = allowCredit && creditLimit > 0;
  const isCodAvailable = allowCod && codLimit > 0;

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-3.5 max-w-full min-w-0">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Payment Method
        </label>
        {!isCreditAvailable && !isCodAvailable && (
          <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
            Contact admin to enable payment
          </span>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label="Payment Method"
        className="flex flex-col gap-2.5">
        <button
          type="button"
          role="radio"
          aria-checked={paymentMethod === "CREDIT"}
          disabled={!isCreditAvailable}
          onClick={() => isCreditAvailable && onSelectPaymentMethod("CREDIT")}
          className={`group flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-3.5 rounded-xl border text-left transition-all ${
            !isCreditAvailable
              ? "opacity-55 cursor-not-allowed border-dashed border-border/70 bg-muted/20"
              : paymentMethod === "CREDIT"
                ? "border-blue-500 bg-blue-500/5 ring-2 ring-blue-500/20 shadow-xs cursor-pointer"
                : "border-border/80 bg-background hover:border-blue-500/40 hover:bg-muted/30 cursor-pointer"
          }`}>
          <div
            className={`size-9 sm:size-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              !isCreditAvailable
                ? "bg-muted text-muted-foreground"
                : paymentMethod === "CREDIT"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-500/15"
            }`}>
            <ReceiptText className="size-4 sm:size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
              <p className="text-xs sm:text-sm font-bold text-foreground leading-tight">
                Credit Account
              </p>
              {allowCredit && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    isCreditAvailable
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      : "bg-destructive/10 text-destructive"
                  }`}>
                  {isCreditAvailable
                    ? `${creditLimit} ${creditLimit === 1 ? "order" : "orders"} left`
                    : "Quota exhausted"}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 leading-snug">
              {allowCredit
                ? isCreditAvailable
                  ? "Pay later on approved wholesale invoice terms"
                  : "Contact admin to refill your credit quota"
                : "Not enabled for your account"}
            </p>
          </div>

          <div
            className={`size-4.5 sm:size-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
              paymentMethod === "CREDIT"
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-muted-foreground/30 bg-transparent"
            }`}>
            {paymentMethod === "CREDIT" && (
              <Check className="size-2.5 sm:size-3 stroke-[3]" />
            )}
          </div>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={paymentMethod === "COD"}
          disabled={!isCodAvailable}
          onClick={() => isCodAvailable && onSelectPaymentMethod("COD")}
          className={`group flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-3.5 rounded-xl border text-left transition-all ${
            !isCodAvailable
              ? "opacity-55 cursor-not-allowed border-dashed border-border/70 bg-muted/20"
              : paymentMethod === "COD"
                ? "border-emerald-500 bg-emerald-500/5 ring-2 ring-emerald-500/20 shadow-xs cursor-pointer"
                : "border-border/80 bg-background hover:border-emerald-500/40 hover:bg-muted/30 cursor-pointer"
          }`}>
          <div
            className={`size-9 sm:size-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              !isCodAvailable
                ? "bg-muted text-muted-foreground"
                : paymentMethod === "COD"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500/15"
            }`}>
            <HandCoins className="size-4 sm:size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
              <p className="text-xs sm:text-sm font-bold text-foreground leading-tight">
                Cash on Delivery
              </p>
              {allowCod && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    isCodAvailable
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-destructive/10 text-destructive"
                  }`}>
                  {isCodAvailable
                    ? `${codLimit} ${codLimit === 1 ? "order" : "orders"} left`
                    : "Quota exhausted"}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 leading-snug">
              {allowCod
                ? isCodAvailable
                  ? "Pay in cash when your order arrives"
                  : "Contact admin to refill your COD quota"
                : "Not enabled for your account"}
            </p>
          </div>

          <div
            className={`size-4.5 sm:size-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
              paymentMethod === "COD"
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-muted-foreground/30 bg-transparent"
            }`}>
            {paymentMethod === "COD" && (
              <Check className="size-2.5 sm:size-3 stroke-[3]" />
            )}
          </div>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={false}
          disabled
          className="flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-3.5 rounded-xl border text-left opacity-55 cursor-not-allowed border-dashed border-border/70 bg-muted/20">
          <div className="size-9 sm:size-10 rounded-xl flex items-center justify-center shrink-0 bg-muted text-muted-foreground">
            <CreditCard className="size-4 sm:size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
              <p className="text-xs sm:text-sm font-bold text-foreground leading-tight">
                Online (Stripe)
              </p>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-muted-foreground shrink-0">
                Coming Soon
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 leading-snug">
              Instant card &amp; online payment
            </p>
          </div>

          <div className="size-4.5 sm:size-5 rounded-full border-2 border-muted-foreground/30 bg-transparent shrink-0" />
        </button>
      </div>
    </div>
  );
}
