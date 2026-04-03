import { Mail, Share2, Send, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', service: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #eaedff 0%, #f2f4ff 100%)' }}
    >
      {/* Orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)', filter: 'blur(70px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.35) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16 fade-in">
          <span className="badge mb-4 inline-block">Get In Touch</span>
          <h2 className="section-heading gradient-text-2 mb-4">Let's Work Together 🤝</h2>
          <p className="section-sub mx-auto text-center">
            Have a project in mind? We'd love to hear about it. Drop us a message and we'll get back within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: contact info */}
          <div className="lg:col-span-2 space-y-6 fade-in-left">
            {/* Email card */}
            <a
              href="mailto:saztrotech@gmail.com"
              className="neu-card flex items-center gap-5 p-6 group"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 6px 18px rgba(99,102,241,0.4)' }}
              >
                <Mail size={22} color="white" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium mb-0.5">Email Us</div>
                <div className="font-bold text-slate-800 group-hover:text-primary-600 transition-colors">
                  saztrotech@gmail.com
                </div>
                <div className="text-xs text-slate-400 mt-0.5">We reply within 24 hours</div>
              </div>
            </a>

            {/* Instagram card */}
            <a
              href="https://instagram.com/saztrotech"
              target="_blank"
              rel="noopener noreferrer"
              className="neu-card flex items-center gap-5 p-6 group"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #ef4444, #a855f7)',
                  boxShadow: '0 6px 18px rgba(239,68,68,0.35)',
                }}
              >
                <Share2 size={22} color="white" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium mb-0.5">Instagram</div>
                <div className="font-bold text-slate-800 group-hover:text-primary-600 transition-colors">
                  @saztrotech
                </div>
                <div className="text-xs text-slate-400 mt-0.5">DMs are open for quick chats</div>
              </div>
            </a>

            {/* Info cards */}
            <div className="neu-card-sm p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-primary-500 flex-shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Response Time</div>
                  <div className="text-sm font-semibold text-slate-700">Within 24 hours</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-primary-500 flex-shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Based In</div>
                  <div className="text-sm font-semibold text-slate-700">Tamil Nadu, India 🇮🇳</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle size={18} className="text-primary-500 flex-shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Languages</div>
                  <div className="text-sm font-semibold text-slate-700">English & Tamil</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div className="lg:col-span-3 fade-in-right">
            <div className="glass-card p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', boxShadow: '0 8px 25px rgba(99,102,241,0.5)' }}
                  >
                    ✅
                  </div>
                  <h3 className="font-bold text-2xl text-slate-800" style={{ fontFamily: 'Syne, sans-serif' }}>
                    Message Sent!
                  </h3>
                  <p className="text-slate-600 text-center">
                    Thanks for reaching out. We'll get back to you within 24 hours. 🚀
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-bold text-xl text-slate-800 mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
                    Send Us a Message
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2">Your Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 outline-none transition-all duration-200"
                        style={{
                          background: '#f2f4ff',
                          border: '1.5px solid rgba(99,102,241,0.15)',
                          boxShadow: 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff',
                        }}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.15)'; e.target.style.boxShadow = 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff'; }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 outline-none transition-all duration-200"
                        style={{
                          background: '#f2f4ff',
                          border: '1.5px solid rgba(99,102,241,0.15)',
                          boxShadow: 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff',
                        }}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.15)'; e.target.style.boxShadow = 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff'; }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">Service Needed</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 outline-none transition-all duration-200 cursor-pointer"
                      style={{
                        background: '#f2f4ff',
                        border: '1.5px solid rgba(99,102,241,0.15)',
                        boxShadow: 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.15)'; }}
                    >
                      <option value="">Select a service…</option>
                      <option>Web Development</option>
                      <option>Portfolio Design</option>
                      <option>Resume Building</option>
                      <option>Job Application Assistance</option>
                      <option>Student Support</option>
                      <option>IEEE Paper Assistance</option>
                      <option>Poster Design</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">Your Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your project, goals, and timeline…"
                      className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 outline-none transition-all duration-200 resize-none"
                      style={{
                        background: '#f2f4ff',
                        border: '1.5px solid rgba(99,102,241,0.15)',
                        boxShadow: 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.15)'; e.target.style.boxShadow = 'inset 2px 2px 6px #d0d3ec, inset -2px -2px 6px #ffffff'; }}
                    />
                  </div>

                  <button type="submit" className="w-full btn-primary justify-center py-3.5 text-base">
                    <Send size={17} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
