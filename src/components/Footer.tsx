import { PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy pt-20 pb-8 px-6 text-white pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Info */}
          <div>
            <h2 className="font-display font-bold text-[24px] text-white tracking-wide mb-4">ClearVision</h2>
            <p className="font-sans font-normal text-[15px] text-slate mb-6">
              Precision eye care for every stage of life. Trusted by Chennai families for over 15 years.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.088 3.088 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-slate hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-sans font-medium text-[16px] text-white mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services/lasik" className="font-sans font-normal text-[14px] text-slate hover:text-teal-light transition-colors">LASIK Surgery</Link></li>
              <li><Link to="/services/cataract" className="font-sans font-normal text-[14px] text-slate hover:text-teal-light transition-colors">Cataract Treatment</Link></li>
              <li><Link to="/services/eye-exam" className="font-sans font-normal text-[14px] text-slate hover:text-teal-light transition-colors">Routine Eye Exam</Link></li>
              <li><Link to="/services/pediatric" className="font-sans font-normal text-[14px] text-slate hover:text-teal-light transition-colors">Pediatric Eye Care</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-sans font-medium text-[16px] text-white mb-6">Information</h3>
            <ul className="space-y-4">
              <li className="font-sans font-normal text-[14px] text-slate">Mon - Sat: 9:00 AM - 8:00 PM</li>
              <li className="font-sans font-normal text-[14px] text-slate">Sunday: 10:00 AM - 2:00 PM</li>
              <li className="font-sans font-normal text-[14px] text-slate mt-4">123 Vision Way, Health District<br/>Chennai, TN 600001</li>
              <li className="font-sans font-normal text-[14px] text-slate mt-4 pt-4 border-t border-white/10 uppercase tracking-[1px] text-[11px] font-medium">NABH Accredited Clinic</li>
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <div className="border-[2px] border-error rounded-[8px] p-4 bg-navy">
              <div className="flex items-center gap-2 mb-2">
                <PhoneCall size={18} className="text-error" />
                <h3 className="font-sans font-medium text-[14px] text-white">Eye Emergency?</h3>
              </div>
              <p className="font-sans font-normal text-[13px] text-slate mb-3">Call immediately — available 24/7</p>
              <a href="tel:+917010815965" className="font-sans font-bold text-[18px] text-white hover:text-error transition-colors">+91 70108 15965</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans font-normal text-[12px] text-slate">© 2025 ClearVision Eye Care</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="font-sans font-normal text-[12px] text-slate hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="font-sans font-normal text-[12px] text-slate hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
