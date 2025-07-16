"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Truck
} from "lucide-react";

// Fallback translations
const fallbackTranslations = {
  'services.freight.title': 'Freight Transportation',
  'services.logistics.title': 'Supply Chain Management',
  'services.warehousing.title': 'Smart Warehousing',
  'services.consulting.title': 'Strategic Consulting',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'footer.description': 'Your trusted partner in logistics excellence. Delivering solutions that matter.',
  'footer.services_title': 'Services',
  'footer.connect': 'Connect With Us',
  'footer.rights': 'All rights reserved.',
  'contact.address': '123 Business Ave, New York, NY 10001',
  'contact.phone': '+1 (555) 123-4567'
};

export function Footer() {
  const t = (key: string) => fallbackTranslations[key as keyof typeof fallbackTranslations] || key;
  const locale = 'en';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
      { name: t('services.freight.title'), href: `/${locale}#services` },
      { name: t('services.logistics.title'), href: `/${locale}#services` },
      { name: t('services.warehousing.title'), href: `/${locale}#services` },
      { name: t('services.consulting.title'), href: `/${locale}#services` }
    ],
    company: [
      { name: t('nav.about'), href: `/${locale}#about` },
      { name: 'Careers', href: `/${locale}/careers` },
      { name: 'News', href: `/${locale}/news` },
      { name: 'Blog', href: `/${locale}/blog` }
    ],
    support: [
      { name: t('nav.contact'), href: `/${locale}#contact` },
      { name: 'Help Center', href: `/${locale}/help` },
      { name: 'Documentation', href: `/${locale}/docs` },
      { name: 'Status', href: `/${locale}/status` }
    ]
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, white 1px, transparent 1px),
                           radial-gradient(circle at 80% 80%, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
      >
        <ArrowUp size={20} />
      </motion.button>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="pt-16 pb-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              {/* Logo */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Truck className="text-white" size={28} />
                </div>
                <span className="text-3xl font-bold">RunPro</span>
              </div>

              <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-md">
                {t('footer.description')}
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="text-blue-400" size={20} />
                  <span className="text-blue-100">{t('contact.address')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-blue-400" size={20} />
                  <span className="text-blue-100">{t('contact.phone')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="text-blue-400" size={20} />
                  <span className="text-blue-100">info@runpro.group</span>
                </div>
              </div>
            </motion.div>

            {/* Services Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6">{t('footer.services_title')}</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-blue-100 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-6">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-blue-100 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Support Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-xl font-bold mb-6">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-blue-100 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Social Media */}
              <div className="mt-8">
                <h4 className="font-semibold mb-4">{t('footer.connect')}</h4>
                <div className="flex space-x-4">
                  {[
                    { name: 'LinkedIn', bg: 'from-blue-600 to-blue-700' },
                    { name: 'Twitter', bg: 'from-blue-400 to-blue-500' },
                    { name: 'Facebook', bg: 'from-blue-700 to-blue-800' }
                  ].map((social, index) => (
                    <motion.div
                      key={social.name}
                      whileHover={{ scale: 1.1 }}
                      className={`w-10 h-10 bg-gradient-to-r ${social.bg} rounded-lg flex items-center justify-center text-white font-bold cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      {social.name[0]}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/20 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-blue-100 text-center md:text-left">
              © 2024 RunPro Group. {t('footer.rights')}
            </div>

            <div className="flex space-x-6 text-sm">
              <Link href={`/${locale}/privacy`} className="text-blue-100 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href={`/${locale}/terms`} className="text-blue-100 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href={`/${locale}/cookies`} className="text-blue-100 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
