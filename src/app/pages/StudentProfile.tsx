import { useParams, Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  User,
  CheckCircle,
  XCircle,
  Plus,
  AlertCircle,
  Calendar,
  Clock,
  CheckCircle2,
  Minus,
  Edit2,
  Music,
  DollarSign
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useState, useEffect, useMemo, useCallback } from "react";

const studentData = {
  id: '1',
  name: 'Emma Wilson',
  email: 'emma@email.com',
  phone: '(555) 123-4567',
  address: '123 Music Lane, Boston, MA 02108',
  level: 'Intermediate',
  instrument: 'Piano',
  teacher: 'Sarah Chen',
  status: 'active',
  parentName: 'Jennifer Wilson',
  parentEmail: 'jennifer.wilson@email.com',
  parentPhone: '(555) 123-4568',
};

const lessons: Lesson[] = [
  { id: '1', date: '2026-03-05', time: '3:00 PM', teacher: 'Sarah Chen', duration: '45', room: 'Room 1', price: 80, status: 'completed', notes: 'Great progress on scales' },
  { id: '2', date: '2026-02-26', time: '3:00 PM', teacher: 'Sarah Chen', duration: '45', room: 'Room 1', price: 80, status: 'completed', notes: 'Working on new piece' },
  { id: '3', date: '2026-02-19', time: '3:00 PM', teacher: 'Sarah Chen', duration: '45', room: 'Room 1', price: 80, status: 'completed', notes: 'Excellent performance' },
  { id: '4', date: '2026-02-12', time: '3:00 PM', teacher: 'Sarah Chen', duration: '45', room: 'Room 1', price: 80, status: 'absent', notes: 'Student was sick' },
  { id: '5', date: '2026-02-05', time: '3:00 PM', teacher: 'Sarah Chen', duration: '45', room: 'Room 1', price: 80, status: 'completed', notes: 'Theory review session' },
];

const payments = [
  { date: '2026-03-01', costPerClass: 80, numClasses: 4, method: 'Credit Card', status: 'paid', invoice: 'INV-2026-03-001' },
  { date: '2026-02-01', costPerClass: 80, numClasses: 4, method: 'Credit Card', status: 'paid', invoice: 'INV-2026-02-001' },
  { date: '2026-01-01', costPerClass: 80, numClasses: 4, method: 'Credit Card', status: 'paid', invoice: 'INV-2026-01-001' },
  { date: '2025-12-01', costPerClass: 75, numClasses: 4, method: 'Credit Card', status: 'paid', invoice: 'INV-2025-12-001' },
];

const bookedSlots = [
  { date: '2026-03-10', time: '15:00', room: 'Room 1', student: 'Olivia Brown' },
  { date: '2026-03-10', time: '15:00', room: 'Room 2', student: 'Lucas Martinez' },
  { date: '2026-03-10', time: '15:00', room: 'Room 3', student: 'Ava Thompson' },
  { date: '2026-03-10', time: '15:00', room: 'Room 4', student: 'Ethan Lee' },
  { date: '2026-03-10', time: '16:00', room: 'Room 1', student: 'Emma Wilson' },
  { date: '2026-03-11', time: '15:00', room: 'Room 1', student: 'Noah Anderson' },
  { date: '2026-03-11', time: '09:00', room: 'Room 3', student: 'Sophia Davis' },
  { date: '2026-03-10', time: '10:00', room: 'Room 2', student: 'Mia Garcia' },
  { date: '2026-03-10', time: '14:00', room: 'Room 1', student: 'Liam Roberts' },
  { date: '2026-03-10', time: '12:00', room: 'Room 3', student: 'Jackson Taylor' },
  { date: '2026-03-10', time: '12:45', room: 'Room 1', student: 'Isabella Moore' },
];

const rooms = ['Room 1', 'Room 2', 'Room 3', 'Room 4'];

const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 20; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      if (hour === 20 && minute > 0) break;
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      slots.push(timeString);
    }
  }
  return slots;
};

const timeSlots = generateTimeSlots();

const formatTime = (time24: string) => {
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

interface EditProfileForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
}

interface LessonSlot {
  id: number;
  date: string;
  time: string;
  room: string;
}

