export const COMPANY_ID = 'mock-company-1';

export const mockCompany = {
  id: COMPANY_ID,
  name: 'Meridian Agency',
  employee_count: 220,
  annual_spend_usd: 2103988,
  created_at: '2025-01-15T00:00:00Z',
};

export const benchmarkData = [
  {
    id: '1',
    vendor_name: 'Salesforce',
    category: 'CRM',
    avg_price_per_seat: 610,
    typical_discount_pct: 20,
    negotiation_tips: 'Mention Pipedrive and HubSpot as alternatives; they often bundle discounts with longer contracts.'
  },
  {
    id: '2',
    vendor_name: 'HubSpot',
    category: 'Marketing',
    avg_price_per_seat: 164,
    typical_discount_pct: 15,
    negotiation_tips: 'Bundle multiple hubs (Sales, Service, Marketing) for better per-hub pricing; emphasize long-term commitment.'
  },
  {
    id: '3',
    vendor_name: 'Slack',
    category: 'Communication',
    avg_price_per_seat: 144,
    typical_discount_pct: 15,
    negotiation_tips: 'Request annual prepay discount; highlight migration costs to competitors.'
  },
  {
    id: '4',
    vendor_name: 'Zoom',
    category: 'Communication',
    avg_price_per_seat: 75,
    typical_discount_pct: 20,
    negotiation_tips: 'Bundle with Zoom Phone for bundle pricing; negotiate multi-year contract for discount.'
  },
  {
    id: '5',
    vendor_name: 'Microsoft 365',
    category: 'Productivity',
    avg_price_per_seat: 210,
    typical_discount_pct: 12,
    negotiation_tips: 'Request Educational Services Agreement (ESA) pricing; bundle with licensing programs.'
  },
  {
    id: '6',
    vendor_name: 'Google Workspace',
    category: 'Productivity',
    avg_price_per_seat: 120,
    typical_discount_pct: 10,
    negotiation_tips: 'Market pricing is relatively stable; focus on bundle with Google Cloud for volume discount.'
  },
  {
    id: '7',
    vendor_name: 'Notion',
    category: 'Productivity',
    avg_price_per_seat: 73,
    typical_discount_pct: 20,
    negotiation_tips: 'Mention Confluence and Monday alternatives; request annual commitment discount.'
  },
  {
    id: '8',
    vendor_name: 'Asana',
    category: 'Project Management',
    avg_price_per_seat: 85,
    typical_discount_pct: 25,
    negotiation_tips: 'Compare with Monday.com and Jira; offer longer contract for significant discount.'
  },
  {
    id: '9',
    vendor_name: 'Monday.com',
    category: 'Project Management',
    avg_price_per_seat: 100,
    typical_discount_pct: 25,
    negotiation_tips: 'Position against Asana; emphasize potential migration to Jira if pricing not competitive.'
  },
  {
    id: '10',
    vendor_name: 'Jira',
    category: 'Engineering',
    avg_price_per_seat: 100,
    typical_discount_pct: 25,
    negotiation_tips: 'Bundle with Confluence and other Atlassian products; negotiate as part of ecosystem.'
  },
  {
    id: '11',
    vendor_name: 'Confluence',
    category: 'Engineering',
    avg_price_per_seat: 85,
    typical_discount_pct: 20,
    negotiation_tips: 'Bundle with Jira and other Atlassian tools; request multi-year discount.'
  },
  {
    id: '12',
    vendor_name: 'GitHub',
    category: 'Engineering',
    avg_price_per_seat: 200,
    typical_discount_pct: 20,
    negotiation_tips: 'Mention GitLab as alternative; highlight GitHub Enterprise volume discounts for 100+ users.'
  },
  {
    id: '13',
    vendor_name: 'Linear',
    category: 'Engineering',
    avg_price_per_seat: 40,
    typical_discount_pct: 0,
    negotiation_tips: 'Newer vendor with fixed pricing; limited room for negotiation.'
  },
  {
    id: '14',
    vendor_name: 'Figma',
    category: 'Design',
    avg_price_per_seat: 123,
    typical_discount_pct: 20,
    negotiation_tips: 'Request annual plan discount (typically 5-10% additional); mention Adobe XD and Sketch alternatives.'
  },
  {
    id: '15',
    vendor_name: 'Canva',
    category: 'Design',
    avg_price_per_seat: 285,
    typical_discount_pct: 0,
    negotiation_tips: 'Consumer-focused pricing model; limited negotiation flexibility; focus on downgrading to lower tier.'
  },
  {
    id: '16',
    vendor_name: 'Airtable',
    category: 'Database',
    avg_price_per_seat: 61,
    typical_discount_pct: 20,
    negotiation_tips: 'Mention Smartsheet as alternative; negotiate base-level pricing with volume discount.'
  },
  {
    id: '17',
    vendor_name: 'Webflow',
    category: 'Website Builder',
    avg_price_per_seat: 55,
    typical_discount_pct: 15,
    negotiation_tips: 'Mention Wix and Squarespace as alternatives; request annual plan discount.'
  },
  {
    id: '18',
    vendor_name: 'Intercom',
    category: 'Support',
    avg_price_per_seat: 180,
    typical_discount_pct: 25,
    negotiation_tips: 'Compare with Zendesk and Freshdesk; significant discount possible with multi-year commitment.'
  },
  {
    id: '19',
    vendor_name: 'Zendesk',
    category: 'Support',
    avg_price_per_seat: 191,
    typical_discount_pct: 20,
    negotiation_tips: 'Market leader; offer to extend contract term for 15-20% discount; bundle with other Zendesk products.'
  },
  {
    id: '20',
    vendor_name: 'Freshdesk',
    category: 'Support',
    avg_price_per_seat: 152,
    typical_discount_pct: 25,
    negotiation_tips: 'Aggressive on pricing; great alternative positioning for Zendesk/Intercom negotiations.'
  },
  {
    id: '21',
    vendor_name: 'Stripe',
    category: 'Payments',
    avg_price_per_seat: 0,
    typical_discount_pct: 0,
    negotiation_tips: 'Usage-based pricing (2.9% + 30¢ per transaction); negotiate volume-based fee caps.'
  },
  {
    id: '22',
    vendor_name: 'Brex',
    category: 'Finance',
    avg_price_per_seat: 0,
    typical_discount_pct: 0,
    negotiation_tips: 'Spend-based rewards model; request higher cash back rates for increased volume.'
  },
  {
    id: '23',
    vendor_name: 'Ramp',
    category: 'Finance',
    avg_price_per_seat: 0,
    typical_discount_pct: 0,
    negotiation_tips: 'Revenue-share model; negotiate higher rebate percentage for higher spend.'
  },
  {
    id: '24',
    vendor_name: 'Expensify',
    category: 'Finance',
    avg_price_per_seat: 8,
    typical_discount_pct: 20,
    negotiation_tips: 'Request per-user reduction for 200+ users; compare with Concur alternatives.'
  },
  {
    id: '25',
    vendor_name: 'Gusto',
    category: 'HR',
    avg_price_per_seat: 180,
    typical_discount_pct: 20,
    negotiation_tips: 'Bundle payroll + benefits + HR for volume discount; emphasize multi-year commitment.'
  },
  {
    id: '26',
    vendor_name: 'Rippling',
    category: 'HR',
    avg_price_per_seat: 210,
    typical_discount_pct: 20,
    negotiation_tips: 'Growing vendor; willing to negotiate for enterprises; bundle all modules for discount.'
  },
  {
    id: '27',
    vendor_name: 'Lattice',
    category: 'HR',
    avg_price_per_seat: 100,
    typical_discount_pct: 20,
    negotiation_tips: 'Request annual billing discount; mention Workday, BambooHR as alternatives.'
  },
  {
    id: '28',
    vendor_name: 'Workday',
    category: 'HR',
    avg_price_per_seat: 200,
    typical_discount_pct: 15,
    negotiation_tips: 'Enterprise standard pricing; negotiate module bundling and annual prepayment discount.'
  },
  {
    id: '29',
    vendor_name: 'BambooHR',
    category: 'HR',
    avg_price_per_seat: 100,
    typical_discount_pct: 15,
    negotiation_tips: 'Mid-market favorite; negotiate per-employee rates; bundle integrations.'
  },
  {
    id: '30',
    vendor_name: 'Greenhouse',
    category: 'Recruiting',
    avg_price_per_seat: 131,
    typical_discount_pct: 20,
    negotiation_tips: 'Bundle Lever and Greenhouse for better rates; commit to multi-year for discount.'
  },
  {
    id: '31',
    vendor_name: 'Lever',
    category: 'Recruiting',
    avg_price_per_seat: 160,
    typical_discount_pct: 20,
    negotiation_tips: 'Mention Greenhouse as alternative; request annual commitment discount.'
  },
  {
    id: '32',
    vendor_name: 'DocuSign',
    category: 'Legal',
    avg_price_per_seat: 130,
    typical_discount_pct: 20,
    negotiation_tips: 'Compare with PandaDoc; enterprise agreements offer 15-25% discount for commitments.'
  },
  {
    id: '33',
    vendor_name: 'PandaDoc',
    category: 'Legal',
    avg_price_per_seat: 98,
    typical_discount_pct: 20,
    negotiation_tips: 'Growing alternative to DocuSign; aggressive on pricing for switching from competitors.'
  },
  {
    id: '34',
    vendor_name: 'Loom',
    category: 'Communication',
    avg_price_per_seat: 65,
    typical_discount_pct: 20,
    negotiation_tips: 'Request annual plan discount; mention Vidyard as alternative for enterprise.'
  },
  {
    id: '35',
    vendor_name: 'Calendly',
    category: 'Scheduling',
    avg_price_per_seat: 54,
    typical_discount_pct: 15,
    negotiation_tips: 'Relatively fixed pricing; request annual commitment discount (5-10%).'
  },
  {
    id: '36',
    vendor_name: 'Typeform',
    category: 'Forms',
    avg_price_per_seat: 52,
    typical_discount_pct: 20,
    negotiation_tips: 'Compare with SurveyMonkey; negotiate per-form pricing for high volume.'
  },
  {
    id: '37',
    vendor_name: 'SurveyMonkey',
    category: 'Forms',
    avg_price_per_seat: 45,
    typical_discount_pct: 20,
    negotiation_tips: 'Request team plan discount; bundle with Audience Insights for pricing break.'
  },
  {
    id: '38',
    vendor_name: 'Zapier',
    category: 'Automation',
    avg_price_per_seat: 109,
    typical_discount_pct: 15,
    negotiation_tips: 'Usage-based; request discount on premium tasks per month; mention Make (Integromat) alternative.'
  },
  {
    id: '39',
    vendor_name: 'Make',
    category: 'Automation',
    avg_price_per_seat: 87,
    typical_discount_pct: 20,
    negotiation_tips: 'Aggressive pricing vs Zapier; position as alternative; request annual discount.'
  },
  {
    id: '40',
    vendor_name: 'Segment',
    category: 'Analytics',
    avg_price_per_seat: 164,
    typical_discount_pct: 25,
    negotiation_tips: 'Usage-based model; negotiate based on planned data volume; mention mParticle alternative.'
  },
  {
    id: '41',
    vendor_name: 'Mixpanel',
    category: 'Analytics',
    avg_price_per_seat: 109,
    typical_discount_pct: 20,
    negotiation_tips: 'Request committed data volume discount; mention Amplitude as alternative.'
  },
  {
    id: '42',
    vendor_name: 'Amplitude',
    category: 'Analytics',
    avg_price_per_seat: 87,
    typical_discount_pct: 25,
    negotiation_tips: 'Growing alternative; aggressive for switching from Mixpanel/similar tools.'
  },
  {
    id: '43',
    vendor_name: 'Datadog',
    category: 'Monitoring',
    avg_price_per_seat: 405,
    typical_discount_pct: 25,
    negotiation_tips: 'High contract value; significant room for negotiation; request annual prepayment discount.'
  },
  {
    id: '44',
    vendor_name: 'PagerDuty',
    category: 'Monitoring',
    avg_price_per_seat: 84,
    typical_discount_pct: 20,
    negotiation_tips: 'Request per-user discount for 50+ users; mention Opsgenie as alternative.'
  },
  {
    id: '45',
    vendor_name: 'Cloudflare',
    category: 'Security',
    avg_price_per_seat: 120,
    typical_discount_pct: 0,
    negotiation_tips: 'Enterprise plan has fixed pricing; limited room to negotiate beyond bundling all products.'
  },
  {
    id: '46',
    vendor_name: 'AWS',
    category: 'Cloud',
    avg_price_per_seat: 0,
    typical_discount_pct: 20,
    negotiation_tips: 'Usage-based; negotiate Reserved Instance discounts (up to 70% off on-demand).'
  },
  {
    id: '47',
    vendor_name: 'GCP',
    category: 'Cloud',
    avg_price_per_seat: 0,
    typical_discount_pct: 20,
    negotiation_tips: 'Usage-based; request commitment discounts on compute and storage.'
  },
  {
    id: '48',
    vendor_name: 'Azure',
    category: 'Cloud',
    avg_price_per_seat: 0,
    typical_discount_pct: 20,
    negotiation_tips: 'Usage-based; negotiate Enterprise Agreement pricing; bundle with Microsoft 365.'
  },
  {
    id: '49',
    vendor_name: 'Snowflake',
    category: 'Data',
    avg_price_per_seat: 709,
    typical_discount_pct: 20,
    negotiation_tips: 'High spend = room for negotiation; request commitment discounts on credits.'
  },
  {
    id: '50',
    vendor_name: 'Databricks',
    category: 'Data',
    avg_price_per_seat: 200,
    typical_discount_pct: 20,
    negotiation_tips: 'Usage-based pricing; negotiate DBU pricing; mention Spark alternatives.'
  }
];

