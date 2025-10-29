'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Sparkles, Phone } from 'lucide-react';

export default function UpcomingEventSection() {
  return (
    <section className='relative py-20 px-4 overflow-hidden bg-gradient-to-b from-black via-orange-900/20 to-black'>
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
            <Sparkles className='w-16 h-16 text-orange-500 mx-auto' />
          </motion.div>
          <h2 className='text-5xl md:text-6xl font-bold mb-4'>
            <span className='bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 bg-clip-text text-transparent'>
              Prochain Événement
            </span>
          </h2>
          <p className='text-2xl md:text-3xl font-bold text-orange-400 mb-2'>
            🎃 Soirée Halloween 🎃
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='glass-morphism p-8 md:p-12 rounded-3xl border-2 border-orange-500/30'
        >
          {/* Halloween Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className='mb-8 rounded-2xl overflow-hidden border-2 border-orange-500/30 shadow-2xl shadow-orange-500/20'
          >
            <video autoPlay loop controls playsInline className='w-full h-auto'>
              <source src='/vids/halloween.mp4' type='video/mp4' />
            </video>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-8'>
            {/* Left Column - Event Details */}
            <div className='space-y-6'>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className='flex items-start space-x-4'
              >
                <div className='bg-orange-500/20 p-3 rounded-lg'>
                  <Calendar className='w-6 h-6 text-orange-400' />
                </div>
                <div>
                  <p className='text-sm text-gray-400 mb-1'>Date</p>
                  <p className='text-xl font-bold text-white'>
                    Vendredi 31 Octobre
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className='flex items-start space-x-4'
              >
                <div className='bg-orange-500/20 p-3 rounded-lg'>
                  <Clock className='w-6 h-6 text-orange-400' />
                </div>
                <div>
                  <p className='text-sm text-gray-400 mb-1'>Horaire</p>
                  <p className='text-xl font-bold text-white'>
                    à partir de 19h30 avec DJ SIMO
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className='flex items-start space-x-4'
              >
                <div className='bg-orange-500/20 p-3 rounded-lg'>
                  <MapPin className='w-6 h-6 text-orange-400' />
                </div>
                <div>
                  <p className='text-sm text-gray-400 mb-1'>Lieu</p>
                  <p className='text-lg font-bold text-white'>
                    Restaurant Bar Entre Nous
                  </p>
                  <p className='text-sm text-gray-300'>
                    18 rue Charles de Gaulle
                  </p>
                  <p className='text-sm text-gray-300'>88160 LE THILLOT</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Description */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className='space-y-4'
            >
              <h3 className='text-2xl font-bold text-orange-400'>
                Menu Spécial à 32€ 🎃
              </h3>
              <div className='space-y-3 text-gray-300'>
                <div>
                  <p className='font-semibold text-orange-300 mb-1'>
                    🕯️ Ambiance citrouille et chandelle
                  </p>
                  <p className='text-sm'>
                    Bouchée au foie gras et sa sauce crème aux champignons
                  </p>
                </div>
                <div>
                  <p className='font-semibold text-orange-300 mb-1'>
                    🌕 Soir de pleine lune
                  </p>
                  <p className='text-sm'>
                    Pavé de bœuf et sa sauce échalote, vin rouge, pommes
                    grenailles au four
                  </p>
                </div>
                <div>
                  <p className='font-semibold text-orange-300 mb-1'>
                    🧙‍♀️ Ensorcelée
                  </p>
                  <p className='text-sm'>
                    Mousse au chocolat noir et son coulis rouge du diable
                  </p>
                </div>
              </div>
              <div className='bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-2'>
                <p className='text-orange-300 text-sm font-semibold'>
                  🎁 Plein de surprises !
                </p>
                <p className='text-orange-200 text-xs'>
                  🥂 Un verre offert à l&apos;apéritif pour le meilleur
                  déguisement !
                </p>
                <p className='text-orange-200 text-xs'>
                  🎨 Atelier maquillage pour enfant : 16h - 18h
                </p>
                <p className='text-orange-200 text-xs'>
                  👨‍👩‍👧 1 menu adulte acheté = 1 menu enfant offert !
                </p>
              </div>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className='text-center mt-10'
          >
            <p className='text-gray-300 text-sm mb-4'>
              📞 N&apos;oubliez pas de réserver !
            </p>
            <motion.a
              href='tel:0745257823'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-orange-500 via-red-600 to-purple-600 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-orange-500/50 transition-all duration-300'
            >
              <Phone className='w-6 h-6' />
              07.45.25.78.23
            </motion.a>
            <p className='text-gray-400 text-xs mt-3'>
              Restaurant Bar Entre Nous
            </p>
          </motion.div>
        </motion.div>

        {/* Floating Halloween Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className='absolute top-10 left-10 text-6xl opacity-50'
        >
          🎃
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className='absolute top-20 right-10 text-5xl opacity-50'
        >
          👻
        </motion.div>
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          className='absolute bottom-20 left-20 text-4xl opacity-50'
        >
          🦇
        </motion.div>
      </div>
    </section>
  );
}
