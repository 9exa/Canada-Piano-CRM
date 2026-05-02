import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  Plus,
  Music,
  Clock,
  X,
  Edit2,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

type Room = {
  id: string;
  name: string;
  equipment: string;
  costPerMinute: number;
  status: 'available' | 'in-use';
  currentLesson?: {
    student: string;
    teacher: string;
    instrument: string;
    startTime: string;
    endTime: string;
  };
  nextLesson?: {
    student: string;
    teacher: string;
    instrument: string;
    startTime: string;
    endTime: string;
  };
};

const initialRooms: Room[] = [
  { 
    id: '1', 
    name: 'Room 1', 
    equipment: 'Grand Piano, Music Stand',
    costPerMinute: 10,
    status: 'in-use',
    currentLesson: {
      student: 'Olivia Brown',
      teacher: 'Sarah Chen',
      instrument: 'Piano',
      startTime: '11:00 AM',
      endTime: '11:45 AM'
    },
    nextLesson: {
      student: 'Emma Wilson',
      teacher: 'Sarah Chen',
      instrument: 'Piano',
      startTime: '02:00 PM',
      endTime: '02:45 PM'
    }
  },
  { 
    id: '2', 
    name: 'Room 2', 
    equipment: 'Electric Guitar, Amplifier, Music Stand',
    costPerMinute: 15,
    status: 'available',
    nextLesson: {
      student: 'Sophia Davis',
      teacher: 'Emily White',
      instrument: 'Guitar',
      startTime: '03:00 PM',
      endTime: '03:45 PM'
    }
  },
  { 
    id: '3', 
    name: 'Room 3', 
    equipment: 'Drum Kit, Electronic Drums',
    costPerMinute: 20,
    status: 'available',
    nextLesson: {
      student: 'Noah Anderson',
      teacher: 'Mike Johnson',
      instrument: 'Drums',
      startTime: '02:00 PM',
      endTime: '02:45 PM'
    }
  },
  { 
    id: '4', 
    name: 'Room 4', 
    equipment: 'Violin, Music Stand, Chair',
    costPerMinute: 10,
    status: 'available'
  },
  { 
    id: '5', 
    name: 'Room 5', 
    equipment: 'Upright Piano, Music Stand',
    costPerMinute: 10,
    status: 'available'
  },
  { 
    id: '6', 
    name: 'Room 6', 
    equipment: 'Acoustic Guitar, Music Stand',
    costPerMinute: 15,
    status: 'available'
  },
  { 
    id: '7', 
    name: 'Room 7', 
    equipment: 'Cello, Music Stand, Chair',
    costPerMinute: 10,
    status: 'available'
  },
  { 
    id: '8', 
    name: 'Room 8', 
    equipment: 'Flute, Music Stand',
    costPerMinute: 10,
    status: 'available'
  },
  { 
    id: '9', 
    name: 'Room 9', 
    equipment: 'Saxophone, Music Stand',
    costPerMinute: 10,
    status: 'available'
  },
  { 
    id: '10', 
    name: 'Room 10', 
    equipment: 'Bass Guitar, Amplifier',
    costPerMinute: 15,
    status: 'available'
  },
  { 
    id: '11', 
    name: 'Room 11', 
    equipment: 'Keyboard, Headphones',
    costPerMinute: 10,
    status: 'available'
  },
  { 
    id: '12', 
    name: 'Room 12', 
    equipment: 'Multi-purpose: Piano, Guitar',
    costPerMinute: 10,
    status: 'available'
  },
];

