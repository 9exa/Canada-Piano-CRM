import { Link, useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Search, Plus, Music, Mail, Phone, MoreHorizontal, User } from "lucide-react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { useState, useMemo, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const studentsData = [
  { id: '1', name: 'Emma Wilson', instrument: 'Piano', teacher: 'Sarah Chen', level: 'Intermediate', status: 'active', email: 'emma@email.com', phone: '(555) 123-4567', enrollment: '2024-09-15' },
  { id: '2', name: 'Lucas Martinez', instrument: 'Guitar', teacher: 'James Park', level: 'Beginner', status: 'active', email: 'lucas@email.com', phone: '(555) 234-5678', enrollment: '2025-01-10' },
  { id: '3', name: 'Olivia Brown', instrument: 'Violin', teacher: 'Sarah Chen', level: 'Advanced', status: 'active', email: 'olivia@email.com', phone: '(555) 345-6789', enrollment: '2023-05-20' },
  { id: '4', name: 'Noah Anderson', instrument: 'Drums', teacher: 'Mike Johnson', level: 'Intermediate', status: 'active', email: 'noah@email.com', phone: '(555) 456-7890', enrollment: '2024-11-05' },
  { id: '5', name: 'Sophia Davis', instrument: 'Flute', teacher: 'Emily White', level: 'Beginner', status: 'trial', email: 'sophia@email.com', phone: '(555) 567-8901', enrollment: '2026-02-28' },
  { id: '6', name: 'Liam Roberts', instrument: 'Cello', teacher: 'Sarah Chen', level: 'Intermediate', status: 'active', email: 'liam@email.com', phone: '(555) 678-9012', enrollment: '2025-06-12' },
  { id: '7', name: 'Ava Thompson', instrument: 'Piano', teacher: 'Sarah Chen', level: 'Advanced', status: 'active', email: 'ava@email.com', phone: '(555) 789-0123', enrollment: '2022-03-08' },
  { id: '8', name: 'Ethan Lee', instrument: 'Saxophone', teacher: 'Mike Johnson', level: 'Beginner', status: 'active', email: 'ethan@email.com', phone: '(555) 890-1234', enrollment: '2025-10-22' },
  { id: '9', name: 'Mia Garcia', instrument: 'Violin', teacher: 'Sarah Chen', level: 'Intermediate', status: 'on-hold', email: 'mia@email.com', phone: '(555) 901-2345', enrollment: '2024-07-15' },
  { id: '10', name: 'Jackson Taylor', instrument: 'Guitar', teacher: 'James Park', level: 'Advanced', status: 'active', email: 'jackson@email.com', phone: '(555) 012-3456', enrollment: '2023-12-01' },
];

interface NewStudentForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  instrument: string;
  teacher: string;
  level: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-green-50 text-green-700 border-green-200';
    case 'trial':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'on-hold':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

