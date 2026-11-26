// Who stands behind Frem. The pages fill themselves in from here.
export const ORG_NAME: string | null = "Aksel Holden";
export const CONTACT_EMAIL: string | null = "frem.studier@gmail.com";
export const CONTACT_PHONE: string | null = "918 07 441";
export const LEGAL_UPDATED = "05.11.2026";

/** A phone number as a link can dial it. */
export const phoneLink = (n: string) => `tel:+47${n.replace(/\s/g, "")}`;
