import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-euro-dark overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="label-text">Contact Us Now</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-euro-cream mt-4">
            Get in Touch
          </h1>
          <p className="text-euro-gray mt-4 text-lg max-w-xl mx-auto">
            We are looking forward to hearing from you. Please feel free to get
            in touch via the form below, we will get back to you as soon as
            possible.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 md:py-20 bg-euro-dark-alt">
        <div className="content-max-width">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-euro-surface p-10 rounded-lg text-center">
              <MapPin className="text-euro-gold mx-auto" size={48} />
              <p className="text-sm uppercase tracking-[0.1em] text-euro-gray mt-4">
                Location
              </p>
              <p className="text-lg text-euro-cream mt-2">
                83/1 Ward Place, Colombo 07
              </p>
            </div>
            <div className="bg-euro-surface p-10 rounded-lg text-center">
              <Mail className="text-euro-gold mx-auto" size={48} />
              <p className="text-sm uppercase tracking-[0.1em] text-euro-gray mt-4">
                Email
              </p>
              <a
                href="mailto:info@europantry.lk"
                className="text-lg text-euro-cream mt-2 block hover:text-euro-gold transition-colors"
              >
                info@europantry.lk
              </a>
            </div>
            <div className="bg-euro-surface p-10 rounded-lg text-center">
              <Phone className="text-euro-gold mx-auto" size={48} />
              <p className="text-sm uppercase tracking-[0.1em] text-euro-gray mt-4">
                Phone
              </p>
              <a
                href="tel:+94112683632"
                className="text-lg text-euro-cream mt-2 block hover:text-euro-gold transition-colors"
              >
                (+94) 11 268 3632
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-euro-dark">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left - Info */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl md:text-4xl text-euro-cream leading-tight">
                Send Us a Message
              </h2>
              <p className="text-euro-gray mt-4 leading-relaxed">
                We will try to be very responsive for your inquiries. Fields
                marked with an * are required.
              </p>
            </div>

            {/* Right - Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name *"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="input-dark"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-dark"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-dark"
                  />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-dark"
                  />
                </div>
                <textarea
                  name="message"
                  placeholder="Message *"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="input-dark resize-none"
                />
                <button type="submit" className="btn-primary">
                  Send Message
                </button>
                {submitted && (
                  <p className="text-euro-gold text-sm mt-4">
                    Thank you! We'll get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
