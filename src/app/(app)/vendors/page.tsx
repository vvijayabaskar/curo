import type { Metadata } from 'next';
import VendorsClient from './VendorsClient';

export const metadata: Metadata = {
  title: 'Vendors · Curo — AI Procurement Agent',
  description: 'Manage your SaaS vendor stack and identify overspend.',
};

export default function VendorsPage() {
  return <VendorsClient />;
}
