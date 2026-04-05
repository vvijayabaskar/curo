export interface Company {
  id: string;
  name: string;
  employee_count: number;
  annual_spend_usd: number;
  created_at: string;
}

export interface Vendor {
  id: string;
  company_id: string;
  vendor_name: string;
  category: string;
  annual_spend: number;
  benchmark_price: number;
  potential_savings: number;
  renewal_date: string | null;
  contract_uploaded: boolean;
  created_at: string;
}

export interface Benchmark {
  id: string;
  vendor_name: string;
  category: string;
  avg_price_per_seat: number;
  typical_discount_pct: number;
  negotiation_tips: string | null;
}

export interface Transaction {
  id: string;
  company_id: string;
  vendor_name: string;
  vendor_category: string;
  amount_usd: number;
  date: string;
  is_saas: boolean;
}

export interface Negotiation {
  id: string;
  vendor_id: string;
  status: 'pending' | 'sent' | 'won' | 'lost';
  email_draft: string | null;
  savings_achieved: number | null;
  created_at: string;
}

export interface Contract {
  id: string;
  vendor_id: string;
  effective_date: string;
  term_months: number;
  created_at: string;
}

export interface ContractClause {
  id: string;
  contract_id: string;
  section: string;
  body: string;
  sort_order: number;
}

export interface OverlapGroup {
  id: string;
  company_id: string;
  name: string;
  description: string;
  overlap_features: string[];
  keep_vendor: string;
  cut_vendors: string[];
  recommendation_reason: string;
  estimated_savings: number;
}

export interface OverlapGroupVendor {
  overlap_group_id: string;
  vendor_id: string;
}
