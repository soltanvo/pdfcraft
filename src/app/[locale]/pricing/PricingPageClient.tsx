'use client';

import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck, Sparkles, Wrench } from 'lucide-react';

export function PricingPageClient({ locale }: { locale: string }) {
  const isArabic = locale === 'ar';

  const features = isArabic
    ? [
        'جميع أدوات PDF الاحترافية (أكثر من 130 أداة) مجانية بالكامل',
        'استخدام مساعد الذكاء الاصطناعي SA AI مجاناً بدون نقاط أو حدود اشتراك',
        'تصدير جميع ملفات PDF نظيفة تماماً بدون أي علامة مائية قسرية',
        'لا توجد باقات مدفوعة ولا بطاقات بنكية ولا أي التزامات مالية',
      ]
    : [
        'All 130+ professional PDF tools are 100% free to use',
        'Full access to SA AI Assistant with no subscriptions or paid credit packs',
        'Clean PDF exports with zero forced watermarks',
        'No recurring charges, no payment gateways, and no financial obligations',
      ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sm:p-10 space-y-8 text-center">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-emerald-600" />
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              {isArabic ? 'مجاني 100% للجميع' : '100% Free for Everyone'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {isArabic
                ? 'منصة SA AI مجانية بالكامل بدون اشتراكات'
                : 'SA AI Is Completely Free — No Subscriptions'}
            </h1>
            <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {isArabic
                ? 'تم إلغاء كافة الباقات المدفوعة والاشتراكات في منصة SA AI. يمكنك استخدام جميع أدوات معالجة ملفات PDF ومساعد الذكاء الاصطناعي مجاناً بالكامل وبدون علامات مائية.'
                : 'All paid plans and subscriptions on SA AI have been removed. Every PDF utility, visual workflow, and AI Studio feature is completely free with no watermarks.'}
            </p>
          </div>

          <ul className="text-start space-y-3 bg-slate-50 rounded-2xl border border-slate-200 p-6 text-sm sm:text-base text-slate-700">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`/${locale}/tools`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors"
            >
              <Wrench className="w-4 h-4" />
              <span>{isArabic ? 'تصفح أدوات PDF مجاناً' : 'Browse Free PDF Tools'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/ai`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isArabic ? 'افتح مساعد الذكاء الاصطناعي' : 'Open AI Studio'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PricingPageClient;
