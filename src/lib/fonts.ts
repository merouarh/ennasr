import { Cairo, Red_Hat_Display, Red_Hat_Text } from 'next/font/google';

const display = Red_Hat_Display({ subsets: ['latin'], variable: '--font-latin-display', display: 'swap' });
const text = Red_Hat_Text({ subsets: ['latin'], variable: '--font-latin-text', display: 'swap' });
const arabic = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-arabic', display: 'swap' });

export const fontVariables = `${display.variable} ${text.variable} ${arabic.variable}`;
