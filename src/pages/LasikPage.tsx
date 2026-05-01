import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function LasikPage() {
  const [eligibilityAnswers, setEligibilityAnswers] = useState<Record<number, boolean | null>>({
    0: null, 1: null, 2: null, 3: null
  });

  const quizCompleted = Object.values(eligibilityAnswers).every(v => v !== null);
  const isCandidate = quizCompleted && Object.values(eligibilityAnswers).every(v => v === true);

  const handleAnswer = (index: number, value: boolean) => {
    setEligibilityAnswers(prev => ({ ...prev, [index]: value }));
  };

  const steps = [
    { num: "01", title: "Assessment", desc: "Comprehensive 3D mapping of your cornea." },
    { num: "02", title: "Procedure", desc: "Under 12 minutes total time for both eyes." },
    { num: "03", title: "Recovery", desc: "Rest for 24-48 hours. Mild discomfort only." },
    { num: "04", title: "Clear Vision", desc: "Wake up to 20/20 vision without glasses." }
  ];

  return (
    <div className="bg-cream min-h-screen pt-20">
      {/* HERO */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center px-6 text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1600&auto=format&fit=crop)' }}
        ></div>
        <div className="absolute inset-0 bg-navy opacity-80 z-10"></div>
        
        <div className="relative z-20 flex flex-col items-center">
          <span className="font-sans font-medium text-[11px] text-teal uppercase tracking-[2.5px] mb-6">Laser Vision Correction</span>
          <h1 className="font-display font-bold text-[40px] md:text-[56px] text-white leading-[1.1] mb-4 max-w-4xl">
            Life without glasses starts here.
          </h1>
          <h2 className="font-display italic font-normal text-[24px] md:text-[28px] text-teal mb-10">
            Bladeless LASIK. Proven results. One procedure.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#eligibility" className="bg-teal text-white font-sans font-medium text-[15px] px-[28px] py-[14px] rounded-full shadow-glow hover:scale-[1.03] transition-transform">
              Check If You're a Candidate
            </a>
            <a href="#stories" className="border-[2px] border-white text-white font-sans font-medium text-[15px] px-[28px] py-[14px] rounded-full hover:bg-white/10 transition-colors">
              Watch Patient Story
            </a>
          </div>
        </div>
      </section>

      {/* 1. WHAT IS LASIK */}
      <section className="py-24 px-6 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy mb-6">What is LASIK?</h2>
            <p className="font-sans font-normal text-[18px] text-slate leading-[1.65] mb-6">
              LASIK is a highly precise, bladeless laser procedure that permanently reshapes the cornea to correct myopia (nearsightedness), hyperopia (farsightedness), and astigmatism.
            </p>
            <p className="font-sans font-normal text-[16px] text-slate leading-[1.6] mb-8">
              By using an advanced femtosecond laser, we create a microscopic flap to access the underlying tissue. An excimer laser then gently reshapes the cornea with sub-micron accuracy, directing light properly onto the retina. The entire process takes less than 15 minutes, with most patients returning to normal activities within 48 hours.
            </p>
          </div>
          <div className="flex-1 w-full bg-cream rounded-[24px] p-8 flex items-center justify-center">
            {/* Clinical visual representation */}
            <div className="relative w-full max-w-[400px] aspect-square rounded-full border border-navy/20 flex flex-col items-center justify-center bg-white shadow-sm overflow-hidden">
               <img src="https://images.unsplash.com/photo-1614583224978-f05cea51a087?q=80&w=800&auto=format&fit=crop" alt="Eye anatomy close up" className="w-full h-full object-cover mix-blend-luminosity opacity-80" />
               <div className="absolute inset-0 bg-navy/10 mix-blend-multiply"></div>
               {/* overlay graphics */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-[2px] border-teal rounded-full opacity-60"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[1px] bg-teal opacity-60"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[140px] bg-teal opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AM I ELIGIBLE QUIZ */}
      <section id="eligibility" className="py-24 px-6 bg-cream-warm">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy mb-4">Are you a candidate?</h2>
            <p className="font-sans font-normal text-[16px] text-slate">Take this 30-second assessment to see if LASIK is right for you.</p>
          </div>

          <div className="bg-white rounded-[24px] p-8 md:p-12 shadow-sm">
            {[
              "Are you over 18?",
              "Is your prescription stable for 2+ years?",
              "Do you have adequate corneal thickness? (Click YES if unsure)",
              "Are you free of autoimmune conditions?"
            ].map((question, i) => (
              <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-b border-divider gap-4 last:border-b-0">
                <span className="font-sans font-medium text-[16px] text-navy max-w-sm">{question}</span>
                <div className="flex gap-3">
                  <button onClick={() => handleAnswer(i, false)} className={`px-6 py-2 rounded-full font-sans font-medium text-[14px] transition-colors ${eligibilityAnswers[i] === false ? 'bg-navy text-white' : 'bg-transparent border border-divider text-slate'}`}>No</button>
                  <button onClick={() => handleAnswer(i, true)} className={`px-6 py-2 rounded-full font-sans font-medium text-[14px] transition-colors ${eligibilityAnswers[i] === true ? 'bg-teal text-white shadow-glow' : 'bg-transparent border border-divider text-slate'}`}>Yes</button>
                </div>
              </div>
            ))}

            {quizCompleted && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10 p-6 rounded-[12px] bg-cream text-center border border-teal/20">
                <h3 className="font-display italic font-normal text-[24px] text-navy mb-2">
                  {isCandidate ? "You may be an excellent candidate." : "Let's explore other options together."}
                </h3>
                <p className="font-sans font-normal text-[15px] text-slate mb-6">
                  {isCandidate ? "Most patients with your profile achieve 20/20 vision. Book a free consultation for an exact clinical assessment." : "While LASIK might not be ideal, we offer other refractive procedures like PRK or ICLs that could work perfectly."}
                </p>
                <Link to="/book" className="bg-teal text-white px-8 py-3 rounded-full font-sans font-medium text-[15px] shadow-glow inline-block hover:bg-teal-light transition-colors">
                  Book Free Consultation &rarr;
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 3. THE PROCEDURE TIMELINE */}
      <section className="py-24 px-6 md:px-16 bg-navy-mid overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-display italic font-normal text-[32px] md:text-[42px] text-white">What happens on surgery day</h2>
          </div>
          
          <div className="relative">
            <div className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-white/20 z-0"></div>
            <div className="flex flex-col md:flex-row gap-8 lg:gap-12 relative z-10">
              {steps.map((step, i) => (
                <div key={i} className="flex-1 relative">
                  <div className="md:w-14 md:h-14 mb-4 flex items-center font-display font-bold text-[32px] md:text-[40px] text-teal leading-none bg-navy-mid md:pr-4">
                    {step.num}
                  </div>
                  <h3 className="font-sans font-medium text-[18px] md:text-[20px] text-white mb-2">{step.title}</h3>
                  <p className="font-sans font-normal text-[14px] text-slate md:text-[#8aa0b0]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPARISON TABLE */}
      <section className="py-24 px-6 md:px-16 bg-cream">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy mb-4">LASIK vs SMILE vs PRK</h2>
            <p className="font-sans font-normal text-[16px] text-slate">Understanding your surgical options.</p>
          </div>

          <div className="overflow-x-auto rounded-[12px] border border-divider shadow-sm bg-white">
            <table className="w-full text-left min-w-[700px]">
              <thead className="bg-navy">
                <tr>
                  <th className="font-sans font-medium text-[14px] text-white uppercase tracking-[1px] py-4 px-6">Method</th>
                  <th className="font-sans font-medium text-[14px] text-teal-light uppercase tracking-[1px] py-4 px-6 bg-navy-mid">LASIK (Recommended)</th>
                  <th className="font-sans font-medium text-[14px] text-white uppercase tracking-[1px] py-4 px-6">SMILE</th>
                  <th className="font-sans font-medium text-[14px] text-white uppercase tracking-[1px] py-4 px-6">PRK</th>
                </tr>
              </thead>
              <tbody className="font-sans font-normal text-[15px] text-navy">
                <tr className="border-b border-divider bg-cream hover:bg-cream-warm transition-colors">
                  <td className="py-5 px-6 font-medium text-charcoal">Recovery Time</td>
                  <td className="py-5 px-6 font-medium text-teal bg-teal/5">Fastest (24-48 hrs)</td>
                  <td className="py-5 px-6 text-slate">Fast (48-72 hrs)</td>
                  <td className="py-5 px-6 text-slate">Slower (5-7 days)</td>
                </tr>
                <tr className="border-b border-divider bg-white hover:bg-cream transition-colors">
                  <td className="py-5 px-6 font-medium text-charcoal">Pain Level</td>
                  <td className="py-5 px-6 font-medium text-teal bg-teal/5">Painless (mild pressure)</td>
                  <td className="py-5 px-6 text-slate">Painless</td>
                  <td className="py-5 px-6 text-slate">Mild to moderate pain</td>
                </tr>
                <tr className="border-b border-divider bg-cream hover:bg-cream-warm transition-colors">
                  <td className="py-5 px-6 font-medium text-charcoal">Best Candidate</td>
                  <td className="py-5 px-6 font-medium text-teal bg-teal/5">Standard prescription</td>
                  <td className="py-5 px-6 text-slate">Higher myopia</td>
                  <td className="py-5 px-6 text-slate">Thin corneas / athletes</td>
                </tr>
                <tr className="bg-white hover:bg-cream transition-colors">
                  <td className="py-5 px-6 font-medium text-charcoal">Cost Range</td>
                  <td className="py-5 px-6 font-medium text-teal bg-teal/5">Moderate</td>
                  <td className="py-5 px-6 text-slate">Premium</td>
                  <td className="py-5 px-6 text-slate">Lower</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. OUTCOMES */}
      <section id="stories" className="py-24 px-6 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display italic font-normal text-[32px] md:text-[42px] text-navy mb-12 text-center">Real patient outcomes</h2>
          
          <div className="grid grid-cols-1 mb-16 md:grid-cols-3 gap-6">
            {[
              { name: "Rahul S.", age: 28, outcome: "-4.5D &rarr; 20/20", quote: "The surgery was incredibly fast. Next day, I drove to work without glasses." },
              { name: "Priya M.", age: 34, outcome: "-6.0D, Astigmatism &rarr; 20/20", quote: "ClearVision's team was supportive throughout. Never felt a thing during the process." },
              { name: "Karthik V.", age: 41, outcome: "-2.5D &rarr; 20/15", quote: "My vision is actually better now than it ever was with contact lenses." }
            ].map((story, i) => (
              <div key={i} className="bg-cream p-8 rounded-[16px] border border-divider">
                <div className="font-sans font-medium text-[16px] text-navy mb-1">{story.name}, {story.age}</div>
                <div className="font-sans font-medium text-[14px] text-teal mb-6" dangerouslySetInnerHTML={{ __html: story.outcome.replace('&rarr;', '<span class="text-charcoal mx-1">&rarr;</span>') }}></div>
                <p className="font-sans font-normal text-[15px] text-slate italic leading-[1.6]">"{story.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL BOOKING FORM CTA */}
      <section className="bg-navy pt-24 pb-32 px-6 md:px-16" id="lasik-book">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-display font-bold text-[40px] md:text-[52px] text-white leading-[1.1] mb-2">Ready to see</h2>
            <h2 className="font-display italic font-normal text-[40px] md:text-[52px] text-teal leading-[1.1] mb-6">the world clearly?</h2>
            <p className="font-sans font-normal text-[16px] text-white/70 max-w-lg mx-auto lg:mx-0">
              Book your complimentary LASIK assessment today.
            </p>
          </div>

          <div className="w-full lg:w-[480px]">
            <form className="bg-navy p-6 md:p-8 rounded-[12px] border border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-5">
                <div>
                  <label className="block font-sans font-medium text-[13px] text-white uppercase tracking-[1px] mb-2">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/20 text-white rounded-[4px] px-4 py-3 focus:outline-none focus:border-teal focus:shadow-[0_0_10px_rgba(13,115,119,0.3)] transition-all" />
                </div>
                <div>
                  <label className="block font-sans font-medium text-[13px] text-white uppercase tracking-[1px] mb-2">Phone</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/20 text-white rounded-[4px] px-4 py-3 focus:outline-none focus:border-teal focus:shadow-[0_0_10px_rgba(13,115,119,0.3)] transition-all" />
                </div>
                <div>
                  <label className="block font-sans font-medium text-[13px] text-white uppercase tracking-[1px] mb-2">Service</label>
                  <select defaultValue="lasik" className="w-full bg-white/5 border border-white/20 text-white rounded-[4px] px-4 py-3 focus:outline-none focus:border-teal focus:shadow-[0_0_10px_rgba(13,115,119,0.3)] transition-all appearance-none bg-no-repeat" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")", backgroundPosition: "right 1rem center", backgroundSize: "1em" }}>
                    <option className="bg-navy" value="lasik">LASIK Consultation</option>
                  </select>
                </div>
                
                <button type="submit" className="w-full bg-teal text-white font-sans font-medium text-[16px] h-12 rounded-full shadow-glow mt-2 hover:bg-teal-light transition-colors">
                  Request Appointment
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
