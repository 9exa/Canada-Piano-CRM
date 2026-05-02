import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { 
  Music, 
  Users, 
  DollarSign, 
  Calendar,
  Mail,
  Phone,
  Plus
} from "lucide-react";

const teachers = [
  { 
    id: '1', 
    name: 'Sarah Chen', 
    instruments: ['Piano', 'Violin'], 
    students: 28, 
    revenue: '$12,480', 
    availability: 'Mon-Fri 2pm-8pm',
    email: 'sarah.chen@harmonia.com',
    phone: '(555) 111-2222',
    status: 'active',
    experience: '12 years',
    rating: 4.9
  },
  { 
    id: '2', 
    name: 'James Park', 
    instruments: ['Guitar', 'Bass'], 
    students: 22, 
    revenue: '$9,680', 
    availability: 'Tue-Sat 1pm-7pm',
    email: 'james.park@harmonia.com',
    phone: '(555) 222-3333',
    status: 'active',
    experience: '8 years',
    rating: 4.8
  },
  { 
    id: '3', 
    name: 'Mike Johnson', 
    instruments: ['Drums', 'Percussion'], 
    students: 18, 
    revenue: '$7,920', 
    availability: 'Mon-Thu 3pm-9pm',
    email: 'mike.johnson@harmonia.com',
    phone: '(555) 333-4444',
    status: 'active',
    experience: '15 years',
    rating: 4.9
  },
  { 
    id: '4', 
    name: 'Emily White', 
    instruments: ['Flute', 'Clarinet'], 
    students: 16, 
    revenue: '$7,040', 
    availability: 'Wed-Sat 2pm-6pm',
    email: 'emily.white@harmonia.com',
    phone: '(555) 444-5555',
    status: 'active',
    experience: '10 years',
    rating: 4.7
  },
  { 
    id: '5', 
    name: 'David Kim', 
    instruments: ['Saxophone', 'Trumpet'], 
    students: 14, 
    revenue: '$6,160', 
    availability: 'Mon-Wed 4pm-8pm',
    email: 'david.kim@harmonia.com',
    phone: '(555) 555-6666',
    status: 'part-time',
    experience: '6 years',
    rating: 4.6
  },
  { 
    id: '6', 
    name: 'Lisa Martinez', 
    instruments: ['Cello', 'Double Bass'], 
    students: 12, 
    revenue: '$5,280', 
    availability: 'Thu-Sat 1pm-5pm',
    email: 'lisa.martinez@harmonia.com',
    phone: '(555) 666-7777',
    status: 'active',
    experience: '9 years',
    rating: 4.8
  },
];

export function Teachers() {
  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Teachers</h1>
          <p className="text-sm text-gray-500 mt-1">Manage teaching staff and performance</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Teacher
        </Button>
      </div>

      {/* Teacher cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher) => (
          <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {teacher.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{teacher.name}</CardTitle>
                    <p className="text-xs text-gray-500">{teacher.experience} experience</p>
                  </div>
                </div>
                <Badge variant={teacher.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                  {teacher.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Instruments */}
              <div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                  <Music className="w-3 h-3" />
                  <span>Instruments</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {teacher.instruments.map((instrument, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {instrument}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Users className="w-4 h-4" />
                    <span className="text-lg font-semibold">{teacher.students}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Students</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 text-green-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-lg font-semibold">{teacher.revenue}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Revenue</p>
                </div>
              </div>

              {/* Availability */}
              <div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                  <Calendar className="w-3 h-3" />
                  <span>Availability</span>
                </div>
                <p className="text-sm">{teacher.availability}</p>
              </div>

              {/* Contact */}
              <div className="space-y-2 pt-3 border-t">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Mail className="w-3 h-3" />
                  <span className="truncate">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Phone className="w-3 h-3" />
                  <span>{teacher.phone}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm font-medium">{teacher.rating}</span>
                  <span className="text-xs text-gray-500">rating</span>
                </div>
                <Button variant="outline" size="sm">View Profile</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}