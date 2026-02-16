import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { z } from "zod";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  company: z.string().trim().max(100).optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        title="Let's Power Your Infrastructure Strategy"
        subtitle="Get in touch with our team to discuss your data center needs and explore how our platform can help."
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <ScrollReveal>
              <div className="card-premium p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                    <p>We'll be in touch within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
                    {[
                      { key: "name", label: "Full Name", type: "text" },
                      { key: "email", label: "Work Email", type: "email" },
                      { key: "company", label: "Company (Optional)", type: "text" },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="text-sm font-medium mb-1.5 block">{field.label}</label>
                        <input
                          type={field.type}
                          value={form[field.key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        {errors[field.key] && <p className="text-destructive text-xs mt-1">{errors[field.key]}</p>}
                      </div>
                    ))}
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Message</label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                      {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
                    </div>
                    <button type="submit" className="gradient-button w-full">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.15}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Get in Touch</h3>
                <p className="leading-relaxed">
                  Whether you're exploring data center options or ready to optimize your infrastructure strategy, our team is here to help.
                </p>

                <div className="space-y-4 mt-8">
                  {[
                    { icon: Mail, label: "Email", value: "contact@usdatacenters.ai" },
                    { icon: Phone, label: "Phone", value: "+1 (888) 555-0123" },
                    { icon: MapPin, label: "Headquarters", value: "San Francisco, CA" },
                    { icon: Clock, label: "Hours", value: "Mon–Fri, 9AM–6PM PST" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-muted-foreground text-sm">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card-premium p-6 mt-8 section-alt">
                  <h4 className="font-semibold mb-2">Schedule a Consultation</h4>
                  <p className="text-sm mb-4">Book a 30-minute call with our infrastructure experts to discuss your needs.</p>
                  <button className="gradient-button-outline text-sm !py-2.5 !px-6">Book a Call</button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