interface Lesson {
  id: string;
  date: string;
  time: string;
  teacher: string;
  duration: string;
  room: string;
  price: number;
  status: string;
  notes: string;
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

export function StudentProfile() {
  const { id } = useParams();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddLessonDialogOpen, setIsAddLessonDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<EditProfileForm>({
    name: studentData.name,
    email: studentData.email,
    phone: studentData.phone,
    address: studentData.address,
    parentName: studentData.parentName,
    parentEmail: studentData.parentEmail,
    parentPhone: studentData.parentPhone,
  });

  const [allLessons, setAllLessons] = useState<Lesson[]>(lessons);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editNoteValue, setEditNoteValue] = useState('');
  const [isEditLessonDialogOpen, setIsEditLessonDialogOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [allPayments, setAllPayments] = useState(payments);
  const [isEditPaymentDialogOpen, setIsEditPaymentDialogOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<{
    id: string;
    date: string;
    invoice: string;
    costPerClass: number;
    numClasses: number;
    method: string;
    status: string;
  } | null>(null);

  const [numberOfLessons, setNumberOfLessons] = useState(4);
  const [teacher, setTeacher] = useState('');
  const [duration, setDuration] = useState('45');
  const [pricePerLesson, setPricePerLesson] = useState('80');
  const [lessonSlots, setLessonSlots] = useState<LessonSlot[]>([]);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number | null>(null);

  // Fix infinite loop by only updating when length actually changes
  useEffect(() => {
    setLessonSlots(prev => {
      // Only update if the length changed
      if (prev.length === numberOfLessons) return prev;
      
      const newSlots: LessonSlot[] = [];
      for (let i = 0; i < numberOfLessons; i++) {
        if (prev[i]) {
          newSlots.push(prev[i]);
        } else {
          newSlots.push({
            id: i + 1,
            date: '',
            time: '',
            room: '',
          });
        }
      }
      return newSlots;
    });
  }, [numberOfLessons]);

  // Memoize callbacks to prevent unnecessary re-renders
  const handleEditInputChange = useCallback((field: keyof EditProfileForm, value: string) => {
    setEditFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleEditSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updated profile data:', editFormData);
    setIsEditDialogOpen(false);
  }, [editFormData]);

  const isTimeSlotFullyBooked = useCallback((date: string, time: string) => {
    if (!date) return false;
    const bookedRoomsCount = bookedSlots.filter(
      slot => slot.date === date && slot.time === time
    ).length;
    return bookedRoomsCount >= rooms.length;
  }, []);

  const getAvailableRooms = useCallback((date: string, time: string) => {
    if (!date || !time) return [];
    return rooms.map(room => {
      const booking = bookedSlots.find(
        slot => slot.date === date && slot.time === time && slot.room === room
      );
      return {
        name: room,
        isBooked: !!booking,
        student: booking?.student
      };
    });
  }, []);

  const updateLessonSlot = useCallback((index: number, field: keyof LessonSlot, value: string) => {
    setLessonSlots(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  }, []);

  const applyFirstToAll = useCallback(() => {
    if (!lessonSlots[0]?.date || !lessonSlots[0]?.time || !lessonSlots[0]?.room) {
      alert('Please fill in all fields for the first lesson before applying to all.');
      return;
    }

    setLessonSlots(prev => {
      const updated = [...prev];
      const firstDate = new Date(updated[0].date);
      for (let i = 1; i < updated.length; i++) {
        const nextDate = new Date(firstDate);
        nextDate.setDate(firstDate.getDate() + (7 * i));
        updated[i] = {
          ...updated[i],
          date: nextDate.toISOString().split('T')[0],
          time: updated[0].time,
          room: updated[0].room,
        };
      }
      return updated;
    });
  }, [lessonSlots]);

  const handleLessonSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const incomplete = lessonSlots.some(slot => !slot.date || !slot.time || !slot.room);
    if (incomplete) {
      alert('Please complete all lesson details before submitting.');
      return;
    }
    if (!teacher) {
      alert('Please select a teacher.');
      return;
    }

    const newLessons: Lesson[] = lessonSlots.map((slot, index) => ({
      id: `new-${Date.now()}-${index}`,
      date: slot.date,
      time: formatTime(slot.time),
      teacher: teacher,
      duration: duration,
      room: slot.room,
      price: parseFloat(pricePerLesson),
      status: 'pending',
      notes: ''
    }));

    setAllLessons(prev => [...newLessons, ...prev].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    ));

    const today = new Date().toISOString().split('T')[0];
    const invoiceNum = `INV-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(allPayments.length + 1).padStart(3, '0')}`;
    
    const newPayment = {
      id: `payment-${Date.now()}`,
      date: today,
      invoice: invoiceNum,
      costPerClass: parseFloat(pricePerLesson),
      numClasses: numberOfLessons,
      method: 'Not Set',
      status: 'unpaid'
    };

    setAllPayments(prev => [newPayment, ...prev]);
    setIsAddLessonDialogOpen(false);
    resetLessonForm();
  }, [lessonSlots, teacher, duration, pricePerLesson, numberOfLessons, allPayments.length]);

