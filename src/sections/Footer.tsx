'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer className='bg-black py-8 px-4'>
      <div className='max-w-6xl mx-auto text-center'>
        <Image
          src='/imgs/logo-small.png'
          alt='DJ Simo Logo'
          width={80}
          height={80}
          className='mx-auto mb-4 rounded-full'
        />
        <h3 className='text-2xl font-bold gradient-text mb-2'>
          DJ SIMO ÉVÉNEMENTIEL
        </h3>
        <p className='text-gray-400 mb-4'>EI ZAGHDOUDI SABRI</p>
        <p className='text-sm text-gray-500'>
          © {new Date().getFullYear()} DJ Simo Événementiel. Tous droits
          réservés.
        </p>
      </div>
    </footer>
  );
}
