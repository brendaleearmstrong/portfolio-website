import { useParams, Link, Navigate } from 'react-router-dom';
import { articles } from '../data/portfolio';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const article = articles.find(a => a.id === id);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  return (
    <div className="bg-white">
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-fuchsia-600 transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            Back to Articles
          </Link>
        </div>
      </section>

      <article className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-fuchsia-100 text-fuchsia-700 rounded-full text-sm font-medium mb-4">
              {article.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>
            <div className="flex items-center gap-6 text-gray-600 mb-8">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                {new Date(article.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                {article.readTime}
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden mb-12">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-[400px] object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8 font-medium">
              {article.excerpt}
            </p>

            {article.content ? (
              <div
                className="space-y-6 text-gray-700 leading-relaxed article-content"
                dangerouslySetInnerHTML={{ __html: article.content as string }}
              />
            ) : (
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  This is a placeholder article. In a real implementation, this content would be dynamically
                  loaded from your content management system or markdown files. The article structure provides
                  a clean, readable format optimized for long-form content.
                </p>

                <h2 className="text-3xl font-bold mt-12 mb-6 text-black">Introduction</h2>
                <p>
                  The introduction would set the stage for the article, providing context and explaining why
                  the topic matters to your audience. It would hook the reader and make them want to continue
                  reading.
                </p>

                <h2 className="text-3xl font-bold mt-12 mb-6 text-black">Key Concepts</h2>
                <p>
                  This section would dive into the main ideas, breaking down complex topics into digestible
                  explanations. Each concept would be thoroughly explained with examples and practical applications.
                </p>

                <h3 className="text-2xl font-bold mt-8 mb-4 text-black">Subsection 1</h3>
                <p>
                  Detailed exploration of the first key point, with specific examples and actionable insights
                  that readers can apply to their own work.
                </p>

                <h3 className="text-2xl font-bold mt-8 mb-4 text-black">Subsection 2</h3>
                <p>
                  Further analysis and discussion of related concepts, building on the foundation established
                  in previous sections.
                </p>

                <h2 className="text-3xl font-bold mt-12 mb-6 text-black">Practical Applications</h2>
                <p>
                  This section would provide concrete examples of how to implement the concepts discussed,
                  including code snippets, step-by-step instructions, or case studies from real projects.
                </p>

                <h2 className="text-3xl font-bold mt-12 mb-6 text-black">Conclusion</h2>
                <p>
                  The conclusion would summarize the key takeaways, reinforce the main points, and provide
                  next steps for readers who want to learn more or put these ideas into practice.
                </p>
              </div>
            )}
          </div>

          <div className="mt-12 pt-12 border-t border-gray-200">
            <h3 className="text-2xl font-bold mb-6">Continue Reading</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles
                .filter(a => a.id !== article.id)
                .slice(0, 2)
                .map((relatedArticle) => (
                  <Link
                    key={relatedArticle.id}
                    to={`/articles/${relatedArticle.id}`}
                    className="group p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-200"
                  >
                    <span className="text-xs text-fuchsia-600 font-medium mb-2 block">
                      {relatedArticle.category}
                    </span>
                    <h4 className="text-lg font-bold mb-2 group-hover:text-fuchsia-600 transition-colors">
                      {relatedArticle.title}
                    </h4>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </article>

      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-gray-400 mb-8">
            Have questions or want to discuss these ideas further?
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-fuchsia-500 text-white rounded-full font-medium hover:bg-fuchsia-600 transition-all hover:scale-105"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