export function Rooms() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [newRoom, setNewRoom] = useState({ name: '', equipment: '', costPerMinute: 0 });

  const inUseCount = rooms.filter(r => r.status === 'in-use').length;
  const availableCount = rooms.filter(r => r.status === 'available').length;

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
    setIsDetailOpen(true);
  };

  const handleEditRoom = (room: Room) => {
    setEditingRoom({ ...room });
    setIsEditOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingRoom) {
      setRooms(rooms.map(r => r.id === editingRoom.id ? editingRoom : r));
      if (selectedRoom?.id === editingRoom.id) {
        setSelectedRoom(editingRoom);
      }
      setIsEditOpen(false);
      setEditingRoom(null);
    }
  };

  const handleCreateRoom = () => {
    const newId = (Math.max(...rooms.map(r => parseInt(r.id))) + 1).toString();
    const room: Room = {
      id: newId,
      name: newRoom.name,
      equipment: newRoom.equipment,
      costPerMinute: newRoom.costPerMinute,
      status: 'available'
    };
    setRooms([...rooms, room]);
    setIsCreateOpen(false);
    setNewRoom({ name: '', equipment: '', costPerMinute: 0 });
  };

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Rooms</h1>
          <p className="text-sm text-gray-500 mt-1">Manage music rooms and their availability</p>
        </div>
        <Button 
          className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
          onClick={() => setIsCreateOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          New Room
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="text-xs text-gray-500 mb-1">Total Rooms</div>
            <div className="text-xl md:text-2xl font-semibold text-gray-900">{rooms.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="text-xs text-gray-500 mb-1">In Use</div>
            <div className="text-xl md:text-2xl font-semibold text-blue-600">{inUseCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="text-xs text-gray-500 mb-1">Available</div>
            <div className="text-xl md:text-2xl font-semibold text-green-600">{availableCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="text-xs text-gray-500 mb-1">Utilization</div>
            <div className="text-xl md:text-2xl font-semibold text-gray-900">
              {Math.round((inUseCount / rooms.length) * 100)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        {rooms.map((room) => (
          <Card 
            key={room.id} 
            className={`cursor-pointer transition-all border-0 ${
              room.status === 'in-use' ? 'bg-blue-50' : 'bg-green-50'
            }`}
            onClick={() => handleRoomClick(room)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{room.name}</h3>
                  <Badge 
                    className={`mt-1.5 ${
                      room.status === 'in-use' 
                        ? 'bg-blue-100 text-blue-700 border-0' 
                        : 'bg-green-100 text-green-700 border-0'
                    }`}
                  >
                    {room.status === 'in-use' ? 'In Use' : 'Available'}
                  </Badge>
                </div>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  room.status === 'in-use' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {room.status === 'in-use' ? (
                    <Clock className="w-5 h-5 text-blue-600" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Music className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-gray-600">{room.equipment}</p>
                </div>

                {room.currentLesson && (
                  <div className="pt-2 border-t border-gray-200/50">
                    <p className="text-xs font-medium text-gray-900">Now: {room.currentLesson.student}</p>
                    <p className="text-xs text-gray-500">{room.currentLesson.startTime} - {room.currentLesson.endTime}</p>
                  </div>
                )}

                {room.nextLesson && !room.currentLesson && (
                  <div className="pt-2 border-t border-gray-200/50">
                    <p className="text-xs font-medium text-gray-900">Next: {room.nextLesson.student}</p>
                    <p className="text-xs text-gray-500">{room.nextLesson.startTime}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Room Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-md bg-white/95 backdrop-blur-xl border-gray-200/50 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">{selectedRoom?.name}</DialogTitle>
            <DialogDescription className="text-sm text-gray-500">
              Room details and schedule
            </DialogDescription>
          </DialogHeader>

          {selectedRoom && (
            <div className="space-y-4 mt-2">
              {/* Status */}
              <div>
                <Label className="text-xs text-gray-500">Status</Label>
                <Badge 
                  className={`mt-1 ${
                    selectedRoom.status === 'in-use' 
                      ? 'bg-blue-100 text-blue-700 border-0' 
                      : 'bg-green-100 text-green-700 border-0'
                  }`}
                >
                  {selectedRoom.status === 'in-use' ? 'In Use' : 'Available'}
                </Badge>
              </div>

              {/* Equipment */}
              <div>
                <Label className="text-xs text-gray-500">Equipment</Label>
                <p className="text-sm text-gray-900 mt-1">{selectedRoom.equipment}</p>
              </div>

              {/* Current Lesson */}
              {selectedRoom.currentLesson && (
                <div className="p-4 bg-blue-50 rounded-2xl border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <Label className="text-sm font-semibold text-blue-900">Current Lesson</Label>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-900">{selectedRoom.currentLesson.student}</p>
                    <p className="text-xs text-gray-600">Teacher: {selectedRoom.currentLesson.teacher}</p>
                    <p className="text-xs text-gray-600">Instrument: {selectedRoom.currentLesson.instrument}</p>
                    <p className="text-xs text-gray-600">
                      {selectedRoom.currentLesson.startTime} - {selectedRoom.currentLesson.endTime}
                    </p>
                  </div>
                </div>
              )}

              {/* Next Lesson */}
              {selectedRoom.nextLesson && (
                <div className="p-4 bg-amber-50 rounded-2xl border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <ChevronRight className="w-4 h-4 text-amber-600" />
                    <Label className="text-sm font-semibold text-amber-900">Next Lesson</Label>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-900">{selectedRoom.nextLesson.student}</p>
                    <p className="text-xs text-gray-600">Teacher: {selectedRoom.nextLesson.teacher}</p>
                    <p className="text-xs text-gray-600">Instrument: {selectedRoom.nextLesson.instrument}</p>
                    <p className="text-xs text-gray-600">
                      {selectedRoom.nextLesson.startTime} - {selectedRoom.nextLesson.endTime}
                    </p>
                  </div>
                </div>
              )}

              {/* Edit Button */}
              <Button 
                className="w-full bg-gray-900 hover:bg-gray-800"
                onClick={() => {
                  setIsDetailOpen(false);
                  handleEditRoom(selectedRoom);
                }}
              >
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Room Details
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Room Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-md bg-white/95 backdrop-blur-xl border-gray-200/50 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Edit Room</DialogTitle>
            <DialogDescription className="text-sm text-gray-500">
              Update room name and equipment details
            </DialogDescription>
          </DialogHeader>

          {editingRoom && (
            <div className="space-y-4 mt-2">
              <div>
                <Label htmlFor="edit-name" className="text-sm font-medium">Room Name</Label>
                <Input
                  id="edit-name"
                  value={editingRoom.name}
                  onChange={(e) => setEditingRoom({ ...editingRoom, name: e.target.value })}
                  className="mt-1.5 rounded-xl"
                  placeholder="e.g., Room 1"
                />
              </div>

              <div>
                <Label htmlFor="edit-equipment" className="text-sm font-medium">Equipment</Label>
                <Textarea
                  id="edit-equipment"
                  value={editingRoom.equipment}
                  onChange={(e) => setEditingRoom({ ...editingRoom, equipment: e.target.value })}
                  className="mt-1.5 rounded-xl"
                  placeholder="e.g., Grand Piano, Music Stand, Chair"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="edit-cost" className="text-sm font-medium">Cost per Minute</Label>
                <Input
                  id="edit-cost"
                  type="number"
                  value={editingRoom.costPerMinute.toString()}
                  onChange={(e) => setEditingRoom({ ...editingRoom, costPerMinute: parseFloat(e.target.value) })}
                  className="mt-1.5 rounded-xl"
                  placeholder="e.g., 10"
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1 rounded-xl"
                  onClick={() => {
                    setIsEditOpen(false);
                    setEditingRoom(null);
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl"
                  onClick={handleSaveEdit}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Room Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-md bg-white/95 backdrop-blur-xl border-gray-200/50 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Create New Room</DialogTitle>
            <DialogDescription className="text-sm text-gray-500">
              Add a new music room to your facility
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <div>
              <Label htmlFor="new-name" className="text-sm font-medium">Room Name</Label>
              <Input
                id="new-name"
                value={newRoom.name}
                onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                className="mt-1.5 rounded-xl"
                placeholder="e.g., Room 13"
              />
            </div>

            <div>
              <Label htmlFor="new-equipment" className="text-sm font-medium">Equipment</Label>
              <Textarea
                id="new-equipment"
                value={newRoom.equipment}
                onChange={(e) => setNewRoom({ ...newRoom, equipment: e.target.value })}
                className="mt-1.5 rounded-xl"
                placeholder="e.g., Grand Piano, Music Stand, Chair"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="new-cost" className="text-sm font-medium">Cost per Minute</Label>
              <Input
                id="new-cost"
                type="number"
                value={newRoom.costPerMinute.toString()}
                onChange={(e) => setNewRoom({ ...newRoom, costPerMinute: parseFloat(e.target.value) })}
                className="mt-1.5 rounded-xl"
                placeholder="e.g., 10"
              />
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1 rounded-xl"
                onClick={() => {
                  setIsCreateOpen(false);
                  setNewRoom({ name: '', equipment: '', costPerMinute: 0 });
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl"
                onClick={handleCreateRoom}
                disabled={!newRoom.name || !newRoom.equipment || newRoom.costPerMinute <= 0}
              >
                Create Room
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}