import { Phone, MessageCircle } from 'lucide-react';

export default function MobileCTABar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-teal flex items-stretch h-14 pb-[env(safe-area-inset-bottom)]">
      <a 
        href="tel:+917010815965" 
        className="flex-1 flex justify-center items-center gap-2 text-white font-sans font-medium text-[15px]"
      >
        <Phone size={18} />
        Call Now
      </a>
      <div className="w-[1px] bg-white/30 my-3"></div>
      <a 
        href="https://wa.me/917010815965?text=Hello%20ClearVision%2C%20I%20would%20like%20to%20book%20an%20eye%20consultation.%20Please%20guide%20me%20with%20the%20next%20steps."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex justify-center items-center gap-2 text-white font-sans font-medium text-[15px]"
      >
        <MessageCircle size={18} />
        WhatsApp
      </a>
    </div>
  );
}
