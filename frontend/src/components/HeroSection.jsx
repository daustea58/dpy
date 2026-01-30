import React from 'react';
import { MapPin } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const HeroSection = ({ data }) => {
  return (
    <Card className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-gray-700 p-8 md:p-12 mb-12 hover-lift relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
      
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Images */}
        <div className="md:col-span-1 space-y-6">
          {/* Main Profile */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-75 transition-all duration-500 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity animate-blob"></div>
            <img
              src={data.profileImage}
              alt="Iqoy Profile"
              className="relative w-full aspect-square object-cover rounded-2xl border-4 border-gray-700 shadow-2xl transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-500"
            />
            <Badge className="absolute top-4 right-4 bg-red-600 text-white border-0 text-xs font-bold animate-bounce shadow-lg">
              WANTED
            </Badge>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
          </div>

          {/* Face Photo */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-75 transition-all duration-500 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-red-500 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity animate-blob animation-delay-2000"></div>
            <img
              src={data.faceImage}
              alt="Iqoy Face"
              className="relative w-full aspect-square object-cover rounded-2xl border-4 border-gray-700 shadow-2xl transform group-hover:scale-105 group-hover:-rotate-2 transition-all duration-500"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
          </div>
        </div>

        {/* Info */}
        <div className="md:col-span-2 flex flex-col justify-center space-y-6">
          <div>
            <Badge className="bg-gradient-to-r from-red-600 to-red-700 text-white border-0 mb-4 text-sm px-4 py-2 shadow-lg hover:shadow-red-500/50 transition-shadow">
              ⚠️ BAHAYA TINGGI
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-2 tracking-tight text-glow">
              {data.name}
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 font-medium">Alias: <span className="text-red-400">{data.alias}</span></p>
          </div>

          <div className="flex items-center space-x-3 text-gray-300 bg-gray-800/50 rounded-xl p-4 backdrop-blur-sm hover:bg-gray-800/70 transition-colors">
            <MapPin className="text-red-500 animate-bounce" size={24} />
            <span className="text-lg md:text-xl font-semibold">{data.location}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default HeroSection;