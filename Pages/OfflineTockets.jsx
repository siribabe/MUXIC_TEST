import React, { useState, useEffect } from "react";
import { ArrowLeft, WifiOff, RefreshCw, Calendar, MapPin } from "lucide-react";
import { Button } from "@/Components/ui/button.jsx";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils/index.js";
import OfflineDataManager from "@/Components/offline/OfflineDataManager.jsx";
import { useNetwork } from "@/Components/offline/NetworkManager.jsx";
import TicketCard from "@/Components/tickets/TicketCard.jsx";
import QRCodeModal from "@/Components/tickets/QRCodeModal.jsx";

export default function OfflineTickets() {
  const navigate = useNavigate();
  const { isOnline } = useNetwork();
  const [tickets, setTickets] = useState([]);
  const [events, setEvents] = useState({});
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadOfflineData = () => {
      try {
        // 获取离线用户信息
        const offlineUser = sessionStorage.getItem('offline_user');
        if (!offlineUser) {
          navigate(createPageUrl("OfflineLogin"));
          return;
        }

        setUser(JSON.parse(offlineUser));
        
        // 获取缓存的票券和活动数据
        const cachedTickets = OfflineDataManager.getCachedTickets();
        const cachedEvents = OfflineDataManager.getCachedEvents();
        
        setTickets(cachedTickets);
        setEvents(cachedEvents);
      } catch (error) {
        console.error("加载离线数据失败:", error);
        navigate(createPageUrl("OfflineLogin"));
      }
    };

    loadOfflineData();
  }, [navigate]);

  const showQRCode = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleSyncData = () => {
    if (isOnline) {
      // 如果网络已恢复，跳转到在线模式
      sessionStorage.removeItem('offline_user');
      navigate(createPageUrl("MyTickets"));
    }
  };

  const handleExitOffline = () => {
    sessionStorage.removeItem('offline_user');
    navigate(createPageUrl("Home"));
  };

  return (
    <div className="min-h-screen pb-24">
      {/* 离线模式头部 */}
      <div className="sticky top-0 z-10 glass-effect border-b border-white/20">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <div className="flex items-center gap-2">
            <WifiOff className="w-5 h-5 text-red-300" />
            <span className="text-white font-medium">离线模式</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSyncData}
            className="text-white hover:bg-white/20"
            disabled={!isOnline}
          >
            <RefreshCw className={`w-5 h-5 ${isOnline ? 'text-green-300' : 'text-gray-500'}`} />
          </Button>
        </div>
      </div>

      <div className="p-4">
        {/* 离线状态提示 */}
        <div className="mb-6 glass-effect rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-white font-semibold">
                欢迎回来，{user?.full_name || '用户'}
              </h2>
              <p className="text-white/70 text-sm">
                当前为离线模式，显示缓存的票券信息
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-white/60">
                {isOnline ? '网络已恢复' : '离线状态'}
              </div>
              <div className={`text-xs ${isOnline ? 'text-green-300' : 'text-red-300'}`}>
                {isOnline ? '可同步最新数据' : '无网络连接'}
              </div>
            </div>
          </div>

          {isOnline && (
            <div className="mt-4 pt-4 border-t border-white/20">
              <Button
                onClick={handleSyncData}
                className="w-full secondary-gradient text-white"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                同步最新数据
              </Button>
            </div>
          )}
        </div>

        {/* 票券统计 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass-effect rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-white mb-1">{tickets.length}</div>
            <div className="text-white/70 text-sm">缓存票券</div>
          </div>
          <div className="glass-effect rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {tickets.filter(t => t.status === 'active').length}
            </div>
            <div className="text-white/70 text-sm">可用票券</div>
          </div>
        </div>

        {/* 票券列表 */}
        {tickets.length === 0 ? (
          <div className="glass-effect rounded-2xl p-8 text-center">
            <WifiOff className="w-16 h-16 mx-auto mb-4 text-white/50" />
            <h3 className="text-xl font-semibold text-white mb-2">暂无缓存票券</h3>
            <p className="text-white/70 mb-4">
              请在网络连接时查看票券信息以缓存到本地
            </p>
            <Button
              onClick={handleExitOffline}
              variant="outline"
              className="text-white border-white/30 hover:bg-white/10"
            >
              返回主页
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="relative">
                {/* 离线标识 */}
                <div className="absolute -top-2 -right-2 z-10">
                  <div className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                    离线
                  </div>
                </div>
                
                <TicketCard
                  ticket={ticket}
                  event={events[ticket.event_id]}
                  onShowQR={() => showQRCode(ticket)}
                />
              </div>
            ))}
          </div>
        )}

        {/* 底部操作 */}
        <div className="mt-8 space-y-3">
          <Button
            onClick={handleExitOffline}
            variant="outline"
            className="w-full text-white border-white/30 hover:bg-white/10"
          >
            退出离线模式
          </Button>
          
          <div className="text-center">
            <p className="text-white/60 text-xs">
              离线模式数据可能不是最新，建议网络恢复后及时同步
            </p>
          </div>
        </div>
      </div>

      {/* 二维码弹窗 */}
      {selectedTicket && (
        <div className="relative">
          {/* 离线二维码覆盖层 */}
          <div className="absolute inset-0 z-50">
            <QRCodeModal
              ticket={selectedTicket}
              event={events[selectedTicket.event_id]}
              onClose={() => setSelectedTicket(null)}
              isOffline={true}
            />
          </div>
        </div>
      )}
    </div>
  );
}