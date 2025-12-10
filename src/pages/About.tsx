import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Linkedin, Github } from 'lucide-react';
import { testimonials } from '../data/portfolio';

export default function About() {
  const values = [
    {
      title: "Technical versatility where it counts",
      description: "Full-stack development, AI/ML integration, DevOps infrastructure, UX/UI design, and cybersecurity. I build production-ready applications, not prototypes that fall apart at scale."
    },
    {
      title: "Strategic clarity in the chaos",
      description: "Digital strategy, business planning, and comprehensive brand development that connects what you're building to why it matters. I build and redesign corporate brands and identities from the ground up—everything from positioning and messaging to complete visual identity systems. I've guided companies through digital transformation and know how to prioritize when everything feels urgent."
    },
    {
      title: "Project leadership that delivers",
      description: "Whether managing internal teams or coordinating with external agencies, I bridge the gap between business objectives and technical execution. I speak the language of both the boardroom and the development team, ensuring alignment across all stakeholders and keeping complex digital projects on time and on budget."
    },
    {
      title: "Human-centered design that actually converts",
      description: "As a certified Psychologically Safe Leader and Mental Health First Aider, I don't just design for users—I design for humans. My current focus on AI-powered WellTech applications reflects this commitment to technology that genuinely improves lives."
    }
  ];

  return (
    <div className="bg-white pt-20">
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-8">
              <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">About</div>
              <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-12">
                Full-Stack Designer & Digital Experience Architect
              </h1>

              <div className="space-y-6 text-lg text-black/70 leading-relaxed">
                <p>
                  I turn ideas into launched products and businesses into memorable brands. Based in Vestland, Norway (originally from Newfoundland, Canada), I partner with companies at every stage—from early-stage startups to established enterprises—to build the technical foundations and brand identities they need to succeed.
                </p>
                <p>
                  Over 15 years, I've worked across non-profit, government, healthcare, tourism, finance, real estate, and mining sectors—experience that taught me one crucial lesson: the best solutions come from deeply understanding the problem first. That's why my approach combines strategic thinking with hands-on execution across the full stack.
                </p>
                <p>
                  I can lead your internal team, manage external agencies, or handle both—speaking fluently to executives, marketers, designers, and developers alike. With experience in both Agile and waterfall methodologies, I ensure projects stay on track and deliver results.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-32 space-y-8">
                <div className="relative w-48 h-48 mx-auto lg:ml-auto lg:mr-0 group">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-black/10 transform rotate-6 transition-transform group-hover:rotate-12"></div>
                  <div className="relative w-full h-full overflow-hidden border-4 border-white shadow-2xl">
                    <img
                      src="/brenda copy.png"
                      alt="Brenda Armstrong"
                      className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>

                <div className="flex gap-4 justify-center lg:justify-end">
                  <a
                    href="https://linkedin.com/in/BrendaLeeArmstrong"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-black/20 hover:bg-black hover:text-white hover:border-black transition-all"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="https://github.com/BrendaLeeArmstrong"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-black/20 hover:bg-black hover:text-white hover:border-black transition-all"
                  >
                    <Github size={20} />
                  </a>
                </div>

                <div className="text-center lg:text-right space-y-4 text-sm text-black/60">
                  <div className="space-y-1">
                    <p className="font-medium text-black">Currently Based In</p>
                    <p>Vestland, Norway</p>
                    <p className="text-xs text-black/40 pt-1">Available for remote work in CET time zones</p>
                  </div>

                  <div className="border-t border-black/10 pt-4 space-y-1">
                    <p className="font-medium text-black">Working Languages</p>
                    <p>English (Mother Tongue)</p>
                    <p className="text-xs text-black/40">Norwegian: Currently Enrolled in A1/A2</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 lg:px-16 border-y border-black/10">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="text-black/10 mx-auto mb-8" size={60} />
          <blockquote className="font-display text-3xl lg:text-4xl font-light text-black/80 leading-relaxed italic">
            "The way you tell your story online can make all the difference. It all starts with an idea."
          </blockquote>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-20">
            <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">What I Bring</div>
            <h2 className="font-display text-5xl lg:text-6xl font-bold">
              What I Bring
            </h2>
          </div>

          <div className="space-y-16">
            {values.map((value, index) => (
              <div key={index} className="space-y-4">
                <h3 className="font-display text-3xl lg:text-4xl font-bold">
                  {value.title}
                </h3>
                <p className="text-lg text-black/60 leading-relaxed max-w-4xl">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black text-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="text-sm font-medium text-white/40 mb-6 tracking-wider uppercase">Credentials</div>
            <h2 className="font-display text-5xl lg:text-6xl font-bold">
              Credentials That Matter
            </h2>
          </div>

          <ul className="space-y-4 text-lg text-white/70 leading-relaxed mb-10">
            <li className="flex items-start gap-4">
              <span className="text-white/40 mt-1">•</span>
              <span>Overall Excellence Award, Full Stack Software Development (Keyin College)</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-white/40 mt-1">•</span>
              <span>Digital Transformation Certificate (University of Waterloo)</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-white/40 mt-1">•</span>
              <span>Certified Psychologically Safe Leader</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-white/40 mt-1">•</span>
              <span>Mental Health First Aider</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="text-white/40 mt-1">•</span>
              <span>Multiple industry certifications in development, design, and leadership</span>
            </li>
          </ul>

          <Link
            to="/expertise"
            className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white hover:bg-white hover:text-black transition-all text-base font-medium"
          >
            View Full Expertise List
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-20">
            <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">Testimonials</div>
            <h2 className="font-display text-5xl lg:text-6xl font-bold max-w-3xl mx-auto">
              What People Are Saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-10 border border-black/10 hover:border-black/20 hover:shadow-lg transition-all"
              >
                <Quote className="text-black/20 mb-6" size={40} />
                <p className="text-black/70 leading-relaxed mb-8 text-base">
                  {testimonial.quote}
                </p>
                <div className="border-t border-black/10 pt-6">
                  <div className="font-bold text-black mb-2">{testimonial.author}</div>
                  <div className="text-xs font-medium text-black/50 uppercase tracking-wider">
                    {testimonial.role}
                  </div>
                  {testimonial.company && (
                    <div className="text-xs font-medium text-black/40 uppercase tracking-wider mt-1">
                      {testimonial.company}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black text-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="text-sm font-medium text-white/40 mb-6 tracking-wider uppercase">Let's Work Together</div>
            <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">
              Let's Build Something
            </h2>
          </div>
          <div className="space-y-6 text-lg text-white/70 leading-relaxed mb-12">
            <p>
              Whether you're launching your first product, scaling past product-market fit, building a brand that resonates, transforming legacy systems, or leading a digital transformation initiative, I provide the expertise you need. From brand strategy and visual identity to UX/UI, full-stack development, DevOps, AI implementation, and digital marketing—I help organizations of all sizes move fast and build right.
            </p>
            <p>
              Ready to discuss your next project? Let's talk.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black hover:bg-white/90 transition-all text-lg font-medium"
          >
            Get in Touch
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
}
