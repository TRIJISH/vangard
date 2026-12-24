export interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  raw: string;
}

export interface CreatorProfile {
  id: string;
  name: string;
  niche: 'Tech & Design' | 'Lifestyle & Travel' | 'Gaming & Culture';
  followersLabel: string;
  platforms: string;
  location: string;
  summary: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
  engagementRate: string;
  avgCampaignViews: string;
  partners: string[];
  specialties: string[];
}

export type InquiryRole = '' | 'brand' | 'creator';

export interface InquiryFormValues {
  name: string;
  email: string;
  role: InquiryRole;
  message: string;
}

export interface InquiryFieldErrors {
  name?: string;
  email?: string;
  role?: string;
  message?: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: InquiryFieldErrors;
}

export function parseMetricValue(raw: string): ParsedMetric | null {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const numStr = match[2];
  const decimalIndex = numStr.indexOf('.');
  const decimals = decimalIndex === -1 ? 0 : numStr.length - decimalIndex - 1;

  return {
    prefix: match[1],
    target: parseFloat(numStr),
    suffix: match[3],
    decimals,
    raw: trimmed,
  };
}

export function formatMetricAtProgress(parsed: ParsedMetric, progress: number): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) {
    return parsed.raw;
  }
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = eased * parsed.target;
  const formatted =
    parsed.decimals > 0 ? current.toFixed(parsed.decimals) : String(Math.floor(current));
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

export function filterCreatorsByNiche(
  creators: CreatorProfile[],
  niche: string
): CreatorProfile[] {
  if (!niche || niche === 'All') {
    return creators;
  }
  return creators.filter((creator) => creator.niche === niche);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(values: InquiryFormValues): InquiryValidationResult {
  const errors: InquiryFieldErrors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = 'Please enter your full name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your work email.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (values.role !== 'brand' && values.role !== 'creator') {
    errors.role = 'Please select whether you are a brand or a creator.';
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = 'Please share a brief overview of your goals or campaign.';
  } else if (message.length < 15) {
    errors.message = 'Please add at least 15 characters so our team can prepare properly.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getRoleDisplayLabel(role: InquiryRole): string {
  if (role === 'brand') return 'Brand / Advertiser';
  if (role === 'creator') return 'Content Creator';
  return 'Inquiry';
}
