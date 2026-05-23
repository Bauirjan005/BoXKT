import React from 'react';
import { team } from '../data';
import { User } from 'lucide-react';

const Team = () => {
  return (
    <section id="team" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-black text-secondary uppercase tracking-tighter">
            {lang === 'RU' ? 'Наша Команда' : 'Біздің команда'}
          </h2>
          <p className="text-gray-500 font-medium">Қазақ мұрасын жаңғыртып, сіздерге сыйлайтын жандар.</p>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="group bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 text-center space-y-6">
              <div className="relative mx-auto w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden border-4 border-gray-50 group-hover:border-primary/20 transition-colors">
                <User size={64} className="text-gray-300 group-hover:text-primary transition-colors" />
                {/* Placeholder for real photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-secondary group-hover:text-primary transition-colors">
                  {member.name}
                </h4>
                <p className="text-sm font-bold text-primary uppercase tracking-widest">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
