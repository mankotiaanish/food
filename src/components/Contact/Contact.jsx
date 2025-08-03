import React, { useState } from 'react';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiMessageSquare,
  FiGlobe,
  FiSmartphone,
  FiHome,
  FiArrowRight,
  FiUser,
} from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';

// Contact form fields with icon components
const contactFormFields = [
  { label: 'Name', name: 'name', type: 'text', placeholder: 'Your name', pattern: '.*', icon: FiUser },
  { label: 'Phone', name: 'phone', type: 'tel', placeholder: 'Your phone', pattern: '[6-9][0-9]{9}', icon: FiPhone },
  { label: 'Email', name: 'email', type: 'email', placeholder: 'Your email', pattern: '.+@.+', icon: FiMail },
  { label: 'Address', name: 'address', type: 'text', placeholder: 'Your address', icon: FiHome },
  { label: 'Dish', name: 'dish', type: 'text', placeholder: 'Favorite dish', icon: FiSmartphone },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    dish: '',
    query: '',
  });

  const handleChange = (e) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.phone.match(/^[6-9][0-9]{9}$/)) {
      toast.error('Please enter a valid 10-digit phone number.');
      return;
    }

    const message = [
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Address: ${formData.address}`,
      `Dish: ${formData.dish}`,
      `Query: ${formData.query}`,
    ].join('\n');

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '918580464296';
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

    toast.success('Opening WhatsApp…', {
      style: {
        border: '2px solid #f59e0b',
        padding: '16px',
        color: '#fff',
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(10px)',
      },
      iconTheme: { primary: '#f59e0b', secondary: '#fff' },
    });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 500);

    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      dish: '',
      query: '',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-900 via-amber-900 to-green-900 animate-gradient-x py-12 px-4 font-[Poppins] relative overflow-hidden">
      <Toaster position="top-center" reverseOrder={false} toastOptions={{ duration: 4000 }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-5xl font-bold text-center mb-8 animate-fade-in-down">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-300">
            Connect With Us
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-l-4 border-amber-500 group">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-amber-600/20 rounded-xl">
                  <FiMapPin className="text-amber-400 text-2xl animate-pulse" />
                </div>
                <h3 className="ml-4 text-amber-100 text-xl font-semibold">Our Headquarter</h3>
              </div>
              <div className="pl-12 text-amber-100 font-light text-lg">abcde pin 176204</div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-l-4 border-green-500 group">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-green-600/20 rounded-xl">
                  <FiPhone className="text-green-400 text-2xl animate-pulse" />
                </div>
                <h3 className="ml-4 text-amber-100 text-xl font-semibold">Contact Numbers</h3>
              </div>
              <div className="pl-12 text-amber-100 font-light flex items-center gap-2">
                <FiGlobe className="text-green-400 text-xl" />
                +91 8580464296
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-l-4 border-orange-500 group">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-orange-600/20 rounded-xl">
                  <FiMail className="text-orange-400 text-2xl animate-pulse" />
                </div>
                <h3 className="ml-4 text-amber-100 text-xl font-semibold">Email Address</h3>
              </div>
              <div className="pl-12 text-amber-100 font-light break-words">
                mankotiaanish907@gmail.com
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border-2 border-amber-500/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              {contactFormFields.map(({ label, name, type, placeholder, pattern, icon: Icon }) => (
                <div key={name}>
                  <label htmlFor={name} className="block text-amber-100 text-sm font-medium mb-2">{label}</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                      <Icon className="text-amber-400 text-xl" />
                    </div>
                    <input
                      id={name}
                      type={type}
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border-2 border-amber-500/30 rounded-xl text-amber-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-amber-200/50"
                      placeholder={placeholder}
                      pattern={pattern}
                      required
                    />
                  </div>
                </div>
              ))}

              <div>
                <label htmlFor="query" className="block text-amber-100 text-sm font-medium mb-2">Your Query</label>
                <div className="relative">
                  <div className="absolute left-3 top-4">
                    <FiMessageSquare className="text-amber-400 text-xl" />
                  </div>
                  <textarea
                    id="query"
                    rows="4"
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border-2 border-amber-500/30 rounded-xl text-amber-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-amber-200/50"
                    placeholder="Type your message here..."
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2"
              >
                <span>Submit Query</span>
                <FiArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
