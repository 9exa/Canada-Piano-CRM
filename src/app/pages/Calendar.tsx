import { useState, useMemo, useEffect, useRef } from 'react';
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../components/ui/command";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Music,
  Clock,
  MapPin,
  X,
  Filter,
  Users,
  DoorOpen,
  GraduationCap,
  CheckCircle2,
  Check,
  ChevronsUpDown
} from "lucide-react";

// Instrument color coding
const instrumentColors: Record<string, { bg: string; text: string; badge: string }> = {
  'Piano': { bg: 'bg-violet-50', text: 'text-violet-900', badge: 'bg-violet-500' },
  'Guitar': { bg: 'bg-blue-50', text: 'text-blue-900', badge: 'bg-blue-500' },
  'Violin': { bg: 'bg-pink-50', text: 'text-pink-900', badge: 'bg-pink-500' },
  'Drums': { bg: 'bg-orange-50', text: 'text-orange-900', badge: 'bg-orange-500' },
  'Flute': { bg: 'bg-emerald-50', text: 'text-emerald-900', badge: 'bg-emerald-500' },
  'Cello': { bg: 'bg-purple-50', text: 'text-purple-900', badge: 'bg-purple-500' },
  'Saxophone': { bg: 'bg-amber-50', text: 'text-amber-900', badge: 'bg-amber-500' },
  'Custom': { bg: 'bg-gray-50', text: 'text-gray-900', badge: 'bg-gray-500' },
};

type Lesson = {
  id: string;
  day: string;
  date: number;
  time: string;
  endTime: string;
  student: string;
  teacher: string;
  instrument: string;
  room: string;
  duration: number;
  status: 'upcoming' | 'past' | 'cancelled';
  type: 'lesson' | 'custom' | 'rental';
  description?: string;
};

const rooms = [
  'Room 1', 'Room 2', 'Room 3', 'Room 4', 
  'Room 5', 'Room 6', 'Room 7', 'Room 8',
  'Room 9', 'Room 10', 'Room 11', 'Room 12'
];

const instruments = ['Piano', 'Guitar', 'Violin', 'Drums', 'Flute', 'Cello', 'Saxophone', 'Custom'];

const weekDays = [
  { short: 'Mon', full: 'Monday', date: 10 },
  { short: 'Tue', full: 'Tuesday', date: 11 },
  { short: 'Wed', full: 'Wednesday', date: 12 },
  { short: 'Thu', full: 'Thursday', date: 13 },
  { short: 'Fri', full: 'Friday', date: 14 },
  { short: 'Sat', full: 'Saturday', date: 15 },
  { short: 'Sun', full: 'Sunday', date: 16 },
];

