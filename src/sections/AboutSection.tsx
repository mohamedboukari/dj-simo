'use client';

import { motion } from 'framer-motion';
import { Headphones, Music, Star } from 'lucide-react';

export default function AboutSection() {
  const stats = [
    { icon: Headphones, title: '5+ Années', subtitle: "d'Expérience" },
    { icon: Music, title: '500+', subtitle: 'Événements Réalisés' },
    { icon: Star, title: '100%', subtitle: 'Clients Satisfaits' },
  ];

  return (
    <section className='py-20 px-4'>
      <div className='max-w-6xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-5xl font-bold gradient-text mb-6'>
            À Propos
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Passionné de musique depuis toujours, je vous propose une animation
            personnalisée pour tous vos événements. Avec du matériel
            professionnel et une playlist adaptée à votre public, je
            m&apos;assure que votre soirée soit inoubliable.
            <br />
            <span className='text-pink-400 font-semibold'>
              Belfort • Montbéliard et alentours
            </span>
          </p>
        </motion.div>
        <div className='grid md:grid-cols-3 gap-8'>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className='text-center glass-morphism p-8 rounded-2xl'
            >
              <stat.icon className='w-12 h-12 mx-auto mb-4 text-pink-400' />
              <h3 className='text-3xl font-bold gradient-text'>{stat.title}</h3>
              <p className='text-gray-400'>{stat.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
