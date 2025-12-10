import { Quote } from 'lucide-react';
import { testimonials } from '../data/portfolio';

export default function Testimonials() {
  return (
    <div className="bg-white pt-20">
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">Testimonials</div>
          <h1 className="font-display text-6xl lg:text-7xl font-bold mb-8 max-w-4xl">
            What People Are Saying
          </h1>
          <p className="text-xl text-black/60 max-w-3xl leading-relaxed">
            Professional recommendations and reviews from colleagues, clients, and partners
            highlighting collaborative work and strategic leadership.
          </p>
        </div>
      </section>

      <section className="pb-32 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto pt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-10 border border-black/10 hover:border-black/20 transition-colors"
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
    </div>
  );
}
