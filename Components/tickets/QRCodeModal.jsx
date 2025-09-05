import React, { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/Components/ui/dialog.jsx";
import { X, Ticket, Calendar, MapPin, WifiOff, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

export default function QRCodeModal({ ticket, event, onClose, isOffline = false }) {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  // 生成二维�?
  useEffect(() => {
    const generateQRCode = () => {
      try {
        // 创建动态二维码内容（包含时间戳以实现动态效果）
        const qrData = {
          ticketId: ticket.id,
          eventId: ticket.event_id,
          seat: ticket.seat_number,
          userId: ticket.user_id,
          timestamp: isOffline ? Math.floor(Date.now() / 30000) : Math.floor(Date.now() / 30000), // �?0秒更新一�?
          qrCode: ticket.qr_code,
          offline_mode: isOffline
        };
        
        // 简单的二维码模拟（实际应用中应使用真实的二维码库）
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');
        
        // 绘制简单的方块图案作为二维�?
        ctx.fillStyle = '#000000';
        const data = JSON.stringify(qrData);
        const hash = data.split('').reduce((a, b) => {
          a = ((a << 5) - a) + b.charCodeAt(0);
          return a & a;
        }, 0);
        
        // 基于数据绘制伪随机图�?
        for (let i = 0; i < 15; i++) {
          for (let j = 0; j < 15; j++) {
            if ((hash + i * 15 + j) % 3 === 0) {
              ctx.fillRect(i * 20, j * 20, 20, 20);
            }
          }
        }
        
        // 如果是离线模式，在二维码上添加离线标�?
        if (isOffline) {
          ctx.fillStyle = '#ff6b35';
          ctx.fillRect(0, 0, 60, 20);
          ctx.fillStyle = '#ffffff';
          ctx.font = '12px Arial';
          ctx.fillText('离线', 20, 15);
        }
        
        setQrCodeUrl(canvas.toDataURL());
      } catch (error) {
        console.error("生成二维码失�?", error);
      }
    };

    generateQRCode();
    
    // �?0秒更新二维码（离线模式下也更新以保持动态效果）
    const interval = setInterval(() => {
      generateQRCode();
      setCurrentTime(new Date());
    }, 30000);
    
    return () => clearInterval(interval);
  }, [ticket, isOffline]);

  // 更新当前时间显示
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timeInterval);
  }, []);

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-white max-w-sm mx-auto p-0 overflow-hidden">
        {/* 头部 */}
        <div className={`${isOffline ? 'bg-gradient-to-r from-orange-600 to-red-600' : 'primary-gradient'} p-6 text-white relative`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
              {isOffline ? (
                <WifiOff className="w-8 h-8" />
              ) : (
                <Ticket className="w-8 h-8" />
              )}
            </div>
            <h2 className="text-xl font-bold mb-2">{event?.title || '活动信息'}</h2>
            <p className="text-white/90">
              {isOffline ? '离线入场凭证' : '入场凭证'}
            </p>
          </div>
        </div>

        {/* 离线模式警告 */}
        {isOffline && (
          <div className="mx-6 mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <div className="text-sm">
                <div className="font-medium text-orange-800">离线模式</div>
                <div className="text-orange-600">
                  此二维码为缓存版本，建议网络恢复后重新验�?
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 二维码区�?*/}
        <div className="p-6 text-center">
          <div className="bg-white p-4 rounded-2xl shadow-lg inline-block mb-4 relative">
            {qrCodeUrl ? (
              <>
                <img src={qrCodeUrl} alt="入场二维码" className="w-64 h-64" />
                {isOffline && (
                  <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                    离线
                  </div>
                )}
              </>
            ) : (
              <div className="w-64 h-64 flex items-center justify-center bg-gray-100 rounded">
                <div className="text-gray-400">生成二维码..</div>
              </div>
            )}
          </div>
          
          <div className="text-sm text-gray-600 mb-4">
            {isOffline 
              ? '请向工作人员说明当前为离线模式，并出示此二维码'
              : '请向工作人员出示此二维码进行验票'
            }
          </div>

          {/* 票券信息 */}
          {event && (
            <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2">
              <div className="flex items-center text-gray-700 text-sm">
                <Ticket className="w-4 h-4 mr-2" />
                <span>座位: {ticket.seat_number}</span>
              </div>
              <div className="flex items-center text-gray-700 text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{format(new Date(event.date), "yyyy年MM月dd�?HH:mm", { locale: zhCN })}</span>
              </div>
              <div className="flex items-center text-gray-700 text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{event.venue}</span>
              </div>
            </div>
          )}

          {/* 动态时间显�?*/}
          <div className="text-center mt-4 text-xs text-gray-500">
            当前时间: {format(currentTime, "HH:mm:ss")}
          </div>
          <div className="text-center text-xs text-gray-400">
            {isOffline 
              ? '离线模式 - 二维码每30秒更新'
              : '二维码每30秒自动更新'
            }
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}