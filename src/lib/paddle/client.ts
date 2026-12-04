'use client';

export interface PaidPlanConfig {
  id: 'starter' | 'pro';
  priceId: string;
  priceDisplay: string;
  credits: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  popular?: boolean;
  featuresAr: string[];
  featuresEn: string[];
}

export const PAID_PLANS: PaidPlanConfig[] = [];

