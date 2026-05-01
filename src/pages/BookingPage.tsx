import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [isWhatsappLoading, setIsWhatsappLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-cream min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 relative flex flex-col md:flex-row gap-12 lg:gap-24">
        
        {/* Left Column - Trust Panel (Sticky) */}
        <div className="w-full md:w-[40%] flex flex-col">
          <div className="md:sticky md:top-32">
            <h1 className="font-display italic font-normal text-[36px] text-navy mb-4 leading-[1.2]">
              You're one step away.
            </h1>
            <p className="font-sans font-normal text-[16px] text-slate mb-10 leading-[1.6]">
              We'll call you back within 2 hours to confirm your slot.
            </p>
            
            <div className="flex flex-col gap-6 mb-12">
              {[
                { num: "01", text: "Fill the form (2 minutes)" },
                { num: "02", text: "We call to confirm your slot" },
                { num: "03", text: "Arrive at the clinic" },
                { num: "04", text: "Leave with clarity" },
              ].map((step, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <span className="font-sans font-medium text-[16px] text-teal mt-0.5">{step.num}</span>
                  <span className="font-sans font-medium text-[16px] text-navy flex-1 border-b border-divider pb-5">{step.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 bg-white p-5 rounded-[12px] border border-divider mb-8">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop" 
                alt="Doctor" 
                className="w-14 h-14 object-cover rounded-full"
                style={{ filter: 'sepia(8%) brightness(98%)' }}
              />
              <span className="font-sans font-normal text-[14px] text-slate">You'll be seen by a senior specialist</span>
            </div>

            {/* Clinic Location & Contact */}
            <div className="w-full h-[320px] md:h-[400px] bg-white rounded-[12px] overflow-hidden border border-divider mb-6 shadow-sm">
               <iframe 
                 title="Clinic Location"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6800045437!2d80.2079!3d13.0569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzI0LjgiTiA4MMKwMTInMjguNCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                 className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500" 
                 loading="lazy"
               ></iframe>
            </div>

            <div className="bg-navy p-6 md:p-8 rounded-[12px] text-white shadow-card">
              <h3 className="font-display font-bold text-[22px] mb-5 text-teal">ClearVision Head Clinic</h3>
              <div className="flex flex-col gap-3 font-sans font-normal text-[15px] text-white/80">
                <p className="flex items-start gap-2">
                   <span className="text-teal font-bold mt-1">•</span> 
                   123 Medical Plaza, Health District, Chennai 600001
                </p>
                <p className="flex items-start gap-2">
                   <span className="text-teal font-bold mt-1">•</span> 
                   Mon - Sat: 9:00 AM - 7:00 PM
                </p>
                <div className="w-full h-[1px] bg-white/10 my-3"></div>
                <p className="flex items-start gap-2 text-white">
                   <span className="text-teal font-bold mt-1">•</span> 
                   +91 70108 15965
                </p>
                <p className="flex items-start gap-2 text-white">
                   <span className="text-teal font-bold mt-1">•</span> 
                   clearvision.care@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Form */}
        <div className="w-full md:w-[60%]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[24px] p-8 md:p-12 shadow-sm border border-divider"
              >
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div>
                    <label className="block font-sans font-medium text-[14px] text-navy mb-2">Full Name</label>
                    <input required type="text" className="w-full border border-divider rounded-[8px] px-4 py-3.5 font-sans font-normal text-[16px] text-charcoal focus:outline-none focus:border-teal focus:shadow-[0_0_0_1px_#0D7377] transition-all bg-white" placeholder="Name" />
                  </div>
                  
                  <div>
                    <label className="block font-sans font-medium text-[14px] text-navy mb-2">Mobile Number</label>
                    <input required type="tel" className="w-full border border-divider rounded-[8px] px-4 py-3.5 font-sans font-normal text-[16px] text-charcoal focus:outline-none focus:border-teal focus:shadow-[0_0_0_1px_#0D7377] transition-all bg-white mb-2" placeholder="+91" />
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-teal" defaultChecked />
                      <span className="font-sans font-normal text-[14px] text-slate">Contact me via WhatsApp</span>
                    </label>
                  </div>

                  <div>
                    <label className="block font-sans font-medium text-[14px] text-navy mb-2">Reason for Visit</label>
                    <select required defaultValue="" className="w-full border border-divider rounded-[8px] px-4 py-3.5 font-sans font-normal text-[16px] text-charcoal focus:outline-none focus:border-teal focus:shadow-[0_0_0_1px_#0D7377] transition-all bg-white appearance-none bg-no-repeat" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231C2B33' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")", backgroundPosition: "right 1rem center", backgroundSize: "1em" }}>
                      <option value="" disabled>Select an option</option>
                      <option value="routine">Routine Eye Exam</option>
                      <option value="lasik">LASIK Inquiry</option>
                      <option value="cataract">Cataract</option>
                      <option value="pediatric">Child's Eye Check</option>
                      <option value="emergency">Emergency</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans font-medium text-[14px] text-navy mb-2">Preferred Date</label>
                    <input required type="date" className="w-full border border-divider rounded-[8px] px-4 py-3.5 font-sans font-normal text-[16px] text-charcoal focus:outline-none focus:border-teal focus:shadow-[0_0_0_1px_#0D7377] transition-all bg-white" />
                  </div>

                  <div>
                    <label className="block font-sans font-medium text-[14px] text-navy mb-3">Preferred Time Slot</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'morning', label: 'Morning 9-12' },
                        { id: 'afternoon', label: 'Afternoon 12-4' },
                        { id: 'evening', label: 'Evening 4-7' },
                      ].map(slot => (
                         <div
                           key={slot.id}
                           onClick={() => setTimeSlot(slot.id)}
                           className={`cursor-pointer rounded-full py-2 px-1 text-center font-sans font-medium text-[13px] transition-all border ${timeSlot === slot.id ? 'bg-teal border-teal text-white shadow-glow' : 'bg-transparent border-divider text-charcoal hover:border-teal/50'}`}
                         >
                           {slot.label}
                         </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans font-medium text-[14px] text-navy mb-2">How did you hear about us?</label>
                    <select defaultValue="" className="w-full border border-divider rounded-[8px] px-4 py-3.5 font-sans font-normal text-[16px] text-charcoal focus:outline-none focus:border-teal focus:shadow-[0_0_0_1px_#0D7377] transition-all bg-white appearance-none bg-no-repeat" style={{ backgroundImage: "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231C2B33' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")", backgroundPosition: "right 1rem center", backgroundSize: "1em" }}>
                      <option value="" disabled>Select an option</option>
                      <option value="google">Google Search</option>
                      <option value="friend">Friend / Family</option>
                      <option value="social">Social Media</option>
                      <option value="doctor">Doctor Referral</option>
                    </select>
                  </div>

                  <button 
                     type="submit" 
                     className="w-full bg-teal text-white font-sans font-medium text-[16px] h-12 rounded-full shadow-glow mt-4 hover:bg-teal-light transition-colors"
                  >
                    Request My Appointment
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[24px] p-12 shadow-sm border border-divider flex flex-col items-center justify-center min-h-[500px] text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={40} className="text-success" />
                </motion.div>
                <h2 className="font-display italic font-normal text-[32px] text-navy mb-4">Request Received</h2>
                <p className="font-sans font-normal text-[16px] text-slate mb-8 max-w-sm text-center text-success">
                  We've received your request. Expect a call within 2 hours.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="font-sans font-medium text-[14px] text-teal hover:text-teal-light transition-colors"
                >
                  Submit another request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
