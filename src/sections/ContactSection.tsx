'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section
      id='contact'
      className='py-20 px-4 bg-gradient-to-br from-pink-900/20 to-cyan-900/20'
    >
      <div className='max-w-4xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-5xl font-bold gradient-text mb-6'>
            Contact
          </h2>
          <p className='text-xl text-gray-300'>
            Prêt à faire de votre événement un moment inoubliable ?
          </p>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-12'>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className='space-y-8'
          >
            <div className='glass-morphism p-6 rounded-2xl'>
              <h3 className='text-2xl font-bold mb-6 gradient-text'>
                EI ZAGHDOUDI SABRI
              </h3>

              <div className='space-y-4'>
                <div className='flex items-center space-x-4'>
                  <Phone className='w-6 h-6 text-pink-400' />
                  <div>
                    <p className='font-semibold'>Téléphone</p>
                    <a
                      href='tel:0629809460'
                      className='text-cyan-400 hover:text-cyan-300'
                    >
                      06.29.80.94.60
                    </a>
                  </div>
                </div>

                <div className='flex items-center space-x-4'>
                  <Mail className='w-6 h-6 text-pink-400' />
                  <div>
                    <p className='font-semibold'>Email</p>
                    <a
                      href='mailto:djsimoz@outlook.fr'
                      className='text-cyan-400 hover:text-cyan-300'
                    >
                      djsimoz@outlook.fr
                    </a>
                  </div>
                </div>

                <div className='flex items-start space-x-4'>
                  <MapPin className='w-6 h-6 text-pink-400 mt-1' />
                  <div>
                    <p className='font-semibold'>Zone d&apos;intervention</p>
                    <p className='text-gray-300 leading-relaxed'>
                      Dans les alentours des Vosges (88), du Territoire de
                      Belfort (90), le Doubs (25), l&apos;Alsace (68) et les
                      départements limitrophes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className='glass-morphism p-6 rounded-2xl'
          >
            <h3 className='text-xl font-bold mb-4'>Demande de Devis</h3>
            <form className='space-y-4'>
              <input
                type='text'
                placeholder='Nom & Prénom'
                className='w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-pink-400'
              />
              <input
                type='email'
                placeholder='Email'
                className='w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-pink-400'
              />
              <input
                type='tel'
                placeholder='Téléphone'
                className='w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-pink-400'
              />
              <select className='w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-pink-400'>
                <option value=''>Type d&apos;événement</option>
                <option value='mariage'>Mariage</option>
                <option value='anniversaire'>Anniversaire</option>
                <option value='entreprise'>Événement d&apos;entreprise</option>
                <option value='autre'>Autre</option>
              </select>
              <textarea
                placeholder='Détails de votre événement'
                rows={4}
                className='w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-pink-400'
              ></textarea>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='submit'
                className='w-full bg-gradient-to-r from-pink-500 to-cyan-500 py-3 rounded-lg font-semibold'
              >
                Envoyer la Demande
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
