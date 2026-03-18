import React from 'react';
import { motion } from 'motion/react';
import { FileText, Search, Store, Users, Bell, ArrowRight, CheckCircle, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative h-[400px] overflow-hidden bg-[#1a365d]">
      <img 
        src="https://images.unsphttps://th.bing.com/th/id/OIP.SZN_8p5eu97qSy3yqn6IpgHaE8?w=270&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3lash.com/photo-1590779033100-9f60705a2f3b?auto=format&fit=crop&q=80&w=1920" 
        alt="Food distribution" 
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d] to-transparent"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center text-white">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            Ensuring Food Security <br /> 
            <span className="text-yellow-400">for Every Citizen</span>
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mb-10 text-blue-50 leading-relaxed font-medium">
            Digital Public Distribution System (PDS) of Maharashtra. Access ration card services, find fair price shops, and check beneficiary lists online.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/apply" className="px-8 py-4 bg-yellow-500 text-[#1a365d] font-bold rounded-xl hover:bg-yellow-400 transition-all flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95">
              Apply Now <ArrowRight size={20} />
            </Link>
            <Link to="/status" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95">
              Check Status
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const QuickServices = () => {
  const services = [
    { title: 'Apply for New Ration Card', icon: <FileText className="text-blue-600" />, path: '/apply', desc: 'Submit application for fresh ration card issuance.' },
    { title: 'Check Application Status', icon: <Search className="text-green-600" />, path: '/status', desc: 'Track the progress of your submitted application.' },
    { title: 'Find Ration Shop', icon: <Store className="text-orange-600" />, path: '/fps', desc: 'Locate Fair Price Shops in your locality.' },
    { title: 'Download Forms', icon: <Download className="text-purple-600" />, path: '#', desc: 'Get various PDS related application forms.' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-[#1a365d] mb-4 flex items-center gap-2">
              <div className="w-1 h-8 bg-yellow-500 rounded-full"></div>
              Public Services
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Access essential ration services online. We aim to provide a transparent and efficient distribution system for all eligible citizens of Maharashtra.
            </p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400" 
            alt="Grains" 
            className="w-full md:w-64 h-40 object-cover rounded-2xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8, shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
              className="p-6 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-50 transition-all">
                {React.cloneElement(service.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
              <Link to={service.path} className="text-sm font-bold text-[#1a365d] flex items-center gap-2 group-hover:gap-3 transition-all">
                Explore Service <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Total Beneficiaries', value: '7.5 Cr+', icon: <Users size={24} /> },
    { label: 'Total Ration Shops', value: '52,400+', icon: <Store size={24} /> },
    { label: 'Districts Covered', value: '36', icon: <CheckCircle size={24} /> },
    { label: 'Grains Distributed', value: '4.2L MT', icon: <FileText size={24} /> },
  ];

  return (
    <section className="py-16 bg-[#1a365d] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="mb-6 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                {stat.icon}
              </div>
              <div className="text-4xl font-extrabold mb-2 tracking-tight">{stat.value}</div>
              <div className="text-xs text-blue-200 font-bold uppercase tracking-[0.2em]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Announcements = () => {
  const notices = [
    { date: 'Mar 10, 2026', title: 'Special distribution drive for upcoming festival season.' },
    { date: 'Mar 08, 2026', title: 'KYC update mandatory for all ration card holders by end of month.' },
    { date: 'Mar 05, 2026', title: 'New Fair Price Shop licenses open for application in Gadchiroli district.' },
    { date: 'Mar 01, 2026', title: 'Implementation of biometric authentication at all FPS centers.' },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-[#1a365d] mb-6 flex items-center gap-2">
            <Bell className="text-yellow-500" />
            Latest Announcements
          </h2>
          <div className="space-y-4">
            {notices.map((notice, idx) => (
              <div key={idx} className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-colors flex items-start gap-4">
                <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-xs font-bold whitespace-nowrap">
                  {notice.date}
                </div>
                <p className="text-gray-800 font-medium">{notice.title}</p>
              </div>
            ))}
          </div>
          <button className="mt-6 text-[#1a365d] font-bold flex items-center gap-2 hover:underline">
            View All Announcements <ArrowRight size={18} />
          </button>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold text-[#1a365d] mb-4">Important Notice</h3>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
            <p className="text-sm text-yellow-800 font-medium">
              Please do not share your Ration Card OTP or personal details with anyone. Government officials will never ask for your password.
            </p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=400" 
            alt="Ration" 
            className="w-full h-40 object-cover rounded-lg mb-4"
            referrerPolicy="no-referrer"
          />
          <p className="text-sm text-gray-600 leading-relaxed">
            The E-Rashan portal is part of the Digital India initiative to bring transparency and efficiency to the Public Distribution System.
          </p>
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <>
      <Hero />
      <QuickServices />
      <Stats />
      <Announcements />
    </>
  );
};
