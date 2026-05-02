import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  Download,
  Plus,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statsCards = [
  { title: 'Total Revenue (MTD)', value: '$48,392', change: '+8%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
  { title: 'Outstanding', value: '$3,240', change: '-12%', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  { title: 'Collected This Week', value: '$12,180', change: '+15%', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
];

const recentInvoices = [
  { id: 'INV-2026-03-045', student: 'Emma Wilson', amount: '$320', dueDate: '2026-03-01', paidDate: '2026-03-01', status: 'paid', method: 'Credit Card' },
  { id: 'INV-2026-03-044', student: 'Lucas Martinez', amount: '$320', dueDate: '2026-03-01', paidDate: '2026-03-02', status: 'paid', method: 'Apple Pay' },
  { id: 'INV-2026-03-043', student: 'Olivia Brown', amount: '$420', dueDate: '2026-03-01', paidDate: '2026-03-01', status: 'paid', method: 'Credit Card' },
  { id: 'INV-2026-03-042', student: 'Noah Anderson', amount: '$320', dueDate: '2026-03-01', paidDate: null, status: 'pending', method: 'Bank Transfer' },
  { id: 'INV-2026-03-041', student: 'Sophia Davis', amount: '$280', dueDate: '2026-03-01', paidDate: null, status: 'overdue', method: 'Credit Card' },
  { id: 'INV-2026-03-040', student: 'Liam Roberts', amount: '$380', dueDate: '2026-03-01', paidDate: '2026-03-03', status: 'paid', method: 'Google Pay' },
  { id: 'INV-2026-03-039', student: 'Ava Thompson', amount: '$420', dueDate: '2026-03-01', paidDate: '2026-03-01', status: 'paid', method: 'Credit Card' },
  { id: 'INV-2026-03-038', student: 'Ethan Lee', amount: '$320', dueDate: '2026-03-01', paidDate: null, status: 'pending', method: 'Credit Card' },
];

const subscriptions = [
  { student: 'Emma Wilson', plan: 'Monthly - 4 Lessons', amount: '$320', status: 'active', nextBilling: '2026-04-01', method: 'Credit Card' },
  { student: 'Lucas Martinez', plan: 'Monthly - 4 Lessons', amount: '$320', status: 'active', nextBilling: '2026-04-01', method: 'Apple Pay' },
  { student: 'Olivia Brown', plan: 'Monthly - 6 Lessons', amount: '$420', status: 'active', nextBilling: '2026-04-01', method: 'Credit Card' },
  { student: 'Liam Roberts', plan: 'Monthly - 5 Lessons', amount: '$380', status: 'active', nextBilling: '2026-04-01', method: 'Google Pay' },
  { student: 'Ava Thompson', plan: 'Monthly - 6 Lessons', amount: '$420', status: 'active', nextBilling: '2026-04-01', method: 'Credit Card' },
];

const revenueData = [
  { month: 'Sep', revenue: 42000 },
  { month: 'Oct', revenue: 43500 },
  { month: 'Nov', revenue: 45000 },
  { month: 'Dec', revenue: 46500 },
  { month: 'Jan', revenue: 47200 },
  { month: 'Feb', revenue: 48392 },
];

const paymentMethods = [
  { method: 'Credit Card', count: 45 },
  { method: 'Apple Pay', count: 18 },
  { method: 'Google Pay', count: 12 },
  { method: 'Bank Transfer', count: 8 },
];

export function Payments() {
  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Manage billing and invoices</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                    <p className="text-xs text-green-600 mt-1">{stat.change} from last month</p>
                  </div>
                  <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={paymentMethods}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="method" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="overdue">Overdue</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Paid Date</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInvoices.map((invoice) => (
                  <TableRow key={invoice.id} className="hover:bg-gray-50">
                    <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                    <TableCell className="font-medium text-sm">{invoice.student}</TableCell>
                    <TableCell className="font-semibold text-sm">{invoice.amount}</TableCell>
                    <TableCell className="text-sm">{invoice.dueDate}</TableCell>
                    <TableCell className="text-sm">{invoice.paidDate || '-'}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-3 h-3 text-gray-400" />
                        <span className="text-sm">{invoice.method}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          invoice.status === 'paid' ? 'default' : 
                          invoice.status === 'pending' ? 'secondary' : 
                          'destructive'
                        } 
                        className="text-xs"
                      >
                        {invoice.status === 'paid' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {invoice.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                        {invoice.status === 'overdue' && <XCircle className="w-3 h-3 mr-1" />}
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="subscriptions">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Next Billing</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscriptions.map((sub, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="font-medium text-sm">{sub.student}</TableCell>
                    <TableCell className="text-sm">{sub.plan}</TableCell>
                    <TableCell className="font-semibold text-sm">{sub.amount}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-3 h-3 text-gray-400" />
                        <span className="text-sm">{sub.method}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{sub.nextBilling}</TableCell>
                    <TableCell>
                      <Badge variant="default" className="text-xs">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {sub.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Manage</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="overdue">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentInvoices
                  .filter(invoice => invoice.status === 'overdue')
                  .map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-5 h-5 text-red-600" />
                          <div>
                            <p className="font-medium text-sm">{invoice.student}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Invoice {invoice.id} • Due {invoice.dueDate}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-semibold text-red-600">{invoice.amount}</span>
                        <Button size="sm" variant="destructive">Send Reminder</Button>
                      </div>
                    </div>
                  ))}
                {recentInvoices.filter(inv => inv.status === 'overdue').length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                    <p>No overdue invoices</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}