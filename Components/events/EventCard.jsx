import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils/index.js";
import { Calendar, MapPin, Users, Star, Clock, Heart, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

export default function EventCard({ event }) {
  // 格式化日期
  const formatDate = (date) => {
    try {
      return format(new Date(date), "MM月dd日 HH:mm", { locale: zhCN });
    } catch {
      return "时间待定";
    }
  };

  // 获取座位状态颜色和文本
  const getSeatStatus = () => {
    const ratio = event.available_seats / event.total_seats;
    if (ratio > 0.7) return { color: "text-green-400", bg: "bg-green-500/20", text: "充足" };
    if (ratio > 0.3) return { color: "text-yellow-400", bg: "bg-yellow-500/20", text: "紧张" };
    if (ratio > 0) return { color: "text-red-400", bg: "bg-red-500/20", text: "火爆" };
    return { color: "text-gray-400", bg: "bg-gray-500/20", text: "售罄" };
  };

  const seatStatus = getSeatStatus();

  // 获取活动类型颜色
  const getTypeColor = (type) => {
    const colors = {
      concert: "from-red-500 to-pink-500",
      theater: "from-blue-500 to-cyan-500", 
      festival: "from-green-500 to-teal-500",
      default: "from-purple-500 to-pink-500"
    };
    return colors[type] || colors.default;
  };

  return (
    <Link to={createPageUrl(`EventDetail?id=${event.id}`)}>
      <div className="group">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
          {/* 活动封面图片区域 */}
          <div className="relative h-48 overflow-hidden">
            {/* 背景图或渐变 */}
            <div className={`absolute inset-0 bg-gradient-to-br ${getTypeColor(event.category || 'default')}`}>
              {event.image_url ? (
                <img 
                  src={event.image_url} 
                  alt={event.title}
                  className="w-full h-full object-cover mix-blend-overlay"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-6xl font-bold text-white/50">
                    {event.title.charAt(0)}
                  </div>
                </div>
              )}
            </div>
            
            {/* 顶部标签 */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
              {/* 座位状态标签 */}
              <div className={`${seatStatus.bg} backdrop-blur-xl rounded-full px-3 py-1 flex items-center`}>
                <div className={`w-2 h-2 rounded-full ${seatStatus.color.replace('text-', 'bg-')} mr-2`}></div>
                <span className={`text-xs font-medium ${seatStatus.color}`}>
                  {seatStatus.text}
                </span>
              </div>
              
              {/* 收藏按钮 */}
              <button className="w-8 h-8 bg-black/20 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-black/30 transition-colors">
                <Heart className="w-4 h-4 text-white/80" />
              </button>
            </div>

            {/* 售罄遮罩 */}
            {event.status === "sold_out" && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
                  已售罄
                </div>
              </div>
            )}

            {/* 底部渐变遮罩 */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* 价格标签 */}
            <div className="absolute bottom-4 left-4">
              <div className="flex items-end">
                <span className="text-2xl font-bold text-white">¥{event.price}</span>
                <span className="text-white/60 text-sm ml-1 mb-1">起</span>
              </div>
            </div>

            {/* 评分 */}
            <div className="absolute bottom-4 right-4 flex items-center bg-black/30 backdrop-blur-xl rounded-full px-3 py-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
              <span className="text-white text-sm font-medium">4.8</span>
            </div>
          </div>

          {/* 活动信息区域 */}
          <div className="p-5">
            {/* 标题 */}
            <h3 className="font-bold text-white text-lg mb-3 line-clamp-2 group-hover:text-pink-300 transition-colors">
              {event.title}
            </h3>
            
            {/* 详细信息 */}
            <div className="space-y-3">
              {/* 时间 */}
              <div className="flex items-center text-white/70">
                <div className="w-8 h-8 bg-pink-500/20 rounded-xl flex items-center justify-center mr-3">
                  <Calendar className="w-4 h-4 text-pink-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white/90">{formatDate(event.date)}</div>
                  <div className="text-xs text-white/60">演出时间</div>
                </div>
              </div>
              
              {/* 地点 */}
              <div className="flex items-center text-white/70">
                <div className="w-8 h-8 bg-blue-500/20 rounded-xl flex items-center justify-center mr-3">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white/90 truncate">{event.venue}</div>
                  <div className="text-xs text-white/60">演出场馆</div>
                </div>
              </div>
              
              {/* 座位信息 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-500/20 rounded-xl flex items-center justify-center mr-3">
                    <Users className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white/90">
                      剩余 {event.available_seats}/{event.total_seats}
                    </div>
                    <div className="text-xs text-white/60">可购座位</div>
                  </div>
                </div>
                
                {/* 查看详情箭头 */}
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:from-pink-600 group-hover:to-purple-700 transition-all">
                  <ChevronRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}