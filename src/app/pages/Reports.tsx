import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  Download, 
  TrendingUp,
  Users,
  Target,
  Award,
  Calendar
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from 'recharts';

const studentAcquisition = [
  { month: 'Sep 25', organic: 12, referral: 8, paid: 6 },
  { month: 'Oct 25', organic: 15, referral: 10, paid: 8 },
  { month: 'Nov 25', organic: 18, referral: 12, paid: 10 },
  { month: 'Dec 25', organic: 14, referral: 9, paid: 7 },
  { month: 'Jan 26', organic: 16, referral: 11, paid: 9 },
  { month: 'Feb 26', organic: 20, referral: 14, paid: 12 },
];

const trialConversion = [
  { month: 'Sep', trials: 28, enrolled: 18 },
  { month: 'Oct', trials: 32, enrolled: 22 },
  { month: 'Nov', trials: 35, enrolled: 24 },
  { month: 'Dec', trials: 30, enrolled: 20 },
  { month: 'Jan', trials: 34, enrolled: 24 },
  { month: 'Feb', trials: 38, enrolled: 26 },
];

const teacherRevenue = [
  { name: 'Sarah Chen', revenue: 12480, students: 28 },
  { name: 'James Park', revenue: 9680, students: 22 },
  { name: 'Mike Johnson', revenue: 7920, students: 18 },
  { name: 'Emily White', revenue: 7040, students: 16 },
  { name: 'David Kim', revenue: 6160, students: 14 },
  { name: 'Lisa Martinez', revenue: 5280, students: 12 },
];

const retentionData = [
  { name: '0-3 months', value: 15 },
  { name: '3-6 months', value: 22 },
  { name: '6-12 months', value: 35 },
  { name: '12+ months', value: 28 },
];

const instrumentPopularity = [
  { name: 'Piano', value: 92 },
  { name: 'Guitar', value: 68 },
  { name: 'Violin', value: 54 },
  { name: 'Drums', value: 42 },
  { name: 'Flute', value: 28 },
  { name: 'Other', value: 58 },
];

const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#6b7280'];

export function Reports() {
  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Track performance and insights</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="6months">
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">New Students (6mo)</p>
                <p className="text-2xl font-semibold mt-1">124</p>
                <p className="text-xs text-green-600 mt-1">+18% vs prev period</p>
              </div>
              <div className="bg-violet-50 text-violet-600 p-3 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg Conversion Rate</p>
                <p className="text-2xl font-semibold mt-1">68.4%</p>
                <p className="text-xs text-green-600 mt-1">+3.2% vs prev period</p>
              </div>
              <div className="bg-green-50 text-green-600 p-3 rounded-lg">
                <Target className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Retention Rate</p>
                <p className="text-2xl font-semibold mt-1">91.2%</p>
                <p className="text-xs text-green-600 mt-1">+2.1% vs prev period</p>
              </div>
              <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                <Award className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg Student Tenure</p>
                <p className="text-2xl font-semibold mt-1">8.4 mo</p>
                <p className="text-xs text-green-600 mt-1">+0.6 vs prev period</p>
              </div>
              <div className="bg-orange-50 text-orange-600 p-3 rounded-lg">
                <Calendar className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Student Acquisition Sources */}
      <Card>
        <CardHeader>
          <CardTitle>Student Acquisition Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={studentAcquisition}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="organic" stroke="#8b5cf6" strokeWidth={2} name="Organic" />
              <Line type="monotone" dataKey="referral" stroke="#10b981" strokeWidth={2} name="Referral" />
              <Line type="monotone" dataKey="paid" stroke="#06b6d4" strokeWidth={2} name="Paid Ads" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Trial Conversion & Teacher Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Trial Lesson Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trialConversion}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="trials" fill="#94a3b8" name="Trial Lessons" radius={[8, 8, 0, 0]} />
                <Bar dataKey="enrolled" fill="#8b5cf6" name="Enrolled" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-violet-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Current Month Conversion</span>
                <Badge className="bg-violet-600">68.4%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Teacher Revenue Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teacherRevenue.map((teacher, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-violet-100 text-violet-700 rounded-full text-sm font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{teacher.name}</p>
                      <p className="text-xs text-gray-500">{teacher.students} students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">${teacher.revenue.toLocaleString()}</p>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <TrendingUp className="w-3 h-3" />
                      <span>12%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Student Retention & Instrument Popularity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Student Retention by Tenure</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={retentionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {retentionData.map((entry, index) => (
                    <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Instrument Popularity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={instrumentPopularity} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} width={80} />
                <Tooltip />
                <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}