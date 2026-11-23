import React, { useState } from 'react';
import { PORTFOLIO_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'character',
    budget: 'tier2',
    description: '',
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCloseSuccess = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      type: 'character',
      budget: 'tier2',
      description: '',
    });
  };

  return (
    <section
      id="contact"
      className="relative w-full px-margin-mobile md:px-margin py-space-xl mt-space-lg bg-surface-container-low/60 border-t border-surface-container-high/30"
    >
      <div className="flex flex-col gap-space-lg">
        {/* Section Header */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-label-sm text-label-sm text-secondary tracking-widest font-semibold uppercase">
              03 / 委託與商業合作
            </span>
            <span className="w-10 h-[2px] bg-secondary/60"></span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface mt-1">
            Contact & Commission Inquiries
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Left Column: Commission Status Beacon & Quick Contacts */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            {/* Status Beacon Card */}
            <div className="p-space-lg rounded-2xl bg-surface-container border border-surface-container-high/70 flex flex-col gap-space-sm shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 shadow-[0_0_10px_#10b981]"></span>
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    目前開放委託中 (Open for Comms)
                  </span>
                </div>
                <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high border border-secondary/30 text-secondary font-label-sm text-label-sm font-mono">
                  {PORTFOLIO_INFO.commissionStatus.slot}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                商業書籍封面、遊戲主視覺概念、角色立繪、VTuber 設計及個人插畫需求皆熱烈受理中。通常於 24 小時內回覆。
              </p>
            </div>

            {/* Service Specs Mini Cards */}
            <div className="grid grid-cols-2 gap-space-sm">
              <div className="p-space-md rounded-xl bg-surface-container border border-surface-container-high/60 flex flex-col gap-1 shadow-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">schedule</span>
                <span className="font-title-md text-title-md text-on-surface font-semibold">24 小時內</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">快速排程回覆</span>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container border border-surface-container-high/60 flex flex-col gap-1 shadow-sm">
                <span className="material-symbols-outlined text-secondary text-[22px]">payments</span>
                <span className="font-title-md text-title-md text-on-surface font-semibold">透明報價規章</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">簽訂正式委託合約</span>
              </div>
            </div>

            {/* Direct Email Box */}
            <div className="p-space-md rounded-xl bg-surface-container border border-surface-container-high/60 flex items-center justify-between shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-outline font-mono">DIRECT INBOX</span>
                  <span className="font-title-md text-sm sm:text-base font-semibold text-on-surface select-all">
                    {PORTFOLIO_INFO.email}
                  </span>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-lg bg-surface-container-high text-on-surface hover:text-secondary hover:bg-surface-bright border border-surface-container-highest/60 transition-all active:scale-95 flex items-center gap-1"
                title="複製電子郵件"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {copied ? 'done' : 'content_copy'}
                </span>
                {copied && <span className="text-xs text-secondary font-mono">Copied!</span>}
              </button>
            </div>

            {/* Social Channels Bento Grid */}
            <div className="flex flex-col gap-space-xs mt-1">
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-mono">
                OFFICIAL ONLINE CHANNELS
              </span>
              <div className="grid grid-cols-2 gap-2">
                {SOCIAL_LINKS.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    className="p-space-sm rounded-xl bg-surface-container border border-surface-container-high/60 hover:bg-surface-container-high hover:border-primary/50 flex items-center gap-2 text-on-surface hover:text-primary transition-all shadow-sm group"
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        idx % 2 === 0 ? 'text-secondary' : 'text-primary'
                      } group-hover:scale-110 transition-transform`}
                    >
                      {social.icon}
                    </span>
                    <span className="font-label-md text-label-md truncate">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Commission Form */}
          <div className="lg:col-span-7 p-space-xl rounded-2xl bg-surface-container border border-surface-container-high/70 flex flex-col gap-space-md shadow-xl relative">
            <div className="flex flex-col">
              <h3 className="font-headline-sm text-xl font-bold text-on-surface">
                發送委託需求 / Submit Inquiry
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                請填寫詳細需求，以便提供最即時精確的排程與報價評估。
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {/* Name Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface flex items-center gap-1 font-medium">
                    <span>姓名 / 暱稱 (Name)</span>
                    <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="如：櫻井 翔 / Alex"
                    className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high/80 text-on-surface placeholder:text-outline/70 font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface flex items-center gap-1 font-medium">
                    <span>電子信箱 (Email)</span>
                    <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@studio.com"
                    className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high/80 text-on-surface placeholder:text-outline/70 font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {/* Commission Type Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface font-medium">
                    委託類型 (Commission Type)
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high/80 text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-inner cursor-pointer"
                  >
                    <option value="character">角色立繪與設定集 (Character Design Sheet)</option>
                    <option value="commercial">商業書籍 / 遊戲概念插畫 (Key Visual / Cover)</option>
                    <option value="vtuber">VTuber 角色概念與拆件 (VTuber Concept)</option>
                    <option value="personal">個人頭像 / 紀念壁紙 (Personal Art)</option>
                    <option value="other">其他客製化商業合作 (Other)</option>
                  </select>
                </div>

                {/* Budget Range Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-on-surface font-medium">
                    預算範圍 (Budget Range)
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high/80 text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-inner cursor-pointer"
                  >
                    <option value="tier1">$500 - $1,000 USD (約 NTD 15,000 - 30,000)</option>
                    <option value="tier2">$1,000 - $2,500 USD (約 NTD 30,000 - 80,000)</option>
                    <option value="tier3">$2,500 - $5,000 USD (約 NTD 80,000 - 150,000)</option>
                    <option value="tier4">$5,000+ USD (大型專案 / 商業遊戲買斷)</option>
                  </select>
                </div>
              </div>

              {/* Project Details Textarea */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface flex items-center gap-1 font-medium">
                  <span>專案需求與委託內容 (Project Description)</span>
                  <span className="text-secondary">*</span>
                </label>
                <textarea
                  required
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="請描述作品用途、期望風格氛圍、完成時間期限、預計交付尺寸或任何參考資料連結..."
                  className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high/80 text-on-surface placeholder:text-outline/70 font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-inner resize-y"
                ></textarea>
              </div>

              {/* Submit Button with Neon Aura */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-space-xs px-space-xl py-space-sm rounded-full bg-gradient-to-r from-primary to-secondary text-surface-container-lowest font-label-lg text-label-lg font-bold shadow-[0_0_24px_rgba(255,176,205,0.45)] hover:shadow-[0_0_36px_rgba(208,188,255,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">outgoing_mail</span>
                  <span>發送委託需求 (Submit Inquiry)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Interactive Submission Success Modal */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md p-space-xl rounded-2xl bg-surface-container border border-primary/40 shadow-[0_0_40px_rgba(160,120,255,0.35)] flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-secondary-container/80 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(255,176,205,0.5)]">
              <span className="material-symbols-outlined text-secondary text-[32px]">task_alt</span>
            </div>
            <h4 className="font-headline-sm text-xl font-bold text-on-surface">
              委託需求已成功發送！
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
              感謝您的委託諮詢，<span className="text-primary font-semibold">{formData.name || '客戶'}</span>！我們已收到您的專案需求，將於 24 小時內回覆至您的信箱。
            </p>
            <button
              onClick={handleCloseSuccess}
              className="mt-6 px-space-xl py-2 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md font-semibold hover:shadow-[0_0_16px_rgba(160,120,255,0.4)] transition-all"
            >
              確定 / Confirm
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
