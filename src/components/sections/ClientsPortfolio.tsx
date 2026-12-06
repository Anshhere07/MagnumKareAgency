'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid, Calendar, CheckCircle2, ArrowRight, ExternalLink, Globe, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { clientsData, ClientData } from '@/data/clients';

export function ClientsPortfolio() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<'All' | 'Healthcare' | 'Education'>('All');
  const [selectedService, setSelectedService] = useState<string>('All');

  // Extract all unique services dynamically across all clients
  const allServices = useMemo(() => {
    const services = new Set<string>();
    clientsData.forEach(client => {
      client.services.forEach(service => services.add(service));
    });
    return ['All', ...Array.from(services)];
  }, []);

  // Filter clients dynamically
  const filteredClients = useMemo(() => {
    return clientsData.filter(client => {
      // 1. Text Search filter
      const matchesSearch = 
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.category.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. High-level Industry filter
      let matchesIndustry = true;
      const lowerCat = client.category.toLowerCase();
      const isHealthcare = lowerCat.includes('health') || lowerCat.includes('medical') || lowerCat.includes('derma') || lowerCat.includes('fertility') || lowerCat.includes('hospital') || lowerCat.includes('chest') || lowerCat.includes('clinic');
      const isEducation = lowerCat.includes('education') || lowerCat.includes('preschool');

      if (selectedIndustry === 'Healthcare') {
        matchesIndustry = isHealthcare;
      } else if (selectedIndustry === 'Education') {
        matchesIndustry = isEducation;
      }

      // 3. Service filter
      const matchesService = selectedService === 'All' || client.services.includes(selectedService);

      return matchesSearch && matchesIndustry && matchesService;
    });
  }, [searchQuery, selectedIndustry, selectedService]);

  return (
    <div className="space-y-12">
      {/* Dynamic Filters Hub */}
      <div className="glass-panel border border-white/5 p-6 rounded-3xl backdrop-blur-xl relative z-20 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Search Input Box */}
          <div className="lg:col-span-4 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clients or specialties..."
              className="w-full bg-white/[0.02] border border-white/10 focus:border-accent-cyan rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder-white/30 focus:outline-none transition-colors font-sans text-sm"
            />
          </div>

          {/* Industry Toggle */}
          <div className="lg:col-span-4 flex items-center space-x-2 bg-white/5 border border-white/10 rounded-2xl p-1">
            {(['All', 'Healthcare', 'Education'] as const).map((industry) => (
              <button
                key={industry}
                onClick={() => setSelectedIndustry(industry)}
                className={`flex-1 text-center py-2.5 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                  selectedIndustry === industry
                    ? 'bg-white text-black font-extrabold shadow-lg'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {industry}
              </button>
            ))}
          </div>

          {/* Service Dropdown Selector */}
          <div className="lg:col-span-4 relative">
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-black/60 border border-white/10 focus:border-accent-cyan rounded-2xl px-4 py-3.5 text-white focus:outline-none transition-colors font-sans text-sm cursor-pointer appearance-none"
            >
              <option value="All">Filter by Capability (All)</option>
              {allServices.filter(s => s !== 'All').map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40 text-xs">▼</div>
          </div>

        </div>

        {/* Filters Summary */}
        <div className="flex flex-wrap gap-2 items-center text-xs text-white/40">
          <span>Active filter query:</span>
          <span className="bg-white/5 border border-white/10 text-white/80 px-2.5 py-1 rounded-lg">
            Industry: {selectedIndustry}
          </span>
          {selectedService !== 'All' && (
            <span className="bg-white/5 border border-white/10 text-white/80 px-2.5 py-1 rounded-lg">
              Service: {selectedService}
            </span>
          )}
          {searchQuery && (
            <span className="bg-white/5 border border-white/10 text-white/80 px-2.5 py-1 rounded-lg">
              Query: &quot;{searchQuery}&quot;
            </span>
          )}
          <span className="ml-auto text-accent-cyan font-bold">
            {filteredClients.length} Case {filteredClients.length === 1 ? 'Study' : 'Studies'} Found
          </span>
        </div>
      </div>

      {/* Case Studies Stately Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredClients.map((client) => (
            <motion.div
              layout
              key={client.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group flex flex-col justify-between glass-panel border border-white/5 hover:border-white/15 p-8 rounded-3xl relative overflow-hidden bg-black/40 backdrop-blur-lg hover:shadow-2xl hover:shadow-accent-cyan/5 transition-all duration-500"
            >
              {/* Backglow element using tailwind-styled dynamic colors */}
              <div className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />

              <div className="space-y-6 relative z-10">
                {/* Header indicators */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-accent-cyan tracking-wider uppercase font-sans">
                    {client.category}
                  </span>
                  
                  {client.isComingSoon ? (
                    <span className="bg-accent-cyan/15 border border-accent-cyan/30 text-accent-cyan px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider font-sans flex items-center">
                      <Sparkles className="w-2.5 h-2.5 mr-1 animate-pulse" />
                      Coming Soon
                    </span>
                  ) : (
                    <span className="text-[10px] text-white/30 font-bold uppercase tracking-wider font-mono">
                      Active Case
                    </span>
                  )}
                </div>

                {/* Title and descriptions */}
                <div>
                  <h3 className="text-2xl font-nevera font-bold text-white group-hover:text-gradient transition-all duration-500">
                    {client.name}
                  </h3>
                  <p className="text-white/50 text-sm font-sans mt-3 leading-relaxed min-h-[60px]">
                    {client.description}
                  </p>
                </div>

                {/* Performance Metrics Block */}
                {client.metrics && client.metrics.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                    {client.metrics.map((metric, i) => (
                      <div key={i} className="text-center md:text-left">
                        <span className="block text-lg font-bold text-white tracking-tight">{metric.value}</span>
                        <span className="block text-[10px] text-white/40 uppercase font-sans font-semibold mt-0.5">{metric.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Services list tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {client.services.map((service, i) => (
                    <span key={i} className="inline-flex items-center text-[10px] font-bold text-white/70 bg-white/5 border border-white/5 rounded-md px-2.5 py-1 font-sans">
                      <CheckCircle2 className="w-3 h-3 mr-1 text-accent-cyan" />
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer action buttons */}
              <div className="flex items-center justify-between pt-8 mt-6 border-t border-white/5 relative z-10">
                <div className="flex space-x-2">
                  {client.websiteUrl && (
                    <a
                      href={client.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                      title="Visit Website"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                  )}
                  {client.instagramUrl && (
                    <a
                      href={client.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                      title="View Instagram"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <Link
                  href={`/clients/${client.slug}`}
                  className="inline-flex items-center text-xs font-bold text-white group-hover:text-accent-cyan transition-colors font-sans"
                >
                  <span>{client.isComingSoon ? 'Explore Preview' : 'Read Case Study'}</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>

        {/* Empty Search State */}
        {filteredClients.length === 0 && (
          <div className="col-span-1 md:col-span-2 text-center py-20 bg-white/[0.01] border border-dashed border-white/10 rounded-3xl">
            <p className="text-white/40 font-sans italic text-sm">No clinical case studies match your active filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedIndustry('All');
                setSelectedService('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs font-sans hover:scale-105 transition-transform cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
