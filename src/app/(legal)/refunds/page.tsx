import type { Metadata } from 'next';
import { LegalDocumentPage } from '@/components/LegalDocumentPage';

export const metadata: Metadata = {
  title: 'Free Service Notice | SA AI',
  description: 'SA AI is 100% free with no paid subscriptions or billing.',
};

export default function RefundsPage() {
  return <LegalDocumentPage kind="refunds" locale="en" />;
}