export const mockVendors = [
  {
    id: 'vendor-1',
    company_id: COMPANY_ID,
    vendor_name: 'Salesforce',
    category: 'CRM',
    annual_spend: 187200,
    benchmark_price: 134000,
    potential_savings: 53200,
    renewal_date: '2026-04-15',
    contract_uploaded: true,
  },
  {
    id: 'vendor-2',
    company_id: COMPANY_ID,
    vendor_name: 'HubSpot',
    category: 'Marketing',
    annual_spend: 48000,
    benchmark_price: 36000,
    potential_savings: 12000,
    renewal_date: '2026-08-20',
    contract_uploaded: false,
  },
  {
    id: 'vendor-3',
    company_id: COMPANY_ID,
    vendor_name: 'Slack',
    category: 'Communication',
    annual_spend: 38720,
    benchmark_price: 31680,
    potential_savings: 7040,
    renewal_date: '2026-12-10',
    contract_uploaded: true,
  },
  {
    id: 'vendor-4',
    company_id: COMPANY_ID,
    vendor_name: 'Zoom',
    category: 'Communication',
    annual_spend: 22000,
    benchmark_price: 16500,
    potential_savings: 5500,
    renewal_date: '2026-06-15',
    contract_uploaded: false,
  },
  {
    id: 'vendor-5',
    company_id: COMPANY_ID,
    vendor_name: 'Microsoft 365',
    category: 'Productivity',
    annual_spend: 52800,
    benchmark_price: 46200,
    potential_savings: 6600,
    renewal_date: '2026-11-01',
    contract_uploaded: true,
  },
  {
    id: 'vendor-6',
    company_id: COMPANY_ID,
    vendor_name: 'Google Workspace',
    category: 'Productivity',
    annual_spend: 26400,
    benchmark_price: 26400,
    potential_savings: 0,
    renewal_date: '2026-09-30',
    contract_uploaded: true,
  },
  {
    id: 'vendor-7',
    company_id: COMPANY_ID,
    vendor_name: 'Notion',
    category: 'Productivity',
    annual_spend: 19800,
    benchmark_price: 16000,
    potential_savings: 3800,
    renewal_date: '2026-10-15',
    contract_uploaded: false,
  },
  {
    id: 'vendor-8',
    company_id: COMPANY_ID,
    vendor_name: 'Asana',
    category: 'Project Management',
    annual_spend: 24200,
    benchmark_price: 18700,
    potential_savings: 5500,
    renewal_date: '2026-07-22',
    contract_uploaded: true,
  },
  {
    id: 'vendor-9',
    company_id: COMPANY_ID,
    vendor_name: 'Jira',
    category: 'Engineering',
    annual_spend: 28160,
    benchmark_price: 22000,
    potential_savings: 6160,
    renewal_date: '2027-01-10',
    contract_uploaded: true,
  },
  {
    id: 'vendor-10',
    company_id: COMPANY_ID,
    vendor_name: 'GitHub',
    category: 'Engineering',
    annual_spend: 44000,
    benchmark_price: 38500,
    potential_savings: 5500,
    renewal_date: '2026-05-30',
    contract_uploaded: true,
  },
  {
    id: 'vendor-11',
    company_id: COMPANY_ID,
    vendor_name: 'Linear',
    category: 'Engineering',
    annual_spend: 8800,
    benchmark_price: 8800,
    potential_savings: 0,
    renewal_date: '2026-12-31',
    contract_uploaded: false,
  },
  {
    id: 'vendor-12',
    company_id: COMPANY_ID,
    vendor_name: 'Figma',
    category: 'Design',
    annual_spend: 34200,
    benchmark_price: 27000,
    potential_savings: 7200,
    renewal_date: '2026-11-15',
    contract_uploaded: true,
  },
  {
    id: 'vendor-13',
    company_id: COMPANY_ID,
    vendor_name: 'Canva',
    category: 'Design',
    annual_spend: 9900,
    benchmark_price: 9900,
    potential_savings: 0,
    renewal_date: '2026-08-05',
    contract_uploaded: false,
  },
  {
    id: 'vendor-14',
    company_id: COMPANY_ID,
    vendor_name: 'Airtable',
    category: 'Database',
    annual_spend: 18000,
    benchmark_price: 13500,
    potential_savings: 4500,
    renewal_date: '2026-09-12',
    contract_uploaded: true,
  },
  {
    id: 'vendor-15',
    company_id: COMPANY_ID,
    vendor_name: 'Intercom',
    category: 'Support',
    annual_spend: 42000,
    benchmark_price: 31500,
    potential_savings: 10500,
    renewal_date: '2027-02-28',
    contract_uploaded: true,
  },
  {
    id: 'vendor-16',
    company_id: COMPANY_ID,
    vendor_name: 'Zendesk',
    category: 'Support',
    annual_spend: 56000,
    benchmark_price: 42000,
    potential_savings: 14000,
    renewal_date: '2026-04-28',
    contract_uploaded: true,
  },
  {
    id: 'vendor-17',
    company_id: COMPANY_ID,
    vendor_name: 'Stripe',
    category: 'Payments',
    annual_spend: 8400,
    benchmark_price: 8400,
    potential_savings: 0,
    renewal_date: null,
    contract_uploaded: false,
  },
  {
    id: 'vendor-18',
    company_id: COMPANY_ID,
    vendor_name: 'Brex',
    category: 'Finance',
    annual_spend: 7200,
    benchmark_price: 7200,
    potential_savings: 0,
    renewal_date: null,
    contract_uploaded: false,
  },
  {
    id: 'vendor-19',
    company_id: COMPANY_ID,
    vendor_name: 'Gusto',
    category: 'HR',
    annual_spend: 39600,
    benchmark_price: 30800,
    potential_savings: 8800,
    renewal_date: '2026-10-10',
    contract_uploaded: true,
  },
  {
    id: 'vendor-20',
    company_id: COMPANY_ID,
    vendor_name: 'Rippling',
    category: 'HR',
    annual_spend: 46200,
    benchmark_price: 35200,
    potential_savings: 11000,
    renewal_date: '2026-05-12',
    contract_uploaded: true,
  },
  {
    id: 'vendor-21',
    company_id: COMPANY_ID,
    vendor_name: 'Lattice',
    category: 'HR',
    annual_spend: 22000,
    benchmark_price: 17600,
    potential_savings: 4400,
    renewal_date: '2027-03-15',
    contract_uploaded: true,
  },
  {
    id: 'vendor-22',
    company_id: COMPANY_ID,
    vendor_name: 'Greenhouse',
    category: 'Recruiting',
    annual_spend: 28800,
    benchmark_price: 21600,
    potential_savings: 7200,
    renewal_date: '2026-11-20',
    contract_uploaded: true,
  },
  {
    id: 'vendor-23',
    company_id: COMPANY_ID,
    vendor_name: 'DocuSign',
    category: 'Legal',
    annual_spend: 19800,
    benchmark_price: 14400,
    potential_savings: 5400,
    renewal_date: '2027-01-05',
    contract_uploaded: true,
  },
  {
    id: 'vendor-24',
    company_id: COMPANY_ID,
    vendor_name: 'PandaDoc',
    category: 'Legal',
    annual_spend: 12600,
    benchmark_price: 10800,
    potential_savings: 1800,
    renewal_date: '2026-12-25',
    contract_uploaded: false,
  },
  {
    id: 'vendor-25',
    company_id: COMPANY_ID,
    vendor_name: 'Loom',
    category: 'Communication',
    annual_spend: 14400,
    benchmark_price: 12000,
    potential_savings: 2400,
    renewal_date: '2026-09-30',
    contract_uploaded: false,
  },
  {
    id: 'vendor-26',
    company_id: COMPANY_ID,
    vendor_name: 'Calendly',
    category: 'Scheduling',
    annual_spend: 11880,
    benchmark_price: 9900,
    potential_savings: 1980,
    renewal_date: '2026-08-15',
    contract_uploaded: true,
  },
  {
    id: 'vendor-27',
    company_id: COMPANY_ID,
    vendor_name: 'Zapier',
    category: 'Automation',
    annual_spend: 23988,
    benchmark_price: 19188,
    potential_savings: 4800,
    renewal_date: '2026-06-30',
    contract_uploaded: true,
  },
  {
    id: 'vendor-28',
    company_id: COMPANY_ID,
    vendor_name: 'Segment',
    category: 'Analytics',
    annual_spend: 36000,
    benchmark_price: 28800,
    potential_savings: 7200,
    renewal_date: '2026-10-22',
    contract_uploaded: true,
  },
  {
    id: 'vendor-29',
    company_id: COMPANY_ID,
    vendor_name: 'Mixpanel',
    category: 'Analytics',
    annual_spend: 24000,
    benchmark_price: 19200,
    potential_savings: 4800,
    renewal_date: '2027-02-10',
    contract_uploaded: true,
  },
  {
    id: 'vendor-30',
    company_id: COMPANY_ID,
    vendor_name: 'Datadog',
    category: 'Monitoring',
    annual_spend: 89400,
    benchmark_price: 67200,
    potential_savings: 22200,
    renewal_date: '2026-05-05',
    contract_uploaded: true,
  },
  {
    id: 'vendor-31',
    company_id: COMPANY_ID,
    vendor_name: 'PagerDuty',
    category: 'Monitoring',
    annual_spend: 18480,
    benchmark_price: 15400,
    potential_savings: 3080,
    renewal_date: '2027-04-01',
    contract_uploaded: true,
  },
  {
    id: 'vendor-32',
    company_id: COMPANY_ID,
    vendor_name: 'Cloudflare',
    category: 'Security',
    annual_spend: 12000,
    benchmark_price: 12000,
    potential_savings: 0,
    renewal_date: '2026-07-15',
    contract_uploaded: true,
  },
  {
    id: 'vendor-33',
    company_id: COMPANY_ID,
    vendor_name: 'Snowflake',
    category: 'Data',
    annual_spend: 156000,
    benchmark_price: 112000,
    potential_savings: 44000,
    renewal_date: '2026-05-20',
    contract_uploaded: true,
  },
  {
    id: 'vendor-34',
    company_id: COMPANY_ID,
    vendor_name: 'Typeform',
    category: 'Forms',
    annual_spend: 7188,
    benchmark_price: 5988,
    potential_savings: 1200,
    renewal_date: '2026-11-30',
    contract_uploaded: false,
  },
  {
    id: 'vendor-35',
    company_id: COMPANY_ID,
    vendor_name: 'Webflow',
    category: 'Website Builder',
    annual_spend: 9600,
    benchmark_price: 7200,
    potential_savings: 2400,
    renewal_date: '2027-03-25',
    contract_uploaded: false,
  }
];

