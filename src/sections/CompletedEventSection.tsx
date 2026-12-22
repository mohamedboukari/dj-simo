'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Sparkles, Phone } from 'lucide-react';

export default function CompletedEventSection() {
  return (
    <section className='relative py-20 px-4 overflow-hidden bg-gradient-to-b from-black via-amber-900/20 to-black'>
      <div className='max-w-5xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='text-center mb-12'
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className='inline-block mb-4'
          >
            <Sparkles className='w-16 h-16 text-amber-400 mx-auto' />
          </motion.div>
          <h2 className='text-5xl md:text-6xl font-bold mb-4'>
            <span className='bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-500 bg-clip-text text-transparent'>
              Prochain Événement
            </span>
          </h2>
          <p className='text-2xl md:text-3xl font-bold text-amber-300 mb-2'>
            🎆 Soirée du Nouvel An 🎆
          </p>
          <p className='text-lg md:text-xl text-gray-300'>
            Jeudi 31 décembre 2026
          </p>
        </motion.div>
        <img  src="/IMG_3992.JPG"  alt="Affiche  de  la  soirée  du  Nouvel  An  le  31  décembre  2026  au  Thillot"  className="block  w-full  max-w-md  h-auto  mx-auto  mb-12  rounded-3xl  shadow-2xl  border  border-amber-500/30"  loading="lazy"  />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='relative'
        >
          <div className='glass-morphism rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl shadow-amber-500/20'>
            <div className='p-8 md:p-12 text-center space-y-6'>
              <div className='text-6xl md:text-7xl'>🎆 ✨ 🥂</div>
              <div className='flex items-center justify-center gap-3 text-xl md:text-2xl font-semibold'>
                <Calendar className='w-7 h-7 text-amber-400 shrink-0' />
                <span>Jeudi 31 décembre 2026</span>
              </div>
              <div className='flex items-center justify-center gap-3 text-lg md:text-xl text-gray-200'>
                <MapPin className='w-6 h-6 text-pink-400 shrink-0' />
                <span>
                  Restaurant &amp; Bar Entre Nous, 18 rue Charles de Gaulle,
                  88160 LE THILLOT
                </span>
              </div>
              <p className='text-2xl md:text-3xl font-bold text-amber-300'>
                Menu festif : 75 € par personne
              </p>
              <p className='text-lg md:text-xl text-gray-200'>
                Ambiance musicale toute la soirée avec DJ SIMO 🎧
              </p>
              <a
                href='tel:+33745257823'
                className='inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-pink-500 px-8 py-4 rounded-full text-white font-semibold text-lg'
              >
                <Phone className='w-6 h-6' />
                Réservations : 07 45 25 78 23
              </a>
            </div>
          </div>

          <div className='absolute -top-6 -left-6 text-6xl animate-bounce hidden md:block'>
            🎆
          </div>
          <div
            className='absolute -top-6 -right-6 text-6xl animate-bounce hidden md:block'
            style={{ animationDelay: '0.5s' }}
          >
            ✨
          </div>
          <div
            className='absolute -bottom-6 -left-6 text-6xl animate-bounce hidden md:block'
            style={{ animationDelay: '1s' }}
          >
            🥂
          </div>
          <div
            className='absolute -bottom-6 -right-6 text-6xl animate-bounce hidden md:block'
            style={{ animationDelay: '1.5s' }}
          >
            🎧
          </div>
        </motion.div>
      </div>
    </section>
  );
}
