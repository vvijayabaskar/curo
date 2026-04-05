import type { Metadata } from 'next';
import ContractsClient from './ContractsClient';

export const metadata: Metadata = {
  title: 'Contract Scanner | Curo',
  description: 'AI-powered contract analysis to find hidden clauses and risks.',
};

export default function ContractsPage() {
  return <ContractsClient />;
}
