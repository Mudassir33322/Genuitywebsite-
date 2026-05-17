import { motion } from 'motion/react';
import { ExternalLink, Terminal, Shield, BarChart, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data';

export function CaseStudies() {
  return (
    <div className="pb-32">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-8 pt-32 mb-24">
        <div className="max-w-3xl">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-[10px] bg-blue-50 px-3 py-1 rounded inline-block mb-6">Archive 2025</span>
          <h1 className="text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">Technical Deep-Dives & <span className="text-blue-600">Success Stories.</span></h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">A transparent look at how we solve complex enterprise challenges through modular architecture and precision engineering.</p>
        </div>
      </section>

      {/* Featured Project */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100 grid lg:grid-cols-12 mb-20 group"
          >
            <div className="lg:col-span-7 relative h-[400px] lg:h-auto overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-transparent flex items-center p-16">
                <div className="text-white max-w-md">
                   <div className="flex items-center gap-3 mb-6">
                      <div className="px-3 py-1 bg-blue-600 text-[10px] font-bold uppercase tracking-widest rounded">Featured Insight</div>
                      <span className="text-white/60 text-xs font-bold tracking-widest uppercase">{project.category}</span>
                   </div>
                   <h2 className="text-4xl font-bold mb-4">{project.title}</h2>
                   <p className="text-lg text-white/80 leading-relaxed mb-8">{project.description}</p>
                   <button className="flex items-center gap-2 font-bold px-8 py-3 bg-white text-slate-900 rounded-xl group/btn transition-all">
                      Full Technical Brief <ExternalLink className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-16 flex flex-col justify-center">
               <div className="space-y-12">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6">The Challenge</h3>
                    <p className="text-slate-600 font-medium leading-relaxed italic border-l-4 border-blue-600/20 pl-6">
                      "{project.challenge || 'Client faced excessive downtime and security bottlenecks in their legacy operations environment.'}"
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6">Key Performance Indicators</h3>
                    <div className="grid grid-cols-2 gap-8">
                       {project.stats?.map((stat) => (
                         <div key={stat.label}>
                            <div className="text-4xl font-black text-slate-900 tracking-tighter mb-2">{stat.value}</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
                         </div>
                       ))}
                    </div>
                  </div>
                  <div>
                    <button className="flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all">
                      View full documentation <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
               </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Methodology Section */}
      <section className="bg-slate-900 py-32 px-8">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-24">
              <h2 className="text-4xl font-bold tracking-tight text-white mb-6 uppercase tracking-wider">Engineering Methodology</h2>
              <p className="text-slate-400 max-w-xl mx-auto">Our 12-month delivery roadmap for enterprise transformations focuses on risk mitigation and incremental stability.</p>
           </div>
           
           <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
                 {[
                   { t: 'Modular Architecture', d: 'Isolating legacy monoliths from modern service layers to prevent cascading failures.', i: <Terminal className="w-6 h-6" /> },
                   { t: 'Zero-Trust Security', i: <Shield className="w-6 h-6" />, d: 'Implementing per-service auth protocols that protect data even if the perimeter is breached.' },
                   { t: 'High-Fidelity Telemetry', i: <BarChart className="w-6 h-6" />, d: 'Real-time observability into system health with sub-100ms reporting intervals.' },
                   { t: 'Elastic Scaling', i: <Zap className="w-6 h-6" />, d: 'Automatically adjusting infrastructure resources in response to real-time transaction volume.' }
                 ].map((box) => (
                   <div key={box.t} className="bg-white/5 border border-white/10 p-10 rounded-3xl group hover:bg-white/10 transition-colors">
                      <div className="text-blue-500 mb-6">{box.i}</div>
                      <h4 className="text-xl font-bold text-white mb-4">{box.t}</h4>
                      <p className="text-sm text-slate-400 leading-relaxed font-semibold">{box.d}</p>
                   </div>
                 ))}
              </div>
              <div className="lg:col-span-4">
                 <div className="bg-blue-600 p-12 rounded-[2rem] text-white">
                    <h3 className="text-2xl font-bold mb-8">Phase Execution</h3>
                    <div className="space-y-10">
                       {[
                         { p: '01', t: 'Audit & Gap Analysis', d: 'Week 1-4' },
                         { p: '02', t: 'Modular Build-Out', d: 'Week 5-24' },
                         { p: '03', t: 'Transition & Scale', d: 'Ongoing' }
                       ].map((p) => (
                         <div key={p.p} className="flex gap-4">
                            <div className="text-blue-300 font-black text-2xl">{p.p}</div>
                            <div>
                               <div className="font-bold mb-1">{p.t}</div>
                               <div className="text-xs uppercase tracking-widest text-white/60 font-bold">{p.d}</div>
                            </div>
                         </div>
                       ))}
                    </div>
                    <div className="mt-12">
                       <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:brightness-110 transition-all">Request Process PDF</button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-32 px-8 text-center max-w-4xl mx-auto">
         <div className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-10 block">Client Feedback</div>
         <p className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-12">
           "Genuity Web didn't just rebuild our app; they re-architected our entire vision for scaling in a multi-cloud environment. Absolute technical precision."
         </p>
         <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">MD</div>
            <div className="text-left">
               <div className="font-bold text-slate-900">Managing Director</div>
               <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Fintech Corp</div>
            </div>
         </div>
      </section>
    </div>
  );
}
