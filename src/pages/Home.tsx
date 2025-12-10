import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code2, Palette, Rocket, Users } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Home() {
  return (
    <div className="bg-white">
      <section className="min-h-screen flex items-center pt-20">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 border border-black/10">
                <Sparkles size={16} className="text-black/60" />
                <span className="text-sm font-medium text-black/60">Available for Select Projects</span>
              </div>

              <h1 className="font-display text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight">
                Digital Experience Architect
              </h1>

              <p className="text-xl lg:text-2xl text-black/60 leading-relaxed max-w-xl">
                {personalInfo.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-4">
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-black text-white hover:bg-black/90 transition-all"
                >
                  View Work
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-black/10 hover:border-black/30 transition-all"
                >
                  Get in Touch
                </Link>
              </div>

              <div className="flex items-center gap-12 pt-8 border-t border-black/10">
                <div>
                  <div className="text-4xl font-display font-bold">15+</div>
                  <div className="text-sm text-black/50 mt-1">Years Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-bold">24+</div>
                  <div className="text-sm text-black/50 mt-1">Certifications</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent -rotate-3"></div>
              <div className="relative border border-black/10">
                <img
                  src="/brenda copy.png"
                  alt="Brenda Armstrong"
                  className="w-full shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-black text-white">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl lg:text-6xl font-bold mb-6">
              What I Bring to Your Project
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Full-stack capabilities spanning strategy, design, and development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 border border-white/20 flex items-center justify-center">
                <Rocket size={24} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold">Digital Strategy</h3>
              <p className="text-white/60 leading-relaxed">
                AI implementation, digital transformation, and growth strategies that align technology with business goals
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 border border-white/20 flex items-center justify-center">
                <Code2 size={24} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold">Development</h3>
              <p className="text-white/60 leading-relaxed">
                Full-stack development with React, Node.js, Python, Java Spring Boot, and cloud infrastructure on AWS
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 border border-white/20 flex items-center justify-center">
                <Palette size={24} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold">Design & UX</h3>
              <p className="text-white/60 leading-relaxed">
                User-centered design, brand development, and interfaces that drive engagement and conversion
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 border border-white/20 flex items-center justify-center">
                <Users size={24} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold">Leadership</h3>
              <p className="text-white/60 leading-relaxed">
                Team leadership, project management, and the ability to bridge communication between technical and non-technical stakeholders
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                From concept to launch, I deliver complete solutions
              </h2>
            </div>
            <div className="space-y-8">
              <div className="border-l-2 border-black/20 pl-6">
                <h3 className="font-display text-2xl font-bold mb-3">Enterprise Experience</h3>
                <p className="text-lg text-black/60 leading-relaxed">
                  Led major digital transformations for organizations with multi-million dollar budgets, from corporate rebranding to full-stack platform development
                </p>
              </div>
              <div className="border-l-2 border-black/20 pl-6">
                <h3 className="font-display text-2xl font-bold mb-3">Technical Depth</h3>
                <p className="text-lg text-black/60 leading-relaxed">
                  Recent full-stack development diploma combined with 15+ years of digital marketing and technology leadership
                </p>
              </div>
              <div className="border-l-2 border-black/20 pl-6">
                <h3 className="font-display text-2xl font-bold mb-3">Global Perspective</h3>
                <p className="text-lg text-black/60 leading-relaxed">
                  Based in Norway with Canadian citizenship, available for remote work across CET time zones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-8 lg:px-16 text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">
            Let's create something exceptional
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Available for consulting, contract work, and co-founder opportunities
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 border-2 border-white text-white hover:bg-white hover:text-black transition-all text-lg font-medium"
            >
              View Portfolio
              <ArrowRight size={22} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-black hover:bg-white/90 transition-all text-lg font-medium"
            >
              Start a Conversation
              <ArrowRight size={22} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
