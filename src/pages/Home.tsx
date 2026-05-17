import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronRight, Laptop, Smartphone, LineChart, Shield, Target, Award, Rocket, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, PROJECTS, INDUSTRIES } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function Home() {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 px-8 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 font-bold uppercase tracking-widest text-[10px] rounded mb-6">
              Empowering Digital Growth
            </span>
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05] mb-8">
              Scale Your Business with <span className="text-blue-600">Smarter Systems</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              We help businesses improve operations, marketing, and performance through services, advisory, and custom software solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold tracking-tight hover:brightness-110 shadow-2xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 group"
              >
                Book Consultation <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold tracking-tight hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                Explore Solutions
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, filter: 'blur(20px)', scale: 0.9 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
              alt="Dashboard interface"
              className="rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-slate-100 w-full"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-2xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Proven Results</div>
                  <div className="text-xs text-slate-500">60+ Custom Apps Built</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-6">
              When growth increases, manual systems start breaking.
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Businesses don’t fail because of effort. They slow down because their systems are not built to scale. We replace scattered data and operational stress with precision engineering.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: 'Delayed Projects', icon: 'clock' },
                { title: 'Scattered Data', icon: 'database' },
                { title: 'Slow Reporting', icon: 'file-text' },
                { title: 'Operational Pressure', icon: 'zap' }
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-blue-200 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm tracking-tight text-slate-700">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-3xl p-12 text-white relative overflow-hidden">
            <h3 className="text-2xl font-bold mb-8">Our Mission</h3>
            <p className="text-lg text-slate-300 leading-relaxed mb-10">
              To empower organizations of all sizes to harness the power of software and digital experiences, so they can innovate, compete and succeed in today's fast-moving world.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-blue-400 font-bold hover:gap-4 transition-all">
              Learn more about us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries / Who we help */}
      <section className="bg-slate-50 py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Scalable solutions tailored for sectors demanding the highest levels of reliability and data integrity.</p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {INDUSTRIES.map((industry) => (
              <motion.div
                key={industry.name}
                variants={itemVariants}
                className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:bg-blue-600 transition-all hover:-translate-y-2 duration-300"
              >
                <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-white/10 group-hover:text-white transition-colors">
                  {industry.icon === 'landmark' && <LineChart className="w-10 h-10" />}
                  {industry.icon === 'activity' && <CheckCircle2 className="w-10 h-10" />}
                  {industry.icon === 'factory' && <Laptop className="w-10 h-10" />}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-white">{industry.name}</h3>
                <div className="space-y-6 mt-auto">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white/60 mb-2">Key Solutions</div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {industry.solutions.slice(0, 2).map((sol) => (
                      <span key={sol} className="px-3 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold group-hover:bg-white/10 group-hover:text-white">{sol}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Loop */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Technical Services</h2>
            <p className="text-slate-600">Expert engineering for the modern enterprise. We architect, build, and secure your digital foundations.</p>
          </div>
          <Link
            to="/services"
            className="text-blue-600 font-bold hover:underline inline-flex items-center gap-2"
          >
            View All Services <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
              <div className="flex items-start gap-8">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {service.icon === 'terminal' && <Laptop className="w-8 h-8" />}
                  {service.icon === 'smartphone' && <Smartphone className="w-8 h-8" />}
                  {service.icon === 'briefcase' && <Briefcase className="w-8 h-8" />}
                  {service.icon === 'shield-check' && <Shield className="w-8 h-8" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features?.slice(0, 2).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-blue-600" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-900 text-white py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-blue-600 p-8 rounded-2xl text-center">
                  <div className="text-4xl font-bold mb-2">10+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-blue-100">Years Experience</div>
                </div>
                <div className="bg-slate-800 p-8 rounded-2xl text-center border border-slate-700">
                  <div className="text-4xl font-bold mb-2">60+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Apps Built</div>
                </div>
              </div>
              <div className="pt-12 space-y-4">
                <div className="bg-slate-800 p-8 rounded-2xl text-center border border-slate-700">
                  <div className="text-4xl font-bold mb-2">450+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Solutions</div>
                </div>
                <div className="bg-blue-600 p-8 rounded-2xl text-center">
                  <div className="text-4xl font-bold mb-2">100%</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-blue-100">SLA Success</div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-4 block">The Genuity Advantage</span>
            <h2 className="text-4xl font-bold tracking-tight mb-8">Why Choose Genuity Web?</h2>
            <div className="space-y-8">
              {[
                { title: 'Strategy + Execution', desc: 'We don\'t just plan; we build robust systems that work.' },
                { title: 'Industry-Focused', desc: 'Deep expertise in Takaful, Finance, and Enterprise sectors.' },
                { title: 'Modular Design', desc: 'Scalable architecture that grows with your business ambitions.' }
              ].map((point) => (
                <div key={point.title} className="flex gap-6 items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{point.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Success Stories</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Explore how we solve high-stakes challenges for our enterprise partners.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <Link key={project.id} to="/case-studies" className="group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-white">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2">{project.category}</div>
                    <div className="text-lg font-bold">View Case Study</div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{project.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-slate-50 py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Our Engineering Process</h2>
            <p className="text-slate-600">A rigorous approach to turning architectural blueprints into production-ready software.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {[
              { title: 'Discovery', icon: <Target className="w-8 h-8" />, desc: 'Understanding workflow' },
              { title: 'Audit', icon: <LineChart className="w-8 h-8" />, desc: 'Identifying gaps' },
              { title: 'Design', icon: <Laptop className="w-8 h-8" />, desc: 'Modular blueprints' },
              { title: 'Develop', icon: <Rocket className="w-8 h-8" />, desc: 'Clean, scalable code' },
              { title: 'Optimize', icon: <Award className="w-8 h-8" />, desc: 'Performance tuning' }
            ].map((step, idx) => (
              <div key={step.title} className="text-center relative">
                <div className="w-20 h-20 bg-white rounded-full shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 mx-auto mb-6 relative z-10">
                  {step.icon}
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-xs text-slate-500 font-medium">{step.desc}</p>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-10 left-[70%] w-full h-[2px] bg-slate-200 -z-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="bg-blue-600 rounded-3xl p-16 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
            <Rocket className="w-96 h-96" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
              Your business needs better systems, not more effort.
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-10 py-5 rounded-xl font-bold tracking-tight hover:bg-slate-50 transition-all shadow-2xl"
              >
                Book Consultation
              </Link>
              <Link
                to="/contact?demo=true"
                className="bg-blue-700 text-white px-10 py-5 rounded-xl font-bold tracking-tight hover:bg-blue-800 transition-all"
              >
                Request Project Brief
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
