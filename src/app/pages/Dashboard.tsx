import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { 
  Users, 
  DollarSign, 
  UserCheck,
  Clock,
  CheckCircle,
  Music,
  TrendingUp,
  Calendar,
  ArrowRight
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from "react-router";

const statsCards = [
  { title: 'Total Students', value: '342', change: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { title: 'Monthly Revenue', value: '$48,392', change: '+8%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
  { title: 'Active Teachers', value: '24', change: '+2', icon: UserCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
  { title: "Today's Lessons", value: '12', change: '8 completed', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const todaysLessons = [
  { time: '09:00 AM', student: 'Emma Wilson', teacher: 'Sarah Chen', instrument: 'Piano', room: 'Room 1', status: 'completed' },
  { time: '10:00 AM', student: 'Lucas Martinez', teacher: 'James Park', instrument: 'Guitar', room: 'Room 2', status: 'completed' },
  { time: '11:00 AM', student: 'Olivia Brown', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 1', status: 'in-progress' },
  { time: '12:00 PM', student: 'Isabella Taylor', teacher: 'Emily White', instrument: 'Piano', room: 'Room 3', status: 'completed' },
  { time: '01:00 PM', student: 'Mason Johnson', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 3', status: 'completed' },
  { time: '02:00 PM', student: 'Noah Anderson', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 3', status: 'upcoming' },
  { time: '03:00 PM', student: 'Sophia Davis', teacher: 'Emily White', instrument: 'Flute', room: 'Room 2', status: 'upcoming' },
  { time: '04:00 PM', student: 'Ava Martinez', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 1', status: 'upcoming' },
];

const studentGrowth = [
  { month: 'Sep', students: 280 },
  { month: 'Oct', students: 295 },
  { month: 'Nov', students: 310 },
  { month: 'Dec', students: 325 },
  { month: 'Jan', students: 335 },
  { month: 'Feb', students: 342 },
];

const revenueData = [
  { month: 'Sep', revenue: 42000 },
  { month: 'Oct', revenue: 43500 },
  { month: 'Nov', revenue: 45000 },
  { month: 'Dec', revenue: 46500 },
  { month: 'Jan', revenue: 47200 },
  { month: 'Feb', revenue: 48392 },
];

const quickActions = [
  { title: 'Add Student', description: 'Register a new student', icon: Users, link: '/students', color: 'bg-blue-50 text-blue-700' },
  { title: 'Schedule Lesson', description: 'Book a new lesson', icon: Calendar, link: '/calendar', color: 'bg-green-50 text-green-700' },
  { title: 'View Payments', description: 'Check payment status', icon: DollarSign, link: '/payments', color: 'bg-orange-50 text-orange-700' },
];

export function Dashboard() {
  const completedToday = todaysLessons.filter(l => l.status === 'completed').length;
  const upcomingToday = todaysLessons.filter(l => l.status === 'upcoming').length;

  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      <div className="p-4 md:p-6 space-y-5">
        {/* Page header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1.5">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {statsCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-xl md:text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions - Mobile Only */}
        <div className="md:hidden">
          <h2 className="text-base font-semibold text-gray-900 mb-3">Quick Actions</h2>
          <div className="space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.title}
                  to={action.link}
                  className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 active:bg-gray-50 transition-colors"
                >
                  <div className={`${action.color} p-2.5 rounded-lg`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900">{action.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{action.description}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Activity Summary - Mobile */}
        <div className="md:hidden bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Today's Activity</h2>
            <Button variant="ghost" size="sm" className="text-[#007AFF] hover:bg-blue-50" asChild>
              <Link to="/lessons">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
              <div className="text-xs font-medium text-green-700 mb-1">Completed</div>
              <div className="text-2xl font-semibold text-green-700">{completedToday}</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
              <div className="text-xs font-medium text-blue-700 mb-1">Upcoming</div>
              <div className="text-2xl font-semibold text-blue-700">{upcomingToday}</div>
            </div>
          </div>
        </div>

        {/* Today's Lessons - Desktop Only */}
        <div className="hidden md:block bg-white border border-gray-200 rounded-xl">
          <div className="p-5 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                Today's Lessons
              </h2>
              <Button variant="ghost" size="sm" className="text-[#007AFF] hover:bg-blue-50" asChild>
                <Link to="/lessons">View All</Link>
              </Button>
            </div>
          </div>
          <div className="p-5">
            <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-2">
              {todaysLessons.map((lesson, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-sm font-medium text-gray-500 min-w-[70px]">
                      {lesson.time}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900">{lesson.student}</div>
                      <div className="text-xs text-gray-500 truncate">
                        {lesson.teacher} • {lesson.instrument} • {lesson.room}
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant="outline"
                    className={`text-xs ${
                      lesson.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                      lesson.status === 'in-progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    {lesson.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                    {lesson.status === 'in-progress' && <Music className="w-3 h-3 mr-1" />}
                    {lesson.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Student Growth */}
          <div className="bg-white border border-gray-200 rounded-xl">
            <div className="p-5 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-gray-400" />
                Student Growth
              </h2>
              <p className="text-xs text-gray-500 mt-1">Last 6 months</p>
            </div>
            <div className="p-5">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={studentGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke="#007AFF" 
                    strokeWidth={2.5}
                    dot={{ fill: '#007AFF', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Revenue */}
          <div className="bg-white border border-gray-200 rounded-xl">
            <div className="p-5 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-gray-400" />
                Monthly Revenue
              </h2>
              <p className="text-xs text-gray-500 mt-1">Last 6 months</p>
            </div>
            <div className="p-5">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                  />
                  <Bar 
                    dataKey="revenue" 
                    fill="#10b981" 
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}