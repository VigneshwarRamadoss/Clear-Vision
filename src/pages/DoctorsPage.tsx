import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function DoctorsPage() {
  const doctors = [
    {
      id: "arvind-kumar",
      name: "Dr. Arvind Kumar",
      specialty: "Senior Ophthalmologist · LASIK Specialist",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
      badges: ["MS Ophthalmology", "LASIK Certified", "20+ YRS EXP"],
      bio: "Pioneer in bladeless LASIK in South India, with over 15,000 successful surgeries performed. Regular speaker at international ophthalmology conferences and deeply committed to patient education.",
    },
    {
      id: "sarah-menon",
      name: "Dr. Sarah Menon",
      specialty: "Consultant · Cornea & Cataract",
      image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=600&auto=format&fit=crop",
      badges: ["DNB", "Fellow Cornea", "12 YRS EXP"],
      bio: "Specializes in complex cataract cases and routine eye health maintenance. Known for her gentle approach to anxious patients and expertise in multifocal lens implants.",
    },
    {
      id: "vikram-rao",
      name: "Dr. Vikram Rao",
      specialty: "Pediatric Ophthalmologist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
      badges: ["MD", "Pediatric Specialist", "15 YRS EXP"],
      bio: "Dedicated entirely to preserving and correcting children's vision. Expert in strabismus (squint) correction and managing progressive myopia in young adults.",
    },
    {
      id: "meera-patel",
      name: "Dr. Meera Patel",
      specialty: "Glaucoma Specialist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
      badges: ["MS", "Fellow Glaucoma", "10 YRS EXP"],
      bio: "Focuses on the early detection and medical/surgical management of glaucoma. Passionate about preventing irreversible vision loss through proactive screening programs.",
    }
  ];

  return (
    <div className="bg-cream min-h-screen pt-24 pb-32 relative overflow-hidden">
      {/* Decorative background blobs to make glassmorphism visible */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-teal/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-navy/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-12 md:mb-16 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block font-sans font-medium text-[11px] text-teal uppercase tracking-[2.5px] mb-4">Your Care Team</span>
            <h1 className="font-display italic font-normal text-[40px] md:text-[56px] text-navy mb-6">Match with your specialist</h1>
            <p className="font-sans font-normal text-[18px] text-slate max-w-2xl mx-auto leading-[1.65]">
              Every doctor at ClearVision shares the same philosophy: uncompromising clinical standards paired with genuine empathy for your concerns.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {doctors.map((doc, i) => (
            <motion.div 
              key={doc.id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col p-6 -m-6 rounded-[24px] transition-all duration-300 bg-white/40 backdrop-blur-md border border-white/60 hover:-translate-y-2 hover:bg-white/80 hover:shadow-glow hover:border-white"
            >
              <div className="rounded-[16px] overflow-hidden border-[2px] border-navy-mid aspect-[3/4] mb-6 relative bg-navy/5">
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ filter: 'sepia(8%) brightness(98%)' }}
                />
              </div>
              
              <div className="flex-1 flex flex-col">
                <h2 className="font-sans font-medium text-[22px] text-navy mb-1">{doc.name}</h2>
                <p className="font-sans font-normal text-[15px] text-teal mb-4">{doc.specialty}</p>
                
                <div className="flex flex-wrap gap-2 mb-5">
                  {doc.badges.map(badge => (
                    <span key={badge} className="bg-[#B8943F]/10 border border-gold/30 text-gold font-sans font-medium text-[11px] uppercase tracking-[1px] px-2 py-1 rounded-full">
                      {badge}
                    </span>
                  ))}
                </div>
                
                <p className="font-sans font-normal text-[15px] text-slate leading-[1.6] mb-6 flex-1">
                  {doc.bio}
                </p>
                
                <Link to="/book" className="font-sans font-medium text-[15px] text-teal inline-flex items-center group-hover:text-teal-light transition-colors mt-auto">
                  Book Consultation &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
