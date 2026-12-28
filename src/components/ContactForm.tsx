"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/data/site";

export function ContactForm() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Custom Software Development");
  const [budget, setBudget] = useState("Not Sure Yet");
  const [timeline, setTimeline] = useState("Within 1 Month");
  const [details, setDetails] = useState("");

  const services = isAr
    ? [
        { value: "Custom Software Development", label: "نظام برمجي مخصص" },
        { value: "ERP Solutions", label: "نظام إدارة موارد (ERP)" },
        { value: "CRM Systems", label: "نظام إدارة عملاء ومبيعات (CRM)" },
        { value: "SaaS Platform Development", label: "بناء منصة SaaS" },
        { value: "Web Application Development", label: "موقع أو منصة ويب" },
        { value: "Mobile Application Development", label: "تطبيق موبايل (iOS / Android)" },
        { value: "AI & Automation", label: "ذكاء اصطناعي وأتمتة أعمال" },
        { value: "System Integration", label: "ربط وتكامل الأنظمة" },
        { value: "Other", label: "مشروع آخر" },
      ]
    : [
        { value: "Custom Software Development", label: "Custom Software Development" },
        { value: "ERP Solutions", label: "ERP Solutions" },
        { value: "CRM Systems", label: "CRM Systems" },
        { value: "SaaS Platform Development", label: "SaaS Platform Development" },
        { value: "Web Application Development", label: "Web Application Development" },
        { value: "Mobile Application Development", label: "Mobile Application Development" },
        { value: "AI & Automation", label: "AI & Automation" },
        { value: "System Integration", label: "System Integration" },
        { value: "Other", label: "Other" },
      ];

  const budgets = isAr
    ? [
        { value: "Not Sure Yet", label: "لم نحدد بعد" },
        { value: "50,000 – 150,000 EGP", label: "50,000 – 150,000 ج.م" },
        { value: "150,000 – 350,000 EGP", label: "150,000 – 350,000 ج.م" },
        { value: "350,000 – 750,000 EGP", label: "350,000 – 750,000 ج.م" },
        { value: "750,000+ EGP", label: "أكثر من 750,000 ج.م" },
      ]
    : [
        { value: "Not Sure Yet", label: "Not Sure Yet" },
        { value: "50,000 – 150,000 EGP", label: "50,000 – 150,000 EGP" },
        { value: "150,000 – 350,000 EGP", label: "150,000 – 350,000 EGP" },
        { value: "350,000 – 750,000 EGP", label: "350,000 – 750,000 EGP" },
        { value: "750,000+ EGP", label: "750,000+ EGP" },
      ];

  const timelines = isAr
    ? [
        { value: "Immediately", label: "في أقرب وقت" },
        { value: "Within 1 Month", label: "خلال شهر" },
        { value: "Within 3 Months", label: "خلال 3 شهور" },
        { value: "Within 6 Months", label: "خلال 6 شهور" },
        { value: "Just Exploring", label: "في مرحلة الدراسة" },
      ]
    : [
        { value: "Immediately", label: "Immediately" },
        { value: "Within 1 Month", label: "Within 1 Month" },
        { value: "Within 3 Months", label: "Within 3 Months" },
        { value: "Within 6 Months", label: "Within 6 Months" },
        { value: "Just Exploring", label: "Just Exploring" },
      ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const selectedServiceLabel =
      services.find((s) => s.value === service)?.label ?? service;
    const summaryText = [
      `New Project Inquiry — Scarab Tec`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      phone ? `Phone: ${phone}` : null,
      `Service: ${selectedServiceLabel}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      details ? `Details: ${details}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `${SITE.whatsappHref}?text=${encodeURIComponent(
      summaryText
    )}`;
    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Project Inquiry: ${selectedServiceLabel} — ${fullName}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[24px] border border-[#00c2ff]/40 bg-[#00c2ff]/[0.06] p-8 sm:p-12"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00c2ff]/20 text-[#3ce7ff]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-[28px] font-semibold tracking-[-0.015em] text-white">
          {isAr ? "تفاصيل مشروعك جاهزة للإرسال" : "Your project brief is ready"}
        </h3>
        <p className="mt-3 max-w-[560px] text-[16px] leading-[1.7] text-white/75">
          {isAr
            ? `أهلاً ${fullName}، جهّزنا ملخص طلبك. اضغط بالأسفل لإرساله مباشرة لفريق Scarab Tec على واتساب أو البريد الإلكتروني وسنرد عليك في أسرع وقت.`
            : `Thank you, ${fullName}. Send your prepared brief directly to Scarab Tec via WhatsApp or Email for the fastest response.`}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/[0.1] pt-6 text-[13px] text-white/65 sm:grid-cols-3">
          <div>
            <div className="text-white/40">{isAr ? "الخدمة" : "Service"}</div>
            <div className="mt-1 font-medium text-white">{selectedServiceLabel}</div>
          </div>
          <div>
            <div className="text-white/40">{isAr ? "الميزانية" : "Budget"}</div>
            <div className="mt-1 font-medium text-white" dir="ltr">
              {budget}
            </div>
          </div>
          <div>
            <div className="text-white/40">{isAr ? "الجدول الزمني" : "Timeline"}</div>
            <div className="mt-1 font-medium text-white">
              {timelines.find((item) => item.value === timeline)?.label ?? timeline}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn !border-[#3ce7ff]/60 !bg-[#00c2ff]/20"
          >
            <MessageCircle className="h-4 w-4 text-[#3ce7ff]" />
            <span>{isAr ? "إرسال عبر واتساب" : "Send via WhatsApp"}</span>
          </a>

          <a href={mailtoUrl} className="pill-btn">
            <Mail className="h-4 w-4 text-[#3ce7ff]" />
            <span>{isAr ? "إرسال عبر البريد" : "Send via Email"}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFullName("");
              setEmail("");
              setCompany("");
              setPhone("");
              setDetails("");
            }}
            className="cursor-pointer px-4 py-2 text-[13px] font-medium text-white/60 transition-colors hover:text-white"
          >
            {isAr ? "تعديل البيانات" : "Edit brief"}
          </button>
        </div>
      </motion.div>
    );
  }

  const labelClass =
    "block text-[12px] font-medium tracking-[0.12em] text-white/60 rtl:tracking-normal";
  const inputClass =
    "w-full rounded-[14px] border border-white/[0.12] bg-white/[0.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#00c2ff] focus:bg-[#00c2ff]/[0.03]";
  const selectClass =
    "w-full rounded-[14px] border border-white/[0.12] bg-[#0a0f18] px-4 py-3.5 text-[15px] text-white outline-none transition-colors focus:border-[#00c2ff]";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Row 1: Full Name + Business Email */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="fullName" className={labelClass}>
            {isAr ? "الاسم بالكامل *" : "Full Name *"}
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={isAr ? "أحمد محمد" : "Your full name"}
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="businessEmail" className={labelClass}>
            {isAr ? "البريد الإلكتروني *" : "Business Email *"}
          </label>
          <input
            id="businessEmail"
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      {/* Row 2: Company Name (Optional) + Phone Number */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="companyName" className={labelClass}>
            {isAr ? "اسم الشركة " : "Company Name "}
            <span className="text-white/30">
              {isAr ? "(اختياري)" : "(optional)"}
            </span>
          </label>
          <input
            id="companyName"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={isAr ? "اسم الشركة أو المؤسسة" : "Company or organization"}
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phoneNumber" className={labelClass}>
            {isAr ? "رقم الموبايل / واتساب *" : "Phone Number *"}
          </label>
          <input
            id="phoneNumber"
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0102 150 9316"
            className={inputClass}
          />
        </div>
      </div>

      {/* Row 3: Service Required */}
      <div className="space-y-2">
        <label htmlFor="serviceRequired" className={labelClass}>
          {isAr ? "الخدمة المطلوبة *" : "Service Required *"}
        </label>
        <select
          id="serviceRequired"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={selectClass}
        >
          {services.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Row 4: Project Budget (Optional, EGP) + Project Timeline (Optional) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="projectBudget" className={labelClass}>
            {isAr ? "الميزانية المتوقعة (ج.م) " : "Project Budget (EGP) "}
            <span className="text-white/30">
              {isAr ? "(اختياري)" : "(optional)"}
            </span>
          </label>
          <select
            id="projectBudget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={selectClass}
          >
            {budgets.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="projectTimeline" className={labelClass}>
            {isAr ? "موعد البدء المتوقع " : "Project Timeline "}
            <span className="text-white/30">
              {isAr ? "(اختياري)" : "(optional)"}
            </span>
          </label>
          <select
            id="projectTimeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={selectClass}
          >
            {timelines.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 5: Project Details */}
      <div className="space-y-2">
        <label htmlFor="projectDetails" className={labelClass}>
          {isAr ? "تفاصيل المشروع *" : "Project Details *"}
        </label>
        <textarea
          id="projectDetails"
          rows={5}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={
            isAr
              ? "احكِ لنا باختصار عن فكرة المشروع، وأهم المميزات المطلوبة، وأي أنظمة حالية ترغب في ربطها."
              : "Tell us about your project goals, core features, and any existing systems you need to integrate."
          }
          className={`${inputClass} resize-none`}
        />
      </div>

      <button type="submit" className="pill-btn group w-full cursor-pointer sm:w-auto">
        <span>{isAr ? "متابعة وإرسال الطلب" : "Send Project Inquiry"}</span>
        <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
      </button>
    </form>
  );
}
