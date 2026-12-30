import { notFound } from 'next/navigation';

/** One "not found" page per language is prerendered: static hosting serves it for unknown addresses. */
export const generateStaticParams = () => [{ rest: ['404'] }];

export default function CatchAll() { notFound(); }