  const resetLessonForm = useCallback(() => {
    setNumberOfLessons(4);
    setTeacher('');
    setDuration('45');
    setPricePerLesson('80');
    setLessonSlots([]);
    setSelectedLessonIndex(null);
  }, []);

  // Memoize expensive calculations to avoid recalculating on every render
  const totalLessonCost = useMemo(() => 
    lessons.reduce((sum, lesson) => sum + lesson.price, 0), 
    []
  );
  
  const totalPackagePrice = useMemo(() => 
    numberOfLessons * parseFloat(pricePerLesson || '0'),
    [numberOfLessons, pricePerLesson]
  );
  
  const completedLessons = useMemo(() => 
    allLessons.filter(l => l.status === 'completed').length,
    [allLessons]
  );
  
  const attendanceRate = useMemo(() => 
    allLessons.length > 0 ? Math.round((completedLessons / allLessons.length) * 100) : 0,
    [allLessons.length, completedLessons]
  );

  return (
    <div className="min-h-screen bg-[#fbfbfd] pb-24 md:pb-6">
      {/* Header - Mobile optimized */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4 md:p-6">
          <Button variant="ghost" className="gap-2 -ml-2 mb-3 hover:bg-gray-100" asChild>
            <Link to="/students">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Students</span>
              <span className="sm:hidden">Back</span>
            </Link>
          </Button>

          {/* Profile Header */}
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16 md:h-20 md:w-20 flex-shrink-0">
              <AvatarFallback className="bg-[#F5F5F7] text-gray-700 text-xl md:text-2xl font-medium">
                {studentData.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl font-semibold text-gray-900 truncate">
                {studentData.name}
              </h1>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge variant="outline" className={`text-xs ${getStatusColor(studentData.status)}`}>
                  {studentData.status}
                </Badge>
                <Badge variant="outline" className="text-xs bg-gray-50 text-gray-700 border-gray-200">
                  {studentData.level}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                <Music className="w-4 h-4 text-gray-400" />
                <span>{studentData.instrument}</span>
                <span className="text-gray-300">•</span>
                <span>{studentData.teacher}</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsEditDialogOpen(true)}
              className="hidden md:flex border-gray-200"
            >
              Edit
            </Button>
          </div>

          {/* Mobile Edit Button */}
          <Button 
            variant="outline" 
            onClick={() => setIsEditDialogOpen(true)}
            className="w-full mt-4 md:hidden border-gray-200"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="text-xs font-medium text-gray-500 mb-1">Attendance</div>
            <div className="text-2xl font-semibold text-green-600">{attendanceRate}%</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="text-xs font-medium text-gray-500 mb-1">Total Lessons</div>
            <div className="text-2xl font-semibold text-gray-900">{allLessons.length}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="text-xs font-medium text-gray-500 mb-1">Completed</div>
            <div className="text-2xl font-semibold text-gray-900">{completedLessons}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="text-xs font-medium text-gray-500 mb-1">Total Spent</div>
            <div className="text-2xl font-semibold text-gray-900">${totalLessonCost}</div>
          </div>
        </div>

        {/* Contact Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Student Contact */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">Email</div>
                  <div className="text-sm text-gray-900 truncate">{studentData.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="text-sm text-gray-900">{studentData.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">Address</div>
                  <div className="text-sm text-gray-900">{studentData.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Parent Contact */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Parent/Guardian</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">Name</div>
                  <div className="text-sm text-gray-900">{studentData.parentName}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">Email</div>
                  <div className="text-sm text-gray-900 truncate">{studentData.parentEmail}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="text-sm text-gray-900">{studentData.parentPhone}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="lessons" className="space-y-4">
          <TabsList className="w-full grid grid-cols-2 bg-gray-100">
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          <TabsContent value="lessons" className="space-y-3">
            {/* Purchase Button */}
            <Button 
              className="w-full md:w-auto bg-[#007AFF] hover:bg-[#0051D5] border-0" 
              onClick={() => setIsAddLessonDialogOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Purchase Lessons
            </Button>

            {/* Lessons List - Mobile Cards, Desktop Table */}
            <div className="md:hidden space-y-3">
              {allLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="bg-white border border-gray-200 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {new Date(lesson.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">{lesson.time}</div>
                    </div>
                    <Badge 
                      variant="outline"
                      className={`text-xs ${
                        lesson.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                        lesson.status === 'absent' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-blue-50 text-blue-700 border-blue-200'
                      }`}
                    >
                      {lesson.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Teacher</span>
                      <span className="text-gray-900">{lesson.teacher}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Duration</span>
                      <span className="text-gray-900">{lesson.duration} min</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Room</span>
                      <span className="text-gray-900">{lesson.room}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Price</span>
                      <span className="font-semibold text-gray-900">${lesson.price}</span>
                    </div>
                  </div>
                  
                  {lesson.notes && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Notes</div>
                      <div className="text-sm text-gray-700">{lesson.notes}</div>
                    </div>
                  )}
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-3 border border-gray-200"
                    onClick={() => {
                      setEditingLesson(lesson);
                      setIsEditLessonDialogOpen(true);
                    }}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit Lesson
                  </Button>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white border border-gray-200 rounded-xl overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 border-b border-gray-200">
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Teacher</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Room</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allLessons.map((lesson) => (
                    <TableRow key={lesson.id} className="border-b border-gray-100">
                      <TableCell className="text-sm">{lesson.date}</TableCell>
                      <TableCell className="text-sm">{lesson.time}</TableCell>
                      <TableCell className="text-sm">{lesson.teacher}</TableCell>
                      <TableCell className="text-sm">{lesson.duration} min</TableCell>
                      <TableCell className="text-sm">{lesson.room}</TableCell>
                      <TableCell className="text-sm font-semibold">${lesson.price}</TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={`text-xs ${
                            lesson.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                            lesson.status === 'absent' ? 'bg-red-50 text-red-700 border-red-200' :
                            'bg-blue-50 text-blue-700 border-blue-200'
                          }`}
                        >
                          {lesson.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500 max-w-xs truncate">
                        {lesson.notes || 'No notes'}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingLesson(lesson);
                            setIsEditLessonDialogOpen(true);
                          }}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="payments" className="space-y-3">
            {/* Payments List - Mobile Cards, Desktop Table */}
            <div className="md:hidden space-y-3">
              {allPayments.map((payment, index) => (
                <div
                  key={payment.id || index}
                  className="bg-white border border-gray-200 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {new Date(payment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-xs text-gray-500 font-mono mt-0.5">{payment.invoice}</div>
                    </div>
                    <Badge 
                      variant="outline"
                      className={`text-xs ${
                        payment.status === 'paid' 
                          ? 'bg-green-50 text-green-700 border-green-200' 
                          : 'bg-orange-50 text-orange-700 border-orange-200'
                      }`}
                    >
                      {payment.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Cost / Class</span>
                      <span className="text-gray-900">${payment.costPerClass}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Num Classes</span>
                      <span className="text-gray-900">{payment.numClasses}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Method</span>
                      <span className="text-gray-900">{payment.method}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-gray-700 font-medium">Total</span>
                      <span className="font-semibold text-gray-900">${payment.costPerClass * payment.numClasses}</span>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-3 border border-gray-200"
                    onClick={() => {
                      setEditingPayment(payment);
                      setIsEditPaymentDialogOpen(true);
                    }}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit Payment
                  </Button>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white border border-gray-200 rounded-xl overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 border-b border-gray-200">
                    <TableHead>Date</TableHead>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Cost / Class</TableHead>
                    <TableHead>Num Classes</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allPayments.map((payment, index) => (
                    <TableRow key={payment.id || index} className="border-b border-gray-100">
                      <TableCell className="text-sm">{payment.date}</TableCell>
                      <TableCell className="text-sm font-mono">{payment.invoice}</TableCell>
                      <TableCell className="text-sm">${payment.costPerClass}</TableCell>
                      <TableCell className="text-sm">{payment.numClasses}</TableCell>
                      <TableCell className="text-sm font-semibold">${payment.costPerClass * payment.numClasses}</TableCell>
                      <TableCell className="text-sm">{payment.method}</TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={`text-xs ${
                            payment.status === 'paid' 
                              ? 'bg-green-50 text-green-700 border-green-200' 
                              : 'bg-orange-50 text-orange-700 border-orange-200'
                          }`}
                        >
                          {payment.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingPayment(payment);
                            setIsEditPaymentDialogOpen(true);
                          }}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto bg-white border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-xl">Edit Profile</DialogTitle>
            <DialogDescription className="text-gray-500">
              Make changes to {studentData.name}'s profile.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditSubmit}>
            <div className="space-y-6 py-4">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">Student Information</h3>
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</Label>
                  <Input
                    id="name"
                    value={editFormData.name}
                    onChange={(e) => handleEditInputChange('name', e.target.value)}
                    className="mt-2 bg-white border-gray-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
                    <Input
                      id="email"
                      value={editFormData.email}
                      onChange={(e) => handleEditInputChange('email', e.target.value)}
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</Label>
                    <Input
                      id="phone"
                      value={editFormData.phone}
                      onChange={(e) => handleEditInputChange('phone', e.target.value)}
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="address" className="text-sm font-medium text-gray-700">Address</Label>
                  <Input
                    id="address"
                    value={editFormData.address}
                    onChange={(e) => handleEditInputChange('address', e.target.value)}
                    className="mt-2 bg-white border-gray-200"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900">Parent/Guardian Information</h3>
                <div>
                  <Label htmlFor="parentName" className="text-sm font-medium text-gray-700">Full Name</Label>
                  <Input
                    id="parentName"
                    value={editFormData.parentName}
                    onChange={(e) => handleEditInputChange('parentName', e.target.value)}
                    className="mt-2 bg-white border-gray-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="parentEmail" className="text-sm font-medium text-gray-700">Email</Label>
                    <Input
                      id="parentEmail"
                      value={editFormData.parentEmail}
                      onChange={(e) => handleEditInputChange('parentEmail', e.target.value)}
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="parentPhone" className="text-sm font-medium text-gray-700">Phone</Label>
                    <Input
                      id="parentPhone"
                      value={editFormData.parentPhone}
                      onChange={(e) => handleEditInputChange('parentPhone', e.target.value)}
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="gap-3 mt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsEditDialogOpen(false)}
                className="border-gray-200"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-[#007AFF] hover:bg-[#0051D5] border-0"
              >
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Purchase Lessons Dialog - Keeping existing functionality */}
      <Dialog open={isAddLessonDialogOpen} onOpenChange={setIsAddLessonDialogOpen}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto bg-white border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-xl">Purchase Lesson Package</DialogTitle>
            <DialogDescription className="text-gray-500">
              Schedule multiple lessons for {studentData.name}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLessonSubmit}>
            <div className="space-y-6 py-4">
              {/* Number of Lessons */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div>
                  <Label className="text-base font-semibold">Number of Lessons</Label>
                  <p className="text-sm text-gray-500 mt-1">Select how many lessons to purchase</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setNumberOfLessons(Math.max(1, numberOfLessons - 1))}
                    className="border-gray-200"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <div className="text-2xl font-semibold w-12 text-center">{numberOfLessons}</div>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setNumberOfLessons(numberOfLessons + 1)}
                    className="border-gray-200"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Lesson Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="teacher" className="text-sm font-medium text-gray-700">Teacher *</Label>
                  <Select value={teacher} onValueChange={setTeacher}>
                    <SelectTrigger id="teacher" className="mt-2 bg-white border-gray-200">
                      <SelectValue placeholder="Select teacher" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sarah Chen">Sarah Chen</SelectItem>
                      <SelectItem value="James Park">James Park</SelectItem>
                      <SelectItem value="Mike Johnson">Mike Johnson</SelectItem>
                      <SelectItem value="Emily White">Emily White</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="duration" className="text-sm font-medium text-gray-700">Duration (min) *</Label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger id="duration" className="mt-2 bg-white border-gray-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="price" className="text-sm font-medium text-gray-700">Price per Lesson ($) *</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="80.00"
                    value={pricePerLesson}
                    onChange={(e) => setPricePerLesson(e.target.value)}
                    required
                    className="mt-2 bg-white border-gray-200"
                  />
                </div>

                <div className="flex items-end">
                  <div className="w-full p-3 bg-blue-50 border border-blue-200 rounded-xl">
                    <div className="text-xs text-blue-600 font-medium">Total Package Price</div>
                    <div className="text-2xl font-semibold text-blue-700 mt-1">
                      ${totalPackagePrice.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lesson Schedule */}
              <div>
                <div className="mb-3">
                  <Label className="text-base font-semibold">Lesson Schedule</Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Fill in the first lesson and it will automatically apply to all lessons weekly.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">#</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Room</TableHead>
                        <TableHead className="w-32">Availability</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lessonSlots.map((slot, index) => {
                        const availableRooms = getAvailableRooms(slot.date, slot.time);
                        const isTimeFullyBooked = isTimeSlotFullyBooked(slot.date, slot.time);
                        
                        return (
                          <TableRow 
                            key={slot.id}
                            className={selectedLessonIndex === index ? 'bg-blue-50' : ''}
                          >
                            <TableCell className="font-medium">
                              {slot.id}
                            </TableCell>
                            <TableCell>
                              <Input
                                type="date"
                                value={slot.date}
                                onChange={(e) => updateLessonSlot(index, 'date', e.target.value)}
                                className="w-full bg-white border-gray-200"
                                required
                              />
                            </TableCell>
                            <TableCell>
                              <Select
                                value={slot.time}
                                onValueChange={(value) => updateLessonSlot(index, 'time', value)}
                              >
                                <SelectTrigger className="w-full bg-white border-gray-200">
                                  <SelectValue placeholder="Select time" />
                                </SelectTrigger>
                                <SelectContent>
                                  {timeSlots.map(time => {
                                    const fullyBooked = isTimeSlotFullyBooked(slot.date, time);
                                    return (
                                      <SelectItem 
                                        key={time} 
                                        value={time}
                                        disabled={fullyBooked}
                                        className={fullyBooked ? 'opacity-50' : ''}
                                      >
                                        {formatTime(time)} {fullyBooked && '(Full)'}
                                      </SelectItem>
                                    );
                                  })}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell>
                              <Select
                                value={slot.room}
                                onValueChange={(value) => updateLessonSlot(index, 'room', value)}
                              >
                                <SelectTrigger className="w-full bg-white border-gray-200">
                                  <SelectValue placeholder="Select room" />
                                </SelectTrigger>
                                <SelectContent>
                                  {availableRooms.map((room) => (
                                    <SelectItem 
                                      key={room.name} 
                                      value={room.name}
                                      disabled={room.isBooked}
                                    >
                                      {room.name} {room.isBooked ? `(${room.student})` : ''}
                                    </SelectItem>
                                  ))}
                                  {availableRooms.length === 0 && (
                                    <SelectItem value="none" disabled>
                                      Select date & time first
                                    </SelectItem>
                                  )}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell>
                              {slot.date && slot.time && (
                                <div className="flex gap-1">
                                  {availableRooms.filter(r => !r.isBooked).length > 0 ? (
                                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                                      <CheckCircle2 className="w-3 h-3 mr-1" />
                                      {availableRooms.filter(r => !r.isBooked).length} free
                                    </Badge>
                                  ) : (
                                    <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                                      <XCircle className="w-3 h-3 mr-1" />
                                      Full
                                    </Badge>
                                  )}
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
                <div className="flex justify-end mt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={applyFirstToAll}
                    className="border-gray-200"
                  >
                    Apply First to All
                  </Button>
                </div>
              </div>
            </div>

            <DialogFooter className="gap-3 mt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => {
                  setIsAddLessonDialogOpen(false);
                  resetLessonForm();
                }}
                className="border-gray-200"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-[#007AFF] hover:bg-[#0051D5] border-0"
              >
                Purchase {numberOfLessons} Lessons (${totalPackagePrice.toFixed(2)})
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Lesson Dialog - Simplified for mobile */}
      <Dialog open={isEditLessonDialogOpen} onOpenChange={setIsEditLessonDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-xl">Edit Lesson</DialogTitle>
            <DialogDescription className="text-gray-500">
              Update lesson details for {studentData.name}.
            </DialogDescription>
          </DialogHeader>
          {editingLesson && (
            <form onSubmit={(e) => {
              e.preventDefault();
              const updatedLessons = allLessons.map(l =>
                l.id === editingLesson.id ? editingLesson : l
              );
              setAllLessons(updatedLessons);
              setIsEditLessonDialogOpen(false);
              setEditingLesson(null);
            }}>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-date" className="text-sm font-medium text-gray-700">Date</Label>
                    <Input
                      id="edit-date"
                      type="date"
                      value={editingLesson.date}
                      onChange={(e) => setEditingLesson({ ...editingLesson, date: e.target.value })}
                      className="mt-2 bg-white border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-status" className="text-sm font-medium text-gray-700">Status</Label>
                    <Select
                      value={editingLesson.status}
                      onValueChange={(value) => setEditingLesson({ ...editingLesson, status: value })}
                    >
                      <SelectTrigger id="edit-status" className="mt-2 bg-white border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="absent">Absent</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="edit-notes" className="text-sm font-medium text-gray-700">Notes</Label>
                  <Input
                    id="edit-notes"
                    value={editingLesson.notes}
                    onChange={(e) => setEditingLesson({ ...editingLesson, notes: e.target.value })}
                    placeholder="Add notes..."
                    className="mt-2 bg-white border-gray-200"
                  />
                </div>
              </div>
              <DialogFooter className="gap-3 mt-6">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => {
                    setIsEditLessonDialogOpen(false);
                    setEditingLesson(null);
                  }}
                  className="border-gray-200"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#007AFF] hover:bg-[#0051D5] border-0"
                >
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Payment Dialog - Simplified */}
      <Dialog open={isEditPaymentDialogOpen} onOpenChange={setIsEditPaymentDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white border-gray-200">
          <DialogHeader>
            <DialogTitle className="text-xl">Edit Payment</DialogTitle>
            <DialogDescription className="text-gray-500">
              Update payment details.
            </DialogDescription>
          </DialogHeader>
          {editingPayment && (
            <form onSubmit={(e) => {
              e.preventDefault();
              const updatedPayments = allPayments.map((p, index) =>
                (p.id || index.toString()) === (editingPayment.id || editingPayment.invoice) ? editingPayment : p
              );
              setAllPayments(updatedPayments);
              setIsEditPaymentDialogOpen(false);
              setEditingPayment(null);
            }}>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-method" className="text-sm font-medium text-gray-700">Payment Method</Label>
                    <Select
                      value={editingPayment.method}
                      onValueChange={(value) => setEditingPayment({ ...editingPayment, method: value })}
                    >
                      <SelectTrigger id="edit-method" className="mt-2 bg-white border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cash">Cash</SelectItem>
                        <SelectItem value="Credit Card">Credit Card</SelectItem>
                        <SelectItem value="Debit Card">Debit Card</SelectItem>
                        <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                        <SelectItem value="Not Set">Not Set</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-payment-status" className="text-sm font-medium text-gray-700">Status</Label>
                    <Select
                      value={editingPayment.status}
                      onValueChange={(value) => setEditingPayment({ ...editingPayment, status: value })}
                    >
                      <SelectTrigger id="edit-payment-status" className="mt-2 bg-white border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="unpaid">Unpaid</SelectItem>
                        <SelectItem value="refunded">Refunded</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter className="gap-3 mt-6">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => {
                    setIsEditPaymentDialogOpen(false);
                    setEditingPayment(null);
                  }}
                  className="border-gray-200"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#007AFF] hover:bg-[#0051D5] border-0"
                >
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