// Sample lessons data with varied times
const initialLessons: Lesson[] = [
  // Monday (past)
  { id: '1', day: 'Mon', date: 10, time: '09:00', endTime: '09:45', student: 'Emma Wilson', teacher: 'Sarah Chen', instrument: 'Piano', room: 'Room 1', duration: 45, status: 'past', type: 'lesson' },
  { id: '2', day: 'Mon', date: 10, time: '10:15', endTime: '11:00', student: 'Lucas Martinez', teacher: 'James Park', instrument: 'Guitar', room: 'Room 2', duration: 45, status: 'past', type: 'lesson' },
  { id: '15', day: 'Mon', date: 10, time: '13:25', endTime: '14:10', student: 'Isabella Chen', teacher: 'Emily White', instrument: 'Flute', room: 'Room 4', duration: 45, status: 'past', type: 'lesson' },
  { id: '17', day: 'Mon', date: 10, time: '11:30', endTime: '12:15', student: 'Charlotte Brown', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 5', duration: 45, status: 'past', type: 'lesson' },
  { id: '18', day: 'Mon', date: 10, time: '15:20', endTime: '16:05', student: 'Aiden Smith', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 6', duration: 45, status: 'past', type: 'lesson' },
  
  // Tuesday (today - mix of past, upcoming, cancelled)
  { id: '3', day: 'Tue', date: 11, time: '14:00', endTime: '14:45', student: 'Noah Anderson', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 3', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '4', day: 'Tue', date: 11, time: '09:20', endTime: '10:05', student: 'Olivia Brown', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 1', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '5', day: 'Tue', date: 11, time: '15:00', endTime: '15:45', student: 'Sophia Davis', teacher: 'Emily White', instrument: 'Flute', room: 'Room 4', duration: 45, status: 'cancelled', type: 'lesson' },
  { id: '19', day: 'Tue', date: 11, time: '11:00', endTime: '11:45', student: 'Harper Lee', teacher: 'James Park', instrument: 'Guitar', room: 'Room 2', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '20', day: 'Tue', date: 11, time: '13:15', endTime: '14:00', student: 'Elijah Wilson', teacher: 'Sarah Chen', instrument: 'Piano', room: 'Room 7', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '21', day: 'Tue', date: 11, time: '16:30', endTime: '17:30', student: 'Amelia Garcia', teacher: 'Emily White', instrument: 'Cello', room: 'Room 8', duration: 60, status: 'upcoming', type: 'lesson' },
  { id: '22', day: 'Tue', date: 11, time: '10:20', endTime: '11:05', student: 'Benjamin Davis', teacher: 'Mike Johnson', instrument: 'Saxophone', room: 'Room 9', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '23', day: 'Tue', date: 11, time: '17:45', endTime: '18:30', student: 'Mia Johnson', teacher: 'James Park', instrument: 'Guitar', room: 'Room 10', duration: 45, status: 'upcoming', type: 'lesson' },
  
  // Wednesday
  { id: '6', day: 'Wed', date: 12, time: '10:00', endTime: '11:00', student: 'Liam Roberts', teacher: 'Sarah Chen', instrument: 'Cello', room: 'Room 1', duration: 60, status: 'upcoming', type: 'lesson' },
  { id: '7', day: 'Wed', date: 12, time: '14:30', endTime: '15:15', student: 'Ava Thompson', teacher: 'Sarah Chen', instrument: 'Piano', room: 'Room 2', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '8', day: 'Wed', date: 12, time: '16:45', endTime: '17:15', student: 'Spring Concert Prep', teacher: '', instrument: 'Custom', room: 'Room 5', duration: 30, status: 'upcoming', type: 'custom', description: 'Preparing stage setup' },
  { id: '24', day: 'Wed', date: 12, time: '09:15', endTime: '10:00', student: 'Evelyn Martinez', teacher: 'Emily White', instrument: 'Flute', room: 'Room 3', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '25', day: 'Wed', date: 12, time: '11:30', endTime: '12:15', student: 'Logan Anderson', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 6', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '26', day: 'Wed', date: 12, time: '13:00', endTime: '13:45', student: 'Abigail Taylor', teacher: 'James Park', instrument: 'Guitar', room: 'Room 4', duration: 45, status: 'upcoming', type: 'lesson' },
  
  // Thursday
  { id: '9', day: 'Thu', date: 13, time: '09:00', endTime: '09:45', student: 'Ethan Lee', teacher: 'Mike Johnson', instrument: 'Saxophone', room: 'Room 3', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '10', day: 'Thu', date: 13, time: '11:20', endTime: '12:05', student: 'Mia Garcia', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 1', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '16', day: 'Thu', date: 13, time: '16:15', endTime: '17:15', student: 'Mason Lee', teacher: 'James Park', instrument: 'Guitar', room: 'Room 2', duration: 60, status: 'upcoming', type: 'lesson' },
  { id: '27', day: 'Thu', date: 13, time: '10:10', endTime: '10:55', student: 'Ella Thompson', teacher: 'Emily White', instrument: 'Piano', room: 'Room 7', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '28', day: 'Thu', date: 13, time: '14:30', endTime: '15:15', student: 'Alexander Chen', teacher: 'Sarah Chen', instrument: 'Cello', room: 'Room 8', duration: 45, status: 'upcoming', type: 'lesson' },
  
  // Friday
  { id: '11', day: 'Fri', date: 14, time: '15:00', endTime: '16:00', student: 'Jackson Taylor', teacher: 'James Park', instrument: 'Guitar', room: 'Room 2', duration: 60, status: 'upcoming', type: 'lesson' },
  { id: '12', day: 'Fri', date: 14, time: '10:10', endTime: '10:55', student: 'Emma Wilson', teacher: 'Sarah Chen', instrument: 'Piano', room: 'Room 1', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '29', day: 'Fri', date: 14, time: '09:00', endTime: '09:45', student: 'Scarlett White', teacher: 'Emily White', instrument: 'Flute', room: 'Room 4', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '30', day: 'Fri', date: 14, time: '11:30', endTime: '12:15', student: 'Daniel Brown', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 5', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '31', day: 'Fri', date: 14, time: '13:20', endTime: '14:05', student: 'Grace Miller', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 3', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '32', day: 'Fri', date: 14, time: '16:45', endTime: '17:30', student: 'Henry Davis', teacher: 'James Park', instrument: 'Guitar', room: 'Room 6', duration: 45, status: 'upcoming', type: 'lesson' },
  
  // Saturday
  { id: '13', day: 'Sat', date: 15, time: '09:00', endTime: '09:45', student: 'Lucas Martinez', teacher: 'James Park', instrument: 'Guitar', room: 'Room 2', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '14', day: 'Sat', date: 15, time: '11:00', endTime: '11:45', student: 'Noah Anderson', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 3', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '33', day: 'Sat', date: 15, time: '10:15', endTime: '11:00', student: 'Victoria Lee', teacher: 'Sarah Chen', instrument: 'Piano', room: 'Room 1', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '34', day: 'Sat', date: 15, time: '13:00', endTime: '13:45', student: 'Samuel Taylor', teacher: 'Emily White', instrument: 'Saxophone', room: 'Room 7', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '35', day: 'Sat', date: 15, time: '14:30', endTime: '15:30', student: 'Chloe Wilson', teacher: 'James Park', instrument: 'Guitar', room: 'Room 4', duration: 60, status: 'upcoming', type: 'lesson' },
  
  // Sunday
  { id: '36', day: 'Sun', date: 16, time: '10:00', endTime: '10:45', student: 'David Martinez', teacher: 'Sarah Chen', instrument: 'Violin', room: 'Room 1', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '37', day: 'Sun', date: 16, time: '11:30', endTime: '12:15', student: 'Sofia Anderson', teacher: 'Mike Johnson', instrument: 'Drums', room: 'Room 2', duration: 45, status: 'upcoming', type: 'lesson' },
  { id: '38', day: 'Sun', date: 16, time: '14:00', endTime: '15:00', student: 'Matthew Chen', teacher: 'Emily White', instrument: 'Cello', room: 'Room 5', duration: 60, status: 'upcoming', type: 'lesson' },
];

// Helper function to convert time to minutes from midnight
const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

// Helper function to get position and height for timeline
const getTimelinePosition = (startTime: string, duration: number) => {
  const startMinutes = timeToMinutes(startTime);
  const dayStartMinutes = 9 * 60; // 9:00 AM
  const minutesFromStart = startMinutes - dayStartMinutes;
  const pixelsPerMinute = 2; // Adjust this for spacing
  
  return {
    top: minutesFromStart * pixelsPerMinute,
    height: duration * pixelsPerMinute,
  };
};

export function Calendar() {
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [currentWeekStart, setCurrentWeekStart] = useState(10); // Week starts on Monday March 10
  const [selectedDate, setSelectedDate] = useState(11); // Today is Tuesday March 11
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [lessonDetailsOpen, setLessonDetailsOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Calculate current week based on weekStart
  const currentWeek = `March ${currentWeekStart} - ${currentWeekStart + 6}, 2026`;
  
  // Refs for scrolling to top
  const dayViewScrollRef = useRef<HTMLDivElement>(null);
  
  // Pagination for day view rooms (6 rooms per page)
  const [roomPage, setRoomPage] = useState(0);
  const roomsPerPage = 6;
  
  // Week view filters
  const [weekFilterType, setWeekFilterType] = useState<'all' | 'teacher' | 'room'>('all');
  const [selectedTeacher, setSelectedTeacher] = useState<string>('');
  const [selectedRoom, setSelectedRoom] = useState<string>('');
  const [teacherPopoverOpen, setTeacherPopoverOpen] = useState(false);
  const [roomPopoverOpen, setRoomPopoverOpen] = useState(false);
  
  // Form state
  const [lessonType, setLessonType] = useState<'lesson' | 'custom' | 'rental'>('lesson');
  const [formData, setFormData] = useState({
    date: 11,
    time: '14:00',
    duration: 45,
    student: '',
    teacher: '',
    instrument: 'Piano',
    room: 'Room 1',
    description: '',
  });

  // Get unique teachers
  const teachers = useMemo(() => {
    const uniqueTeachers = Array.from(new Set(lessons.filter(l => l.teacher).map(l => l.teacher)));
    return uniqueTeachers.sort();
  }, [lessons]);

  // Filter lessons for week view
  const filteredWeekLessons = useMemo(() => {
    if (weekFilterType === 'all') return lessons;
    if (weekFilterType === 'teacher' && selectedTeacher) {
      return lessons.filter(l => l.teacher === selectedTeacher);
    }
    if (weekFilterType === 'room' && selectedRoom) {
      return lessons.filter(l => l.room === selectedRoom);
    }
    return lessons;
  }, [lessons, weekFilterType, selectedTeacher, selectedRoom]);

  const currentDay = weekDays.find(d => d.date === selectedDate);
  const todayLessons = lessons.filter(l => l.date === selectedDate);
  const upcomingToday = todayLessons.filter(l => l.status === 'upcoming');
  const pastToday = todayLessons.filter(l => l.status === 'past');
  const cancelledToday = todayLessons.filter(l => l.status === 'cancelled');

  const getLessonColor = (instrument: string) => {
    return instrumentColors[instrument] || instrumentColors['Custom'];
  };

  const handleScheduleLesson = () => {
    const newLesson: Lesson = {
      id: Date.now().toString(),
      day: weekDays.find(d => d.date === formData.date)?.short || 'Mon',
      date: formData.date,
      time: formData.time,
      endTime: calculateEndTime(formData.time, formData.duration),
      student: lessonType === 'lesson' ? formData.student : formData.description,
      teacher: formData.teacher,
      instrument: formData.instrument,
      room: formData.room,
      duration: formData.duration,
      status: 'upcoming',
      type: lessonType,
      description: lessonType === 'custom' ? formData.description : undefined,
    };
    
    setLessons([...lessons, newLesson]);
    setScheduleDialogOpen(false);
    // Reset form
    setFormData({
      date: selectedDate,
      time: '14:00',
      duration: 45,
      student: '',
      teacher: '',
      instrument: 'Piano',
      room: 'Room 1',
      description: '',
    });
  };

  const calculateEndTime = (startTime: string, duration: number) => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + duration;
    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  };

  const generateMonthDays = () => {
    const days = [];
    for (let i = 1; i <= 31; i++) {
      days.push(i);
    }
    return days;
  };

  const getLessonsForDate = (date: number) => {
    return lessons.filter(l => l.date === date);
  };

  // Generate hour markers for timeline (9 AM to 9 PM)
  const generateHourMarkers = () => {
    const hours = [];
    for (let i = 9; i <= 21; i++) {
      // Convert to 12-hour format with AM/PM
      const hour12 = i > 12 ? i - 12 : i;
      const ampm = i >= 12 ? 'PM' : 'AM';
      hours.push(`${hour12}:00 ${ampm}`);
    }
    return hours;
  };

  // Get current time position for red line indicator
  const getCurrentTimePosition = () => {
    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentTime = `${currentHours.toString().padStart(2, '0')}:${currentMinutes.toString().padStart(2, '0')}`;
    
    const currentMinutesFromMidnight = timeToMinutes(currentTime);
    const dayStartMinutes = 9 * 60; // 9:00 AM
    const minutesFromStart = currentMinutesFromMidnight - dayStartMinutes;
    const pixelsPerMinute = 2;
    
    return minutesFromStart * pixelsPerMinute;
  };

  // Scroll to top when view mode changes to day
  useEffect(() => {
    if (viewMode === 'day' && dayViewScrollRef.current) {
      dayViewScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [viewMode, selectedDate]);

  // Reset room page when date changes
  useEffect(() => {
    setRoomPage(0);
  }, [selectedDate]);

  return (
    <div className="min-h-screen bg-[#fbfbfd] p-4 md:p-6 space-y-4">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Calendar</h1>
          <p className="text-sm text-[#8E8E93] mt-1">{currentWeek}</p>
        </div>
        <Button 
          onClick={() => setScheduleDialogOpen(true)}
          className="bg-[#007AFF] hover:bg-[#0051D5] text-white rounded-xl shadow-sm w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Schedule Lesson
        </Button>
      </div>

      {/* View mode tabs */}
      <div className="inline-flex bg-white/80 border border-gray-200/50 rounded-full p-1">
        <button
          onClick={() => setViewMode('day')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            viewMode === 'day' 
              ? 'bg-[#007AFF] text-white shadow-sm' 
              : 'text-[#8E8E93] hover:text-gray-900'
          }`}
        >
          Day
        </button>
        <button
          onClick={() => setViewMode('week')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            viewMode === 'week' 
              ? 'bg-[#007AFF] text-white shadow-sm' 
              : 'text-[#8E8E93] hover:text-gray-900'
          }`}
        >
          Week
        </button>
      </div>

      {/* Day View */}
      {viewMode === 'day' && (
        <div className="space-y-4">
          {/* Date selector - centered with navigation above */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4">
            {/* Navigation buttons centered above dates */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <Button 
                variant="ghost" 
                size="sm"
                className="text-gray-600 hover:text-gray-900 rounded-full w-9 h-9 p-0 flex items-center justify-center"
                onClick={() => {
                  // Go to previous week
                  setCurrentWeekStart(Math.max(1, currentWeekStart - 7));
                  setSelectedDate(Math.max(1, currentWeekStart - 7));
                }}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <span className="text-sm font-medium text-gray-900 min-w-[140px] text-center">
                {currentDay?.full}, March {selectedDate}
              </span>
              
              <Button 
                variant="ghost" 
                size="sm"
                className="text-gray-600 hover:text-gray-900 rounded-full w-9 h-9 p-0 flex items-center justify-center"
                onClick={() => {
                  // Go to next week
                  setCurrentWeekStart(currentWeekStart + 7);
                  setSelectedDate(currentWeekStart + 7);
                }}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Week dates as circles */}
            <div className="flex gap-3 justify-center">
              {weekDays.map(day => {
                return (
                  <button
                    key={day.short}
                    onClick={() => setSelectedDate(day.date)}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className={`text-xs font-medium ${
                      selectedDate === day.date ? 'text-[#007AFF]' : 'text-[#8E8E93]'
                    }`}>
                      {day.short}
                    </div>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                      selectedDate === day.date
                        ? 'bg-[#007AFF] text-white shadow-lg shadow-blue-200/50'
                        : 'bg-white border-2 border-gray-200 hover:border-[#007AFF]/30 text-gray-900'
                    }`}>
                      <span className="text-xl font-semibold">{day.date}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Today's Summary */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <div className="text-3xl font-semibold text-[#007AFF] mb-1">{upcomingToday.length}</div>
              <div className="text-xs font-medium text-[#8E8E93]">Upcoming</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <div className="text-3xl font-semibold text-gray-600 mb-1">{pastToday.length}</div>
              <div className="text-xs font-medium text-[#8E8E93]">Completed</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <div className="text-3xl font-semibold text-red-500 mb-1">{cancelledToday.length}</div>
              <div className="text-xs font-medium text-[#8E8E93]">Cancelled</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <div className="text-3xl font-semibold text-gray-900 mb-1">{todayLessons.length}</div>
              <div className="text-xs font-medium text-[#8E8E93]">Total</div>
            </div>
          </div>

          {/* Day Timeline by Room */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Schedule
                  </h2>
                  <p className="text-sm text-[#8E8E93] mt-1">
                    {todayLessons.length} lesson{todayLessons.length !== 1 ? 's' : ''} scheduled
                  </p>
                </div>
                
                {/* Room pagination controls */}
                {rooms.length > roomsPerPage && (
                  <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-1">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="rounded-lg h-8"
                      onClick={() => setRoomPage(Math.max(0, roomPage - 1))}
                      disabled={roomPage === 0}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="text-sm font-medium text-gray-900 min-w-[100px] text-center px-2">
                      Rooms {roomPage * roomsPerPage + 1}-{Math.min((roomPage + 1) * roomsPerPage, rooms.length)}
                    </span>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="rounded-lg h-8"
                      onClick={() => setRoomPage(Math.min(Math.ceil(rooms.length / roomsPerPage) - 1, roomPage + 1))}
                      disabled={roomPage >= Math.ceil(rooms.length / roomsPerPage) - 1}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {todayLessons.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="text-[#8E8E93] mb-3">
                    <Clock className="w-16 h-16 mx-auto opacity-20" />
                  </div>
                  <p className="text-[#8E8E93]">No lessons scheduled for this day</p>
                </div>
              ) : (() => {
                const startRoomIndex = roomPage * roomsPerPage;
                const endRoomIndex = Math.min(startRoomIndex + roomsPerPage, rooms.length);
                const visibleRooms = rooms.slice(startRoomIndex, endRoomIndex);
                
                return (
                  <div ref={dayViewScrollRef}>
                    {/* Header - Rooms */}
                    <div className="grid gap-3 mb-4 pb-3 border-b border-gray-200" style={{ gridTemplateColumns: `80px repeat(${visibleRooms.length}, minmax(140px, 1fr))` }}>
                      <div className="text-xs font-semibold text-[#8E8E93] flex items-end pb-2">Time</div>
                      {visibleRooms.map(room => {
                        const roomLessons = todayLessons.filter(l => l.room === room);
                        // Check room status
                        const now = new Date();
                        const currentHours = now.getHours();
                        const currentMinutes = now.getMinutes();
                        const currentTimeMinutes = currentHours * 60 + currentMinutes;
                        
                        let status: 'in-use' | 'available' | 'about-to-start' = 'available';
                        
                        if (selectedDate === 11) {
                          // Check if in use
                          const isInUse = roomLessons.some(lesson => {
                            const [startHour, startMinute] = lesson.time.split(':').map(Number);
                            const startTimeMinutes = startHour * 60 + startMinute;
                            const endTimeMinutes = startTimeMinutes + lesson.duration;
                            return currentTimeMinutes >= startTimeMinutes && currentTimeMinutes < endTimeMinutes;
                          });
                          
                          if (isInUse) {
                            status = 'in-use';
                          } else {
                            // Check for lessons starting within 30 minutes
                            const hasUpcomingSoon = roomLessons.some(lesson => {
                              const [startHour, startMinute] = lesson.time.split(':').map(Number);
                              const startTimeMinutes = startHour * 60 + startMinute;
                              const minutesUntil = startTimeMinutes - currentTimeMinutes;
                              return minutesUntil > 0 && minutesUntil <= 30;
                            });
                            
                            if (hasUpcomingSoon) {
                              status = 'about-to-start';
                            }
                          }
                        }
                        
                        const statusConfig = {
                          'in-use': {
                            bg: 'bg-blue-50',
                            border: 'border-blue-200',
                            text: 'text-[#007AFF]',
                            label: 'In Use'
                          },
                          'about-to-start': {
                            bg: 'bg-orange-50',
                            border: 'border-orange-200',
                            text: 'text-orange-600',
                            label: 'Starting Soon'
                          },
                          'available': {
                            bg: 'bg-green-50',
                            border: 'border-green-200',
                            text: 'text-green-600',
                            label: 'Available'
                          }
                        };
                        
                        const config = statusConfig[status];
                        
                        return (
                          <div
                            key={room}
                            className={`flex flex-col items-center justify-center p-3 rounded-xl ${config.bg} border ${config.border}`}
                          >
                            <div className="text-sm font-semibold text-gray-900">
                              {room}
                            </div>
                            <div className={`text-[10px] font-medium mt-1.5 ${config.text}`}>
                              {config.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Timeline Grid */}
                    <div className="relative">
                      {/* Current time indicator - red line */}
                      {selectedDate === 11 && (() => {
                        const currentTimeTop = getCurrentTimePosition();
                        const now = new Date();
                        const currentHours = now.getHours();
                        const currentMinutes = now.getMinutes();
                        // Only show if between 9 AM and 9 PM
                        if (currentHours >= 9 && currentHours <= 21) {
                          // Convert to 12-hour format
                          const hour12 = currentHours > 12 ? currentHours - 12 : currentHours;
                          const ampm = currentHours >= 12 ? 'PM' : 'AM';
                          return (
                            <div 
                              className="absolute left-0 right-0 z-20 flex items-center" 
                              style={{ top: `${currentTimeTop}px` }}
                            >
                              <div className="w-20 flex items-center justify-end pr-2">
                                <div className="bg-red-500 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">
                                  {hour12}:{currentMinutes.toString().padStart(2, '0')} {ampm}
                                </div>
                              </div>
                              <div className="flex-1 h-[2px] bg-red-500 relative">
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full"></div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      })()}

                      {/* Hour markers and room columns */}
                      <div className="grid gap-3" style={{ gridTemplateColumns: `80px repeat(${visibleRooms.length}, minmax(140px, 1fr))` }}>
                        {/* Time column */}
                        <div className="space-y-[118px]">
                          {generateHourMarkers().map(hour => (
                            <div key={hour} className="text-xs font-semibold text-[#8E8E93] -mt-2 bg-gray-50 rounded-lg px-2 py-1 inline-block">
                              {hour}
                            </div>
                          ))}
                        </div>

                        {/* Room columns with lessons */}
                        {visibleRooms.map(room => {
                          const roomLessons = todayLessons.filter(l => l.room === room);
                          return (
                            <div key={room} className="relative min-h-[1440px]">
                              {/* Background grid lines */}
                              <div className="absolute inset-0 flex flex-col">
                                {generateHourMarkers().map((hour) => (
                                  <div 
                                    key={hour} 
                                    className="flex-1 border-t border-dashed border-gray-200/60"
                                    style={{ height: '120px' }}
                                  />
                                ))}
                              </div>

                              {/* Lessons */}
                              {roomLessons.map(lesson => {
                                const { top, height } = getTimelinePosition(lesson.time, lesson.duration);
                                const colors = getLessonColor(lesson.instrument);
                                
                                return (
                                  <div
                                    key={lesson.id}
                                    onClick={() => {
                                      setSelectedLesson(lesson);
                                      setLessonDetailsOpen(true);
                                    }}
                                    className={`absolute left-0 right-0 mx-1 ${colors.bg} rounded-xl p-3 cursor-pointer border-2 border-transparent hover:border-gray-300 transition-all z-10 ${
                                      lesson.status === 'cancelled' ? 'opacity-50' : ''
                                    }`}
                                    style={{
                                      top: `${top}px`,
                                      height: `${Math.max(height, 60)}px`,
                                    }}
                                  >
                                    <div className={`font-semibold text-xs ${colors.text} mb-1 flex items-center justify-between`}>
                                      <span>{lesson.time}</span>
                                      <span className="opacity-60">{lesson.instrument}</span>
                                    </div>
                                    <div className={`font-bold text-sm ${colors.text} leading-tight`}>
                                      {lesson.student}
                                    </div>
                                    <div className={`text-xs ${colors.text} opacity-75 mt-1 leading-tight`}>
                                      {lesson.teacher}
                                    </div>
                                    {lesson.status === 'cancelled' && (
                                      <div className="absolute top-1 right-1">
                                        <Badge className="bg-red-500 text-white text-[9px] px-1.5 py-0.5">
                                          Cancelled
                                        </Badge>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Week View with Timeline */}
      {viewMode === 'week' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#8E8E93]" />
                <span className="text-sm font-medium text-gray-900">Filter by:</span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    setWeekFilterType('all');
                    setSelectedTeacher('');
                    setSelectedRoom('');
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    weekFilterType === 'all'
                      ? 'bg-[#007AFF] text-white shadow-sm'
                      : 'bg-[#F5F5F7] text-[#8E8E93] hover:bg-gray-200'
                  }`}
                >
                  All
                </button>

                {/* Teacher Filter */}
                {weekFilterType === 'teacher' && selectedTeacher ? (
                  <div className="flex items-center gap-2 px-4 py-2 bg-[#007AFF] text-white rounded-xl shadow-sm">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{selectedTeacher}</span>
                    <button
                      onClick={() => {
                        setWeekFilterType('all');
                        setSelectedTeacher('');
                      }}
                      className="ml-1 hover:bg-white/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <Popover open={teacherPopoverOpen} onOpenChange={setTeacherPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={teacherPopoverOpen}
                        className="justify-between rounded-xl bg-[#F5F5F7] border-transparent hover:bg-gray-200 text-[#8E8E93] hover:text-gray-900"
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Teacher
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0 rounded-xl border-gray-200" align="start">
                      <Command>
                        <CommandInput placeholder="Search teacher..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No teacher found.</CommandEmpty>
                          <CommandGroup>
                            {teachers.map((teacher) => (
                              <CommandItem
                                key={teacher}
                                value={teacher}
                                onSelect={() => {
                                  setWeekFilterType('teacher');
                                  setSelectedTeacher(teacher);
                                  setSelectedRoom('');
                                  setTeacherPopoverOpen(false);
                                }}
                                className="cursor-pointer"
                              >
                                <Check
                                  className={`mr-2 h-4 w-4 ${
                                    selectedTeacher === teacher ? "opacity-100 text-[#007AFF]" : "opacity-0"
                                  }`}
                                />
                                {teacher}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                )}

                {/* Room Filter */}
                {weekFilterType === 'room' && selectedRoom ? (
                  <div className="flex items-center gap-2 px-4 py-2 bg-[#007AFF] text-white rounded-xl shadow-sm">
                    <DoorOpen className="w-4 h-4" />
                    <span className="text-sm font-medium">{selectedRoom}</span>
                    <button
                      onClick={() => {
                        setWeekFilterType('all');
                        setSelectedRoom('');
                      }}
                      className="ml-1 hover:bg-white/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <Popover open={roomPopoverOpen} onOpenChange={setRoomPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={roomPopoverOpen}
                        className="justify-between rounded-xl bg-[#F5F5F7] border-transparent hover:bg-gray-200 text-[#8E8E93] hover:text-gray-900"
                      >
                        <DoorOpen className="w-4 h-4 mr-2" />
                        Room
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0 rounded-xl border-gray-200" align="start">
                      <Command>
                        <CommandInput placeholder="Search room..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No room found.</CommandEmpty>
                          <CommandGroup>
                            {rooms.map((room) => (
                              <CommandItem
                                key={room}
                                value={room}
                                onSelect={() => {
                                  setWeekFilterType('room');
                                  setSelectedRoom(room);
                                  setSelectedTeacher('');
                                  setRoomPopoverOpen(false);
                                }}
                                className="cursor-pointer"
                              >
                                <Check
                                  className={`mr-2 h-4 w-4 ${
                                    selectedRoom === room ? "opacity-100 text-[#007AFF]" : "opacity-0"
                                  }`}
                                />
                                {room}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                )}
              </div>

              {weekFilterType !== 'all' && (
                <Badge variant="outline" className="ml-auto bg-blue-50 text-[#007AFF] border-blue-200">
                  {filteredWeekLessons.length} lesson{filteredWeekLessons.length !== 1 ? 's' : ''}
                </Badge>
              )}
            </div>
          </div>

          {/* Timeline View */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-[#8E8E93]">
                  Scroll horizontally to view all days
                </p>
              </div>
              <div className="overflow-x-auto -mx-6 px-6">
                <div style={{ minWidth: '1200px' }}>
                  {/* Header */}
                  <div className="grid grid-cols-8 gap-2 mb-4 pb-3 border-b border-gray-200">
                    <div className="text-xs font-semibold text-[#8E8E93]">Time</div>
                    {weekDays.map(day => {
                      const dayLessons = filteredWeekLessons.filter(l => l.day === day.short);
                      return (
                        <button
                          key={day.short}
                          onClick={() => {
                            setSelectedDate(day.date);
                            setViewMode('day');
                          }}
                          className="text-center cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-all"
                        >
                          <div className={`text-sm font-semibold ${
                            day.date === selectedDate ? 'text-[#007AFF]' : 'text-gray-900'
                          }`}>
                            {day.short}
                          </div>
                          <div className={`text-xs ${
                            day.date === selectedDate ? 'text-[#007AFF]' : 'text-[#8E8E93]'
                          }`}>
                            Mar {day.date}
                          </div>
                          {dayLessons.length > 0 && (
                            <div className="text-[10px] text-[#8E8E93] mt-1">
                              {dayLessons.length} lesson{dayLessons.length !== 1 ? 's' : ''}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Timeline Grid */}
                  <div className="relative">
                    {/* Hour markers */}
                    <div className="grid grid-cols-8 gap-2">
                      {/* Time column */}
                      <div className="space-y-[118px]">
                        {generateHourMarkers().map(hour => (
                          <div key={hour} className="text-xs font-semibold text-[#8E8E93] -mt-2">
                            {hour}
                          </div>
                        ))}
                      </div>

                      {/* Day columns with lessons */}
                      {weekDays.map(day => {
                        const dayLessons = filteredWeekLessons.filter(l => l.day === day.short);
                        return (
                          <div key={day.short} className="relative min-h-[1440px]">
                            {/* Background grid lines */}
                            <div className="absolute inset-0 flex flex-col">
                              {generateHourMarkers().map((hour) => (
                                <div 
                                  key={hour} 
                                  className="flex-1 border-t border-gray-200/50"
                                  style={{ height: '120px' }}
                                />
                              ))}
                            </div>

                            {/* Lessons */}
                            {dayLessons.map(lesson => {
                              const { top, height } = getTimelinePosition(lesson.time, lesson.duration);
                              const colors = getLessonColor(lesson.instrument);
                              
                              return (
                                <div
                                  key={lesson.id}
                                  onClick={() => {
                                    setSelectedLesson(lesson);
                                    setLessonDetailsOpen(true);
                                  }}
                                  className={`absolute left-0 right-0 mx-0.5 ${colors.bg} rounded-lg p-2 cursor-pointer hover:shadow-md transition-all z-10 overflow-hidden ${
                                    lesson.status === 'cancelled' ? 'opacity-50' : ''
                                  }`}
                                  style={{
                                    top: `${top}px`,
                                    height: `${Math.max(height, 40)}px`,
                                  }}
                                >
                                  <div className={`font-medium text-xs truncate ${colors.text}`}>
                                    {lesson.time}
                                  </div>
                                  <div className={`font-semibold text-xs truncate ${colors.text} mt-0.5`}>
                                    {lesson.student}
                                  </div>
                                  {lesson.teacher && (
                                    <div className={`text-[10px] truncate ${colors.text} opacity-70 mt-0.5`}>
                                      {lesson.teacher}
                                    </div>
                                  )}
                                  <div className={`flex items-center gap-1 text-[10px] ${colors.text} opacity-60 mt-1`}>
                                    <MapPin className="w-2.5 h-2.5" />
                                    <span className="truncate">{lesson.room}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Instrument Legend */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs font-semibold text-[#8E8E93]">Color Coding:</span>
          {Object.entries(instrumentColors).map(([instrument, colors]) => (
            <div key={instrument} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${colors.badge}`}></div>
              <span className="text-xs text-gray-700">{instrument}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Dialog */}
      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Schedule New Lesson</DialogTitle>
            <DialogDescription className="sr-only">
              Create a new lesson or custom activity
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            {/* Type selector */}
            <div className="inline-flex bg-gray-100 rounded-xl p-1 w-full">
              <button
                onClick={() => setLessonType('lesson')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  lessonType === 'lesson' 
                    ? 'bg-white text-[#007AFF] shadow-sm' 
                    : 'text-[#8E8E93]'
                }`}
              >
                Lesson
              </button>
              <button
                onClick={() => setLessonType('rental')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  lessonType === 'rental' 
                    ? 'bg-white text-[#007AFF] shadow-sm' 
                    : 'text-[#8E8E93]'
                }`}
              >
                Rental
              </button>
              <button
                onClick={() => setLessonType('custom')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  lessonType === 'custom' 
                    ? 'bg-white text-[#007AFF] shadow-sm' 
                    : 'text-[#8E8E93]'
                }`}
              >
                Custom
              </button>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium text-gray-700">Date</Label>
                <select
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: Number(e.target.value) })}
                  className="w-full mt-1.5 px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] focus:border-transparent"
                >
                  {weekDays.map(day => (
                    <option key={day.date} value={day.date}>
                      {day.full} {day.date}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Time</Label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                />
              </div>
            </div>

            {/* Duration and Room */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium text-gray-700">Duration (min)</Label>
                <Input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                  className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Room</Label>
                <select
                  value={formData.room}
                  onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  className="w-full mt-1.5 px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] focus:border-transparent"
                >
                  {rooms.map(room => (
                    <option key={room} value={room}>{room}</option>
                  ))}
                </select>
              </div>
            </div>

            {lessonType === 'lesson' ? (
              <>
                {/* Student */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Student</Label>
                  <Input
                    value={formData.student}
                    onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                    placeholder="Enter student name"
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                  />
                </div>

                {/* Teacher */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Teacher</Label>
                  <Input
                    value={formData.teacher}
                    onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                    placeholder="Enter teacher name"
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                  />
                </div>

                {/* Instrument */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Instrument</Label>
                  <select
                    value={formData.instrument}
                    onChange={(e) => setFormData({ ...formData, instrument: e.target.value })}
                    className="w-full mt-1.5 px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] focus:border-transparent"
                  >
                    {instruments.map(instrument => (
                      <option key={instrument} value={instrument}>{instrument}</option>
                    ))}
                  </select>
                </div>
              </>
            ) : lessonType === 'rental' ? (
              <>
                {/* Renter Name */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Renter Name</Label>
                  <Input
                    value={formData.student}
                    onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                    placeholder="Enter renter name or organization"
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                  />
                </div>

                {/* Contact Person */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Contact Person</Label>
                  <Input
                    value={formData.teacher}
                    onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                    placeholder="Enter contact name"
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                  />
                </div>

                {/* Purpose */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Purpose</Label>
                  <Input
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="e.g., Private Practice, Rehearsal"
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Activity Name */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Activity Name</Label>
                  <Input
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="e.g., Spring Concert, Staff Meeting"
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF]"
                  />
                </div>

                {/* Notes */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Notes (Optional)</Label>
                  <Textarea
                    value={formData.teacher}
                    onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                    placeholder="Add any additional notes..."
                    className="mt-1.5 border-gray-200 rounded-xl focus:border-[#007AFF] focus:ring-[#007AFF] resize-none"
                    rows={3}
                  />
                </div>
              </>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setScheduleDialogOpen(false)}
                className="flex-1 rounded-xl border-gray-200"
              >
                Cancel
              </Button>
              <Button
                onClick={handleScheduleLesson}
                className="flex-1 bg-[#007AFF] hover:bg-[#0051D5] rounded-xl"
              >
                Schedule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Lesson Details Dialog */}
      <Dialog open={lessonDetailsOpen} onOpenChange={setLessonDetailsOpen}>
        <DialogContent className="sm:max-w-[450px] bg-white rounded-3xl">
          {selectedLesson && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle className="text-xl font-semibold">
                      {selectedLesson.student}
                    </DialogTitle>
                    <p className="text-sm text-[#8E8E93] mt-1">
                      {weekDays.find(d => d.date === selectedLesson.date)?.full}, March {selectedLesson.date}
                    </p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    getLessonColor(selectedLesson.instrument).badge
                  }`}></div>
                </div>
                <DialogDescription className="sr-only">
                  View lesson details and information
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 mt-4">
                {/* Time */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Clock className="w-5 h-5 text-[#8E8E93]" />
                  <div>
                    <p className="text-xs text-[#8E8E93]">Time</p>
                    <p className="font-medium text-sm text-gray-900">{selectedLesson.time} - {selectedLesson.endTime}</p>
                  </div>
                </div>

                {/* Instrument */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Music className="w-5 h-5 text-[#8E8E93]" />
                  <div>
                    <p className="text-xs text-[#8E8E93]">Instrument</p>
                    <p className="font-medium text-sm text-gray-900">{selectedLesson.instrument}</p>
                  </div>
                </div>

                {/* Teacher */}
                {selectedLesson.teacher && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Users className="w-5 h-5 text-[#8E8E93]" />
                    <div>
                      <p className="text-xs text-[#8E8E93]">Teacher</p>
                      <p className="font-medium text-sm text-gray-900">{selectedLesson.teacher}</p>
                    </div>
                  </div>
                )}

                {/* Room */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-[#8E8E93]" />
                  <div>
                    <p className="text-xs text-[#8E8E93]">Room</p>
                    <p className="font-medium text-sm text-gray-900">{selectedLesson.room}</p>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="text-xs text-[#8E8E93]">Status</p>
                    <Badge className={`mt-1 ${
                      selectedLesson.status === 'upcoming' ? 'bg-blue-500' :
                      selectedLesson.status === 'past' ? 'bg-gray-500' :
                      'bg-red-500'
                    } text-white`}>
                      {selectedLesson.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setLessonDetailsOpen(false)}
                  className="flex-1 rounded-xl border-gray-200"
                >
                  Close
                </Button>
                <Button
                  className="flex-1 bg-[#007AFF] hover:bg-[#0051D5] rounded-xl"
                  onClick={() => {
                    // Edit functionality would go here
                    setLessonDetailsOpen(false);
                  }}
                >
                  Edit
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
