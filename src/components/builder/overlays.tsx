"use client";

import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useDialogFocus } from "@/lib/use-dialog-focus";
import type { Build, CategoryId, PriceOverride } from "@/lib/types";
import { BuildSummary } from "./summary";

interface Props {
  summaryOpen: boolean; shareOpen: boolean; build: Build; overrides: Record<string, PriceOverride>;
  shareLink: string; toast: string | null;
  onCloseSummary: () => void; onCloseShare: () => void;
  onEdit: (category: CategoryId) => void; onSave: () => void; onShare: () => void;
  onExport: (format: "csv" | "json") => void; onCopy: () => void;
}

export function BuilderOverlays(props: Props) {
  const {t,locale}=useI18n();
  const summaryRef = useDialogFocus(props.summaryOpen, props.onCloseSummary);
  const shareRef = useDialogFocus(props.shareOpen, props.onCloseShare);
  if (typeof document === "undefined" || (!props.summaryOpen && !props.shareOpen && !props.toast)) return null;
  // A transformed workbench must not become the containing block of the dialog.
  return createPortal(
    <>
      {props.summaryOpen && (
        <div className="dialog-backdrop builder-dialog" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) props.onCloseSummary(); }}>
          <div ref={summaryRef} tabIndex={-1} className="dialog-panel !max-w-lg" role="dialog" aria-modal="true" aria-label={t("builder.viewSummary")}>
            <div className="review-heading mb-3 flex items-center justify-between"><h2 className="section-title !text-[18px]">{t("builder.viewSummary")}</h2><button type="button" data-autofocus onClick={props.onCloseSummary} className="btn btn-ghost btn-icon" aria-label={t("common.close")}><X className="h-4 w-4" /></button></div>
            <BuildSummary build={props.build} overrides={props.overrides} onEdit={(category) => { props.onEdit(category); props.onCloseSummary(); }} onSave={props.onSave} onShare={props.onShare} onExport={props.onExport} />
          </div>
        </div>
      )}

      {props.shareOpen && (
        <div className="dialog-backdrop builder-dialog" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) props.onCloseShare(); }}>
          <div ref={shareRef} tabIndex={-1} className="dialog-panel !max-w-md" role="dialog" aria-modal="true" aria-labelledby="share-title">
            <div className="flex items-center justify-between"><h2 id="share-title" className="text-[17px] font-[640] tracking-[-.03em]">{t("builder.share")}</h2><button type="button" data-autofocus onClick={props.onCloseShare} className="btn btn-ghost btn-icon" aria-label={t("common.close")}><X className="h-4 w-4" /></button></div>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{t("builder.shareNote")}</p>
            <label className="mt-4 block"><span className="label">{t("builder.shareLink")}</span><input readOnly value={props.shareLink} onFocus={(event) => event.currentTarget.select()} className="input !text-[15px]" /></label>
            <div className="mt-3 flex gap-2"><button type="button" onClick={props.onCopy} className="btn btn-primary flex-1">{t("common.copy")}</button><button type="button" onClick={props.onCloseShare} className="btn btn-secondary">{t("common.close")}</button></div>
            <a className="btn btn-secondary w-full mt-3" href={"https://wa.me/?text="+encodeURIComponent(props.shareLink)} target="_blank" rel="noopener noreferrer">{{en:"Share on WhatsApp",fr:"Partager sur WhatsApp",ar:"شارك عبر واتساب"}[locale]} ↗</a>
            <p className="mt-3 text-[13px] leading-relaxed text-subtle">{t("common.estimatedNote")}</p>
          </div>
        </div>
      )}

      {props.toast && !props.summaryOpen && <div role="status" className="fixed bottom-28 end-4 z-[90] flex max-w-sm items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] shadow-2xl xl:bottom-6"><Check className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />{props.toast}</div>}
    </>, document.body
  );
}