export function Students() {
  const navigate = useNavigate();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState<NewStudentForm>({
    name: '',
    email: '',
    phone: '',
    address: '',
    instrument: '',
    teacher: '',
    level: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
  });

  // Memoize callbacks to prevent unnecessary re-renders
  const handleInputChange = useCallback((field: keyof NewStudentForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    console.log('New student data:', formData);
    setIsAddDialogOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      instrument: '',
      teacher: '',
      level: '',
      parentName: '',
      parentEmail: '',
      parentPhone: '',
    });
  }, [formData]);

  // Memoize filtered students to avoid recalculating on every render
  const filteredStudents = useMemo(() => {
    return studentsData.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           student.instrument.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, filterStatus]);

  // Memoize counts to avoid recalculating on every render
  const activeCount = useMemo(() => studentsData.filter(s => s.status === 'active').length, []);
  const trialCount = useMemo(() => studentsData.filter(s => s.status === 'trial').length, []);

  return (
    <div className="p-4 md:p-6 space-y-6 bg-[#fbfbfd] min-h-screen">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Students</h1>
          <p className="text-sm text-gray-500 mt-1.5">{studentsData.length} total students</p>
        </div>
        <Button 
          className="bg-[#007AFF] hover:bg-[#0051D5] text-white border-0 w-full sm:w-auto"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs font-medium text-gray-500 mb-1">Total Students</div>
          <div className="text-2xl font-semibold text-gray-900">{studentsData.length}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs font-medium text-gray-500 mb-1">Active</div>
          <div className="text-2xl font-semibold text-green-600">{activeCount}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs font-medium text-gray-500 mb-1">Trial</div>
          <div className="text-2xl font-semibold text-blue-600">{trialCount}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs font-medium text-gray-500 mb-1">This Month</div>
          <div className="text-2xl font-semibold text-gray-900">+3</div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            type="search" 
            placeholder="Search by name, email, or instrument..." 
            className="pl-10 bg-white border-gray-200 h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40 bg-white border-gray-200 h-11">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="trial">Trial</SelectItem>
            <SelectItem value="on-hold">On Hold</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            onClick={() => navigate(`/students/${student.id}`)}
            className="bg-white border border-gray-200 rounded-xl p-5 cursor-pointer hover:border-gray-300 transition-colors"
          >
            {/* Header */}
            <div className="flex items-start gap-3 mb-4">
              <Avatar className="h-12 w-12 flex-shrink-0">
                <AvatarFallback className="bg-[#F5F5F7] text-gray-700 text-sm font-medium">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base text-gray-900 truncate">
                  {student.name}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{student.teacher}</p>
              </div>
              <Badge 
                variant="outline" 
                className={`text-xs font-medium ${getStatusColor(student.status)}`}
              >
                {student.status}
              </Badge>
            </div>

            {/* Details */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-sm text-gray-700">
                <Music className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span>{student.instrument}</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500">{student.level}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="truncate">{student.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span>{student.phone}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <span className="text-xs text-gray-500">
                Joined {new Date(student.enrollment).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </span>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100">
                <MoreHorizontal className="w-4 h-4 text-gray-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredStudents.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-gray-900 mb-1">No students found</h3>
          <p className="text-sm text-gray-500">
            {searchQuery ? 'Try adjusting your search or filters' : 'Add your first student to get started'}
          </p>
        </div>
      )}

      {/* Add Student Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[540px] bg-white border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-xl">Add New Student</DialogTitle>
            <DialogDescription className="text-gray-500">
              Enter the student's details to add them to your academy.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-6 py-4">
              {/* Student Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">Student Information</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Emma Wilson"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="emma@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="mt-2 bg-white border-gray-200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</Label>
                      <Input
                        id="phone"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="mt-2 bg-white border-gray-200"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="instrument" className="text-sm font-medium text-gray-700">Instrument</Label>
                      <Select value={formData.instrument} onValueChange={(value) => handleInputChange('instrument', value)}>
                        <SelectTrigger className="mt-2 bg-white border-gray-200">
                          <SelectValue placeholder="Select instrument" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="piano">Piano</SelectItem>
                          <SelectItem value="guitar">Guitar</SelectItem>
                          <SelectItem value="violin">Violin</SelectItem>
                          <SelectItem value="drums">Drums</SelectItem>
                          <SelectItem value="flute">Flute</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="level" className="text-sm font-medium text-gray-700">Level</Label>
                      <Select value={formData.level} onValueChange={(value) => handleInputChange('level', value)}>
                        <SelectTrigger className="mt-2 bg-white border-gray-200">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Parent/Guardian Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">Parent/Guardian Information</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="parentName" className="text-sm font-medium text-gray-700">Full Name</Label>
                    <Input
                      id="parentName"
                      placeholder="Jennifer Wilson"
                      value={formData.parentName}
                      onChange={(e) => handleInputChange('parentName', e.target.value)}
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="parentEmail" className="text-sm font-medium text-gray-700">Email</Label>
                      <Input
                        id="parentEmail"
                        type="email"
                        placeholder="jennifer@email.com"
                        value={formData.parentEmail}
                        onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                        className="mt-2 bg-white border-gray-200"
                      />
                    </div>
                    <div>
                      <Label htmlFor="parentPhone" className="text-sm font-medium text-gray-700">Phone</Label>
                      <Input
                        id="parentPhone"
                        placeholder="(555) 123-4568"
                        value={formData.parentPhone}
                        onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                        className="mt-2 bg-white border-gray-200"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="gap-3 mt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsAddDialogOpen(false)}
                className="border-gray-200"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-[#007AFF] hover:bg-[#0051D5] text-white border-0"
              >
                Add Student
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
