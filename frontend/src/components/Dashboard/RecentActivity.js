import React from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, Edit, CheckCircle, AlertCircle } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    { 
      type: 'play', 
      icon: Play, 
      message: 'Started playing "Summer Collection"', 
      time: '2 minutes ago',
      color: 'text-green-500'
    },
    { 
      type: 'add', 
      icon: Plus, 
      message: 'New content added: "Tech Review"', 
      time: '15 minutes ago',
      color: 'text-blue-500'
    },
    { 
      type: 'edit', 
      icon: Edit, 
      message: 'Updated brand "FashionCo" details', 
      time: '1 hour ago',
      color: 'text-purple-500'
    },
    { 
      type: 'complete', 
      icon: CheckCircle, 
      message: 'Completed "Product Launch" sequence', 
      time: '2 hours ago',
      color: 'text-emerald-500'
    },
    { 
      type: 'alert', 
      icon: AlertCircle, 
      message: 'Low content for tomorrow', 
      time: '3 hours ago',
      color: 'text-orange-500'
    }
  ];

  const getIcon = (type) => {
    const Icon = activities.find(a => a.type === type)?.icon || AlertCircle;
    return Icon;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6"
    >
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
        <AlertCircle className="w-5 h-5 mr-2 text-orange-500" />
        Recent Activity
      </h2>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            whileHover={{ x: 5 }}
            className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group"
          >
            <div className={`p-2 rounded-lg bg-white dark:bg-slate-600 shadow-sm group-hover:shadow transition-shadow ${activity.color}`}>
              <activity.icon className="w-4 h-4" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 dark:text-white leading-tight">
                {activity.message}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {activity.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
      >
        View All Activity →
      </motion.button>
    </motion.div>
  );
};

export default RecentActivity;