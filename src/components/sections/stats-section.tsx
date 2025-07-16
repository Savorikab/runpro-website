"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Truck, Users, Globe, Clock } from "lucide-react";

interface StatItemProps {
  icon: React.ElementType;
  value: string;
  label: string;
  delay: number;
}

// Fallback translations
const fallbackTranslations = {
  'stats.deliveries': 'Successful Deliveries',
  'stats.clients': 'Happy Clients',
  'stats.countries': 'Countries Served',
  'stats.uptime': 'System Uptime'
};

function StatItem({ icon: Icon, value, label, delay }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const numericValue = parseInt(value.replace(/[^\d]/g, ''));
  const suffix = value.replace(/[\d]/g, '');

  useEffect(() => {
    if (isVisible && numericValue > 0) {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let currentCount = 0;

      const timer = setInterval(() => {
        currentCount += increment;
        if (currentCount >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(currentCount));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, numericValue]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      onViewportEnter={() => setIsVisible(true)}
      className="text-center group"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300"
      >
        <Icon className="text-white" size={32} />
      </motion.div>

      <motion.div
        className="text-4xl md:text-5xl font-bold text-white mb-2"
      >
        {count}{suffix}
      </motion.div>

      <div className="text-blue-100 text-lg font-medium">{label}</div>
    </motion.div>
  );
}

export function StatsSection() {
  const t = (key: string) => fallbackTranslations[key as keyof typeof fallbackTranslations] || key;

  const stats = [
    {
      icon: Truck,
      value: "25000+",
      label: t('stats.deliveries')
    },
    {
      icon: Users,
      value: "850+",
      label: t('stats.clients')
    },
    {
      icon: Globe,
      value: "65+",
      label: t('stats.countries')
    },
    {
      icon: Clock,
      value: "99.9%",
      label: t('stats.uptime')
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-blue-800"></div>

      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-white/10 rounded-full"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 6,
              delay: i * 0.8,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Trusted Worldwide
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Our numbers speak for themselves - delivering excellence across the globe with unmatched reliability and precision.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={index * 0.2}
            />
          ))}
        </div>

        {/* Bottom Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">ISO 9001</div>
              <div className="text-blue-100">Certified Quality</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">24/7/365</div>
              <div className="text-blue-100">Operations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">5-Star</div>
              <div className="text-blue-100">Customer Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
