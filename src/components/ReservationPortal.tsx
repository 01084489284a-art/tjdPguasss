import { useState } from 'react';
import { RESERVATION_PRESELECT_MENU } from '../data';
import { BookingState, MenuItem, ViewType } from '../types';
import { ArrowLeft, Check, Calendar, Users, Clock, ShoppingCart, Plus, Minus } from 'lucide-react';

interface ReservationPortalProps {
  onNavigate: (view: ViewType, restaurantId?: string) => void;
}

const GUEST_OPTIONS = [1, 2, 3, 4, 5, '6+'];

const DATE_OPTIONS = [
  { label: 'Oct 24, Thu', value: '2026-10-24' },
  { label: 'Oct 25, Fri', value: '2026-10-25' },
  { label: 'Oct 26, Sat', value: '2026-10-26' },
  { label: 'Oct 27, Sun', value: '2026-10-27' },
  { label: 'Oct 28, Mon', value: '2026-10-28' },
];

const LUNCH_TIMES = ['11:30', '12:15', '13:00', '13:45', '14:30'];
const DINNER_TIMES = ['17:00', '17:45', '18:30', '19:15', '20:00'];

export default function ReservationPortal({ onNavigate }: ReservationPortalProps) {
  const [booking, setBooking] = useState<BookingState>({
    guests: 2,
    date: '2026-10-24',
    time: '11:30',
    menus: {},
  });

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Update guest state
  const handleSelectGuest = (g: number | string) => {
    setBooking(prev => ({ ...prev, guests: g }));
  };

  // Update date state
  const handleSelectDate = (d: string) => {
    setBooking(prev => ({ ...prev, date: d }));
  };

  // Update time state
  const handleSelectTime = (t: string) => {
    setBooking(prev => ({ ...prev, time: t }));
  };

  // Update menu item states
  const handleMenuQuantityChange = (menuId: string, delta: number) => {
    setBooking(prev => {
      const currentQty = prev.menus[menuId] || 0;
      const nextQty = Math.max(0, currentQty + delta);
      const updatedMenus = { ...prev.menus };
      
      if (nextQty === 0) {
        delete updatedMenus[menuId];
      } else {
        updatedMenus[menuId] = nextQty;
      }

      return { ...prev, menus: updatedMenus };
    });
  };

  // Calculate live pricing
  const totalAmount = (Object.entries(booking.menus) as Array<[string, number]>).reduce((sum, [menuId, qty]) => {
    const item = RESERVATION_PRESELECT_MENU.find(m => m.id === menuId);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const totalItemCount = (Object.values(booking.menus) as number[]).reduce((sum, qty) => sum + qty, 0);

  // Submit trigger
  const handleBookingSubmit = () => {
    if (!booking.time) {
      alert('방문 시간을 선택해주세요.');
      return;
    }
    setIsSuccessModalOpen(true);
  };

  const selectedDateLabel = DATE_OPTIONS.find(o => o.value === booking.date)?.label || booking.date;

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 md:px-8 font-sans animate-fadeIn">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Back header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('restaurant_detail', 'hohosikdang')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-semibold text-sm transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> 호호식당 소개로 돌아가기
          </button>
          <span className="text-xs text-stone-400 font-semibold uppercase tracking-widest bg-stone-100 px-3 py-1 rounded-full">
            REAL-TIME RESERVATION
          </span>
        </div>

        {/* Brand header */}
        <div className="text-center space-y-2">
          <h1 className="font-serif text-3xl md:text-5xl font-black text-stone-900 tracking-tight">
            호호식당
          </h1>
          <p className="text-stone-500 font-sans text-sm md:text-base font-light">
            실시간 좌석 예약 & 스페셜 상차림 사전 예약
          </p>
        </div>

        {/* Step-by-Step Forms card */}
        <div className="bg-white rounded-3xl shadow-xl border border-stone-200/50 p-6 md:p-10 space-y-10">
          
          {/* Step 1: Select Guests */}
          <section className="space-y-4">
            <h3 className="flex items-center gap-2.5 font-serif text-lg md:text-xl font-bold text-stone-900">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">1</span>
              인원수 선택 (Select Guests)
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 pt-1">
              {GUEST_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleSelectGuest(g)}
                  className={`py-3.5 rounded-xl text-center text-sm md:text-base font-bold transition-all border ${
                    booking.guests === g
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/15 scale-[1.02]'
                      : 'bg-white text-stone-700 hover:bg-stone-50 border-stone-200/60'
                  }`}
                >
                  {g === '6+' ? '6인 이상' : `${g}명`}
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: Date Selector */}
          <section className="space-y-4">
            <h3 className="flex items-center gap-2.5 font-serif text-lg md:text-xl font-bold text-stone-900">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">2</span>
              방문일 선택 (Select Date)
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-hide select-none">
              {DATE_OPTIONS.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => handleSelectDate(d.value)}
                  className={`px-5 py-4 rounded-xl text-center shrink-0 min-w-36 transition-all border ${
                    booking.date === d.value
                      ? 'bg-primary text-white border-primary shadow-lg shadow-primary/15 scale-[1.02]'
                      : 'bg-white text-stone-600 hover:bg-stone-50 border-stone-200/60'
                  }`}
                >
                  <Calendar className="w-4 h-4 mx-auto mb-1.5 opacity-80" />
                  <span className="block text-xs font-semibold uppercase tracking-wider text-inherit mb-0.5">Reservation Date</span>
                  <span className="block text-sm font-bold text-inherit">{d.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Step 3: Time Selector */}
          <section className="space-y-6">
            <h3 className="flex items-center gap-2.5 font-serif text-lg md:text-xl font-bold text-stone-900">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">3</span>
              방문 시간 선택 (Choose Time)
            </h3>
            
            {/* Lunch */}
            <div className="space-y-3">
              <h4 className="font-sans text-xs font-bold text-stone-400 uppercase tracking-widest pl-1">Lunch Slots (점심)</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {LUNCH_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleSelectTime(time)}
                    className={`py-3 rounded-lg text-sm font-semibold transition-all border ${
                      booking.time === time
                        ? 'bg-primary text-white border-primary shadow-md'
                        : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border-stone-200/30'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Dinner */}
            <div className="space-y-3">
              <h4 className="font-sans text-xs font-bold text-stone-400 uppercase tracking-widest pl-1">Dinner Slots (보글보글 저녁)</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {DINNER_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleSelectTime(time)}
                    className={`py-3 rounded-lg text-sm font-semibold transition-all border ${
                      booking.time === time
                        ? 'bg-primary text-white border-primary shadow-md'
                        : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border-stone-200/30'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Step 4: Pre-select Menu Menu (Screenshot 3) */}
          <section className="space-y-6">
            <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
              <div className="space-y-1">
                <h3 className="flex items-center gap-2.5 font-serif text-lg md:text-xl font-bold text-stone-900">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">4</span>
                  인기 상차림 사전 예약 (Pre-select Menu)
                </h3>
                <p className="font-sans text-xs text-stone-500 leading-relaxed font-semibold">
                  방문 시간 조리 착수 및 웨이팅 최소화를 위해 가장 사랑받는 대표 메뉴 주문을 사전에 선택하실 수 있습니다.
                </p>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 font-sans font-bold px-3 py-1 rounded-full shrink-0">
                ⭐ 방문 전 주문 시 조기 입장 매칭
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {RESERVATION_PRESELECT_MENU.map((menu) => {
                const qty = (booking.menus[menu.id] || 0) as number;
                return (
                  <div 
                    key={menu.id} 
                    className={`p-5 rounded-2xl border transition-all flex gap-4 ${
                      qty > 0 
                        ? 'bg-primary/5 border-primary/30 shadow-md' 
                        : 'bg-white border-stone-200/60 hover:shadow-lg'
                    }`}
                  >
                    <div className="w-20 h-20 bg-stone-100 rounded-xl overflow-hidden shrink-0 shadow-sm border border-stone-100">
                      <img
                        alt={menu.koreanName}
                        className="w-full h-full object-cover select-none"
                        src={menu.image}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-0.5">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-base font-bold text-stone-900">{menu.koreanName}</h4>
                          <span className="text-stone-400 font-mono text-[11px] font-semibold">{menu.name}</span>
                        </div>
                        <p className="text-xs text-stone-400 leading-relaxed line-clamp-1">{menu.description}</p>
                        <p className="text-sm font-bold text-stone-700 pt-0.5">{menu.price.toLocaleString()}원</p>
                      </div>

                      {/* Quantity Selector buttons */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-stone-400 font-bold">수량</span>
                        <div className="flex items-center gap-2 bg-stone-100 rounded-md p-0.5 border border-stone-200/30">
                          <button
                            type="button"
                            onClick={() => handleMenuQuantityChange(menu.id, -1)}
                            className="p-1 rounded hover:bg-white text-stone-500 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-sans font-bold px-1.5 text-stone-800 text-xs text-center min-w-[16px]">{qty}</span>
                          <button
                            type="button"
                            onClick={() => handleMenuQuantityChange(menu.id, 1)}
                            className="p-1 rounded hover:bg-white text-stone-500 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </section>

        </div>

        {/* Floating Sum bottom actions banner */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="text-[10px] bg-primary text-white font-bold tracking-widest px-2.5 py-0.5 rounded uppercase">
              RESERVATION SUMMARY
            </span>
            <p className="font-sans text-stone-400 text-xs font-semibold pt-1 flex items-center gap-2 justify-center md:justify-start">
              <span>{booking.guests === '6+' ? '단체 (6인이상)' : `${booking.guests}명 방문`}</span>
              <span className="text-stone-600">|</span>
              <span>{selectedDateLabel}</span>
              <span className="text-stone-600">|</span>
              <span>{booking.time || '시간 미선택'}</span>
            </p>
            {totalItemCount > 0 && (
              <p className="font-sans text-xs text-primary-fixed/80">
                선택한 사전 상차림: <span className="underline font-bold text-white">{totalItemCount}개</span>
              </p>
            )}
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
            <div className="text-center md:text-right">
              <span className="text-[10px] text-stone-400 font-sans tracking-wide block uppercase font-bold">TOTAL PRICE</span>
              <span className="font-sans text-xl md:text-2xl font-black text-white">{totalAmount.toLocaleString()}원</span>
            </div>
            
            <button
              onClick={handleBookingSubmit}
              className="w-full md:w-auto px-10 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-container hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
            >
              예약 신청하기 (Reserve Now)
            </button>
          </div>
        </div>

      </div>

      {/* Success Confirmation Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl text-center space-y-6 animate-scaleIn border border-stone-200/50">
            
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm border border-emerald-100">
              <Check className="w-8 h-8 font-black" />
            </div>

            <div className="space-y-1.5">
              <h1 className="font-serif text-2xl md:text-3xl font-black text-stone-900">
                호호식당 예약 완료!
              </h1>
              <p className="font-sans text-stone-400 text-xs md:text-sm">
                예약이 완벽하게 전송 및 승인되었습니다. 아래 예약 내용을 확인해주세요.
              </p>
            </div>

            {/* Receipt Summary details */}
            <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200/40 text-left space-y-3.5 divide-y divide-stone-200/50">
              
              <div className="flex md:flex-row flex-col justify-between pt-0 gap-1.5">
                <span className="text-stone-400 font-sans text-xs font-semibold">예약 매장</span>
                <span className="text-stone-800 font-serif text-sm font-bold flex items-center gap-1">호호식당 (대학로점)</span>
              </div>

              <div className="flex justify-between pt-3.5">
                <span className="text-stone-400 font-sans text-xs font-semibold">방문 인원 및 날짜</span>
                <span className="text-stone-800 font-sans text-xs md:text-sm font-bold">
                  {booking.guests === '6+' ? '6인 이상' : `${booking.guests}명`} / {selectedDateLabel} ({booking.time})
                </span>
              </div>

              {/* Menu listings (if selected) */}
              {totalItemCount > 0 && (
                <div className="pt-3.5 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-stone-400 font-sans text-xs font-semibold">사전 주문 상차림</span>
                    <span className="text-stone-800 font-sans text-xs font-bold">총 {totalItemCount}개</span>
                  </div>
                  <div className="space-y-1 text-right">
                    {(Object.entries(booking.menus) as Array<[string, number]>).map(([menuId, qty]) => {
                      const item = RESERVATION_PRESELECT_MENU.find(m => m.id === menuId);
                      return (
                        <p key={menuId} className="text-[11px] text-stone-500 font-sans">
                          {item?.koreanName} x {qty} ({((item?.price || 0) * qty).toLocaleString()}원)
                        </p>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-3.5">
                <span className="text-stone-400 font-sans text-xs font-semibold">현장 결제 예상 금액</span>
                <span className="text-primary font-sans text-base md:text-lg font-black">{totalAmount.toLocaleString()}원</span>
              </div>

            </div>

            <div className="space-y-3 pt-2">
              <p className="text-[11px] text-zinc-400 font-sans md:px-6 leading-relaxed">
                * 모바일 학생증 제시 시 음료 혜택은 현장에서 직원을 통해 수령받으실 수 있습니다. 대기 상황 발생 시 예약 고객 우선 입장이 보장됩니다.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setIsSuccessModalOpen(false);
                    onNavigate('home');
                  }}
                  className="w-full py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold rounded-xl text-xs md:text-sm transition-colors cursor-pointer"
                >
                  홈으로 돌아가기
                </button>
                <button
                  onClick={() => {
                    setIsSuccessModalOpen(false);
                    onNavigate('restaurant_detail', 'hohosikdang');
                  }}
                  className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl text-xs md:text-sm shadow-md hover:bg-primary-container transition-all cursor-pointer"
                >
                  매장 상세로 돌아가기
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
