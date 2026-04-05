import type { Metadata } from 'next';
import DashboardClient from './DashboardClient';

export const metadata: Metadata = {
  title: 'Dashboard · Curo — AI Procurement Agent',
  description: 'Identify and capture SaaS overspend across your vendor portfolio.',
};

export default function DashboardPage() {
  return <DashboardClient />;
}
