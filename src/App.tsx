import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import { LangProvider } from './i18n';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import Employers from './pages/Employers';
import Resources from './pages/Resources';
import Guides from './pages/Guides';
import Blog from './pages/Blog';
import ArticleDetail from './pages/ArticleDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function Redirect({ to }: { to: string }) {
  const { id } = useParams();
  return <Navigate to={id ? `${to}/${id}` : to} replace />;
}

function App() {
  return (
    <LangProvider>
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:id" element={<ProjectDetail />} />
          <Route path="/employers" element={<Employers />} />
          <Route path="/clients" element={<Services />} />
          <Route path="/services" element={<Navigate to="/clients" replace />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<ArticleDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolio" element={<Redirect to="/work" />} />
          <Route path="/portfolio/:id" element={<Redirect to="/work" />} />
          <Route path="/articles" element={<Redirect to="/blog" />} />
          <Route path="/articles/:id" element={<Redirect to="/blog" />} />
          <Route path="/expertise" element={<Navigate to="/clients" replace />} />
          <Route path="/education" element={<Navigate to="/employers" replace />} />
          <Route path="/certifications" element={<Navigate to="/employers" replace />} />
          <Route path="/testimonials" element={<Navigate to="/employers" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
    </LangProvider>
  );
}

export default App;
