import Link from 'next/link';
import { FileText, Mail, ShieldCheck, Sparkles } from 'lucide-react';

export type LegalDocKind = 'terms' | 'privacy' | 'refunds';

const SUPPORT_EMAIL = 'ssyyss368@gmail.com';
const LAST_UPDATED = 'December 4, 2026';

export function LegalDocumentPage({
  kind,
  locale = 'en',
}: {
  kind: LegalDocKind;
  locale?: string;
}) {
  const isArabic = locale === 'ar';

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-slate-950 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold">
            {kind === 'terms' && <FileText className="w-3.5 h-3.5 text-amber-600" />}
            {kind === 'privacy' && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
            {kind === 'refunds' && <Sparkles className="w-3.5 h-3.5 text-emerald-600" />}
            <span>SA AI • Legal &amp; Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {kind === 'terms' && (isArabic ? 'شروط الخدمة — Terms of Service' : 'Terms of Service')}
            {kind === 'privacy' && (isArabic ? 'سياسة الخصوصية — Privacy Policy' : 'Privacy Policy')}
            {kind === 'refunds' &&
              (isArabic
                ? 'إشعار المجانية الكاملة — Free Service Notice'
                : 'Free Service & Billing Notice')}
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Last Updated: {LAST_UPDATED} &bull; Platform: <strong>SA AI</strong> &bull; Support:{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>

          {/* Quick Legal Navigation */}
          <div className="pt-3 flex flex-wrap gap-2.5 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold">
            <Link
              href="/terms"
              className={`px-3 py-1.5 rounded-lg border transition-colors ${
                kind === 'terms'
                  ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
                  : 'bg-gray-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy"
              className={`px-3 py-1.5 rounded-lg border transition-colors ${
                kind === 'privacy'
                  ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
                  : 'bg-gray-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        {/* Terms of Service Content */}
        {kind === 'terms' && (
          <div
            dir="ltr"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs space-y-7 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            {isArabic && (
              <div
                dir="rtl"
                className="rounded-xl bg-gray-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-5 text-sm text-slate-700 dark:text-slate-200 space-y-2"
              >
                <p className="font-bold text-slate-900 dark:text-white">
                  ملخص شروط الاستخدام في منصة SA AI:
                </p>
                <p>
                  منصة <strong>SA AI</strong> مجانية بالكامل ولا تفرض أي اشتراكات أو رسوم مالية أو عمليات دفع. جميع الأدوات متاحة «كما هي» دون ضمانات، وتُعد ردود الذكاء الاصطناعي والتوقيعات البصرية استرشادية فقط ولا تُعد استشارة قانونية أو طبية أو مالية أو توقيعاً إلكترونياً معتمداً رسمياً، مع تحمّل المستخدم كامل المسؤولية عن ملفاته وحقوق الملكية الفكرية لها. لأي بلاغ أو استفسار: <strong>{SUPPORT_EMAIL}</strong>.
                </p>
              </div>
            )}

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using <strong>SA AI</strong> (our web-based suite of PDF utilities and AI document analysis tools), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the service.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                2. Description of Services
              </h2>
              <p>
                SA AI provides browser-based PDF editing, conversion, compression, merging, splitting, signing, and OCR tools alongside optional AI-assisted document analysis, summarization, and translation features.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                3. Optional Accounts &amp; Authentication
              </h2>
              <p>
                SA AI tools and SA AI Studio can be used freely without any paid plan. If you choose to sign in optionally with Google via Firebase Authentication, you are responsible for maintaining the security of your own Google credentials.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                4. 100% Free Service, No Subscriptions &amp; Fair Use
              </h2>
              <p>
                <strong>SA AI is completely free of charge.</strong> We do not offer paid subscriptions, recurring billing, credit purchases, or checkout services, and we do not collect or process any payment or financial card details. All PDF tools and exports are provided free with no forced platform watermarks.
              </p>
              <p>
                Automated scraping, abuse, denial-of-service attempts, or excessive automated API traffic are prohibited so the free platform remains fast and accessible for everyone. We reserve the right to rate-limit, modify, suspend, or discontinue any free feature at any time without prior notice or financial obligation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                5. Acceptable Use, Copyright &amp; Content Ownership
              </h2>
              <p>
                You retain 100% ownership and copyright of all documents and files you process on SA AI. You represent that you have all necessary rights to process any documents you load into the tools, and you agree not to use the platform for unlawful content, malware distribution, copyright infringement, or attempts to circumvent security or rate limits. For any copyright or takedown inquiry, contact{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                6. AI Assistant, E-Signature &amp; Warranty Disclaimers
              </h2>
              <p>
                SA AI is provided strictly on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, express or implied, including accuracy, fitness for a particular purpose, uninterrupted uptime, or error-free output. You are solely responsible for verifying all processed PDFs and maintaining backups of your original files.
              </p>
              <p>
                <strong>AI-Generated Output:</strong> Outputs from SA AI Studio (summaries, translations, extracted data, exams, and answers) are generated automatically by AI models and may contain errors, omissions, or outdated information. They are provided for general informational purposes only and do <strong>not</strong> constitute legal, medical, financial, or official academic advice.
              </p>
              <p>
                <strong>Visual Signatures &amp; Stamps:</strong> Any signature, initials, or stamp placed on a PDF using browser editing tools is a visual modification only and does not by itself constitute a qualified or legally certified electronic signature under eIDAS, ESIGN, or local signature statutes.
              </p>
              <p>
                To the maximum extent permitted by applicable law, SA AI and its operators shall not be liable for any direct, indirect, incidental, special, or consequential damages, data loss, or business interruption arising from your use of or inability to use this free service.
              </p>
            </section>

            <section className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                7. Contact &amp; Support
              </h2>
              <p>
                For questions regarding these Terms of Service, contact us at{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        )}

        {/* Privacy Policy Content */}
        {kind === 'privacy' && (
          <div
            dir="ltr"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs space-y-7 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            {isArabic && (
              <div
                dir="rtl"
                className="rounded-xl bg-gray-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-5 text-sm text-slate-700 dark:text-slate-200 space-y-2"
              >
                <p className="font-bold text-slate-900 dark:text-white">
                  ملخص سياسة الخصوصية في منصة SA AI:
                </p>
                <p>
                  تتم معالجة ملفات PDF في الأدوات القياسية محلياً داخل متصفحك دون رفعها إلى خوادمنا. عند استخدام المساعد الذكي اختيارياً، تُرسل النصوص أو الصور التي تدخلها عبر اتصال مشفر إلى واجهة Google Gemini لتوليد الرد فقط دون تخزين دائم، لذا يُرجى عدم إرسال أي بيانات سرية أو بنكية أو طبية حساسة. المنصة مجانية 100% ولا تجمع أي بيانات دفع. للدعم: <strong>{SUPPORT_EMAIL}</strong>.
                </p>
              </div>
            )}

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                1. Client-Side PDF Processing &amp; Optional AI Processing
              </h2>
              <p>
                At <strong>SA AI</strong>, your privacy is core to our architecture. All standard PDF operations (merging, splitting, compressing, converting, signing, watermarking, OCR, and editing) run <strong>locally inside your browser</strong> using client-side JavaScript and WebAssembly. Your PDF files are never uploaded to or stored on SA AI servers.
              </p>
              <p>
                When you voluntarily use the optional <strong>SA AI Studio</strong> assistant, only the prompt, extracted text snippet, or attached image needed to fulfill that single request is transmitted over HTTPS to Google&rsquo;s Gemini API to generate your response and is not stored permanently by SA AI. Please do <strong>not</strong> submit confidential, sensitive personal, medical, financial, or regulated data to the AI assistant.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                2. Minimal Information &amp; Zero Financial Data
              </h2>
              <p>
                Because SA AI is 100% free with no paid plans or subscriptions, we do <strong>not</strong> collect, process, or store any credit cards, billing addresses, or payment details. Only minimal non-financial data may be processed:
              </p>
              <ul className="list-disc ps-6 space-y-1.5">
                <li>
                  <strong>Optional Authentication Data (Firebase Authentication):</strong> If you choose to sign in with Google, your basic Google profile details (email address, display name, profile photo URL, and user ID) are used solely to display your session.
                </li>
                <li>
                  <strong>Local Browser Preferences:</strong> Language and UI settings (such as theme or selected speech language) stored locally in your browser.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                3. How We Use Information
              </h2>
              <p>
                We use limited technical or optional sign-in information solely to operate the free platform, respond to support requests, and prevent automated abuse or spam. We never sell, rent, or trade your personal information to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                4. Data Retention &amp; Deletion
              </h2>
              <p>
                You may request deletion of any optional SA AI account profile metadata at any time by emailing{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">5. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or how SA AI safeguards your data, reach out to{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        )}

        {/* Free Service / Legacy Refunds Route Notice */}
        {kind === 'refunds' && (
          <div
            dir="ltr"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs space-y-7 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            {isArabic && (
              <div
                dir="rtl"
                className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-5 text-sm text-emerald-950 dark:text-emerald-200 space-y-2"
              >
                <p className="font-bold">إشعار هام: منصة SA AI مجانية 100% ولا توجد اشتراكات:</p>
                <p>
                  تم إلغاء جميع الباقات المدفوعة والاشتراكات من منصة <strong>SA AI</strong> وأصبحت جميع الأدوات ومساعد الذكاء الاصطناعي مجانية بالكامل دون أي رسوم أو بطاقات دفع أو تجديد تلقائي. لأي استفسار يرجى التواصل عبر: <strong>{SUPPORT_EMAIL}</strong>.
                </p>
              </div>
            )}

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                1. No Subscriptions or Paid Plans
              </h2>
              <p>
                <strong>SA AI is 100% free.</strong> Paid subscriptions, checkout flows, and credit charges have been completely removed and disabled across the platform. No user is billed or charged to use any PDF tool, workflow builder, or AI assistant feature.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                2. Questions &amp; Support
              </h2>
              <p>
                Because SA AI collects no fees or subscription payments, no billing or refund claims apply. If you have any questions regarding the platform, please email us at{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 pt-1">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
