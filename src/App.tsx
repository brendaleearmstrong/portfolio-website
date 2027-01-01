import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { LangProvider } from './i18n';
import Layout from './components/Layout';
import Home from './pages/Home';
import Work from './pages/Work';
import WorkDetail from './pages/WorkDetail';
import Blog from './pages/Blog';
import ArticleDetail from './pages/ArticleDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function OldArticle() {
  const { id } = useParams();
  return <Navigate to={`/blog/${id}`} replace />;
}

function OldProject() {
  const { id } = useParams();
  const map: Record<string, string> = { 'misight-platform': 'misight' };
  return <Navigate to={`/work/${map[id ?? ''] ?? id}`} replace />;
}

export default function App() {
  return (
    <LangProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:id" element={<WorkDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<ArticleDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* Old addresses from the previous site */}
            <Route path="/portfolio" element={<Navigate to="/work" replace />} />
            <Route path="/portfolio/:id" element={<OldProject />} />
            <Route path="/articles" element={<Navigate to="/blog" replace />} />
            <Route path="/articles/:id" element={<OldArticle />} />
            <Route path="/expertise" element={<Navigate to="/about" replace />} />
            <Route path="/education" element={<Navigate to="/about" replace />} />
            <Route path="/certifications" element={<Navigate to="/about" replace />} />
            <Route path="/testimonials" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </LangProvider>
  );
}
