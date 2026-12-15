import React from 'react';
import { CONTACT } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="py-10 px-6 bg-plum text-violet-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p className="font-display font-extrabold text-lg text-white lowercase">
          ale castillo<span className="text-aqua" aria-hidden="true">.</span>
        </p>
        <p>© {new Date().getFullYear()} Alejandra Castillo · Senior Learning Experience Designer</p>
        <p className="flex gap-6">
          <a className="underline-offset-4 hover:underline hover:text-white" href={`mailto:${CONTACT.email}`}>Email</a>
          <a className="underline-offset-4 hover:underline hover:text-white" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="underline-offset-4 hover:underline hover:text-white" href="#home">Back to top</a>
        </p>
      </div>
    </footer>
  );
};
