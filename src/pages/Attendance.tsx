import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, TrendingUp, RefreshCcw } from 'lucide-react';
import Sidebar from '../components/Sidebar';

interface AttendanceRecord {
  code: string;
  courseName: string;
  attendanceCount: string;
  percentage: number;
  status: 'present' | 'absent' | 'late';
}

const mockAttendanceData: AttendanceRecord[] = [
  { code: 'CSB24HSL204', courseName: 'Business Management & Financial Accounting', attendanceCount: '8/10', percentage: 80, status: 'present' },
  { code: 'MGM56VEL103', courseName: 'Constitution of India', attendanceCount: '9/10', percentage: 90, status: 'present' },
  { code: 'CSB24PCL202', courseName: 'Data Structure', attendanceCount: '7/10', percentage: 70, status: 'late' },
  { code: 'CSB24PCL203', courseName: 'Digital Electronics', attendanceCount: '6/10', percentage: 60, status: 'absent' },
  { code: 'CSB24PCL201', courseName: 'Discrete Mathematics', attendanceCount: '9/10', percentage: 90, status: 'present' },
  { code: 'CSB24FRJ205', courseName: 'Web Technology Lab', attendanceCount: '8/10', percentage: 80, status: 'present' },
];

const Attendance: React.FC = () => {
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      setAttendanceData(mockAttendanceData);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setAttendanceData(mockAttendanceData);
      setRefreshing(false);
    }, 1500);
  };

  const getStatusBadge = (status: string, percentage: number) => {
    if (percentage >= 85) return 'bg-green-500 text-white';
    if (percentage >= 75) return 'bg-yellow-500 text-white';
    return 'bg-red-500 text-white';
  };

  const getStatusText = (percentage: number) => {
    if (percentage >= 85) return 'Excellent';
    if (percentage >= 75) return 'Good';
    return 'Low';
  };

  const averageAttendance = attendanceData.reduce((acc, record) => acc + record.percentage, 0) / attendanceData.length || 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center lg:ml-0">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-accent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-6">
          {/* Header Section */}
          <div className="mb-6 animate-fade-in-down">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-green-accent mb-2">Today's Attendance</h1>
                <p className="text-gray-400 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <button
                onClick={handleRefresh}
                className={`mt-4 sm:mt-0 flex items-center px-4 py-2 bg-green-accent text-white rounded-md hover:bg-green-dark transition-all duration-200 ${
                  refreshing ? 'animate-pulse' : ''
                }`}
                disabled={refreshing}
              >
                <RefreshCcw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800 rounded-lg p-4 shadow-green-glow transform hover:scale-105 transition-all duration-200">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-green-accent mr-3" />
                  <div>
                    <p className="text-sm text-gray-400">Total Courses</p>
                    <p className="text-xl font-semibold">{attendanceData.length}</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 shadow-green-glow transform hover:scale-105 transition-all duration-200">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-green-accent mr-3" />
                  <div>
                    <p className="text-sm text-gray-400">Average Attendance</p>
                    <p className="text-xl font-semibold">{averageAttendance.toFixed(1)}%</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 shadow-green-glow transform hover:scale-105 transition-all duration-200">
                <div className="flex items-center">
                  <Clock className="w-8 h-8 text-green-accent mr-3" />
                  <div>
                    <p className="text-sm text-gray-400">Last Updated</p>
                    <p className="text-xl font-semibold">{new Date().toLocaleTimeString('en-US', { hour12: false })}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Attendance Table */}
          <div className="bg-gray-800 rounded-lg shadow-green-glow overflow-hidden animate-fade-in-up">
            <div className="px-6 py-4 border-b border-gray-700">
              <h2 className="text-xl font-semibold text-green-accent">Course Attendance</h2>
              <p className="text-sm text-gray-400 mt-1">Your attendance status against approved leave will be updated every evening at 6 PM</p>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Code</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Course Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Attendance Count</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Percentage</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {attendanceData.map((record, index) => (
                    <tr 
                      key={record.code} 
                      className="hover:bg-gray-700 transition-colors duration-200"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-green-accent">{record.code}</td>
                      <td className="px-6 py-4 text-sm text-gray-100">{record.courseName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-100">{record.attendanceCount}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-600 rounded-full h-2 mr-3">
                            <div 
                              className={`h-2 rounded-full transition-all duration-1000 ${
                                record.percentage >= 85 ? 'bg-green-500' : 
                                record.percentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${record.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-gray-100">{record.percentage}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(record.status, record.percentage)}`}>
                          {getStatusText(record.percentage)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden">
              {attendanceData.map((record, index) => (
                <div 
                  key={record.code} 
                  className="p-4 border-b border-gray-700 last:border-b-0 animate-slide-in-right hover:bg-gray-700 transition-all duration-200"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-green-accent text-sm font-mono">{record.code}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(record.status, record.percentage)}`}>
                      {getStatusText(record.percentage)}
                    </span>
                  </div>
                  <p className="text-gray-100 mb-3 text-sm">{record.courseName}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Attendance:</span>
                      <span className="text-gray-100">{record.attendanceCount}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Percentage:</span>
                      <div className="flex items-center">
                        <div className="w-12 bg-gray-600 rounded-full h-1.5 mr-2">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-1000 ${
                              record.percentage >= 85 ? 'bg-green-500' : 
                              record.percentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${record.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-gray-100">{record.percentage}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Attendance;
