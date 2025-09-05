import React, { useState, useEffect } from "react";
import { Event, Ticket, User } from "@/Entities/all.js";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils/index.js";
import { 
  ArrowLeft, Calendar, MapPin, Users, Clock, Star, Share2, 
  Heart, Ticket as TicketIcon, Info, ChevronDown, Play, Timer
} from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Button } from "@/Components/ui/button.jsx";
import SeatSelector from "@/Components/events/SeatSelector.jsx";
import PurchaseModal from "@/Components/events/PurchaseModal.jsx";

export default function EventDetail() {
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [occupiedSeats, setOccupiedSeats] = useState([]);
  const [user, setUser] = useState(null);
  const [isLiked, setIsLiked] = useState(false);

  // 获取URL参数中的活动ID
  const urlParams = new URLSearchParams(window.location.search);
  const eventId = urlParams.get('id');

  useEffect(() => {
    const loadEventData = async () => {
      try {
        const [eventData, ticketsData, userData] = await Promise.all([
          Event.list().then(events => events.find(e => e.id === eventId)),
          Ticket.filter({ event_id: eventId }),
          User.me().catch(() => null)
        ]);
        
        setEvent(eventData);
        setUser(userData);
        setOccupiedSeats(ticketsData.map(ticket => ticket.seat_number));
      } catch (error) {
        console.error("加载活动数据失败:", error);
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      loadEventData();
    }
  }, [eventId]);

  const handleSeatSelect = (seat) => {
    setSelectedSeat(seat);
  };

  const handlePurchase = () => {
    if (!user) {
      window.location.href = createPageUrl("Auth");
      return;
    }
    setShowPurchaseModal(true);
  };

  const completePurchase = async () => {
    if (!selectedSeat || !user) return;

    try {
      const qrCode = `muxic-ticket-${Date.now()}-${selectedSeat}-${eventId}`;
      
      await Ticket.create({
        event_id: eventId,
        user_id: user.id,
        seat_number: selectedSeat,
        purchase_price: event.price,
        qr_code: qrCode,
        purchase_date: new Date().toISOString()
      });

      await Event.update(eventId, {
        available_seats: event.available_seats - 1
      });

      setShowPurchaseModal(false);
      navigate(createPageUrl("MyTickets"));
    } catch (error) {
      console.error("购票失败:", error);
    }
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

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Info className="w-10 h-10 text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">活动未找到</h2>
          <p className="text-white/60 mb-6">抱歉，无法找到您要查看的活动</p>
          <Button 
            onClick={() => navigate(createPageUrl("Home"))}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white"
          >
            返回首页
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32">
      {/* 顶部头图和导航 */}
      <div className="relative h-80 overflow-hidden">
        {/* 背景图 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-500">
          {event.image_url ? (
            <img 
              src={event.image_url} 
              alt={event.title}
              className="w-full h-full object-cover mix-blend-overlay"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-8xl font-bold text-white/30">
                {event.title.charAt(0)}
              </div>
            </div>
          )}
        </div>
        
        {/* 渐变遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        {/* 顶部导航 */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 pt-12 z-10">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-black/30 backdrop-blur-xl rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          
          <div className="flex space-x-3">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className="w-10 h-10 bg-black/30 backdrop-blur-xl rounded-full flex items-center justify-center"
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'text-red-400 fill-current' : 'text-white'}`} />
            </button>
            <button className="w-10 h-10 bg-black/30 backdrop-blur-xl rounded-full flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* 底部活动基本信息 */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center mb-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
            <span className="text-white font-medium mr-2">4.8</span>
            <span className="text-white/60 text-sm">(1.2k 评价)</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{event.title}</h1>
          <div className="flex items-center justify-between">
            <div className="text-3xl font-bold text-pink-300">¥{event.price}</div>
            <div className="bg-white/20 backdrop-blur-xl rounded-full px-4 py-2">
              <span className="text-white text-sm font-medium">
                剩余 {event.available_seats} 张
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="p-6 space-y-6">
        {/* 活动信息卡片 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <Info className="w-6 h-6 mr-2 text-pink-400" />
            活动信息
          </h2>
          
          <div className="space-y-4">
            {/* 时间 */}
            <div className="flex items-start">
              <div className="w-12 h-12 bg-pink-500/20 rounded-2xl flex items-center justify-center mr-4 mt-1">
                <Calendar className="w-6 h-6 text-pink-400" />
              </div>
              <div className="flex-1">
                <div className="text-white font-medium mb-1">演出时间</div>
                <div className="text-white/70 text-sm">
                  {format(new Date(event.date), "yyyy年MM月dd日 EEEE", { locale: zhCN })}
                </div>
                <div className="text-white/70 text-sm">
                  {format(new Date(event.date), "HH:mm", { locale: zhCN })} 开始
                </div>
              </div>
            </div>

            {/* 地点 */}
            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mr-4 mt-1">
                <MapPin className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="text-white font-medium mb-1">演出场馆</div>
                <div className="text-white/70 text-sm">{event.venue}</div>
                <button className="text-blue-400 text-sm mt-1 underline">查看地图</button>
              </div>
            </div>

            {/* 座位 */}
            <div className="flex items-start">
              <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center mr-4 mt-1">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex-1">
                <div className="text-white font-medium mb-1">座位信息</div>
                <div className="text-white/70 text-sm">
                  总座位: {event.total_seats} | 剩余: {event.available_seats}
                </div>
                <div className="flex items-center mt-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-green-400 text-sm font-medium">
                    {event.available_seats > 100 ? '座位充足' : 
                     event.available_seats > 10 ? '座位紧张' : '即将售罄'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 活动介绍 */}
        {event.description && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
            <button 
              onClick={() => setShowDescription(!showDescription)}
              className="w-full flex items-center justify-between mb-4"
            >
              <h2 className="text-xl font-bold text-white flex items-center">
                <Play className="w-6 h-6 mr-2 text-purple-400" />
                活动介绍
              </h2>
              <ChevronDown className={`w-6 h-6 text-white/60 transition-transform ${
                showDescription ? 'rotate-180' : ''
              }`} />
            </button>
            
            {showDescription && (
              <div className="text-white/80 leading-relaxed">
                {event.description}
              </div>
            )}
          </div>
        )}

        {/* 选座区域 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <TicketIcon className="w-6 h-6 mr-2 text-orange-400" />
            选择座位
          </h2>
          <SeatSelector 
            event={event}
            occupiedSeats={occupiedSeats}
            selectedSeat={selectedSeat}
            onSeatSelect={handleSeatSelect}
          />
        </div>
      </div>

      {/* 底部购买栏 - 确保不被底部导航栏遮挡 */}
      <div className="fixed bottom-20 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 p-6 z-50 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-white/60 text-sm">已选座位</div>
            <div className="text-lg font-bold text-white">
              {selectedSeat || "请选择座位"}
            </div>
          </div>
          <div className="text-right">
            <div className="text-white/60 text-sm">总价</div>
            <div className="text-2xl font-bold text-pink-300">
              ¥{selectedSeat ? event.price : 0}
            </div>
          </div>
        </div>
        
        <Button 
          onClick={handlePurchase}
          disabled={!selectedSeat || event.status === 'sold_out'}
          className="w-full h-14 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-lg rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {event.status === 'sold_out' ? '已售罄' : selectedSeat ? '立即购买' : '请先选择座位'}
        </Button>
      </div>

      {/* 购买确认弹窗 */}
      {showPurchaseModal && (
        <PurchaseModal
          event={event}
          selectedSeat={selectedSeat}
          onConfirm={completePurchase}
          onCancel={() => setShowPurchaseModal(false)}
        />
      )}
    </div>
  );
}