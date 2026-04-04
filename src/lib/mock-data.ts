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
