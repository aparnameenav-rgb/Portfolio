import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { portfolioData } from "../utils/portfolioData";

export default function Contact() {
  const { contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as they type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Retrieve keys from environment variables or mock if empty
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_placeholder";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_placeholder";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "key_placeholder";

    try {
      if (serviceId === "service_placeholder" || templateId === "template_placeholder" || publicKey === "key_placeholder") {
        // Fallback simulate success so the user can test the visual aspect seamlessly
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Mock email sent successfully with values:", formData);
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_name: "Alex Dev"
          },
          publicKey
        );
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (err) {
      console.error("EmailJS Error:", err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-slate-100/30 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Get In <span className="text-gradient font-bold">Touch</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details (Left) */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mb-2">
              Let's Discuss Your Project
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I am open to intern roles, junior full-stack developer opportunities, or creative web projects. Fill in the form or contact me directly through email.
            </p>

            <div className="space-y-4">
              {/* Email Card */}
              <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-violet-100 dark:bg-violet-950/40 text-violet-500">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-400 dark:text-slate-500 uppercase">
                    Email Me
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-base font-bold text-slate-800 dark:text-white hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-500">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-400 dark:text-slate-500 uppercase">
                    Call Me
                  </span>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-base font-bold text-slate-800 dark:text-white hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-cyan-100 dark:bg-cyan-950/40 text-cyan-500">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-400 dark:text-slate-500 uppercase">
                    Location
                  </span>
                  <span className="text-base font-bold text-slate-800 dark:text-white">
                    {contact.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Right) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-md space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500/20"
                        : "border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500"
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <span className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500/20"
                        : "border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500"
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 transition-all ${
                    errors.subject
                      ? "border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500"
                  }`}
                  placeholder="Project Inquiry / Job Opportunity"
                />
                {errors.subject && (
                  <span className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 transition-all ${
                    errors.message
                      ? "border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500"
                  }`}
                  placeholder="Tell me about your project detail..."
                />
                {errors.message && (
                  <span className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.message}
                  </span>
                )}
              </div>

              {/* Form Feedback Alerts */}
              {submitStatus === "success" && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center gap-2 text-sm">
                  <CheckCircle2 size={18} />
                  <span>Message sent successfully! I'll get back to you shortly.</span>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-500/30 text-red-600 dark:text-red-400 flex items-center gap-2 text-sm">
                  <AlertCircle size={18} />
                  <span>Failed to send message. Please try emailing directly.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full glow-btn py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed shadow-md shadow-indigo-500/20"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
