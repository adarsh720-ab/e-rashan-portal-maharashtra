import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { Logo } from './Logo';

export const Header = () => {
  return (
    <header className="bg-white py-4 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo />
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#1a365d] leading-tight">
              Food, Civil Supplies and Consumer Protection Department
            </h1>
            <p className="text-sm text-gray-600 font-medium">Government of Maharashtra</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="hidden lg:flex items-center gap-6 text-sm text-gray-600 mb-2">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-[#1a365d]" />
              <span>Helpline: 1800-22-4950</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-[#1a365d]" />
              <span>support.pds@maharashtra.gov.in</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#1a365d]" />
              <span>Mantralaya, Mumbai</span>
            </div>
          </div>
          
          <Link 
            to="/apply" 
            className="bg-[#c53030] text-white px-6 py-2 rounded-md hover:bg-[#9b2c2c] transition-all flex items-center gap-2 font-bold shadow-md"
          >
            <ExternalLink size={18} />
            Apply Ration Card
          </Link>
        </div>
      </div>
    </header>
  );
};