export const mockNegotiations = [
  {
    id: 'neg-1',
    vendor_id: 'vendor-1',
    status: 'sent',
    email_draft: 'Sample email draft for Salesforce negotiation...',
    savings_achieved: null,
    created_at: '2026-03-15T10:30:00Z',
  },
  {
    id: 'neg-2',
    vendor_id: 'vendor-16',
    status: 'won',
    email_draft: 'Sample email draft for Zendesk negotiation...',
    savings_achieved: 14000,
    created_at: '2026-01-20T14:45:00Z',
  },
  {
    id: 'neg-3',
    vendor_id: 'vendor-15',
    status: 'pending',
    email_draft: null,
    savings_achieved: null,
    created_at: '2026-02-10T09:15:00Z',
  },
];

// Generate 18 months of transaction data
export const generateMockTransactions = () => {
  const transactions: Array<{
    id: string;
    company_id: string;
    vendor_name: string;
    vendor_category: string;
    amount_usd: number;
    date: string;
    is_saas: boolean;
  }> = [];
  const startDate = new Date('2024-01-01');
  let transactionId = 1;

  for (let month = 0; month < 18; month++) {
    const monthDate = new Date(startDate);
    monthDate.setMonth(monthDate.getMonth() + month);

    mockVendors.forEach((vendor) => {
      const monthlyAmount = vendor.annual_spend / 12;
      const variation = monthlyAmount * 0.05; // Add 5% variation
      const amount = monthlyAmount + (Math.random() - 0.5) * variation * 2;

      transactions.push({
        id: `trans-${transactionId++}`,
        company_id: COMPANY_ID,
        vendor_name: vendor.vendor_name,
        vendor_category: vendor.category,
        amount_usd: Math.round(amount * 100) / 100,
        date: monthDate.toISOString().split('T')[0],
        is_saas: true,
      });
    });
  }

  return transactions;
};

