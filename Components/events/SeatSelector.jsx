import React from "react";

export default function SeatSelector({ event, occupiedSeats, selectedSeat, onSeatSelect }) {
  // 生成座位布局
  const generateSeats = () => {
    const { rows = 10, seats_per_row = 8 } = event.seat_layout || {};
    const seats = [];
    
    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      for (let seat = 1; seat <= seats_per_row; seat++) {
        const seatId = `${row}-${seat}`;
        rowSeats.push(seatId);
      }
      seats.push(rowSeats);
    }
    
    return seats;
  };

  const getSeatStatus = (seatId) => {
    if (occupiedSeats.includes(seatId)) return 'occupied';
    if (selectedSeat === seatId) return 'selected';
    return 'available';
  };

  const getSeatClassName = (status) => {
    const baseClass = "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-200";
    
    switch (status) {
      case 'occupied':
        return `${baseClass} bg-red-500/50 text-red-200 cursor-not-allowed`;
      case 'selected':
        return `${baseClass} primary-gradient text-white shadow-lg transform scale-110`;
      case 'available':
        return `${baseClass} bg-white/20 text-white hover:bg-white/30 cursor-pointer`;
      default:
        return baseClass;
    }
  };

  const handleSeatClick = (seatId) => {
    const status = getSeatStatus(seatId);
    if (status === 'occupied') return;
    
    onSeatSelect(selectedSeat === seatId ? null : seatId);
  };

  const seats = generateSeats();

  return (
    <div className="space-y-4">
      {/* 舞台区域 */}
      <div className="text-center mb-6">
        <div className="secondary-gradient rounded-2xl py-3 px-6 inline-block">
          <span className="text-white font-semibold">舞台</span>
        </div>
      </div>

      {/* 座位�?*/}
      <div className="overflow-x-auto">
        <div className="min-w-max mx-auto space-y-2">
          {seats.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center justify-center gap-1">
              {/* 行号 */}
              <div className="w-8 text-center text-white/60 text-sm font-medium mr-2">
                {rowIndex + 1}
              </div>
              
              {/* 左侧座位 */}
              <div className="flex gap-1">
                {row.slice(0, Math.floor(row.length / 2)).map((seatId) => {
                  const status = getSeatStatus(seatId);
                  return (
                    <button
                      key={seatId}
                      className={getSeatClassName(status)}
                      onClick={() => handleSeatClick(seatId)}
                      disabled={status === 'occupied'}
                    >
                      {seatId.split('-')[1]}
                    </button>
                  );
                })}
              </div>
              
              {/* 过道 */}
              <div className="w-4"></div>
              
              {/* 右侧座位 */}
              <div className="flex gap-1">
                {row.slice(Math.floor(row.length / 2)).map((seatId) => {
                  const status = getSeatStatus(seatId);
                  return (
                    <button
                      key={seatId}
                      className={getSeatClassName(status)}
                      onClick={() => handleSeatClick(seatId)}
                      disabled={status === 'occupied'}
                    >
                      {seatId.split('-')[1]}
                    </button>
                  );
                })}
              </div>
              
              {/* 行号 */}
              <div className="w-8 text-center text-white/60 text-sm font-medium ml-2">
                {rowIndex + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 座位状态说�?*/}
      <div className="flex justify-center gap-6 mt-6 pt-6 border-t border-white/20">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white/20 rounded"></div>
          <span className="text-white/80 text-sm">可用的</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 primary-gradient rounded"></div>
          <span className="text-white/80 text-sm">已选的</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500/50 rounded"></div>
          <span className="text-white/80 text-sm">已售</span>
        </div>
      </div>
    </div>
  );
}