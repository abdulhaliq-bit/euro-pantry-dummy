import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

interface ContactFormProps {
  showInfo?: boolean;
  fullWidth?: boolean;
}

export default function ContactForm({ showInfo = true, fullWidth = false }: ContactFormProps) {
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
    <div className={`grid grid-cols-1 ${fullWidth ? '' : 'lg:grid-cols-2'} gap-12 lg:gap-16`}>
      {showInfo && (
        <div>
          <span className="label-text">Get in Touch</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-euro-cream mt-4 leading-tight">
            Let's Create Your Dream Kitchen
          </h2>
          <p className="text-euro-gray mt-4 leading-relaxed">
            We'd love to hear from you. Whether you're planning a new kitchen
            renovation or looking for premium appliances, our team is here to
            help.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4">
              <MapPin className="text-euro-gold flex-shrink-0" size={20} />
              <span className="text-euro-gray">83/1 Ward Place, Colombo 07</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-euro-gold flex-shrink-0" size={20} />
              <a
                href="mailto:info@europantry.lk"
                className="text-euro-gray hover:text-euro-gold transition-colors"
              >
                info@europantry.lk
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-euro-gold flex-shrink-0" size={20} />
              <a
                href="tel:+94112683632"
                className="text-euro-gray hover:text-euro-gold transition-colors"
              >
                (+94) 11 268 3632
              </a>
            </div>
          </div>
          <a href="/contact" className="btn-primary mt-8 inline-block">
            Send Us a Message
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className={`grid grid-cols-1 ${fullWidth ? 'md:grid-cols-2' : ''} gap-6`}>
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
        <div className={`grid grid-cols-1 ${fullWidth ? 'md:grid-cols-2' : ''} gap-6`}>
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
          rows={4}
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
  );
}
