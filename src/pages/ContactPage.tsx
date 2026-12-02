import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck, ExternalLink, Building2 } from 'lucide-react';
import {
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
} from '../utils/cart';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

interface BonnLocation {
  title: string;
  company: string;
  category: 'registered' | 'bread' | 'biscuit' | 'group';
  address: string;
  phones: string[];
  tollFree?: string;
  email: string;
}

const BONN_LOCATIONS: BonnLocation[] = [
  {
    title: 'Registered Office',
    company: 'Bonn Group of Industries',
    category: 'registered',
    address: '204/K-1, Jhabewal, Chandigarh Road, NH-95, Bholapur, Ludhiana, Punjab 141123.',
    phones: ['+91-161-6617700'],
    email: 'customercare@bonn.in',
  },
  {
    title: 'Factory & Works I, Bread Division',
    company: 'Bonn Nutrients Pvt. Ltd.',
    category: 'bread',
    address: '204/K-1, Jhabewal, Chandigarh Road, NH-95, Bholapur, Ludhiana, Punjab 141123.',
    phones: ['+91-161-6617700'],
    tollFree: '1800 2701 125 (Toll Free)',
    email: 'bonn@bonn.in',
  },
  {
    title: 'Factory & Works II, Bread Division',
    company: 'Bonn Nutrients Pvt. Ltd.',
    category: 'bread',
    address: 'Ganaur Road, Village Kami, Sonipat, Haryana 131101',
    phones: ['+91-161-6617700'],
    email: 'bonn@bonn.in',
  },
  {
    title: 'Factory & Works III, Bread Division',
    company: 'Bonn Industries Pvt. Ltd.',
    category: 'bread',
    address: '689-E, Phase VIII, Focal Point, Ludhiana, Punjab 141123',
    phones: ['+91-161-6617700'],
    tollFree: '1800 2701 125 (Toll Free)',
    email: 'bonn@bonn.in',
  },
  {
    title: 'Factory & Works IV, Bread Division',
    company: 'Choice Agro Pvt. Ltd.',
    category: 'bread',
    address: 'Vill. Mansoorwal Dona, Aujla Road, Kapurthala, Punjab 144601',
    phones: ['+91-161-6617700'],
    email: 'bonn@bonn.in',
  },
  {
    title: 'Factory & Works V, Bread Division',
    company: 'Choice Agro Pvt. Ltd.',
    category: 'bread',
    address: '13th Milestone, Delhi G.T. Road, Aligarh, Uttar Pradesh 202001',
    phones: ['+91-161-6617700'],
    email: 'bonn@bonn.in',
  },
  {
    title: 'Factory & Works I, Biscuit Division',
    company: 'Bonn Biscuits Pvt. Ltd.',
    category: 'biscuit',
    address: '217, A-1, Hiran - Chandigarh Road, Ludhiana, Punjab 141112.',
    phones: ['+91-161-6615100', '+91-161-6615120'],
    email: 'biscuits@bonn.in',
  },
  {
    title: 'House of Veda Private Limited',
    company: 'House of Veda Pvt. Ltd.',
    category: 'group',
    address: '217A-1, Chandigarh Road, Village Hiran, Ludhiana, Punjab 141112',
    phones: ['+91-161-6617700'],
    email: 'info@houseofveda.com',
  },
  {
    title: 'PFlex Packaging Pvt. Ltd.',
    company: 'PFlex Packaging Pvt. Ltd.',
    category: 'group',
    address: 'Hadbast No. 217, Village Hiran, Ludhiana, Punjab 141112',
    phones: ['+91-161-6617700'],
    email: 'packaging@bonn.in',
  },
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [inquiryMode, setInquiryMode] = useState<'consumer' | 'business'>('consumer');
  const [locationFilter, setLocationFilter] = useState<'all' | 'bread' | 'registered' | 'group'>('all');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'consumer-feedback',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const filteredLocations = BONN_LOCATIONS.filter((loc) => {
    if (locationFilter === 'all') return true;
    if (locationFilter === 'bread') return loc.category === 'bread';
    if (locationFilter === 'registered') return loc.category === 'registered';
    return loc.category === 'biscuit' || loc.category === 'group';
  });

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16 text-[#2B2623]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#8C8072]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-[#2B2623] transition-colors"
          >
            Bakehouse Home
          </a>
          <span>/</span>
          <span className="text-[#2B2623] font-medium">Contact Us</span>
        </nav>

        {/* Masthead Header */}
        <div className="border-b border-[#E7DEC9] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#5C6B52] mb-3">
              <MapPin className="w-4 h-4 text-[#5C6B52]" />
              <span>Bonn Group of Industries · Ludhiana, Punjab · Since 1985</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2B2623] font-normal leading-[1.08]">
              Get in <span className="italic font-light">Touch.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#6E6356] font-light leading-relaxed max-w-2xl">
              Reach us for inquiries, feedback, or partnership opportunities. We&apos;re always listening.
            </p>
          </div>

          {/* Direct Call & Email Quick Cards from bonn.in/contact-us */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
            <div className="bg-[#F3EDE2] border border-[#E3D7C1] px-5 py-4 flex items-center gap-3.5">
              <div className="w-10 h-10 bg-[#2B2623] text-[#FAF8F5] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8072]">
                  Call Us
                </span>
                <a href="tel:+911616617700" className="text-sm font-semibold text-[#2B2623] hover:text-[#5C6B52] block">
                  +91-161-6617700
                </a>
                <a href="tel:18002701125" className="text-xs text-[#5C6B52] font-medium hover:underline block">
                  1800 2701 125 (Toll Free)
                </a>
              </div>
            </div>

            <div className="bg-[#F3EDE2] border border-[#E3D7C1] px-5 py-4 flex items-center gap-3.5">
              <div className="w-10 h-10 bg-[#5C6B52] text-[#FAF8F5] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8072]">
                  Email Us
                </span>
                <a href="mailto:bonn@bonn.in" className="text-sm font-semibold text-[#2B2623] hover:text-[#5C6B52] block">
                  bonn@bonn.in
                </a>
                <a href="mailto:customercare@bonn.in" className="text-xs text-[#5C6B52] font-medium hover:underline block">
                  customercare@bonn.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Grid: Registered Office Summary & Consumer / Business Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Registered Office & Primary Bread Division */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F3EDE2] border border-[#E3D7C1] p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#5C6B52]">
                  Registered Office & Bread Division
                </span>
                <h2 className="font-serif text-2xl text-[#2B2623]">Bonn Group of Industries</h2>
              </div>
              
              <div className="space-y-4 text-xs sm:text-sm text-[#54483C]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5C6B52] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#2B2623] font-medium">Bonn Nutrients Pvt. Ltd. (Registered Office)</strong>
                    <span className="leading-relaxed block text-[#695D4F]">
                      204/K-1, Jhabewal, Chandigarh Road, NH-95, Bholapur, Ludhiana, Punjab 141123.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#5C6B52] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#2B2623] font-medium">Corporate Helpline & Customer Care</strong>
                    <a href="tel:+911616617700" className="text-[#695D4F] hover:text-[#2B2623] block">
                      +91-161-6617700
                    </a>
                    <a href="tel:18002701125" className="text-[#5C6B52] font-medium hover:underline block mt-0.5">
                      1800 2701 125 (Toll Free)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#5C6B52] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <strong className="block text-[#2B2623] font-medium">Official Email Channels</strong>
                    <p className="text-xs text-[#695D4F]">
                      General & Bread Division:{' '}
                      <a href="mailto:bonn@bonn.in" className="text-[#5C6B52] font-medium hover:underline">
                        bonn@bonn.in
                      </a>
                    </p>
                    <p className="text-xs text-[#695D4F]">
                      Customer Care:{' '}
                      <a href="mailto:customercare@bonn.in" className="text-[#5C6B52] font-medium hover:underline">
                        customercare@bonn.in
                      </a>
                    </p>
                    <p className="text-xs text-[#695D4F]">
                      Biscuit Division:{' '}
                      <a href="mailto:biscuits@bonn.in" className="text-[#5C6B52] font-medium hover:underline">
                        biscuits@bonn.in
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#5C6B52] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#2B2623] font-medium">Bakehouse & Support Hours</strong>
                    <span className="text-[#695D4F]">
                      Mon – Sat: 9:00 AM – 6:30 PM IST <br />
                      (Fresh bread dispatches daily before dawn)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick-Commerce Fast Track */}
            <div className="bg-[#EAE2D2] border border-[#DDD0BB] p-6 space-y-3 text-xs">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D]">
                Ordering for Home?
              </span>
              <h3 className="font-serif text-lg text-[#2B2623]">
                10-Minute Dark Store Delivery
              </h3>
              <p className="text-[#665B4E] leading-relaxed">
                For everyday bread orders, skip postal delays. All 9 artisanal loaves are stocked in local dark stores across Ludhiana and major hubs:
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={ZEPTO_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 bg-white hover:bg-[#FAF5FF] border border-[#DDD0BB] rounded-lg flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                >
                  <img
                    src={ZEPTO_LOGO_URL}
                    alt="Zepto"
                    className="h-5 w-auto object-contain"
                  />
                  <ExternalLink className="w-2.5 h-2.5 text-[#8B2CF5] opacity-70" />
                </a>
                <a
                  href={BLINKIT_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 bg-white hover:bg-[#FEFCE8] border border-[#DDD0BB] rounded-lg flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                >
                  <img
                    src={BLINKIT_LOGO_URL}
                    alt="Blinkit"
                    className="h-5 w-auto object-contain"
                  />
                  <ExternalLink className="w-2.5 h-2.5 text-[#16A34A] opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Consumer / Business Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E4DCCE] p-8 sm:p-10 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFE7D8] pb-5">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2623]">
                    Write to Us
                  </h2>
                  <p className="text-xs sm:text-sm text-[#73685C] font-light mt-1">
                    Select Consumer Feedback or Business Inquiry below.
                  </p>
                </div>

                {/* Consumer vs Business Toggle matching bonn.in/contact-us */}
                <div className="inline-flex border border-[#D5C9B4] bg-[#FAF8F5] p-1 self-start">
                  <button
                    type="button"
                    onClick={() => {
                      setInquiryMode('consumer');
                      setFormData((prev) => ({ ...prev, topic: 'consumer-feedback' }));
                    }}
                    className={`px-3.5 py-1.5 text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                      inquiryMode === 'consumer'
                        ? 'bg-[#2B2623] text-white'
                        : 'text-[#6E6356] hover:text-[#2B2623]'
                    }`}
                  >
                    Consumer
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInquiryMode('business');
                      setFormData((prev) => ({ ...prev, topic: 'business-partnership' }));
                    }}
                    className={`px-3.5 py-1.5 text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                      inquiryMode === 'business'
                        ? 'bg-[#2B2623] text-white'
                        : 'text-[#6E6356] hover:text-[#2B2623]'
                    }`}
                  >
                    Business
                  </button>
                </div>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 bg-[#F5EFE4] border border-[#E3D7C1] p-8">
                  <CheckCircle2 className="w-10 h-10 text-[#3B7A57] mx-auto" />
                  <h3 className="text-2xl font-serif text-[#2B2623]">Thank you for reaching out</h3>
                  <p className="text-xs sm:text-sm text-[#615547] font-light max-w-md mx-auto leading-relaxed">
                    We have logged your {inquiryMode === 'consumer' ? 'consumer inquiry' : 'business partnership request'} with our desk at <strong className="text-[#2B2623]">{inquiryMode === 'consumer' ? 'customercare@bonn.in' : 'bonn@bonn.in'}</strong>. Our team will respond to <strong className="text-[#2B2623]">{formData.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        topic: inquiryMode === 'consumer' ? 'consumer-feedback' : 'business-partnership',
                        message: '',
                      });
                    }}
                    className="px-5 py-2 bg-[#2B2623] text-white text-xs uppercase tracking-wider cursor-pointer mt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#4A4035] block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jaspreet Kaur"
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D5C9B4] text-xs sm:text-sm text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#4A4035] block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. name@example.com"
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D5C9B4] text-xs sm:text-sm text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#4A4035] block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D5C9B4] text-xs sm:text-sm text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#4A4035] block">
                        Department / Topic *
                      </label>
                      <select
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D5C9B4] text-xs sm:text-sm text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                      >
                        {inquiryMode === 'consumer' ? (
                          <>
                            <option value="consumer-feedback">Customer Care & Product Feedback (customercare@bonn.in)</option>
                            <option value="bread-quality">Bread Division & Ingredients Inquiry (bonn@bonn.in)</option>
                            <option value="darkstore">Zepto / Blinkit 10-Min Delivery Support</option>
                          </>
                        ) : (
                          <>
                            <option value="business-partnership">Distribution & Trade Partnership (bonn@bonn.in)</option>
                            <option value="horeca">Cafe, Hotel & Restaurant Bulk Supply</option>
                            <option value="biscuits">Biscuit Division Inquiry (biscuits@bonn.in)</option>
                            <option value="veda">House of Veda Organic Division (info@houseofveda.com)</option>
                            <option value="packaging">PFlex Packaging Division (packaging@bonn.in)</option>
                          </>
                        )}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#4A4035] block">
                      Your Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        inquiryMode === 'consumer'
                          ? 'Share your feedback, batch details, or product questions...'
                          : 'Share your city, organization name, and partnership or distribution requirements...'
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D5C9B4] text-xs sm:text-sm text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2B2623] hover:bg-black text-white text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-sm cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] text-[#7A7165]">
                      Toll-Free Helpline: <strong className="text-[#2B2623]">1800 2701 125</strong>
                    </span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

        {/* All 9 Official Bonn Group Locations Directory (from bonn.in/contact-us) */}
        <section className="pt-8 border-t border-[#E7DEC9] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#5C6B52] mb-2">
                <Building2 className="w-4 h-4 text-[#8C743D]" />
                <span>Offices & Manufacturing Units</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#2B2623] font-normal">
                Our Locations Across India
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6356] font-light mt-1">
                Visit or reach out to any of our registered offices, bread divisions, and manufacturing facilities across Punjab, Haryana, and Uttar Pradesh.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Facilities (9)' },
                { id: 'registered', label: 'Registered Office' },
                { id: 'bread', label: 'Bread Divisions (5)' },
                { id: 'group', label: 'Biscuit, Organic & Packaging' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLocationFilter(tab.id as typeof locationFilter)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-wider font-medium border transition-colors cursor-pointer ${
                    locationFilter === tab.id
                      ? 'bg-[#2B2623] text-white border-[#2B2623]'
                      : 'bg-white text-[#54483C] border-[#DFD4BF] hover:border-[#2B2623]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((loc, idx) => (
              <article
                key={idx}
                className="bg-white border border-[#E4DCCE] hover:border-[#CBBBA0] p-6 flex flex-col justify-between space-y-5 transition-all shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="space-y-1 border-b border-[#F2ECE1] pb-3">
                    <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#5C6B52] block">
                      {loc.title}
                    </span>
                    <h3 className="font-serif text-lg text-[#2B2623] font-medium">
                      {loc.company}
                    </h3>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-[#54483C]">
                    <MapPin className="w-4 h-4 text-[#8C743D] shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{loc.address}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#F2ECE1] text-xs">
                  <div className="flex items-start gap-2.5 text-[#2B2623]">
                    <Phone className="w-3.5 h-3.5 text-[#5C6B52] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium block">
                        {loc.phones.join(' / ')}
                      </span>
                      {loc.tollFree && (
                        <span className="text-[11px] text-[#5C6B52] font-medium block">
                          {loc.tollFree}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 text-[#5C6B52] shrink-0" />
                    <a
                      href={`mailto:${loc.email}`}
                      className="text-[#5C6B52] font-medium hover:underline"
                    >
                      {loc.email}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Quality Certifications Assurance Banner */}
        <div className="bg-[#EFE7D8] border border-[#DDD0BB] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52483E]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#5C6B52] shrink-0" />
            <div>
              <strong className="block text-[#2B2623]">FSSAI Central License: 10012063000078 · ISO 22000 Certified</strong>
              <span className="text-[#6E6356]">Bonn Group of Industries · Synonymous with Bread & Bakery Excellence since 1985.</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('breads')}
            className="px-5 py-2 bg-white border border-[#DDD0BB] hover:bg-[#F7F3EC] text-[#2B2623] text-xs font-medium uppercase tracking-wider shrink-0 cursor-pointer"
          >
            Explore Breads →
          </button>
        </div>

      </div>
    </div>
  );
}
