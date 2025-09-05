import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/Components/ui/dialog.jsx";
import { Button } from "@/Components/ui/button.jsx";
import { Ticket, CreditCard, MapPin, Calendar } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

export default function PurchaseModal({ event, selectedSeat, onConfirm, onCancel }) {
  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="bg-purple-900/95 backdrop-blur-xl border-white/20 text-white max-w-sm mx-auto">
        {/* 头部 */}
        <div className="flex-shrink-0 p-6 pb-4 border-b border-white/10">
          <DialogTitle className="text-center text-xl font-bold primary-gradient bg-clip-text text-transparent">
            确认购买
          </DialogTitle>
        </div>
        
        {/* 滚动内容区域 */}
        <div className="flex-1 px-6 py-4 space-y-4 overflow-y-auto">
          {/* 活动信息 - 简化版 */}
          <div className="glass-effect rounded-xl p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 secondary-gradient rounded-lg flex items-center justify-center">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{event.title}</h3>
                <p className="text-white/70 text-xs">座位: {selectedSeat}</p>
              </div>
            </div>
            
            <div className="mt-3 space-y-1 text-xs">
              <div className="flex items-center text-white/80">
                <Calendar className="w-3 h-3 mr-2" />
                {format(new Date(event.date), "MM月dd日 HH:mm", { locale: zhCN })}
              </div>
              <div className="flex items-center text-white/80">
                <MapPin className="w-3 h-3 mr-2" />
                {event.venue}
              </div>
            </div>
          </div>

          {/* 价格信息 - 简化版 */}
          <div className="glass-effect rounded-xl p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/80 text-sm">票价</span>
              <span className="text-white font-medium">¥{event.price}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/80 text-sm">服务费</span>
              <span className="text-white font-medium">¥0</span>
            </div>
            <div className="border-t border-white/20 pt-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold">总计</span>
                <span className="text-xl font-bold primary-gradient bg-clip-text text-transparent">
                  ¥{event.price}
                </span>
              </div>
            </div>
          </div>

          {/* 支付方式 - 简化版 */}
          <div className="glass-effect rounded-xl p-3">
            <h4 className="font-semibold mb-2 flex items-center text-sm">
              <CreditCard className="w-3 h-3 mr-2" />
              支付方式
            </h4>
            <div className="flex items-center justify-between p-2 bg-white/10 rounded-lg">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center mr-2">
                  <span className="text-white text-xs font-bold">微</span>
                </div>
                <span className="text-xs">微信支付</span>
              </div>
              <div className="w-3 h-3 rounded-full border-2 border-green-400 bg-green-400"></div>
            </div>
          </div>
        </div>

        {/* 固定底部按钮 */}
        <div className="flex-shrink-0 p-6 pt-4 border-t border-white/10">
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={onCancel}
              className="flex-1 border-white/30 text-white hover:bg-white/10"
            >
              取消
            </Button>
            <Button 
              onClick={onConfirm}
              className="flex-1 primary-gradient text-white font-semibold"
            >
              确认支付
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}