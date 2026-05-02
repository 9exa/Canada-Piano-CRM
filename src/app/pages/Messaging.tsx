import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { ScrollArea } from "../components/ui/scroll-area";
import { 
  Mail, 
  MessageSquare, 
  Send,
  Search,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Zap
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const conversations = [
  { 
    id: '1', 
    name: 'Jennifer Wilson', 
    student: 'Emma Wilson', 
    lastMessage: 'Thank you for the progress update!', 
    timestamp: '2 min ago', 
    unread: 0,
    channel: 'email',
    status: 'online'
  },
  { 
    id: '2', 
    name: 'Maria Martinez', 
    student: 'Lucas Martinez', 
    lastMessage: 'Can we reschedule next week\'s lesson?', 
    timestamp: '15 min ago', 
    unread: 2,
    channel: 'sms',
    status: 'offline'
  },
  { 
    id: '3', 
    name: 'Sarah Brown', 
    student: 'Olivia Brown', 
    lastMessage: 'Olivia enjoyed the recital!', 
    timestamp: '1 hour ago', 
    unread: 0,
    channel: 'whatsapp',
    status: 'online'
  },
  { 
    id: '4', 
    name: 'Robert Anderson', 
    student: 'Noah Anderson', 
    lastMessage: 'Payment confirmation received', 
    timestamp: '3 hours ago', 
    unread: 0,
    channel: 'email',
    status: 'offline'
  },
  { 
    id: '5', 
    name: 'Lisa Davis', 
    student: 'Sophia Davis', 
    lastMessage: 'What should we practice this week?', 
    timestamp: '5 hours ago', 
    unread: 1,
    channel: 'sms',
    status: 'online'
  },
];

const messages = [
  { 
    id: '1', 
    sender: 'Jennifer Wilson', 
    text: 'Hi! How is Emma doing in her piano lessons?', 
    timestamp: '10:32 AM',
    sent: false
  },
  { 
    id: '2', 
    sender: 'You', 
    text: 'Hello Jennifer! Emma is making excellent progress. She\'s working on a new piece and showing great improvement in her technique.', 
    timestamp: '10:35 AM',
    sent: true
  },
  { 
    id: '3', 
    sender: 'Jennifer Wilson', 
    text: 'That\'s wonderful to hear! She really loves her lessons with Sarah.', 
    timestamp: '10:36 AM',
    sent: false
  },
  { 
    id: '4', 
    sender: 'You', 
    text: 'Sarah is very pleased with her dedication. We\'re planning to have Emma perform at the spring recital if you\'re interested!', 
    timestamp: '10:38 AM',
    sent: true
  },
  { 
    id: '5', 
    sender: 'Jennifer Wilson', 
    text: 'Thank you for the progress update!', 
    timestamp: '10:40 AM',
    sent: false
  },
];

const channelIcons = {
  email: Mail,
  sms: MessageSquare,
  whatsapp: MessageSquare,
  wechat: MessageSquare,
};

export function Messaging() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [messageText, setMessageText] = useState('');

  return (
    <div className="p-6 h-[calc(100vh-88px)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Messaging</h1>
          <p className="text-sm text-gray-500 mt-1">Communicate with parents and students</p>
        </div>
        <Button className="bg-violet-600 hover:bg-violet-700">
          <Send className="w-4 h-4 mr-2" />
          New Message
        </Button>
      </div>

      <Card className="h-[calc(100%-100px)]">
        <div className="grid grid-cols-3 h-full">
          {/* Conversations list */}
          <div className="border-r">
            <CardHeader className="border-b">
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input 
                    type="search" 
                    placeholder="Search conversations..." 
                    className="pl-9"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Channels</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <ScrollArea className="h-[calc(100%-140px)]">
              <div className="p-2 space-y-1">
                {conversations.map((conv) => {
                  const ChannelIcon = channelIcons[conv.channel as keyof typeof channelIcons];
                  return (
                    <div
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv)}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedConversation.id === conv.id 
                          ? 'bg-violet-50 border border-violet-200' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative">
                          <Avatar>
                            <AvatarFallback className="bg-violet-100 text-violet-700 text-xs">
                              {conv.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          {conv.status === 'online' && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm truncate">{conv.name}</p>
                            {conv.unread > 0 && (
                              <Badge className="bg-violet-600 h-5 min-w-5 flex items-center justify-center p-0 text-xs">
                                {conv.unread}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 truncate mt-0.5">Student: {conv.student}</p>
                          <p className="text-xs text-gray-600 truncate mt-1">{conv.lastMessage}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1">
                              <ChannelIcon className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-400 capitalize">{conv.channel}</span>
                            </div>
                            <span className="text-xs text-gray-400">{conv.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>

          {/* Message thread */}
          <div className="col-span-2 flex flex-col">
            {/* Thread header */}
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-violet-100 text-violet-700">
                      {selectedConversation.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedConversation.name}</h3>
                    <p className="text-xs text-gray-500">Student: {selectedConversation.student}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.sent
                          ? 'bg-violet-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-2 ${message.sent ? 'text-violet-200' : 'text-gray-500'}`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* AI Suggestions */}
            <div className="border-t border-b bg-violet-50 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-violet-600" />
                <span className="text-xs font-medium text-violet-900">AI Suggested Replies</span>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => setMessageText("Absolutely! Emma would love to perform at the recital.")}
                >
                  Confirm recital participation
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => setMessageText("I'll send you the practice materials right away.")}
                >
                  Send practice materials
                </Button>
              </div>
            </div>

            {/* Message input */}
            <CardContent className="p-4">
              <div className="flex items-end gap-2">
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Smile className="w-4 h-4" />
                </Button>
                <Textarea
                  placeholder="Type your message..."
                  className="min-h-[60px] resize-none"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                />
                <Button className="bg-violet-600 hover:bg-violet-700 flex-shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
}