export const mockTransactions = generateMockTransactions();

// Mock contract clauses for vendors with contracts on file
export type ContractClause = {
  section: string;
  text: string;
};

export type MockContract = {
  vendor_id: string;
  effective_date: string;
  term_months: number;
  clauses: ContractClause[];
};

export const mockContracts: MockContract[] = [
  {
    vendor_id: 'vendor-1',
    effective_date: '2025-04-15',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'This Agreement shall automatically renew for successive twelve (12) month periods unless either party provides written notice of non-renewal at least sixty (60) calendar days prior to the end of the then-current term. Failure to provide timely notice shall constitute acceptance of renewal at the then-current pricing.' },
      { section: 'Pricing', text: 'Subscription fees for each renewal term shall be subject to an annual increase of seven percent (7%) over the prior term\'s fees, unless otherwise agreed in writing by both parties. The Customer acknowledges that pricing adjustments reflect market conditions and service enhancements.' },
      { section: 'Seat Commitment', text: 'Customer commits to a minimum of two hundred twenty (220) seats. Seats may be added at any time at the then-current per-seat rate. Seat reductions below the committed minimum are not permitted during the term. Unused seats are non-refundable and non-transferable.' },
      { section: 'Data & Termination', text: 'Upon termination, Customer data shall be available for export for thirty (30) days. After this period, all Customer data will be permanently deleted. Data exports exceeding 50GB are subject to a processing fee of $0.15 per GB.' },
      { section: 'Early Termination', text: 'Customer may terminate this Agreement prior to the end of the current term by paying an early termination fee equal to seventy-five percent (75%) of the remaining balance for the then-current term.' },
      { section: 'Governing Law', text: 'This Agreement shall be governed by the laws of the State of California. Any disputes arising hereunder shall be resolved exclusively through binding arbitration administered by JAMS in San Francisco, California.' },
    ],
  },
  {
    vendor_id: 'vendor-33',
    effective_date: '2025-05-20',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'This Agreement shall automatically renew for successive twelve (12) month periods unless written notice of non-renewal is delivered at least ninety (90) calendar days before the end of the current term.' },
      { section: 'Credit Commitment', text: 'Customer commits to purchasing a minimum of $156,000 in annual Snowflake credits. Unused credits expire at the end of the term and do not roll over. Credits consumed beyond the committed amount shall be invoiced at two hundred percent (200%) of the standard per-credit rate.' },
      { section: 'Pricing Adjustments', text: 'Snowflake reserves the right to adjust credit pricing at renewal by up to ten percent (10%) based on market conditions, with thirty (30) days advance written notice.' },
      { section: 'Data Storage', text: 'Data storage is billed separately from compute credits at the then-current rate. Storage fees are not included in the credit commitment and are invoiced monthly in arrears. Time Travel and Fail-safe storage incur additional charges.' },
      { section: 'Early Termination', text: 'Early termination requires payment of one hundred percent (100%) of remaining committed credits for the current term. No partial refunds will be issued for unused credits upon termination.' },
    ],
  },
  {
    vendor_id: 'vendor-30',
    effective_date: '2025-05-05',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'The subscription term shall renew automatically for additional twelve (12) month periods. Non-renewal notice must be provided no fewer than sixty (60) days before term expiration.' },
      { section: 'Host-Based Pricing', text: 'Customer is billed based on the number of monitored hosts. The committed host count is two hundred twenty (220). Additional hosts discovered and monitored automatically shall be billed at the on-demand rate of one hundred fifty percent (150%) of the committed per-host rate.' },
      { section: 'Annual Escalation', text: 'Pricing shall increase by five percent (5%) upon each renewal term. Customer may negotiate alternative pricing no later than ninety (90) days before renewal.' },
      { section: 'Log Ingestion', text: 'Log ingestion beyond the included 10GB/day allocation is billed at $0.10 per ingested GB per day. Custom metrics exceeding 100 metrics per host are billed at $0.05 per metric per host per month.' },
      { section: 'Data Retention', text: 'Default metric retention is fifteen (15) months. Extended retention is available at additional cost. Upon termination, historical data is retained for thirty (30) days before permanent deletion.' },
    ],
  },
  {
    vendor_id: 'vendor-16',
    effective_date: '2025-04-28',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'This Agreement auto-renews for twelve (12) month terms. Written non-renewal notice must be submitted at least forty-five (45) days before the renewal date. Notice submitted via email is not considered valid; notice must be submitted through the Zendesk Subscription Portal.' },
      { section: 'Pricing', text: 'Per-agent fees are locked for the initial term. Upon renewal, per-agent pricing shall increase by the greater of (a) four percent (4%) or (b) the change in the Consumer Price Index (CPI) for the prior twelve months.' },
      { section: 'Agent Commitment', text: 'Customer commits to a minimum of fifty (50) agent seats. Agent count may not be reduced below the committed minimum during the current term. Light agents are not counted toward the minimum but are limited to one hundred (100) total.' },
      { section: 'Early Termination', text: 'Termination prior to term expiration requires payment of the full remaining contract value for the current term. No partial refunds or credits shall be applied.' },
      { section: 'Support Add-ons', text: 'Premium Support ($5,000/month) is required for access to 24/7 phone support and a dedicated account manager. Premium Support auto-renews independently of the main subscription.' },
    ],
  },
  {
    vendor_id: 'vendor-5',
    effective_date: '2025-11-01',
    term_months: 36,
    clauses: [
      { section: 'Term & Renewal', text: 'This Enterprise Agreement has a term of thirty-six (36) months and shall renew for successive twelve (12) month periods unless either party provides sixty (60) days written notice of non-renewal.' },
      { section: 'Pricing', text: 'Per-user pricing is fixed for the initial thirty-six (36) month term. Renewal pricing will reflect Microsoft\'s then-current published enterprise rates, which may differ from the initial term rates.' },
      { section: 'License Compliance', text: 'Customer agrees to permit Microsoft to audit license usage upon thirty (30) days written notice, no more than once per year. Non-compliant usage discovered during audit shall be invoiced retroactively at standard (non-discounted) rates plus a fifteen percent (15%) administrative fee.' },
      { section: 'Data Portability', text: 'Upon termination, Customer may export data through standard Microsoft tools at no additional charge for ninety (90) days. Extended data access is available at Microsoft\'s then-current storage rates.' },
    ],
  },
  {
    vendor_id: 'vendor-20',
    effective_date: '2025-05-12',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'This Agreement auto-renews for successive twelve (12) month terms. Non-renewal notice must be delivered in writing no fewer than thirty (30) calendar days before term expiration.' },
      { section: 'Module Pricing', text: 'Customer subscribes to the following modules: HR Cloud, Payroll, Benefits Administration, and IT Management. Each module is priced separately and cannot be removed mid-term. Module pricing increases by six percent (6%) at each renewal.' },
      { section: 'Employee Count', text: 'Billing is based on active employee headcount, assessed monthly. Reductions in headcount do not reduce the monthly minimum, which is set at two hundred (200) employees for the term.' },
      { section: 'Data Export', text: 'Upon termination, Customer may request a data export in CSV format. Export requests must be submitted within fifteen (15) days of termination. Exports of payroll history and tax records incur a processing fee of $2,500. Exports not requested within the 15-day window are permanently deleted.' },
      { section: 'Implementation', text: 'Implementation services are billed separately at $15,000 and are non-refundable regardless of termination. Any customization work performed is the intellectual property of Rippling.' },
    ],
  },
  {
    vendor_id: 'vendor-10',
    effective_date: '2025-05-30',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'This Enterprise Agreement shall automatically renew for twelve (12) month terms unless either party provides written notice of non-renewal at least thirty (30) days before the end of the current term.' },
      { section: 'Seat Commitment', text: 'Customer commits to two hundred twenty (220) GitHub Enterprise seats. Additional seats may be provisioned at any time and are billed pro-rata for the remainder of the term. Seat reductions take effect at the next renewal period only.' },
      { section: 'Pricing', text: 'Per-seat pricing is fixed for the current term. Renewal pricing may increase by up to eight percent (8%) annually. GitHub reserves the right to modify pricing for add-on services (Copilot, Advanced Security, Actions minutes) with sixty (60) days notice.' },
      { section: 'Actions & Storage', text: 'GitHub Actions includes 50,000 minutes/month and 50GB storage. Overage charges: Actions at $0.008/minute, Storage at $0.25/GB/month. Overages are invoiced monthly and not subject to the annual commitment discount.' },
      { section: 'Data & IP', text: 'All code repositories remain Customer\'s intellectual property. Upon termination, Customer has ninety (90) days to clone all repositories. After this period, private repositories are archived and accessible for an additional $500/month.' },
    ],
  },
  {
    vendor_id: 'vendor-15',
    effective_date: '2026-02-28',
    term_months: 12,
    clauses: [
      { section: 'Term & Renewal', text: 'This Agreement shall auto-renew for twelve (12) month terms. Customer must provide non-renewal notice no later than sixty (60) days before term expiration. Notice must be submitted through the Intercom billing portal; email or verbal notice is not accepted.' },
      { section: 'Pricing', text: 'Per-seat pricing shall increase by eight percent (8%) upon each renewal. The "Resolution" add-on is billed separately based on resolved conversations at $0.99 per resolution, invoiced monthly in arrears with no volume cap.' },
      { section: 'Seat & Contact Limits', text: 'Customer commits to a minimum of twenty (20) agent seats. Monthly Active People (contacts) are limited to 25,000. Overages are billed at $0.025 per additional contact per month.' },
      { section: 'Dispute Resolution', text: 'All disputes arising under this Agreement shall be resolved exclusively through binding arbitration under the rules of the American Arbitration Association in San Francisco, California. The prevailing party shall be entitled to recover reasonable attorneys\' fees.' },
      { section: 'Feature Deprecation', text: 'Intercom reserves the right to deprecate features, APIs, or integrations with ninety (90) days notice. Deprecated features may be replaced with functionally equivalent alternatives at Intercom\'s sole discretion.' },
    ],
  },
];

