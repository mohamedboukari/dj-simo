'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      id='accueil'
      className='relative h-screen flex items-center justify-center'
    >
      <video
        autoPlay
        loop
        muted
        className='absolute inset-0 w-full h-full object-cover opacity-30'
      >
        <source src='/vids/vid2.mp4' type='video/mp4' />
      </video>
      <div className='relative z-10 text-center px-4'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className='text-6xl md:text-8xl font-bold gradient-text mb-6'>
            DJ SIMO
          </h1>
          <p className='text-2xl md:text-3xl mb-4'>ÉVÉNEMENTIEL</p>
          <p className='text-lg md:text-xl text-gray-300 mb-4 max-w-2xl mx-auto'>
            Animation professionnelle pour vos mariages, soirées et événements
            <br />
            <span className='text-pink-400'>
              Belfort • Montbéliard et alentours
            </span>
          </p>
          <p className='text-base md:text-lg text-yellow-300 mb-8 max-w-2xl mx-auto'>
            ⭐ 4,8/5 sur Linkaband — 3 avis clients, déjà réservé 4 fois rien
            que sur Linkaband, sans compter toutes les autres soirées !
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='bg-gradient-to-r from-pink-500 to-cyan-500 px-8 py-4 rounded-full text-white font-semibold text-lg'
          >
            Réserver Maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
