'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from '../assets/icons';
import Image from 'next/image';

// Zod validation schema
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères')
    .regex(
      /^[a-zA-ZÀ-ÿ\s-']+$/,
      'Le nom ne peut contenir que des lettres, espaces, tirets et apostrophes'
    ),
  email: z
    .string()
    .email('Veuillez entrer une adresse email valide')
    .min(1, "L'email est requis"),
  phone: z
    .string()
    .regex(
      /^(?:(?:\+33|0)[1-9](?:[-.\s]?\d{2}){4})$/,
      'Veuillez entrer un numéro de téléphone français valide (ex: 06.12.34.56.78)'
    )
    .optional()
    .or(z.literal('')),
  eventType: z
    .enum(['mariage', 'anniversaire', 'entreprise', 'autre'], {
      errorMap: () => ({
        message: "Veuillez sélectionner un type d'événement",
      }),
    })
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .min(10, 'Le message doit contenir au moins 10 caractères')
    .max(1000, 'Le message ne peut pas dépasser 1000 caractères')
    .optional()
    .or(z.literal('')),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      eventType: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset(); // Reset form using React Hook Form
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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

            <div className='glass-morphism p-6 rounded-2xl'>
              <h3 className='text-2xl font-bold mb-6 gradient-text'>
                Suivez DJ Simo
              </h3>

              <div className='space-y-4'>
                <p className='text-gray-300 mb-4'>
                  Découvrez mon univers musical et mes dernières performances :
                </p>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  <a
                    href='https://www.facebook.com/people/DJ-Simo/61556069341465/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 border border-white/10 hover:border-pink-400/50'
                  >
                    <FacebookIcon className='text-blue-500' size={24} />
                    <span className='font-medium'>Facebook</span>
                  </a>

                  <a
                    href='https://www.instagram.com/dj.simo90/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 border border-white/10 hover:border-pink-400/50'
                  >
                    <InstagramIcon className='text-pink-500' size={24} />
                    <span className='font-medium'>Instagram</span>
                  </a>

                  <a
                    href='https://www.tiktok.com/@dj.simo90'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 border border-white/10 hover:border-pink-400/50'
                  >
                    <TikTokIcon className='text-white' size={24} />
                    <span className='font-medium'>TikTok</span>
                  </a>

                  <a
                    href='https://www.youtube.com/channel/UCczAET-TsgDpm_6BmoVHQKA'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 border border-white/10 hover:border-pink-400/50'
                  >
                    <YouTubeIcon className='text-red-500' size={24} />
                    <span className='font-medium'>YouTube</span>
                  </a>
                </div>

                <a
                  href='https://linkaband.com/simo-1'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-center space-x-3 p-3 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 hover:from-pink-500/30 hover:to-cyan-500/30 rounded-lg transition-all duration-300 border border-pink-400/30 hover:border-pink-400/50 mt-4'
                >
                  <Image
                    src='/lkb-min-color.png'
                    alt='LinkaBand'
                    className='w-6 h-6 object-contain'
                    width={24}
                    height={24}
                  />
                  <span className='font-medium'>Profil LinkaBand</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className='glass-morphism p-6 rounded-2xl'
          >
            <h3 className='text-xl font-bold mb-4'>Demande de Devis</h3>

            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className='mb-4 p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300'
              >
                ✅ Votre demande a été envoyée avec succès ! DJ Simo vous
                contactera rapidement.
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className='mb-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300'
              >
                ❌ Une erreur s&apos;est produite. Veuillez réessayer ou
                contactez directement DJ Simo.
              </motion.div>
            )}

            <form className='space-y-4' onSubmit={handleSubmit(onSubmit)}>
              <div>
                <input
                  type='text'
                  {...register('name')}
                  placeholder='Nom & Prénom *'
                  className={`w-full px-4 py-3 bg-white/10 border rounded-lg focus:outline-none transition-colors ${
                    errors.name
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/20 focus:border-pink-400'
                  }`}
                />
                {errors.name && (
                  <p className='mt-1 text-sm text-red-400'>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type='email'
                  {...register('email')}
                  placeholder='Email *'
                  className={`w-full px-4 py-3 bg-white/10 border rounded-lg focus:outline-none transition-colors ${
                    errors.email
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/20 focus:border-pink-400'
                  }`}
                />
                {errors.email && (
                  <p className='mt-1 text-sm text-red-400'>
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type='tel'
                  {...register('phone')}
                  placeholder='Téléphone (ex: 06.12.34.56.78)'
                  className={`w-full px-4 py-3 bg-white/10 border rounded-lg focus:outline-none transition-colors ${
                    errors.phone
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/20 focus:border-pink-400'
                  }`}
                />
                {errors.phone && (
                  <p className='mt-1 text-sm text-red-400'>
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <select
                  {...register('eventType')}
                  className={`w-full px-4 py-3 bg-white/10 border rounded-lg focus:outline-none transition-colors ${
                    errors.eventType
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/20 focus:border-pink-400'
                  }`}
                >
                  <option value=''>Type d&apos;événement</option>
                  <option value='mariage'>Mariage</option>
                  <option value='anniversaire'>Anniversaire</option>
                  <option value='entreprise'>
                    Événement d&apos;entreprise
                  </option>
                  <option value='autre'>Autre</option>
                </select>
                {errors.eventType && (
                  <p className='mt-1 text-sm text-red-400'>
                    {errors.eventType.message}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  {...register('message')}
                  placeholder="Détails de votre événement (date, nombre d'invités, lieu, etc.)"
                  rows={4}
                  className={`w-full px-4 py-3 bg-white/10 border rounded-lg focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/20 focus:border-pink-400'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className='mt-1 text-sm text-red-400'>
                    {errors.message.message}
                  </p>
                )}
                <p className='mt-1 text-xs text-gray-400'>
                  {watch('message')?.length || 0}/1000 caractères
                </p>
              </div>

              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                type='submit'
                disabled={isSubmitting}
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  isSubmitting
                    ? 'bg-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-pink-500 to-cyan-500 hover:from-pink-600 hover:to-cyan-600'
                }`}
              >
                {isSubmitting ? (
                  <span className='flex items-center justify-center'>
                    <svg
                      className='animate-spin -ml-1 mr-3 h-5 w-5 text-white'
                      xmlns='http://www.w3.org/2000/svg'
                      fill='none'
                      viewBox='0 0 24 24'
                    >
                      <circle
                        className='opacity-25'
                        cx='12'
                        cy='12'
                        r='10'
                        stroke='currentColor'
                        strokeWidth='4'
                      ></circle>
                      <path
                        className='opacity-75'
                        fill='currentColor'
                        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                      ></path>
                    </svg>
                    Envoi en cours...
                  </span>
                ) : (
                  'Envoyer la Demande'
                )}
              </motion.button>

              <p className='text-xs text-gray-400 text-center'>
                * Champs obligatoires
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
