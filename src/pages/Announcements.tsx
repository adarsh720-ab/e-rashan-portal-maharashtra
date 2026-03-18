import React from 'react';
import { Bell, Calendar, ArrowRight, Megaphone } from 'lucide-react';

export const Announcements = () => {
  const announcements = [
    {
      id: 1,
      title: 'Mandatory Aadhaar Seeding for Ration Card Holders',
      date: 'March 10, 2026',
      category: 'Important',
      content: 'All ration card holders are requested to seed their Aadhaar numbers with their ration cards by March 31, 2026, to ensure uninterrupted supply of food grains.'
    },
    {
      id: 2,
      title: 'New Fair Price Shop Licenses in Gadchiroli',
      date: 'March 08, 2026',
      category: 'Notification',
      content: 'Applications are invited for the allotment of new Fair Price Shop licenses in various talukas of Gadchiroli district. Interested parties can apply online.'
    },
    {
      id: 3,
      title: 'Special Distribution for Gudhi Padwa Festival',
      date: 'March 05, 2026',
      category: 'Distribution',
      content: 'The Government has decided to distribute special kits containing sugar, oil, and pulses at subsidized rates for the upcoming Gudhi Padwa festival.'
    },
    {
      id: 4,
      title: 'Revision in Kerosene Prices for Non-Gas Holders',
      date: 'March 01, 2026',
      category: 'Price Update',
      content: 'The prices of kerosene for non-gas connection holders have been revised for the month of March. Please check with your local FPS for updated rates.'
    }
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-[#1a365d] p-3 rounded-lg text-white">
            <Megaphone size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#1a365d]">Announcements & Notifications</h2>
            <p className="text-gray-600">Stay updated with the latest news and official notices from the PDS department.</p>
          </div>
        </div>

        <div className="space-y-6">
          {announcements.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    item.category === 'Important' ? 'bg-red-100 text-red-700' : 
                    item.category === 'Notification' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar size={14} />
                    {item.date}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#1a365d] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{item.content}</p>
                <button className="text-[#1a365d] font-bold flex items-center gap-2 hover:underline group">
                  Read Full Notification <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 p-8 rounded-2xl border border-blue-100 text-center">
          <Bell className="mx-auto text-blue-600 mb-4" size={40} />
          <h3 className="text-xl font-bold text-[#1a365d] mb-2">Subscribe to Notifications</h3>
          <p className="text-gray-600 mb-6">Get the latest announcements directly in your inbox or via SMS.</p>
          <div className="max-w-md mx-auto flex gap-2">
            <input type="email" placeholder="Enter your email" className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
            <button className="bg-[#1a365d] text-white px-6 py-2 rounded-md hover:bg-[#2c5282] font-bold transition-all">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};
