import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Upload, Settings, Download, Calendar, Users } from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      icon: Plus,
      label: 'Add Content',
      description: 'Create new streaming content',
      color: 'from-blue-500 to-cyan-500',
      onClick: () => console.log('Add Content')
    },
    {
      icon: Upload,
      label: 'Upload Batch',
      description: 'Upload multiple contents',
      color: 'from-green-500 to-emerald-500',
      onClick: () => console.log('Upload Batch')
    },
    {
      icon: Calendar,
      label: 'Schedule',
      description: 'Plan content timeline',
      color: 'from-purple-500 to-pink-500',
      onClick: () => console.log('Schedule')
    },
    {
      icon: Users,
      label: 'Manage Brands',
      description: 'Brand settings & analytics',
      color: 'from-orange-500 to-red-500',
      onClick: () => console.log('Manage Brands')
    },
    {
      icon: Download,
      label: 'Export Data',
      description: 'Download reports & analytics',
      color: 'from-indigo-500 to-purple-500',
      onClick: () => console.log('Export Data')
    },
    {
      icon: Settings,
      label: 'Settings',
      description: 'System configuration',
      color: 'from-slate-500 to-slate-700',
      onClick: () => console.log('Settings')
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6"
    >
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
        <Settings className="w-5 h-5 mr-2 text-blue-500" />
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => (
          <motion.button
            key={action.label}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.05,
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
            onClick={action.onClick}
            className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-2 shadow-lg group-hover:shadow-xl transition-shadow`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm mb-1">
              {action.label}
            </h3>
            
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-tight">
              {action.description}
            </p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default QuickActions;