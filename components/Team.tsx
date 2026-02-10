import React from 'react';

const TEAM_MEMBERS = [
  { name: 'Francis Khoza', role: 'Owner', image: 'https://ui-avatars.com/api/?name=Francis+Khoza&background=D4AF37&color=000' },
  { name: 'Sbongeleni Dhlomo', role: 'CEO', image: 'https://ui-avatars.com/api/?name=Sbongeleni+Dhlomo&background=1a1a1a&color=fff' },
  { name: 'Simmie', role: 'PR Lead', image: 'https://ui-avatars.com/api/?name=Simmie&background=D4AF37&color=000' },
  { name: 'Nobuhle', role: 'Marketing Lead', image: 'https://ui-avatars.com/api/?name=Nobuhle&background=1a1a1a&color=fff' },
  { name: 'Samukele', role: 'Sales Lead', image: 'https://ui-avatars.com/api/?name=Samukele&background=D4AF37&color=000' },
  { name: 'Lwethu', role: 'Production & Development', image: 'https://ui-avatars.com/api/?name=Lwethu&background=1a1a1a&color=fff' },
];

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-dark-900 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 font-medium tracking-[0.2em] uppercase mb-3">The Minds Behind The Brand</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">
            Meet The Team
          </h3>
        </div>

        {/* Main Team Illustration */}
        <div className="mb-16 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-gold-600 to-gold-400 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-full bg-dark-800 rounded-lg overflow-hidden border border-white/10 shadow-2xl p-8">
             <img 
               src="/team.jpg" 
               alt="Intshebe Team - Francis Khoza, Sbongeleni Dhlomo, Simmie, Nobuhle, Samukele, and Lwethu" 
               className="object-contain w-full h-auto hover:scale-105 transition-transform duration-500"
             />
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 rounded-lg bg-white/5 border border-white/5 hover:border-gold-500/50 transition-colors duration-300">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-12 h-12 rounded-full object-cover border-2 border-gold-500"
              />
              <div>
                <h4 className="text-white font-bold font-serif">{member.name}</h4>
                <p className="text-gold-500 text-xs uppercase tracking-wider">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;