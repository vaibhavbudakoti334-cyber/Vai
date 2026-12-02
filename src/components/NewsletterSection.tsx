import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please provide a valid email address');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F7F3EC] pb-20 lg:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#1F1C1A] text-white px-6 py-16 sm:py-20 lg:py-24 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          
          {/* Subtle vintage texture border */}
          <div className="absolute inset-2 border border-[#3D3733] pointer-events-none" />

          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <p className="text-[11px] uppercase tracking-[0.25em] font-medium text-[#A89E92]">
              A little goodness in your inbox
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#F7F3EC]">
              Fresh notes from the bakery.
            </h2>

            <p className="text-sm sm:text-base text-[#C2B7A8] font-light leading-relaxed">
              New loaves, simple recipes and behind-the-scenes stories. Sent occasionally,
              always worth opening.
            </p>

            {submitted ? (
              <div className="pt-4 flex items-center justify-center gap-3 text-emerald-300 animate-in fade-in zoom-in-95 duration-300">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-medium tracking-wide">
                  Welcome to the table. We’ve sent a warm hello to {email}.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-4 max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row items-stretch border-b border-[#5C534D] focus-within:border-white transition-colors pb-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-2 py-3 text-sm text-[#F7F3EC] placeholder-[#7E746A] focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    className="mt-2 sm:mt-0 px-6 py-3 bg-transparent text-xs uppercase tracking-[0.2em] font-medium text-[#F7F3EC] hover:text-[#C8D6C0] transition-colors flex items-center justify-center gap-2 shrink-0 group cursor-pointer"
                  >
                    <span>Join us</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                {error && <p className="text-xs text-rose-400 text-left mt-2">{error}</p>}
              </form>
            )}

            <p className="text-[11px] text-[#7A7065] tracking-wide font-light">
              We never spam. You can unsubscribe in a single click anytime.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
