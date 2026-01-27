import { useState, FormEvent } from 'react';
import { personalInfo } from '../data/portfolio';
import { Github, Linkedin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`;
      console.log('Submitting to:', url);
      console.log('Form data:', formData);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        console.error('Error response:', errorData);
        throw new Error(errorData.error || 'Failed to send message');
      }

      const result = await response.json();
      console.log('Success:', result);

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-white pt-20">
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">Contact</div>
          <h1 className="font-display text-6xl lg:text-7xl font-bold mb-8">
            Let's Connect
          </h1>
          <p className="text-xl text-black/60 max-w-2xl mx-auto leading-relaxed">
            Whether you have a project in mind or simply want to discuss possibilities,
            I'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-4xl font-bold mb-12">
              Get in Touch
            </h2>

            <p className="text-black/60 leading-relaxed mb-12">
              I'd love to hear about your project or opportunity. Fill out the form and I'll get back to you within 24-48 hours.
            </p>

            <div>
              <div className="text-xs font-medium text-black/40 mb-6 uppercase tracking-wider">Connect</div>
              <div className="flex gap-4">
                <a
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 border-2 border-black/10 flex items-center justify-center hover:border-black/30 transition-colors group"
                >
                  <Linkedin size={22} className="text-black/60 group-hover:text-black transition-colors" />
                </a>
                <a
                  href={`https://${personalInfo.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 border-2 border-black/10 flex items-center justify-center hover:border-black/30 transition-colors group"
                >
                  <Github size={22} className="text-black/60 group-hover:text-black transition-colors" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-4xl font-bold mb-12">
              Send a Message
            </h2>

            {submitStatus === 'success' && (
              <div className="mb-8 p-6 border border-black/20 bg-black/5">
                <p className="text-black/70">
                  Thank you for your message. I'll be in touch soon.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-8 p-6 border border-red-600/20 bg-red-600/5">
                <p className="text-red-600/70">
                  There was an error sending your message. Please try again.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-black/50 mb-3 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 border-b-2 border-black/10 focus:border-black outline-none transition-colors bg-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-black/50 mb-3 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 border-b-2 border-black/10 focus:border-black outline-none transition-colors bg-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-black/50 mb-3 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-4 border-b-2 border-black/10 focus:border-black outline-none transition-colors bg-transparent"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-black/50 mb-3 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-0 py-4 border-b-2 border-black/10 focus:border-black outline-none transition-colors resize-none bg-transparent"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-black text-white text-sm font-medium uppercase tracking-wider hover:bg-black/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-black/60 leading-relaxed">
            I typically respond to inquiries within 24-48 hours.
            Looking forward to connecting with you.
          </p>
        </div>
      </section>
    </div>
  );
}
