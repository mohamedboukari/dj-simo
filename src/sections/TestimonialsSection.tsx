'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      image: '/avis/avis1.png',
      alt: 'Avis client DJ Simo 1',
    },
    {
      id: 2,
      image: '/avis/avis2.png',
      alt: 'Avis client DJ Simo 2',
    },
    {
      id: 3,
      image: '/avis/avis3.png',
      alt: 'Avis client DJ Simo 3',
    },
  ];

  return (
    <section
      id='testimonials'
      className='py-20 px-4 bg-gradient-to-br from-cyan-900/20 to-pink-900/20'
    >
      <div className='max-w-6xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='text-center mb-16'
        >
          <h2 className='text-4xl md:text-5xl font-bold gradient-text mb-6'>
            Avis Clients
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Découvrez ce que nos clients disent de leurs expériences avec DJ
            Simo
          </p>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-8 lg:gap-12'>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className='glass-morphism p-6 rounded-2xl hover:scale-105 transition-all duration-300'
            >
              <div className='relative overflow-hidden rounded-xl'>
                <Image
                  src={testimonial.image}
                  alt={testimonial.alt}
                  width={600}
                  height={400}
                  className='w-full h-auto object-contain'
                  priority={index === 0}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className='text-center mt-12'
        >
          <p className='text-lg text-gray-300 mb-6'>
            Vous aussi, faites confiance à DJ Simo pour votre événement
          </p>
          <motion.a
            href='#contact'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='inline-block px-8 py-3 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-lg font-semibold hover:from-pink-600 hover:to-cyan-600 transition-all duration-300'
          >
            Demander un Devis
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
