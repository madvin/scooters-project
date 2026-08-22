import React from 'react';
export default function Footer() {
  return (
    <footer className="mt-auto bg-sky-700 py-5 text-center text-white">
      <p className="text-sm">© {new Date().getFullYear()} Scooters. All rights reserved.</p>
    </footer>
  );
}