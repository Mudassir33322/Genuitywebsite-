import { motion } from 'motion/react';
import { Target, Users, MapPin, Award, Shield, CheckCircle2 } from 'lucide-react';
import React from 'react';

export function About() {
  return (
    <div className="pb-32">
      {/* Identity Hero */}
      <section className="bg-white py-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4 block">Our Identity</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
              Engineered for absolute technical <span className="text-blue-600">clarity.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg mb-10">
              Genuity Web is a high-end digital consultancy dedicated to providing C-suite executives and IT directors with the precision tools required for modern enterprise efficiency.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-blue-600">10+</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Years of<br />Expertise</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-blue-600">450+</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Solutions<br />Deployed</span>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 group">
              <img
                src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80"
                alt="Modern corporate office"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-blue-600 p-10 rounded-3xl shadow-2xl text-white hidden lg:block z-20 max-w-sm">
              <p className="text-2xl font-bold tracking-tight italic">"Precision is not an act, it is a habit."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-32 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
              <Target className="w-48 h-48" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              To empower organizations of all sizes to harness the power of software and digital experiences, so they can innovate, compete and succeed in today's fast-moving world.
            </p>
            <ul className="space-y-4">
              {['Strategic Guidance', 'Reliable Delivery', 'Scalable Processes'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-500 uppercase tracking-widest">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-blue-600 p-12 rounded-3xl shadow-2xl shadow-blue-600/20 text-white relative flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <p className="text-xl leading-relaxed opacity-90">
              To be the most trusted partner for software development in our region, known for reliability, creativity and delivering exceptional value that moves business forward.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Our Core Values</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: 'Integrity', icon: <Shield className="w-10 h-10" />, desc: 'Honest, clear, and transparent in everything we do. We prioritize trust above all else.' },
              { title: 'Excellence', icon: <Award className="w-10 h-10" />, desc: 'We always strive to go beyond "just working". We build for the long-term impact.' },
              { title: 'Innovation', icon: <Target className="w-10 h-10" />, desc: 'We keep learning, adapting, and exploring new technologies to keep you ahead.' }
            ].map((value) => (
              <div key={value.title} className="text-center group">
                <div className="w-24 h-24 bg-slate-50 rounded-3xl flex items-center justify-center text-blue-600 mx-auto mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-[15deg]">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed px-4">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-[3rem] p-16 md:p-24 text-white relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800 rounded-full blur-[120px]" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Serving Partners Locally and Globally</h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Based in Karachi, Pakistan, we're proud of our regional roots and our ability to connect with global ambitions. We bring world-class software solutions to businesses of all sizes.
            </p>
            <div className="flex flex-wrap justify-center gap-12">
              <div className="flex items-center gap-4 border border-white/10 bg-white/5 py-4 px-8 rounded-2xl">
                <MapPin className="w-6 h-6 text-blue-500" />
                <div className="text-left">
                  <div className="text-sm font-bold">Karachi HQ</div>
                  <div className="text-xs text-slate-500">Business Center, Main Blvd</div>
                </div>
              </div>
              <div className="flex items-center gap-4 border border-white/10 bg-white/5 py-4 px-8 rounded-2xl">
                <Users className="w-6 h-6 text-blue-500" />
                <div className="text-left">
                  <div className="text-sm font-bold">Global Ready</div>
                  <div className="text-xs text-slate-500">Serving EMEA & APAC Markets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
