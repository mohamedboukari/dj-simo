'use client';

import { motion } from 'framer-motion';
import { Heart, Users, Calendar, Sparkles, UtensilsCrossed } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Heart,
      title: 'Mariages',
      description:
        'Animation complète pour votre jour J avec ambiance personnalisée',
    },
    {
      icon: Users,
      title: 'Événements Privés',
      description: 'Anniversaires, baptêmes, soirées familiales et entre amis',
    },
    {
      icon: Calendar,
      title: "Événements d'Entreprise",
      description:
        "Soirées d'entreprise, lancements de produits, team building",
    },
    {
      icon: UtensilsCrossed,
      title: 'Bars & Restaurants',
      description:
        'Soirées à thème et ambiance musicale pour vos clients, toute la soirée',
    },
    {
      icon: Sparkles,
      title: 'Animation Complète',
      description:
        "Sonorisation, éclairage, machine à fumée et jets d'étincelles, ambiance garantie",
    },
  ];

  return (
    <section id='services' className='py-20 px-4 bg-gray-900/50'>
      <div className='max-w-6xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-5xl font-bold gradient-text mb-6'>
            Mes Services
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Une animation complète et professionnelle pour tous types
            d&apos;événements. Matériel haut de gamme et expérience garantie.
          </p>
        </motion.div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6'>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className='glass-morphism p-6 rounded-2xl text-center'
            >
              <service.icon className='w-12 h-12 mx-auto mb-4 text-cyan-400' />
              <h3 className='text-xl font-bold mb-3'>{service.title}</h3>
              <p className='text-gray-400 text-sm'>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
