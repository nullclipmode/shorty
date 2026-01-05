export type Plan = "free" | "pro";

export type SubscriptionStatus = "active" | "canceled" | "past_due" | "trialing";

export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  plan: Plan;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Link {
  id: string;
  user_id: string;
  short_code: string;
  destination_url: string;
  title: string | null;
  description: string | null;
  og_image: string | null;
  custom_back_half: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  clicks: number;
  created_at: string;
  updated_at: string;
}

export interface Click {
  id: string;
  link_id: string;
  clicked_at: string;
  referrer: string | null;
  user_agent: string | null;
  ip_country: string | null;
  ip_city: string | null;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_subscription_id: string;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  created_at: string;
}

export interface OGData {
  title: string | null;
  description: string | null;
  image: string | null;
  siteName: string | null;
  url: string | null;
}

export interface CreateLinkInput {
  destination_url: string;
  custom_back_half?: string;
  title?: string;
}

export interface UpdateLinkInput {
  title?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export const FREE_LINK_LIMIT = 10;
export const RATE_LIMIT_LINKS_PER_MINUTE = 10;
export const RATE_LIMIT_REDIRECTS_PER_MINUTE = 100;
