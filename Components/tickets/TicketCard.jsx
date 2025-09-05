import React from "react";
import { Calendar, MapPin, QrCode, Clock } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Button } from "@/Components/ui/button.jsx";

export default function TicketCard({ ticket, event, onShowQR }) {
  if (!event) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-300 bg-green-500/20';
      case 'used': return 'text-gray-300 bg-gray-500/20';
      case 'cancelled': return 'text-red-300 bg-red-500/20';
      default: return 'text-white/70 bg-white/10';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return '有效';
      case 'used': return '已使用';
      case 'cancelled': return '已取消';
      default: return '未知';
    }
  };

  const formatDate = (date) => {
    try {
      return format(new Date(date), "MM月dd日 HH:mm", { locale: zhCN });
    } catch {
      return "时间待定";
    }
  };

  return (
    <div className="glass-effect rounded-2xl overflow-hidden">
      {/* 票券头部 */}
      <div className="primary-gradient p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white font-bold text-lg">{event.title}</h3>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
            {getStatusText(ticket.status)}
          </div>
        </div>
        <div className="text-white/90 text-sm">
          座位: {ticket.seat_number}
        </div>
      </div>

      {/* 票券详情 */}
      <div className="p-4 space-y-3">
        <div className="flex items-center text-white/80 text-sm">
          <Calendar className="w-4 h-4 mr-3 text-pink-300" />
          <span>{formatDate(event.date)}</span>
        </div>
        
        <div className="flex items-center text-white/80 text-sm">
          <MapPin className="w-4 h-4 mr-3 text-pink-300" />
          <span>{event.venue}</span>
        </div>
        
        <div className="flex items-center text-white/80 text-sm">
          <Clock className="w-4 h-4 mr-3 text-pink-300" />
          <span>购买时间: {formatDate(ticket.purchase_date)}</span>
        </div>

        <div className="pt-4 border-t border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white/70 text-sm">支付金额</div>
              <div className="text-2xl font-bold text-white">¥{ticket.purchase_price}</div>
            </div>
            
            <Button 
              onClick={onShowQR}
              disabled={ticket.status !== 'active'}
              className="primary-gradient text-white px-6 py-2 rounded-xl font-medium disabled:opacity-50"
            >
              <QrCode className="w-4 h-4 mr-2" />
              {ticket.status === 'active' ? '显示二维码' : '不可用'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}