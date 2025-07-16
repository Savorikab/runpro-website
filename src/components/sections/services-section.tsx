"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Truck,
  BarChart3,
  Warehouse,
  Users,
  ArrowRight,
  Zap,
  Shield,
  Clock
} from "lucide-react";

// Fallback translations
const fallbackTranslations = {
  'services.title': 'Our Premium Services',
  'services.subtitle': 'Comprehensive solutions tailored to your business needs',
  'services.freight.title': 'Freight Transportation',
  'services.freight.description': 'End-to-end freight solutions with real-time tracking and guaranteed delivery times.',
  'services.logistics.title': 'Supply Chain Management',
  'services.logistics.description': 'Optimize your supply chain with our advanced analytics and management systems.',
  'services.warehousing.title': 'Smart Warehousing',
  'services.warehousing.description': 'State-of-the-art warehouse facilities with automated inventory management.',
  'services.consulting.title': 'Strategic Consulting',
  'services.consulting.description': 'Expert advice to streamline operations and reduce costs across your business.'
};

export function ServicesSection() {
  const t = (key: string) => fallbackTranslations[key as keyof typeof fallbackTranslations] || key;

  const services = [
    {
      icon: Truck,
      title: t('services.freight.title'),
      description: t('services.freight.description'),
      features: ['Real-time tracking', 'Global network', 'Guaranteed delivery'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: BarChart3,
      title: t('services.logistics.title'),
      description: t('services.logistics.description'),
      features: ['Analytics dashboard', 'Cost optimization', 'Supply chain visibility'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Warehouse,
      title: t('services.warehousing.title'),
      description: t('services.warehousing.description'),
      features: ['Automated systems', 'Climate control', 'Security monitoring'],
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Users,
      title: t('services.consulting.title'),
      description: t('services.consulting.description'),
      features: ['Expert consultation', 'Process optimization', 'Strategic planning'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-600 rounded-full font-medium text-sm mb-4">
            <Zap className="mr-2" size={16} />
            Services
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/70 backdrop-blur-sm hover:bg-white group-hover:scale-105">
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="text-white" size={32} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <Button
                    variant="ghost"
                    className="text-blue-600 hover:text-blue-700 p-0 h-auto font-semibold group/btn"
                  >
                    Learn More
                    <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Features Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: Shield,
              title: "100% Secure",
              description: "End-to-end encryption and security protocols"
            },
            {
              icon: Clock,
              title: "24/7 Support",
              description: "Round-the-clock customer support and monitoring"
            },
            {
              icon: Zap,
              title: "Lightning Fast",
              description: "Optimized routes and real-time logistics coordination"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get Custom Solution
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
