import React from 'react';
import { motion } from 'framer-motion';
import { Play, Users, Clock, CheckCircle } from 'lucide-react';

const StatsGrid = () => {
  const stats = [
    {
      icon: Play,
      label: 'Active Content',
      value: '24',
      change: '+3',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: Clock,
      label: 'Today\'s Duration',
      value: '6h 24m',
      change: '+45m',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: Users,
      label: 'Brands Active',
      value: '12',
      change: '+2',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      icon: CheckCircle,
      label: 'Completed Today',
      value: '18',
      change: '+4',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ 
            y: -5,
            scale: 1.02,
            transition: { duration: 0.2 }
          }}
          className={`relative overflow-hidden rounded-2xl p-6 ${stat.bgColor} border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all duration-300 group`}
        >
          {/* Animated Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 rounded-full"
              >
                {stat.change}
              </motion.span>
            </div>
            
            <motion.h3 
              className="text-3xl font-bold text-slate-800 dark:text-white mb-2"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
            >
              {stat.value}
            </motion.h3>
            
            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
              {stat.label}
            </p>
            
            {/* Progress Bar */}
            <div className="mt-4 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.random() * 60 + 40}%` }}
                transition={{ delay: index * 0.1 + 0.7, duration: 1 }}
                className={`h-1 rounded-full bg-gradient-to-r ${stat.color}`}
              ></motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsGrid;