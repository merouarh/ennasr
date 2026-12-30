import type { L10n } from './types';

export const commitments = ['medical', 'safety', 'hygiene', 'staff'] as const;

/** Official certificates only. Keep empty until the document itself has been checked. */
export interface Certificate { title: L10n; issuer: string; year: number; documentUrl?: string }
export const certificates: Certificate[] = [];
