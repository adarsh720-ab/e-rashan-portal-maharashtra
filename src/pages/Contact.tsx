import React from 'react';
import { Phone, Mail, MapPin, Send, Clock, ShieldCheck } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#1a365d] mb-4">Contact Helpdesk</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Have questions or facing issues with your ration card? Reach out to our dedicated support team or visit our office.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#1a365d] mb-1">Toll Free Helpline</h3>
                <p className="text-lg font-bold text-gray-900">1800-22-4950</p>
                <p className="text-sm text-gray-500">Available 24/7 for PDS queries</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-start gap-4">
              <div className="bg-green-50 p-3 rounded-lg text-green-600">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#1a365d] mb-1">Email Support</h3>
                <p className="text-gray-900 font-medium">helpline.mhpds@gov.in</p>
                <p className="text-sm text-gray-500">Response within 24-48 hours</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-start gap-4">
              <div className="bg-orange-50 p-3 rounded-lg text-orange-600">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#1a365d] mb-1">Head Office</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Food, Civil Supplies and Consumer Protection Department, Mantralaya, Mumbai - 400032
                </p>
              </div>
            </div>

            <div className="bg-[#1a365d] p-6 rounded-xl text-white">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="text-yellow-400" />
                <h3 className="font-bold">Official Grievance Redressal</h3>
              </div>
              <p className="text-sm text-blue-100 mb-4">
                If your issue is not resolved by the helpdesk, you can file a formal grievance on the state portal.
              </p>
              <button 
                onClick={() => alert('Static Demo: Redirecting to Grievance Portal...')}
                className="w-full py-2 bg-white text-[#1a365d] rounded-md font-bold hover:bg-gray-100 transition-all"
              >
                File a Grievance
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a365d] mb-2">Message Sent!</h3>
                  <p className="text-gray-600 mb-6">Thank you for reaching out. We will get back to you shortly.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-[#1a365d] mb-6">Send us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                        <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter your name" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile Number</label>
                        <input type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter mobile number" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
                      <select required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none">
                        <option value="">Select Subject</option>
                        <option>Ration Card Application Issue</option>
                        <option>Fair Price Shop Complaint</option>
                        <option>Non-receipt of Grains</option>
                        <option>Portal Technical Issue</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Message / Query</label>
                      <textarea required rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Describe your query in detail..."></textarea>
                    </div>
                    <button type="submit" className="flex items-center justify-center gap-2 w-full md:w-auto px-8 py-3 bg-[#1a365d] text-white rounded-md hover:bg-[#2c5282] font-bold shadow-md transition-all">
                      <Send size={18} />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
