import type { Metadata } from 'next';
import InsightsClient from './InsightsClient';

export const metadata: Metadata = {
  title: 'Feature Overlap | Curo',
  description: 'Find redundant tools and consolidation savings.',
};

export default function InsightsPage() {
  return <InsightsClient />;
}
