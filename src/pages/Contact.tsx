import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Headset, Terminal, Rocket, Clock } from 'lucide-react';

export function Contact() {
  return (
    <div className="pb-32">
      {/* Hero */}
      <section className="bg-white py-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-blue-600 font-bold uppercase tracking-widest text-[10px] bg-blue-50 px-3 py-1 rounded inline-block mb-6">Global Headquarters</span>
            <h1 className="text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">Ready to Start Your <span className="text-blue-600">Next Great App?</span></h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
              Do you need a unique software solution for your company? We leverage deep industry knowledge and technical expertise to build what matters.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-8 grid lg:grid-cols-12 gap-16 items-start">
        {/* Form */}
        <div className="lg:col-span-8">
           <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100">
              <h2 className="text-3xl font-bold text-slate-900 mb-10 leading-tight">Request a Professional <br />Technical Consultation</h2>
              
              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 pl-1">Full Name</label>
                    <input type="text" placeholder="Enter your full name" className="w-full bg-slate-50 border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all font-semibold" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 pl-1">Email Address</label>
                    <input type="email" placeholder="Enter your professional email" className="w-full bg-slate-50 border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all font-semibold" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 pl-1">Subject</label>
                    <select className="w-full bg-slate-50 border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all font-semibold appearance-none">
                      <option>Select a subject</option>
                      <option>New Project Inquiry</option>
                      <option>Technical Partnership</option>
                      <option>SME Services</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 pl-1">Service Interest</label>
                    <select className="w-full bg-slate-50 border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all font-semibold appearance-none">
                      <option>Select a service</option>
                      <option>Web Development</option>
                      <option>Mobile Apps</option>
                      <option>IT Consulting</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 pl-1">Project Brief</label>
                  <textarea placeholder="Tell us about your project requirements or inquiry..." rows={6} className="w-full bg-slate-50 border-none rounded-2xl p-6 focus:ring-2 focus:ring-blue-600 transition-all font-semibold" />
                </div>

                <button className="w-full md:w-auto bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold tracking-tight hover:brightness-110 shadow-2xl shadow-blue-600/20 active:scale-95 transition-all flex items-center justify-center gap-3">
                  Submit RFP <Send className="w-5 h-5" />
                </button>
              </form>
           </div>
        </div>

        {/* Sidebar Info */}
        <aside className="lg:col-span-4 space-y-8">
           <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
              <h3 className="text-2xl font-bold mb-10">Quick Connect</h3>
              <div className="space-y-10">
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400 shrink-0">
                       <Mail className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Email Enquiry</div>
                       <div className="font-bold text-lg">hello@genuityweb.com</div>
                    </div>
                 </div>
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400 shrink-0">
                       <Phone className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Call Representative</div>
                       <div className="font-bold text-lg">+92 333 2344157</div>
                    </div>
                 </div>
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400 shrink-0">
                       <Clock className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Operating Hours</div>
                       <div className="font-bold text-lg">Mon - Fri: 9:00 AM - 6:00 PM</div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-6">Project Expectations</h4>
              <ul className="space-y-6">
                 {[
                   { t: 'Discovery Call', d: '30-min strategy session', i: <Headset className="w-5 h-5" /> },
                   { t: 'Technical Brief', d: 'Custom roadmap & quote', i: <Terminal className="w-5 h-5" /> },
                   { t: 'Rapid Start', d: 'Onboarding within 72 hours', i: <Rocket className="w-5 h-5" /> }
                 ].map((item) => (
                   <li key={item.t} className="flex gap-4">
                      <div className="text-blue-600 mt-1">{item.i}</div>
                      <div>
                         <div className="text-sm font-bold text-slate-900">{item.t}</div>
                         <div className="text-xs font-semibold text-slate-500">{item.d}</div>
                      </div>
                   </li>
                 ))}
              </ul>
           </div>
        </aside>
      </section>

      {/* Global Presence */}
      <section className="max-w-7xl mx-auto px-8 mt-32">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Our Presence</h2>
          <p className="text-slate-600">Strategic locations serving clients both locally and internationally.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
           <div className="bg-white p-12 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-10 group">
              <div className="w-32 h-32 rounded-3xl overflow-hidden grayscale group-hover:grayscale-0 transition-all shrink-0">
                 <img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=400&q=80" alt="Karachi Office" className="w-full h-full object-cover" />
              </div>
              <div>
                 <div className="text-blue-600 font-bold uppercase tracking-widest text-[10px] mb-2">Regional Headquarters</div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-2">Karachi, Pakistan</h3>
                 <p className="text-sm text-slate-500 font-medium mb-6">Business Center, Main Boulevard PK.</p>
                 <button className="text-sm font-bold text-slate-900 flex items-center gap-2 hover:gap-4 transition-all uppercase tracking-tighter">
                    <MapPin className="w-4 h-4 text-blue-600" /> View on Map
                 </button>
              </div>
           </div>
           <div className="bg-slate-900 p-12 rounded-[2rem] text-white flex flex-col md:flex-row items-center gap-10 group">
              <div className="w-32 h-32 rounded-3xl overflow-hidden grayscale group-hover:grayscale-0 transition-all shrink-0 border border-white/10">
                 <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" alt="Global Support" className="w-full h-full object-cover" />
              </div>
              <div>
                 <div className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mb-2">Digital Services</div>
                 <h3 className="text-2xl font-bold mb-2">Global Support</h3>
                 <p className="text-sm text-slate-400 font-medium mb-6">Serving EMEA, APAC & Americas.</p>
                 <button className="text-sm font-bold text-white flex items-center gap-2 hover:gap-4 transition-all uppercase tracking-tighter">
                    <Mail className="w-4 h-4 text-blue-400" /> Message Online
                 </button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
