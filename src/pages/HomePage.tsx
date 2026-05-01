import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, AlertCircle, Eye, Sparkles, CheckCircle2, ChevronRight, Plus, X } from 'lucide-react';
import Footer from '../components/Footer';

export default function HomePage() {
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const heroWords = "See the world clearly, again.".split(" ");
  
  const symptoms = [
    "Blurry Vision", "Eye Pain", "Red Eyes", 
    "Floaters", "Headaches", "Difficulty at Night"
  ];

  const faqs = [
    { q: "Is LASIK surgery painful? What does recovery feel like?", a: "The procedure is virtually painless thanks to numbing drops. You might feel slight pressure, but no pain. Recovery is rapid—most patients see clearly the next morning." },
    { q: "How do I know if I'm a candidate for LASIK?", a: "We perform a comprehensive 3D corneal mapping during your free consultation. Factors include your age, prescription stability, and corneal thickness." },
    { q: "What's the difference between LASIK and SMILE surgery?", a: "SMILE is an even less invasive procedure than LASIK, requiring only a tiny 2mm incision. During your consult, we'll recommend the best option for your specific eyes." },
    { q: "How long does cataract surgery take, and what's the downtime?", a: "The actual surgery takes about 10-15 minutes. It's an outpatient procedure, and most patients resume light normal activities within 24 hours." },
    { q: "My child is squinting a lot — is that serious, and when should we come in?", a: "Squinting often indicates a refractive error like myopia. If untreated, it can affect learning and development. We recommend an exam as soon as you notice persistent squinting." }
  ];

  return (
    <div className="bg-cream min-h-screen">
      {/* 2. HERO SECTION */}
      <section className="relative w-full h-[100vh] min-h-[600px] flex items-center pt-20 overflow-hidden">
        {/* Full-screen background image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://i.postimg.cc/3Rb6bVFs/Chat-GPT-Image-May-1-2026-10-31-31-PM.png')" }}
        ></div>
        
        {/* Gradient Overlay for text readability (dark to transparent) */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy/90 via-navy/50 to-transparent"></div>

        <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 lg:px-16 relative z-20 flex flex-col justify-center h-full">
          
          <h1 className="font-display font-medium text-[48px] md:text-[64px] lg:text-[80px] leading-[1.05] text-white max-w-full tracking-[0.03em] mb-6">
            <motion.span
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-block"
            >
              See the world <span className="font-serif italic font-normal text-white/95 tracking-normal">clearly</span>, again.
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans font-normal text-[16px] md:text-[18px] text-white/90 max-w-[520px] leading-[1.6] mb-6"
          >
            Whether it's a routine eye exam or a major surgical procedure, our experienced professionals are just a call away. Experience clarity like never before.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            <Link to="/book" className="bg-white text-navy font-sans font-medium text-[16px] px-[32px] py-[16px] rounded-full shadow-[0_8px_20px_-6px_rgba(0,0,0,0.3)] text-center hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto flex justify-center items-center gap-2 group">
              Book Appointment <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 font-sans font-normal text-[13px] text-white/80"
          >
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-white opacity-80" /> Same-day appointments</span>
            <span className="text-white/30 font-bold hidden sm:inline">|</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-white opacity-80" /> 15+ years experience</span>
            <span className="text-white/30 font-bold hidden sm:inline">|</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-white opacity-80" /> NABH Accredited</span>
          </motion.div>
        </div>
      </section>

      {/* 3. URGENCY INTENT STRIP */}
      {/* Clip-path transition from the section above */}
      <div 
        className="w-full h-12 md:h-16 bg-cream mt-[-48px] md:mt-[-64px] z-20 relative pointer-events-none" 
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 92%, 0 100%)' }}
      >
        <div className="absolute inset-0 bg-cream"></div>
      </div>

      <section className="bg-navy py-8 px-6 md:px-16 overflow-hidden -mt-1 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Horizontal scroll container on mobile */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible hide-scrollbar" style={{ scrollPaddingLeft: '24px' }}>
            
            {[
              { icon: <AlertCircle className="text-error mb-3" size={24}/>, title: "Eye Emergency?", desc: "Pain, redness, or sudden vision loss", link: "Call Now", href: "tel:+917010815965" },
              { icon: <Eye className="text-teal-light mb-3" size={24}/>, title: "Need Glasses?", desc: "Comprehensive vision testing & prescription", link: "Book Exam", href: "/book" },
              { icon: <Sparkles className="text-gold mb-3" size={24}/>, title: "LASIK Surgery", desc: "Freedom from glasses, permanent correction", link: "Check Eligibility", href: "/services/lasik" },
              { icon: <span className="mb-3 block text-2xl">💠</span>, title: "Cataract Care", desc: "Restore clarity with modern lens surgery", link: "Learn More", href: "/services/cataract" }
            ].map((card, i) => (
              <Link to={card.href} key={i} className="group relative bg-navy-mid p-6 rounded-[8px] border-l-[3px] border-teal flex-shrink-0 w-[280px] sm:w-auto snap-start transition-all duration-300 hover:-translate-y-1 hover:border-teal-light">
                {card.icon}
                <h3 className="font-sans font-medium text-[15px] text-white mb-1">{card.title}</h3>
                <p className="font-sans font-normal text-[13px] text-[#8AA0B0] mb-4">{card.desc}</p>
                <div className="font-sans font-medium text-[13px] text-teal-light flex items-center group-hover:text-teal-light transition-colors">
                  {card.link} <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="bg-white py-24 md:py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 md:mb-12">
            <h2 className="font-sans font-medium text-[11px] text-teal uppercase tracking-[2.5px] mb-4">What We Treat</h2>
            <h3 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy max-w-2xl leading-[1.2]">
              Precision care for every eye condition
            </h3>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left: Large LASIK Panel */}
            <div className="w-full lg:w-[60%] bg-navy rounded-[24px] relative overflow-hidden group min-h-[480px] p-8 md:p-12 flex flex-col justify-end">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-luminosity grayscale group-hover:opacity-15 transition-opacity duration-700"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop)' }}
              ></div>
              
              <div className="absolute top-8 right-8 font-display font-bold text-[80px] text-teal/25 leading-none">01</div>
              
              <div className="relative z-10 w-full md:max-w-[80%] mt-auto">
                <div className="inline-block px-3 py-1 bg-gold/10 border border-gold/30 rounded-full mb-6">
                  <span className="font-sans font-medium text-[11px] text-gold uppercase tracking-wider">Most popular procedure</span>
                </div>
                <h4 className="font-sans font-medium text-[22px] md:text-[28px] text-white mb-4">LASIK Vision Correction</h4>
                <p className="font-sans font-normal text-[16px] text-[#8AA0B0] mb-8 leading-[1.6]">
                  Bladeless precision surgery that permanently corrects your vision. Most procedures take under 12 minutes per eye.
                </p>
                <Link to="/services/lasik" className="inline-flex items-center font-sans font-medium text-[14px] text-teal-light group-hover:text-white transition-colors">
                  Explore LASIK 
                  <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: Stacked Service Panels */}
            <div className="w-full lg:w-[40%] flex flex-col gap-6">
              {[
                { num: "02", title: "Cataract Surgery", desc: "Restore clarity with modern lens replacements.", link: "/services/cataract" },
                { num: "03", title: "Routine Eye Exam", desc: "Comprehensive checks for your long-term eye health.", link: "/services/eye-exam" },
                { num: "04", title: "Pediatric Eye Care", desc: "Specialized care for developing vision in children.", link: "/services/pediatric" }
              ].map((svc) => (
                <Link key={svc.num} to={svc.link} className="bg-cream-warm hover:bg-navy rounded-[24px] p-8 md:p-10 relative overflow-hidden group transition-colors duration-300 flex-1 flex flex-col justify-center">
                  <div className="absolute top-8 right-8 font-display font-bold text-[80px] text-navy/5 group-hover:text-white/5 transition-colors duration-300 pointer-events-none leading-none z-0">{svc.num}</div>
                  
                  <div className="relative z-10">
                    <h4 className="font-sans font-medium text-[18px] md:text-[20px] text-navy group-hover:text-white transition-colors duration-300 mb-2">{svc.title}</h4>
                    <p className="font-sans font-normal text-[15px] text-slate group-hover:text-[#8AA0B0] transition-colors duration-300 mb-6 line-clamp-1">{svc.desc}</p>
                    <span className="font-sans font-medium text-[14px] text-teal group-hover:text-teal-light transition-colors duration-300 flex items-center">
                      Learn <ArrowRight size={14} className="ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="bg-cream-warm py-24 md:py-32 px-6 md:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-16">
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-[2px] border-l-[2px] border-teal opacity-50"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-[2px] border-r-[2px] border-teal opacity-50"></div>
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop" 
                alt="Clinic heritage" 
                className="w-full h-auto object-cover rounded-[16px] shadow-card"
                style={{ filter: 'sepia(5%) saturate(110%) brightness(97%)' }}
              />
              <div className="absolute -bottom-10 -right-10 bg-navy p-8 rounded-[16px] shadow-card hidden md:block">
                <span className="block font-display font-bold text-[48px] text-teal leading-[1]">15+</span>
                <span className="font-sans font-medium text-[14px] text-white tracking-[2px] uppercase">Years of Care</span>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <span className="font-sans font-medium text-[11px] text-teal uppercase tracking-[2.5px] mb-4">Our Story</span>
            <h2 className="font-display italic font-normal text-[36px] md:text-[48px] text-navy mb-8 leading-[1.15]">
              A legacy of precision.<br />A foundation of trust.
            </h2>
            <p className="font-sans font-normal text-[18px] text-slate leading-[1.65] mb-6">
              Founded fifteen years ago, ClearVision Eye Care was built on a singular belief: world-class ophthalmology should feel reassuring, not intimidating. We set out to create a sanctuary where Swiss-grade medical technology meets genuine human warmth.
            </p>
            <p className="font-sans font-normal text-[16px] text-slate leading-[1.65] mb-8">
              Today, we are the region's premier destination for advanced vision correction. Our approach strips away the clinical coldness typical of hospitals, replacing it with an environment of calm authority. Every diagnostic tool, every surgical protocol, and every consultation is designed to eliminate anxiety and deliver uncompromising results.
            </p>
            
            <div className="flex items-center gap-6 mt-4">
              <div className="w-[60px] h-[60px] rounded-full border border-teal p-1 bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop" 
                  alt="Dr. Arvind Kumar" 
                  className="w-full h-full rounded-full object-cover"
                  style={{ filter: 'sepia(8%) brightness(98%)' }}
                />
              </div>
              <div>
                <span className="block font-display font-medium text-[20px] text-navy italic">Dr. Arvind Kumar</span>
                <span className="block font-sans font-medium text-[12px] text-teal uppercase tracking-[1px] mt-1">Founder & Medical Director</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DOCTOR TRUST SECTION */}
      <section className="bg-cream py-24 md:py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 md:mb-12">
            <h2 className="font-sans font-medium text-[11px] text-teal uppercase tracking-[2.5px] mb-4">Your Care Team</h2>
            <h3 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy mb-6">Meet the doctors who will treat you</h3>
            <p className="font-sans font-normal text-[18px] text-slate max-w-[520px] leading-[1.65]">
              Senior specialists with decades of combined clinical experience. You'll know exactly who's treating you.
            </p>
          </div>

          <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory gap-8 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 hide-scrollbar">
            
            {/* Doc 1 */}
            <div className="group min-w-[280px] snap-center bg-transparent border-none">
              <div className="rounded-[16px] overflow-hidden border-[2px] border-navy-mid aspect-[3/4] mb-5 relative bg-navy/5">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop" 
                  alt="Dr. Arvind Kumar" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ filter: 'sepia(8%) brightness(98%)' }}
                />
              </div>
              <h4 className="font-sans font-medium text-[18px] text-navy">Dr. Arvind Kumar</h4>
              <p className="font-sans font-normal text-[14px] text-teal mb-3">Senior Ophthalmologist · LASIK Specialist</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-[#B8943F]/10 border border-gold/30 text-gold font-sans font-medium text-[11px] uppercase tracking-wide px-2 py-1 rounded-full">MS Ophthalmology</span>
                <span className="bg-[#B8943F]/10 border border-gold/30 text-gold font-sans font-medium text-[11px] uppercase tracking-wide px-2 py-1 rounded-full">20+ YRS EXP</span>
              </div>
              
              <p className="font-sans font-normal text-[14px] text-slate line-clamp-2 mb-4 leading-[1.6]">
                Pioneer in bladeless LASIK in South India, with over 15,000 successful surgeries performed.
              </p>
              <Link to="/doctors" className="font-sans font-medium text-[14px] text-teal inline-flex items-center group-hover:text-teal-light transition-colors">
                View Full Profile &rarr;
              </Link>
            </div>

            {/* Doc 2 */}
            <div className="group min-w-[280px] snap-center bg-transparent border-none">
              <div className="rounded-[16px] overflow-hidden border-[2px] border-navy-mid aspect-[3/4] mb-5 relative bg-navy/5">
                <img 
                  src="https://images.unsplash.com/photo-1594824432258-2fc8c61fa2e0?q=80&w=600&auto=format&fit=crop" 
                  alt="Dr. Sarah Menon" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ filter: 'sepia(8%) brightness(98%)' }}
                />
              </div>
              <h4 className="font-sans font-medium text-[18px] text-navy">Dr. Sarah Menon</h4>
              <p className="font-sans font-normal text-[14px] text-teal mb-3">Consultant · Cornea & Cataract</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-[#B8943F]/10 border border-gold/30 text-gold font-sans font-medium text-[11px] uppercase tracking-wide px-2 py-1 rounded-full">DNB</span>
                <span className="bg-[#B8943F]/10 border border-gold/30 text-gold font-sans font-medium text-[11px] uppercase tracking-wide px-2 py-1 rounded-full">Fellow Cornea</span>
              </div>
              
              <p className="font-sans font-normal text-[14px] text-slate line-clamp-2 mb-4 leading-[1.6]">
                Specializes in complex cataract cases and routine eye health maintenance.
              </p>
              <Link to="/doctors" className="font-sans font-medium text-[14px] text-teal inline-flex items-center group-hover:text-teal-light transition-colors">
                View Full Profile &rarr;
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 6. SOCIAL PROOF */}
      <section className="bg-navy py-24 md:py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-8 lg:gap-16 items-center">
          
          {/* Left panel */}
          <div className="w-full md:w-[40%] flex flex-col gap-6">
            <div>
              <span className="block font-display font-bold text-[56px] md:text-[72px] text-teal leading-none mb-1">4,200+</span>
              <span className="font-sans font-normal text-[16px] text-white">Patients treated</span>
            </div>
            <div>
              <span className="block font-display font-bold text-[56px] md:text-[72px] text-white leading-none mb-1">98.6%</span>
              <span className="font-sans font-normal text-[16px] text-[#8AA0B0]">Patient satisfaction</span>
            </div>
            <div>
              <span className="block font-display font-bold text-[56px] md:text-[72px] text-teal leading-none mb-1">15+</span>
              <span className="font-sans font-normal text-[16px] text-white">Years of clinical excellence</span>
            </div>
          </div>

          {/* Right panel */}
          <div className="w-full md:w-[60%]">
            <div className="bg-navy-mid rounded-[16px] p-8 md:p-10 box-border relative mb-8 shadow-card">
              <span className="absolute top-4 left-6 font-display font-bold text-[80px] text-teal/25 leading-none">"</span>
              <p className="font-display italic font-normal text-[20px] md:text-[24px] text-white leading-[1.5] relative z-10 line-clamp-3 mb-6">
                After 22 years of thick glasses, I woke up the morning after LASIK and saw the ceiling fan clearly for the first time. I actually cried.
              </p>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 relative z-10">
                <span className="font-sans font-normal text-[13px] text-[#8AA0B0]">Meena R., 34 — LASIK Patient, Chennai</span>
                <div className="flex items-center gap-1 border border-teal-light rounded-full px-2 py-1">
                  <CheckCircle2 size={12} className="text-teal-light" />
                  <span className="font-sans font-medium text-[11px] text-teal-light uppercase">Verified Patient</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {[
                "Power: -6.5D &rarr; 20/20 Vision",
                "Cataract: Cloudy vision &rarr; Crystal clear post-op",
                "Routine exam: Undetected glaucoma &rarr; Caught early"
              ].map((outcome, i) => (
                <div key={i} className="flex font-sans font-normal text-[14px] text-[#8AA0B0] items-center">
                  <div dangerouslySetInnerHTML={{ __html: outcome.replace('&rarr;', '<span class="text-teal inline-block mx-2">&rarr;</span>') }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. LEAD CAPTURE  */}
      <section className="bg-cream-warm py-16 px-6 md:px-16" id="consultation">
        <div className="max-w-5xl mx-auto bg-white rounded-[24px] shadow-sm p-6 md:p-10 flex flex-col md:flex-row gap-8 lg:gap-16">
          
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="font-display italic font-normal text-[28px] md:text-[32px] text-navy mb-4">Not sure where to start?</h3>
            <p className="font-sans font-normal text-[16px] text-slate leading-[1.6] mb-8">
              Book a free 15-minute consultation. We'll assess your symptoms and guide you to the right treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link to="/book" className="bg-teal text-white font-sans font-medium text-[15px] px-6 py-3 rounded-full text-center shadow-glow hover:scale-[1.02] transition-transform">
                Book Free Consultation
              </Link>
              <a href="https://wa.me/123" className="border-2 border-[#25D366] text-[#25D366] font-sans font-medium text-[15px] px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/5 transition-colors">
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
            <p className="font-sans font-normal italic text-[12px] text-slate">No pressure. Your first consultation is completely free.</p>
          </div>

          <div className="flex-1 border-t md:border-t-0 md:border-l border-divider pt-8 md:pt-0 md:pl-12 lg:pl-16">
            <h4 className="font-sans font-medium text-[16px] text-navy mb-5">What are you experiencing?</h4>
            <div className="flex flex-wrap gap-3 mb-8">
              {symptoms.map(symp => (
                <button
                  key={symp}
                  onClick={() => setActiveSymptom(activeSymptom === symp ? null : symp)}
                  className={`px-4 py-2 rounded-full font-sans font-medium text-[14px] transition-all duration-200 border-1.5 ${
                    activeSymptom === symp 
                    ? 'bg-teal border-teal text-white shadow-glow' 
                    : 'bg-transparent border-divider text-charcoal hover:border-teal/50'
                  }`}
                  style={{ borderWidth: '1.5px' }}
                >
                  {symp}
                </button>
              ))}
            </div>
            
            <Link 
              to="/book" 
              className={`inline-flex items-center justify-center w-full py-3 rounded-full font-sans font-medium text-[15px] transition-all duration-300 ${
                activeSymptom 
                ? 'bg-teal text-white shadow-glow hover:bg-teal-light' 
                : 'bg-navy/5 text-navy/40 cursor-not-allowed border border-divider'
              }`}
            >
              Find the right treatment &rarr;
            </Link>
          </div>

        </div>
      </section>

      {/* 8. CLINIC ENVIRONMENT */}
      <section className="bg-white py-20 px-6 overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
            {[
              "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop", // reception
              "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop", // equipment
              "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=800&auto=format&fit=crop", // consultation
              "https://images.unsplash.com/photo-1587351021759-3e566d6af7cc?q=80&w=800&auto=format&fit=crop"  // exterior
            ].map((src, i) => (
              <img 
                key={i}
                src={src}
                alt="Clinic view"
                className="w-full max-w-[400px] h-[280px] object-cover rounded-[12px] snap-center flex-shrink-0 transition-transform duration-400 hover:scale-[1.03]"
                style={{ filter: 'sepia(5%) saturate(110%) brightness(97%)' }}
              />
            ))}
          </div>

          <div className="mt-6 text-center">
            <span className="inline-flex items-center gap-3 font-sans font-medium text-[13px] text-slate uppercase tracking-[1px]">
              <CheckCircle2 size={14} className="text-teal" /> NABH Accredited
              <span className="text-divider mx-1">·</span>
              <CheckCircle2 size={14} className="text-teal" /> ISO 9001:2015 Certified
              <span className="text-divider mx-1">·</span>
              <CheckCircle2 size={14} className="text-teal" /> State-of-the-Art Diagnostics Equipment
            </span>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-cream py-24 md:py-32 px-6 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <div className="font-sans font-medium text-[11px] text-teal uppercase tracking-[2.5px] mb-4">Common Questions</div>
            <h2 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy">Your questions, answered honestly</h2>
          </div>

          <div className="border-t border-divider">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-divider">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full py-5 flex justify-between items-center text-left"
                >
                  <span className="font-sans font-medium text-[17px] text-navy pr-8">{faq.q}</span>
                  <div className={`text-teal transform transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>
                    <Plus size={20} />
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? "auto" : 0, opacity: openFaq === index ? 1 : 0 }}
                  className="overflow-hidden"
                  transition={{ duration: 0.3 }}
                >
                  <p className="font-sans font-normal text-[15px] text-slate pb-5 leading-[1.65]">
                    {faq.a}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION CTA */}
      <section className="bg-navy py-24 md:py-32 px-6 md:px-16 border-b border-white/10" id="final-cta">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-display font-bold text-[40px] md:text-[52px] text-white leading-[1.1] mb-2">Your clearest vision</h2>
            <h2 className="font-display italic font-normal text-[40px] md:text-[52px] text-teal leading-[1.1] mb-6">starts with one appointment.</h2>
            <p className="font-sans font-normal text-[16px] text-white/70 max-w-lg mx-auto lg:mx-0">
              Whether it's a routine check or surgical consultation — we're ready.
            </p>
          </div>

          <div className="w-full lg:w-[480px]">
            <form className="bg-navy p-6 md:p-8 rounded-[12px] border border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-5">
                <div>
                  <label className="block font-sans font-medium text-[13px] text-white uppercase tracking-[1px] mb-2">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/20 text-white rounded-[4px] px-4 py-3 focus:outline-none focus:border-teal focus:shadow-[0_0_10px_rgba(13,115,119,0.3)] transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block font-sans font-medium text-[13px] text-white uppercase tracking-[1px] mb-2">Phone</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/20 text-white rounded-[4px] px-4 py-3 focus:outline-none focus:border-teal focus:shadow-[0_0_10px_rgba(13,115,119,0.3)] transition-all" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block font-sans font-medium text-[13px] text-white uppercase tracking-[1px] mb-2">Service</label>
                  <select className="w-full bg-white/5 border border-white/20 text-white rounded-[4px] px-4 py-3 focus:outline-none focus:border-teal focus:shadow-[0_0_10px_rgba(13,115,119,0.3)] transition-all appearance-none bg-no-repeat" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")", backgroundPosition: "right 1rem center", backgroundSize: "1em" }}>
                    <option className="bg-navy" value="lasik">LASIK Consultation</option>
                    <option className="bg-navy" value="routine">Routine Checkup</option>
                    <option className="bg-navy" value="cataract">Cataract Evaluation</option>
                  </select>
                </div>
                
                <button type="submit" className="w-full bg-teal text-white font-sans font-medium text-[16px] h-12 rounded-full shadow-glow mt-2 hover:bg-teal-light transition-colors">
                  Request Appointment
                </button>
                
                <div className="text-center mt-2">
                  <span className="font-sans font-normal text-[12px] text-white/50">We respond within 2 hours · No spam, ever</span>
                </div>
              </div>
            </form>
          </div>

        </div>
      </section>
      
      <Footer />
    </div>
  );
}
