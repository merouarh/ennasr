/**
 * Verified partners only. Put logos in public/images/partners and give the real pixel
 * size so proportions are kept. While the list is empty the page shows labelled slots.
 */
export interface Partner { name: string; logo: string; width: number; height: number; url?: string }

export const partners: Partner[] = [];
export const placeholderSlots = 6;
