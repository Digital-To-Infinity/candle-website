import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Heart } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 bg-soft">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-rose-light px-4 py-2 rounded-full mb-6">
              <Heart className="h-4 w-4 text-primary fill-primary" />
              <span className="text-sm font-medium">Get in Touch</span>
            </span>
            <h1 className="font-heading text-4xl md:text-5xl max-[426px]:text-3xl max-[376px]:text-2xl max-[321px]:text-xl font-bold mb-6 max-[426px]:mb-4">
              We'd Love to{' '}
              <span className="text-gradient-romantic">Hear</span>
              {' '}From You
            </h1>
            <p className="text-lg max-[376px]:text-base max-[321px]:text-sm text-muted-foreground">
              Have questions about our candles or need help with an order? 
              Our team is here to help make your experience magical.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="animate-slide-left">
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: 'Visit Our Workshop',
                    content: '123 Romance Lane, Love City, LC 12345',
                  },
                  {
                    icon: Phone,
                    title: 'Call Us',
                    content: '+1 (555) 123-4567',
                  },
                  {
                    icon: Mail,
                    title: 'Email Us',
                    content: 'hello@lumiere.com',
                  },
                  {
                    icon: Clock,
                    title: 'Business Hours',
                    content: 'Mon - Fri: 9AM - 6PM EST',
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-card hover-lift animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 bg-rose-light rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-1 max-[376px]:text-base">{item.title}</h3>
                      <p className="text-muted-foreground max-[376px]:text-sm">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-2xl overflow-hidden shadow-card bg-muted h-64 flex items-center justify-center">
                <p className="text-muted-foreground">Interactive Map Coming Soon</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-right">
              <div className="bg-card p-8 md:p-10 max-[376px]:p-6 max-[321px]:p-4 rounded-2xl shadow-card">
                <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6">
                  Send Us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-secondary"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-secondary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-secondary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your inquiry..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-secondary resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="romantic"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-soft">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: 'How long do your candles burn?',
                answer: 'Our candles burn for 40-60 hours depending on the size. The 6oz burns for approximately 40 hours, 8oz for 50 hours, and 10-12oz for up to 60 hours.',
              },
              {
                question: 'Do you offer gift wrapping?',
                answer: 'Yes! We offer complimentary gift wrapping on all orders over $50. Just select the gift wrap option at checkout.',
              },
              {
                question: 'What are your candles made of?',
                answer: 'Our candles are made from 100% natural soy wax with cotton wicks and premium fragrance oils. They are vegan, cruelty-free, and eco-friendly.',
              },
              {
                question: 'Can I return or exchange a candle?',
                answer: 'We offer a 30-day satisfaction guarantee. If you\'re not happy with your purchase, contact us for a full refund or exchange.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-background p-6 rounded-xl shadow-card animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="font-heading font-semibold mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
