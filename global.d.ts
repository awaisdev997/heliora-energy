/** Typings for the Zoho SalesIQ widget global. */
interface ZohoSalesIQ {
  ready?: () => void;
  [key: string]: unknown;
}

interface Window {
  $zoho?: {
    salesiq?: ZohoSalesIQ;
    [key: string]: unknown;
  };
}