// Feature overlap groups — tools with redundant functionality
export type OverlapGroup = {
  id: string;
  name: string;
  description: string;
  vendor_ids: string[];
  overlap_features: string[];
  recommendation: {
    keep: string;
    cut: string[];
    reason: string;
  };
  estimated_savings: number;
};

export const mockOverlapGroups: OverlapGroup[] = [
  {
    id: 'overlap-1',
    name: 'Productivity Suite Overlap',
    description: 'Three separate productivity suites with overlapping docs, sheets, and collaboration features.',
    vendor_ids: ['vendor-5', 'vendor-6', 'vendor-7'],
    overlap_features: ['Document editing', 'Spreadsheets', 'Real-time collaboration', 'Cloud storage', 'Team wikis'],
    recommendation: {
      keep: 'Microsoft 365',
      cut: ['Google Workspace', 'Notion'],
      reason: 'Microsoft 365 covers docs, sheets, storage, and Teams. Consolidating eliminates $46,200/yr in redundant licensing while maintaining full feature coverage for 220 employees.',
    },
    estimated_savings: 46200,
  },
  {
    id: 'overlap-2',
    name: 'Support Platform Overlap',
    description: 'Running two full-featured support platforms simultaneously with duplicate ticketing and chat.',
    vendor_ids: ['vendor-15', 'vendor-16'],
    overlap_features: ['Help desk ticketing', 'Live chat', 'Knowledge base', 'Customer portal', 'Reporting & analytics'],
    recommendation: {
      keep: 'Zendesk',
      cut: ['Intercom'],
      reason: 'Zendesk is the primary ticketing system. Intercom\'s chat features overlap significantly. Migrating chat to Zendesk messaging saves $42,000/yr.',
    },
    estimated_savings: 42000,
  },
  {
    id: 'overlap-3',
    name: 'HR & Payroll Overlap',
    description: 'Two HR platforms both handling payroll, benefits, and employee management for the same headcount.',
    vendor_ids: ['vendor-19', 'vendor-20'],
    overlap_features: ['Payroll processing', 'Benefits administration', 'Employee onboarding', 'Time tracking', 'Compliance'],
    recommendation: {
      keep: 'Rippling',
      cut: ['Gusto'],
      reason: 'Rippling covers HR, payroll, benefits, and IT management in one platform. Consolidating from Gusto saves $39,600/yr with broader functionality.',
    },
    estimated_savings: 39600,
  },
  {
    id: 'overlap-4',
    name: 'Communication Tool Sprawl',
    description: 'Three tools with overlapping messaging, video, and async communication features.',
    vendor_ids: ['vendor-3', 'vendor-4', 'vendor-25'],
    overlap_features: ['Video calls', 'Screen sharing', 'Instant messaging', 'Async video messages', 'Channels/groups'],
    recommendation: {
      keep: 'Slack',
      cut: ['Loom'],
      reason: 'Slack covers messaging and has native huddles/clips. Zoom is needed for external meetings. Loom\'s async video overlaps with Slack clips — cutting it saves $14,400/yr.',
    },
    estimated_savings: 14400,
  },
  {
    id: 'overlap-5',
    name: 'Analytics Overlap',
    description: 'Two analytics platforms tracking similar user events and product metrics.',
    vendor_ids: ['vendor-28', 'vendor-29'],
    overlap_features: ['Event tracking', 'Funnel analysis', 'User segmentation', 'Retention analysis', 'A/B test reporting'],
    recommendation: {
      keep: 'Segment',
      cut: ['Mixpanel'],
      reason: 'Segment handles data collection and can pipe to any downstream tool. Consolidating product analytics into Segment\'s built-in reporting saves $24,000/yr.',
    },
    estimated_savings: 24000,
  },
  {
    id: 'overlap-6',
    name: 'E-Signature Overlap',
    description: 'Two document signing platforms serving the same legal and sales workflows.',
    vendor_ids: ['vendor-23', 'vendor-24'],
    overlap_features: ['Electronic signatures', 'Document templates', 'Audit trails', 'Workflow automation', 'CRM integrations'],
    recommendation: {
      keep: 'DocuSign',
      cut: ['PandaDoc'],
      reason: 'DocuSign is the industry standard with deeper integrations. Consolidating saves $12,600/yr while maintaining compliance and audit capabilities.',
    },
    estimated_savings: 12600,
  },
];
