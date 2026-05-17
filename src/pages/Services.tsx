import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, Terminal, Smartphone, Briefcase, ShieldCheck, Database, Layers, Cloud, Zap, Award } from 'lucide-react';
import { SERVICES } from '../data';

export function Services() {
  return (
    <div className="pb-32">
      {/* Header */}
      <section className="bg-slate-950 py-32 px-8 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-4 block">Expertise & Execution</span>
            <h1 className="text-6xl font-bold tracking-tight mb-8">World-Class Digital <span className="text-blue-500">Engineering</span></h1>
            <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
              We architect, build, and secure the digital foundations for global enterprises. Technical precision meets strategic foresight in every line of code.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services Loop */}
      <section className="max-w-7xl mx-auto px-8 relative -mt-20 z-20 space-y-24">
        {SERVICES.map((service, idx) => (
          <div
            key={service.id}
            id={service.id}
            className={`grid lg:grid-cols-12 gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
          >
            <div className={`lg:col-span-7 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
              <div className="bg-white p-12 rounded-[2rem] shadow-2xl shadow-slate-200 border border-slate-100 h-full">
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    {service.icon === 'terminal' && <Terminal className="w-10 h-10" />}
                    {service.icon === 'smartphone' && <Smartphone className="w-10 h-10" />}
                    {service.icon === 'briefcase' && <Briefcase className="w-10 h-10" />}
                    {service.icon === 'shield-check' && <ShieldCheck className="w-10 h-10" />}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">{service.title}</h2>
                    <div className="text-xs font-bold uppercase tracking-widest text-blue-600 border-b-2 border-blue-600 inline-block">Service Specification</div>
                  </div>
                </div>
                
                <p className="text-lg text-slate-600 leading-relaxed mb-10">
                  {service.longDescription || service.description}
                </p>

                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                       <Zap className="w-3 h-3" /> Core Capabilities
                    </h4>
                    <ul className="space-y-4">
                      {service.features?.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <CheckCircle2 className="w-5 h-5 text-blue-600" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                       <Award className="w-3 h-3" /> Business Result
                    </h4>
                    <ul className="space-y-4">
                      {service.benefits?.map((b) => (
                        <li key={b} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <ChevronRight className="w-5 h-5 text-blue-400" /> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <aside className={`lg:col-span-5 ${idx % 2 !== 0 ? 'lg:order-1 outline-none' : ''}`}>
               <div className="bg-slate-50 p-10 rounded-[2rem] border border-slate-200">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8">Technical Approach</h3>
                  <div className="space-y-10">
                    {[
                      { step: '01', title: 'Deep Discovery', icon: <Database className="w-6 h-6" />, desc: 'We audit legacy systems and identify critical bottlenecks before writing any code.' },
                      { step: '02', title: 'Modular Design', icon: <Layers className="w-6 h-6" />, desc: 'Architecting for isolation, ensuring subsystems can be updated independently.' },
                      { step: '03', title: 'Cloud-First Ops', icon: <Cloud className="w-6 h-6" />, desc: 'Automated CI/CD pipelines with integrated performance monitoring and security.' }
                    ].map((step) => (
                      <div key={step.step} className="flex gap-6 group">
                        <div className="text-4xl font-black text-blue-100 group-hover:text-blue-200 transition-colors shrink-0 leading-none">{step.step}</div>
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-blue-600">{step.icon}</span>
                            <h5 className="font-bold text-slate-900">{step.title}</h5>
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed font-semibold">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
            </aside>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-32 mt-32 px-8 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold tracking-tight mb-8">Ready to Architect Your Future?</h2>
          <p className="text-xl opacity-90 mb-12 max-w-xl mx-auto">Consult with our lead engineers today to map out your digital transformation roadmap.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-white text-blue-600 px-12 py-5 rounded-xl font-bold shadow-2xl hover:bg-slate-50 transition-all">Schedule Consultation</button>
            <button className="bg-transparent border-2 border-white/30 text-white px-12 py-5 rounded-xl font-bold hover:bg-white/10 transition-all">Download Services PDF</button>
          </div>
        </div>
      </section>
    </div>
  );
}
