import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, CheckCircle } from 'lucide-react';

const TimelineView = () => {
  const timelineItems = [
    { time: '10:00', title: 'Morning Show Intro', brand: 'MediaCorp', status: 'completed', duration: '0:30' },
    { time: '10:30', title: 'Product Launch', brand: 'TechGadgets', status: 'completed', duration: '2:00' },
    { time: '12:30', title: 'Brand Campaign', brand: 'FashionCo', status: 'completed', duration: '1:30' },
    { time: '14:00', title: 'Summer Collection', brand: 'StyleHub', status: 'current', duration: '2:30' },
    { time: '16:30', title: 'Tech Review', brand: 'GadgetZone', status: 'upcoming', duration: '1:45' },
    { time: '18:15', title: 'Evening Special', brand: 'EntertainTV', status: 'upcoming', duration: '2:15' },
    { time: '20:30', title: 'Night Wrap-up', brand: 'NewsNetwork', status: 'upcoming', duration: '1:30' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-500 bg-green-100 dark:bg-green-900/20';
      case 'current': return 'text-blue-500 bg-blue-100 dark:bg-blue-900/20 animate-pulse';
      case 'upcoming': return 'text-slate-500 bg-slate-100 dark:bg-slate-700';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'current': return Play;
      case 'upcoming': return Clock;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
          <Clock className="w-5 h-5 mr-2 text-purple-500" />
          Today's Timeline
        </h2>
        <div className="text-sm text-slate-600 dark:text-slate-300">
          10:00 AM - 10:00 PM
        </div>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {timelineItems.map((item, index) => {
          const StatusIcon = getStatusIcon(item.status);
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5 }}
              className={`flex items-center space-x-4 p-3 rounded-xl border transition-all duration-300 ${
                item.status === 'current' 
                  ? 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 shadow-md' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              {/* Time */}
              <div className="flex-shrink-0 w-16">
                <div className="text-sm font-semibold text-slate-800 dark:text-white">
                  {item.time}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {item.duration}
                </div>
              </div>

              {/* Timeline connector */}
              <div className="flex-shrink-0 relative">
                <div className={`w-3 h-3 rounded-full ${
                  item.status === 'completed' ? 'bg-green-500' :
                  item.status === 'current' ? 'bg-blue-500 animate-pulse' : 'bg-slate-400'
                }`} />
                {index < timelineItems.length - 1 && (
                  <div className="absolute top-3 left-1.5 w-0.5 h-8 bg-slate-300 dark:bg-slate-600" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-800 dark:text-white truncate">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.brand}
                </p>
              </div>

              {/* Status */}
              <div className={`flex-shrink-0 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)} flex items-center space-x-1`}>
                <StatusIcon className="w-3 h-3" />
                <span className="capitalize">{item.status}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default TimelineView;