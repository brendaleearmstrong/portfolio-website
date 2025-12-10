import { Link } from 'react-router-dom';
import { articles } from '../data/portfolio';
import { Calendar, Clock } from 'lucide-react';

export default function Articles() {
  return (
    <div className="bg-white pt-24">
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-8 block">
            Insights
          </span>
          <h1 className="font-editorial text-6xl md:text-7xl font-light text-stone-900 mb-12">
            Articles & Thoughts
          </h1>
          <p className="text-base md:text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed font-light">
            Perspectives on digital transformation, design thinking, and technology trends
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 border-t border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/articles/${article.id}`}
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-200 mb-6">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-xs text-stone-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={12} />
                      {new Date(article.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={12} />
                      {article.readTime}
                    </div>
                  </div>
                  <h2 className="font-editorial text-2xl md:text-3xl font-light text-stone-900 group-hover:text-stone-600 transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-xs tracking-wider uppercase text-stone-500 font-light">
                    {article.category}
                  </p>
                  <p className="text-stone-600 leading-relaxed font-light line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-editorial text-5xl md:text-6xl font-light mb-8">
            Stay informed
          </h2>
          <p className="text-stone-300 font-light mb-12 max-w-2xl mx-auto">
            I share insights on digital transformation, design, and emerging technologies.
            Connect to stay updated.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-white font-light hover:gap-5 transition-all border-b border-white/20 hover:border-white pb-1"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
