import React from 'react';
import DashboardHeader from '../components/Dashboard/DashboardHeader';
import StatsGrid from '../components/Dashboard/StatsGrid';
import ContentMonitor from '../components/Dashboard/ContentMonitor';
import QuickActions from '../components/Dashboard/QuickActions';
import TimelineView from '../components/Dashboard/TimelineView';
import RecentActivity from '../components/Dashboard/RecentActivity';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-r from-transparent via-blue-50/20 to-transparent animate-pulse-slow"></div>
      
      <div className="relative z-10">
        <DashboardHeader />
        
        <div className="container mx-auto px-4 py-6">
          {/* Stats Overview */}
          <div className="mb-8 animate-fade-in">
            <StatsGrid />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="animate-slide-in-left">
                <ContentMonitor />
              </div>
              
              <div className="animate-slide-in-left delay-200">
                <TimelineView />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="animate-slide-in-right">
                <QuickActions />
              </div>
              
              <div className="animate-slide-in-right delay-200">
                <RecentActivity />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;