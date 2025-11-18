
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 text-center border-b border-gray-700/50">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
        AI Upwork Proposal Generator
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        Craft the perfect proposal in seconds.
      </p>
    </header>
  );
};
