import { Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/10 py-20 px-8 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/ba-icon copy.png"
                alt="BA"
                className="w-12 h-12 border-2 border-black/10"
              />
              <div>
                <h3 className="font-display text-xl font-bold">
                  Brenda Armstrong
                </h3>
                <p className="text-sm text-black/50">
                  Digital Experience Architect
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-black/40 mb-6 uppercase tracking-wider">Connect</h4>
            <div className="space-y-4">
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-black/60 hover:text-black transition-colors group"
              >
                <Linkedin size={18} className="group-hover:translate-x-1 transition-transform" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-black/60 hover:text-black transition-colors group"
              >
                <Github size={18} className="group-hover:translate-x-1 transition-transform" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-black/40 mb-6 uppercase tracking-wider">Navigate</h4>
            <div className="space-y-4">
              <Link to="/about" className="block text-black/60 hover:text-black transition-colors">
                About
              </Link>
              <Link to="/portfolio" className="block text-black/60 hover:text-black transition-colors">
                Portfolio
              </Link>
              <Link to="/expertise" className="block text-black/60 hover:text-black transition-colors">
                Expertise
              </Link>
              <Link to="/contact" className="block text-black/60 hover:text-black transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-black/40">
            &copy; {new Date().getFullYear()} Brenda Armstrong. All rights reserved.
          </p>
          <p className="text-sm text-black/40">
            Designed & Built with precision
          </p>
        </div>
      </div>
    </footer>
  );
}
