import type { Metadata } from 'next';
import SavingsClient from './SavingsClient';

export const metadata: Metadata = {
  title: 'Savings Tracker · Curo — AI Procurement Agent',
  description: 'Track every dollar identified and every negotiation won.',
};

export default function SavingsPage() {
  return <SavingsClient />;
}
