import React, { useState, useEffect } from "react";
import { Ticket, Event, User } from "@/Entities/all.js";
import { 
  QrCode, Calendar, MapPin, Clock, Ticket as TicketIcon, 
  Filter, Search, Star, ChevronRight, Download, Share2,
  CheckCircle, AlertCircle, Timer, Sparkles
} from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import TicketCard from "@/Components/tickets/TicketCard.jsx";
import QRCodeModal from "@/Components/tickets/QRCodeModal.jsx";

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [events, setEvents] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [selectedQRCode, setSelectedQRCode] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // 状态筛选选项
  const statusFilters = [
    { id: "all", name: "全部", icon: TicketIcon, count: 0 },
    { id: "upcoming", name: "即将开始", icon: Timer, count: 0 },
    { id: "used", name: "已使用", icon: CheckCircle, count: 0 },
    { id: "expired", name: "已过期", icon: AlertCircle, count: 0 }
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const userData = await User.me();
        setUser(userData);

        if (userData) {
          const [ticketsData, eventsData] = await Promise.all([
            Ticket.filter({ user_id: userData.id }),
            Event.list()
          ]);

          setTickets(ticketsData);
          setEvents(eventsData);
          setFilteredTickets(ticketsData);
        }
      } catch (error) {
        console.error("加载票券数据失败:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 筛选和搜索
  useEffect(() => {
    let filtered = tickets;

    // 按状态筛选
    if (filterStatus !== "all") {
      const now = new Date();
      filtered = filtered.filter(ticket => {
        const event = events.find(e => e.id === ticket.event_id);
        if (!event) return false;
        
        const eventDate = new Date(event.date);
        const isUpcoming = eventDate > now;
        const isExpired = eventDate < now && !ticket.used;
        
        switch (filterStatus) {
          case "upcoming": return isUpcoming && !ticket.used;
          case "used": return ticket.used;
          case "expired": return isExpired;
          default: return true;
        }
      });
    }

    // 按搜索词筛选
    if (searchQuery) {
      filtered = filtered.filter(ticket => {
        const event = events.find(e => e.id === ticket.event_id);
        return event && (
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.venue.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });
    }

    setFilteredTickets(filtered);
  }, [tickets, events, searchQuery, filterStatus]);

  // 计算状态统计
  const getStatusCounts = () => {
    const now = new Date();
    return {
      all: tickets.length,
      upcoming: tickets.filter(ticket => {
        const event = events.find(e => e.id === ticket.event_id);
        return event && new Date(event.date) > now && !ticket.used;
      }).length,
      used: tickets.filter(ticket => ticket.used).length,
      expired: tickets.filter(ticket => {
        const event = events.find(e => e.id === ticket.event_id);
        return event && new Date(event.date) < now && !ticket.used;
      }).length
    };
  };

  const statusCounts = getStatusCounts();

  const handleShowQRCode = (ticket) => {
    setSelectedQRCode(ticket);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/70">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* 顶部头部区域 */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-500"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative p-6 pt-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">我的票券</h1>
              <p className="text-white/80">
                共 {tickets.length} 张票券
              </p>
            </div>
            <div className="w-16 h-16 bg-white/15 backdrop-blur-xl rounded-2xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </div>
          </div>

          {/* 搜索栏 */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索活动名称或场馆..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-white/15 backdrop-blur-xl border-white/20 text-white placeholder-white/60 rounded-2xl focus:bg-white/20 transition-all"
            />
          </div>

          {/* 状态统计卡片 */}
          <div className="grid grid-cols-4 gap-3">
            {statusFilters.map((filter) => {
              const IconComponent = filter.icon;
              const isActive = filterStatus === filter.id;
              const count = statusCounts[filter.id];
              
              return (
                <button
                  key={filter.id}
                  onClick={() => setFilterStatus(filter.id)}
                  className={`p-4 rounded-2xl backdrop-blur-xl transition-all ${
                    isActive
                      ? 'bg-white/25 border border-white/30 scale-105'
                      : 'bg-white/10 border border-white/10 hover:bg-white/15'
                  }`}
                >
                  <IconComponent className={`w-6 h-6 mx-auto mb-2 ${
                    isActive ? 'text-white' : 'text-white/70'
                  }`} />
                  <div className={`text-xs font-medium mb-1 ${
                    isActive ? 'text-white' : 'text-white/70'
                  }`}>
                    {filter.name}
                  </div>
                  <div className={`text-lg font-bold ${
                    isActive ? 'text-white' : 'text-white/60'
                  }`}>
                    {count}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 票券列表 */}
      <div className="px-6 -mt-4 relative z-10">
        {filteredTickets.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <TicketIcon className="w-10 h-10 text-white/40" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {searchQuery || filterStatus !== "all" ? "暂无匹配票券" : "暂无票券"}
            </h3>
            <p className="text-white/60 mb-8">
              {searchQuery || filterStatus !== "all" 
                ? "试试其他搜索条件或筛选选项" 
                : "购买您感兴趣的活动票券"}
            </p>
            {(!searchQuery && filterStatus === "all") && (
              <Button 
                onClick={() => window.location.href = '/Home'}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-2xl font-semibold"
              >
                去购票
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">
                {filterStatus === "all" ? "全部票券" : 
                 statusFilters.find(f => f.id === filterStatus)?.name}
              </h2>
              <span className="text-sm text-white/60">
                {filteredTickets.length} 张
              </span>
            </div>

            {filteredTickets.map((ticket) => {
              const event = events.find(e => e.id === ticket.event_id);
              if (!event) return null;

              const now = new Date();
              const eventDate = new Date(event.date);
              const isUpcoming = eventDate > now;
              const isExpired = eventDate < now && !ticket.used;
              
              return (
                <div key={ticket.id} className="group">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-300">
                    {/* 票券状态标签 */}
                    <div className="flex items-center justify-between p-4 pb-0">
                      <div className={`flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        ticket.used ? 'bg-green-500/20 text-green-400' :
                        isExpired ? 'bg-red-500/20 text-red-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {ticket.used ? (
                          <>
                            <CheckCircle className="w-3 h-3 mr-1" />
                            已使用
                          </>
                        ) : isExpired ? (
                          <>
                            <AlertCircle className="w-3 h-3 mr-1" />
                            已过期
                          </>
                        ) : (
                          <>
                            <Timer className="w-3 h-3 mr-1" />
                            有效
                          </>
                        )}
                      </div>
                      <div className="text-white/40 text-xs">
                        #{ticket.id.slice(-6).toUpperCase()}
                      </div>
                    </div>

                    <div className="p-4">
                      {/* 活动信息 */}
                      <div className="flex items-start mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                          <div className="text-white font-bold text-lg">
                            {event.title.charAt(0)}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-white text-lg mb-1 truncate">
                            {event.title}
                          </h3>
                          <div className="flex items-center text-white/60 text-sm mb-1">
                            <Calendar className="w-4 h-4 mr-1" />
                            {format(eventDate, "MM月dd日 HH:mm", { locale: zhCN })}
                          </div>
                          <div className="flex items-center text-white/60 text-sm">
                            <MapPin className="w-4 h-4 mr-1" />
                            {event.venue}
                          </div>
                        </div>
                      </div>

                      {/* 座位和价格信息 */}
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-white font-medium mb-1">
                            座位: {ticket.seat_number}
                          </div>
                          <div className="text-2xl font-bold text-pink-300">
                            ¥{ticket.purchase_price}
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                          <span className="text-white text-sm">4.8</span>
                        </div>
                      </div>

                      {/* 操作按钮 */}
                      <div className="flex space-x-3">
                        <Button
                          onClick={() => handleShowQRCode(ticket)}
                          disabled={ticket.used || isExpired}
                          className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <QrCode className="w-4 h-4 mr-2" />
                          {ticket.used ? '已使用' : isExpired ? '已过期' : '查看二维码'}
                        </Button>
                        <button className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white/15 transition-colors">
                          <Share2 className="w-5 h-5 text-white/70" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 二维码弹窗 */}
      {selectedQRCode && (
        <QRCodeModal
          ticket={selectedQRCode}
          onClose={() => setSelectedQRCode(null)}
        />
      )}
    </div>
  );
}