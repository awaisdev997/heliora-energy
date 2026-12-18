import Script from "next/script";
import { siteConfig } from "@/config/siteConfig";

/**
 * Zoho SalesIQ live chat widget.
 *
 * Rendered once in the root layout so it appears on every page.
 * The initializer runs before the widget script (both `afterInteractive`,
 * declared in order), the widget script keeps its required id
 * `zsiqscript`, and `next/script` de-duplicates by id so client-side
 * navigation never loads it twice. The widget code comes from
 * NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE / siteConfig so it can be swapped
 * without touching this component. To remove the widget entirely, delete
 * this component's usage from app/layout.tsx.
 */
export function ZohoSalesIQ() {
  const widgetCode = siteConfig.zohoSalesIQ.widgetCode;
  return (
    <>
      <Script id="zoho-salesiq-init" strategy="afterInteractive">
        {`window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){}}`}
      </Script>
      <Script
        id="zsiqscript"
        src={`https://salesiq.zohopublic.com/widget?wc=${widgetCode}`}
        strategy="afterInteractive"
      />
    </>
  );
}
