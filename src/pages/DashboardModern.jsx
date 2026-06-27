import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, TrendingUp, Award } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useHealth } from '../context/HealthContext';
import { classifySugar, classifySteps, getOverallHealth } from '../utils/healthUtils';

const data = [
  { name: 'Mon', sugar: 120, steps: 8000 },
  { name: 'Tue', sugar: 110, steps: 9200 },
  { name: 'Wed', sugar: 130, steps: 7500 },
  { name: 'Thu', sugar: 125, steps: 10000 },
  { name: 'Fri', sugar: 115, steps: 8800 },
  { name: 'Sat', sugar: 128, steps: 9500 },
  { name: 'Sun', sugar: 118, steps: 6000 },
];

const DashboardModern = () => {
  const { sugarRecords, fitnessRecords } = useHealth();
  
  const latestSugar = sugarRecords[0]?.value || 120;
  const latestSteps = fitnessRecords[0]?.steps || 7500;
  
  const sugarStatus = classifySugar(latestSugar);
  const stepsStatus = classifySteps(latestSteps);
  const health = getOverallHealth(sugarStatus?.status, stepsStatus?.status);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-12">
        <h1 className="text-4xl font-bold gradient-text mb-2">Health Dashboard</h1>
        <p className="text-gray-500 text-lg">Welcome back! Here's your health overview</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        {/* Blood Sugar Card */}
        <motion.div variants={itemVariants} className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm font-medium">Blood Sugar</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{latestSugar}</h3>
              <p className="text-xs text-gray-400 mt-2">mg/dL</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <Heart className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`badge badge-${sugarStatus?.status.toLowerCase().replace(' ', '-')}`}>
              {sugarStatus?.status}
            </span>
          </div>
        </motion.div>

        {/* Steps Card */}
        <motion.div variants={itemVariants} className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm font-medium">Daily Steps</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{latestSteps.toLocaleString()}</h3>
              <p className="text-xs text-gray-400 mt-2">steps today</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge badge-success">Active</span>
          </div>
        </motion.div>

        {/* Health Score Card */}
        <motion.div variants={itemVariants} className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm font-medium">Health Score</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{health.percent}%</h3>
              <p className="text-xs text-gray-400 mt-2">{health.label}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-600"
              initial={{ width: 0 }}
              animate={{ width: `${health.percent}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Trend Card */}
        <motion.div variants={itemVariants} className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm font-medium">This Week</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">↑ 12%</h3>
              <p className="text-xs text-gray-400 mt-2">improvement</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-xs text-green-600 font-medium">Great progress! 🎉</div>
        </motion.div>
      </motion.div>

      {/* Charts */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Sugar Chart */}
        <motion.div variants={itemVariants} className="card">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Blood Sugar Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSugar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8ed" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e1e8ed', borderRadius: '12px' }} />
              <Area
                type="monotone"
                dataKey="sugar"
                stroke="#667eea"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorSugar)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Steps Chart */}
        <motion.div variants={itemVariants} className="card">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Daily Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8ed" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e1e8ed', borderRadius: '12px' }} />
              <Area
                type="monotone"
                dataKey="steps"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorSteps)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default DashboardModern;