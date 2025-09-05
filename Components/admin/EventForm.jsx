import React, { useState } from "react";
import { Event } from "@/Entities/Event.js";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import { Textarea } from "@/Components/ui/textarea.jsx";
import { Label } from "@/Components/ui/label.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select.jsx";
import { ArrowLeft, Save } from "lucide-react";

export default function EventForm({ event, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: event?.title || "",
    description: event?.description || "",
    venue: event?.venue || "",
    date: event?.date ? new Date(event.date).toISOString().slice(0, 16) : "",
    price: event?.price || "",
    image_url: event?.image_url || "",
    total_seats: event?.total_seats || 80,
    available_seats: event?.available_seats || event?.total_seats || 80,
    seat_layout: event?.seat_layout || {
      rows: 10,
      seats_per_row: 8,
      blocked_seats: []
    },
    status: event?.status || "on_sale"
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSeatLayoutChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      seat_layout: {
        ...prev.seat_layout,
        [field]: parseInt(value) || 0
      }
    }));
    
    // 自动更新总座位数
    if (field === 'rows' || field === 'seats_per_row') {
      const newTotalSeats = (formData.seat_layout.rows || 10) * (formData.seat_layout.seats_per_row || 8);
      setFormData(prev => ({
        ...prev,
        total_seats: newTotalSeats,
        available_seats: event ? prev.available_seats : newTotalSeats
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        total_seats: parseInt(formData.total_seats),
        available_seats: parseInt(formData.available_seats),
        date: new Date(formData.date).toISOString(),
        seat_layout: {
          rows: parseInt(formData.seat_layout.rows),
          seats_per_row: parseInt(formData.seat_layout.seats_per_row),
          blocked_seats: formData.seat_layout.blocked_seats || []
        }
      };
      
      if (event) {
        await Event.update(event.id, submitData);
      } else {
        await Event.create(submitData);
      }
      
      onSubmit();
    } catch (error) {
      console.error("保存活动失败:", error);
      alert("保存失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-12rem)] pb-20">
      {/* 固定头部 */}
      <div className="flex-shrink-0 flex items-center gap-4 p-4 border-b border-white/10">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCancel}
          className="text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h3 className="text-lg font-semibold text-white">
          {event ? "编辑活动" : "创建活动"}
        </h3>
      </div>

      {/* 滚动内容区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <form id="event-form" onSubmit={handleSubmit} className="space-y-6">
          {/* 基本信息 */}
          <div className="bg-white/10 rounded-xl p-4 space-y-4">
            <h4 className="font-semibold text-white">基本信息</h4>
            
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="title" className="text-white mb-2 block">活动标题</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="输入活动标题"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="venue" className="text-white mb-2 block">活动地点</Label>
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => handleInputChange("venue", e.target.value)}
                    placeholder="输入活动地点"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="date" className="text-white mb-2 block">活动时间</Label>
                  <Input
                    id="date"
                    type="datetime-local"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="bg-white/20 border-white/30 text-white"
                    required
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="price" className="text-white mb-2 block">票价 (¥)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  placeholder="0.00"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="description" className="text-white mb-2 block">活动描述</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="输入活动描述..."
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50 h-16"
                />
              </div>
              
              <div>
                <Label htmlFor="image_url" className="text-white mb-2 block">活动海报URL (可不填)</Label>
                <Input
                  id="image_url"
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => handleInputChange("image_url", e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                />
              </div>
            </div>
          </div>

          {/* 座位设置 */}
          <div className="bg-white/10 rounded-xl p-4 space-y-4">
            <h4 className="font-semibold text-white">座位设置</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="rows" className="text-white mb-2 block">行数</Label>
                <Input
                  id="rows"
                  type="number"
                  min="1"
                  max="20"
                  value={formData.seat_layout.rows}
                  onChange={(e) => handleSeatLayoutChange("rows", e.target.value)}
                  className="bg-white/20 border-white/30 text-white"
                />
              </div>
              
              <div>
                <Label htmlFor="seats_per_row" className="text-white mb-2 block">每行座位数</Label>
                <Input
                  id="seats_per_row"
                  type="number"
                  min="1"
                  max="20"
                  value={formData.seat_layout.seats_per_row}
                  onChange={(e) => handleSeatLayoutChange("seats_per_row", e.target.value)}
                  className="bg-white/20 border-white/30 text-white"
                />
              </div>
              
              <div>
                <Label htmlFor="total_seats" className="text-white mb-2 block">总座位数</Label>
                <Input
                  id="total_seats"
                  type="number"
                  value={formData.total_seats}
                  readOnly
                  className="bg-white/10 border-white/30 text-white/70"
                />
              </div>
              
              <div>
                <Label htmlFor="status" className="text-white mb-2 block">活动状态</Label>
                <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="请选择状态" />
                  </SelectTrigger>
                  <SelectContent className="bg-purple-900/95 backdrop-blur-md border-white/30 text-white">
                    <SelectItem value="upcoming" className="text-white hover:bg-white/10 data-[selected=true]:bg-pink-500/30 data-[selected=true]:text-white">即将开始</SelectItem>
                    <SelectItem value="on_sale" className="text-white hover:bg-white/10 data-[selected=true]:bg-pink-500/30 data-[selected=true]:text-white">正在售票</SelectItem>
                    <SelectItem value="sold_out" className="text-white hover:bg-white/10 data-[selected=true]:bg-pink-500/30 data-[selected=true]:text-white">已售罄</SelectItem>
                    <SelectItem value="cancelled" className="text-white hover:bg-white/10 data-[selected=true]:bg-pink-500/30 data-[selected=true]:text-white">已取消</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* 为按钮留出空间 */}
          <div className="h-16"></div>
        </form>
      </div>

      {/* 固定底部按钮 - 确保不被底部导航栏遮挡 */}
      <div className="flex-shrink-0 p-4 pb-24 border-t border-white/10 bg-gradient-to-t from-black/20 to-transparent backdrop-blur-sm">
        <div className="flex gap-3">
          <Button 
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1 text-white border-white/30 hover:bg-white/10"
          >
            取消
          </Button>
          <Button 
            type="submit"
            form="event-form"
            disabled={loading}
            className="flex-1 primary-gradient text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {loading ? "保存中..." : "保存活动"}
          </Button>
        </div>
      </div>
    </div>
  );
}