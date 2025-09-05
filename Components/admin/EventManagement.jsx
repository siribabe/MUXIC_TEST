import React, { useState, useEffect } from "react";
import { Event } from "@/Entities/Event.js";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import { Textarea } from "@/Components/ui/textarea.jsx";
import { Label } from "@/Components/ui/label.jsx";
import { Plus, Edit, Trash2, Calendar, MapPin } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import EventForm from "./EventForm";

export default function EventManagement() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const eventsData = await Event.list('-date');
      setEvents(eventsData);
    } catch (error) {
      console.error("加载活动失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setShowForm(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleDeleteEvent = async (eventId) => {
    if (!confirm("确定要删除这个活动吗？")) return;
    
    try {
      await Event.delete(eventId);
      loadEvents();
    } catch (error) {
      console.error("删除活动失败:", error);
    }
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    loadEvents();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'on_sale': return 'text-green-300 bg-green-500/20';
      case 'upcoming': return 'text-blue-300 bg-blue-500/20';
      case 'sold_out': return 'text-red-300 bg-red-500/20';
      case 'cancelled': return 'text-gray-300 bg-gray-500/20';
      default: return 'text-white/70 bg-white/10';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'on_sale': return '售票中';
      case 'upcoming': return '即将开始';
      case 'sold_out': return '已售罄';  
      case 'cancelled': return '已取消';
      default: return status;
    }
  };

  if (loading) {
    return <div className="text-white text-center p-4">加载�?..</div>;
  }

  if (showForm) {
    return (
      <EventForm
        event={editingEvent}
        onSubmit={handleFormSubmit}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* 创建活动按钮 */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">活动列表</h3>
        <Button 
          onClick={handleCreateEvent}
          className="primary-gradient text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          创建活动
        </Button>
      </div>

      {/* 活动列表 */}
      {events.length === 0 ? (
        <div className="text-center p-8 text-white/70">
          <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>暂无活动，点击创建活动开始</p>
        </div>
      ) : (
        <div className="space-y-3">
          {events.map((event) => (
            <div key={event.id} className="bg-white/10 rounded-xl p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-white font-semibold text-lg">
                      {event.title}
                    </h4>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                      {getStatusText(event.status)}
                    </div>
                  </div>
                  <div className="space-y-1 text-sm text-white/80">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {format(new Date(event.date), "yyyy年MM月dd�?HH:mm", { locale: zhCN })}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {event.venue}
                    </div>
                    <div>
                      票价: ¥{event.price} | 剩余座位: {event.available_seats}/{event.total_seats}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditEvent(event)}
                    className="text-white border-white/30 hover:bg-white/10"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteEvent(event.id)}
                    className="text-red-300 border-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}