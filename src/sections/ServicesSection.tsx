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
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='text-4xl md:text-5xl font-bold text-center mb-16 gradient-text'
        >
          Mes Prestations
        </motion.h2>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8'>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className='glass rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300'
            >
              <service.icon className='w-16 h-16 mx-auto mb-6 text-pink-400' />
              <h3 className='text-2xl font-bold mb-4'>{service.title}</h3>
              <p className='text-gray-300'>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
