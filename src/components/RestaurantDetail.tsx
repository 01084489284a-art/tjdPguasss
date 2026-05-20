import { Clock, MapPin, Phone, Heart, Share2, ClipboardCheck, ArrowLeft } from 'lucide-react';
import { HO_HO_STORY, HO_HO_SIGNATURES, HO_HO_REVIEWS } from '../data';
import { ViewType } from '../types';

interface RestaurantDetailProps {
  onNavigate: (view: ViewType, restaurantId?: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function RestaurantDetail({ onNavigate, favorites, onToggleFavorite }: RestaurantDetailProps) {
  const isFavorite = favorites.includes('hohosikdang');

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('대표 링크가 클립보드에 복사되었습니다. 소중한 친구들에게 공유해보세요!');
  };

  return (
    <div className="animate-fadeIn font-sans bg-background text-stone-800">
      
      {/* Hero Section */}
      <section className="relative h-[65vh] md:h-[75vh] overflow-hidden">
        <img
          alt="Hoho Sikdang magnificent cozy courtyard with pine lanterns"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 select-none hover:scale-103"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwv7BwkpsCL4f_xM1eRAltFQezG4myCiDLkx4WYBmcp0kKcd7Nan3GtlieE0564YOVA1LyYwM299L-6dDGi7TwMDIHv-zQQcOeR9kJ05CsDKFyEb29Ie8ji9sczegVEGOxC59DVm_3jmxhppTAXvuKj3L8I36l2hiFxfIrgRX6Hgb2J9NBxXTCtWxcmJPZ5mwINASofK5y3oll0RKifzN0n1K31eu3qNjeP-LjGf4Nu3Y3Nm3qyhVKRIOogX2jslDvflEifTWYTqk"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-black/20"></div>
        
        {/* Floating actions right under hero */}
        <div className="absolute top-6 left-6 z-20">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-xs font-semibold text-stone-700 hover:bg-white transition-all active:scale-95 cursor-pointer border border-stone-200/20"
          >
            <ArrowLeft className="w-4 h-4" /> 전체 맛집
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-16 max-w-6xl mx-auto flex flex-col justify-end text-white h-full z-10">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="bg-primary hover:bg-primary-container text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-sm shadow-md">
              Featured Restaurant
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-black mb-3 text-white tracking-tight">
            호호식당
          </h1>
          <p className="font-sans text-base md:text-xl font-light text-stone-200/95 max-w-2xl leading-relaxed">
            대학로에서 즐기는 고즈넉한 한옥 속 일본 가정식
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Story & Menu */}
        <div className="lg:col-span-8 space-y-16">
          
          {/* About / Story Section */}
          <section className="space-y-6">
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-bold border-b border-stone-200/60 pb-3">
              {HO_HO_STORY.title}
            </h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1 space-y-4">
                <p className="font-sans text-stone-600 text-sm md:text-base leading-relaxed">
                  {HO_HO_STORY.description}
                </p>
                <div className="flex gap-2">
                  <span className="text-[12px] bg-stone-100 px-3 py-1.5 rounded-full text-stone-600 border border-stone-200/30">
                    #정화예대_선정_안심식당
                  </span>
                  <span className="text-[12px] bg-stone-100 px-3 py-1.5 rounded-full text-stone-600 border border-stone-200/30">
                    #대학로_감성골목
                  </span>
                </div>
              </div>
              <div className="w-full md:w-72 shrink-0 aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-stone-100">
                <img
                  alt="Beautiful Sake-don bowl with custom garnish"
                  className="w-full h-full object-cover select-none hover:scale-102 transition-transform duration-500"
                  src={HO_HO_STORY.image}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>

          {/* Menu / Signature Dishes section */}
          <section className="space-y-6">
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-bold border-b border-stone-200/60 pb-3">
              Signature Dishes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HO_HO_SIGNATURES.map((dish) => (
                <div 
                  key={dish.id}
                  className="p-5 bg-white border border-stone-200/60 rounded-2xl group hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-lg md:text-xl text-primary font-bold group-hover:underline">
                        {dish.koreanName}
                      </h3>
                      <span className="font-sans text-sm md:text-base font-bold text-stone-700">
                        {dish.price.toLocaleString()}원
                      </span>
                    </div>
                    <p className="font-sans text-stone-500 text-xs md:text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                  <div className="mt-4 aspect-video w-full rounded-xl overflow-hidden shadow-sm relative border border-stone-100">
                    <img 
                      alt={dish.koreanName}
                      className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500"
                      src={dish.image}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Student Reviews Section */}
          <section className="space-y-6">
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 font-bold border-b border-stone-200/60 pb-3">
              Reviews
            </h2>
            <div className="flex flex-col gap-4">
              {HO_HO_REVIEWS.map((rev, index) => (
                <div 
                  key={index}
                  className="p-6 bg-white rounded-2xl shadow-sm border border-stone-100 border-l-4 border-l-primary italic space-y-2.5 hover:shadow-md transition-shadow"
                >
                  <p className="font-sans text-stone-700 text-sm md:text-base leading-relaxed">
                    {rev.quote}
                  </p>
                  <span className="font-sans text-xs text-stone-400 font-semibold block text-right">
                    — {rev.author}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 lg:border-l lg:border-stone-100 lg:pl-10">
          <div className="sticky top-24 space-y-8">
            
            {/* Quick Action bar icons */}
            <div className="flex justify-between items-center bg-stone-50 p-3 rounded-2xl border border-stone-200/30">
              <span className="text-xs font-sans font-bold text-stone-500 pl-2">이 매장이 마음에 드시나요?</span>
              <div className="flex gap-2">
                <button
                  onClick={() => onToggleFavorite('hohosikdang')}
                  className={`p-2.5 rounded-xl shadow-sm transition-all border border-stone-200/30 cursor-pointer ${
                    isFavorite
                      ? 'bg-rose-50 text-rose-500 border-rose-100'
                      : 'bg-white text-stone-500 hover:text-stone-700 hover:bg-stone-100'
                  }`}
                  title="즐겨찾기 추가"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2.5 bg-white text-stone-500 hover:text-stone-700 rounded-xl hover:bg-stone-100 border border-stone-200/30 shadow-sm transition-all cursor-pointer"
                  title="공유하기"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Reservation Card */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-stone-200/40 text-center space-y-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-container"></div>
              <h3 className="font-serif text-xl md:text-2xl text-stone-900 font-bold leading-tight">
                Visit Hoho Sikdang
              </h3>
              <p className="font-sans text-stone-500 text-xs md:text-sm leading-relaxed">
                대학로 혜화 골목에서 소문난 명가이기에 주말이나 피크 타임에는 대기열이 있을 수 있습니다. 예약 서비스를 통해 대기 없이 여유롭게 입장해보세요!
              </p>
              
              <button
                onClick={() => onNavigate('reservation', 'hohosikdang')}
                className="w-full bg-primary text-white py-4 rounded-xl font-sans text-sm md:text-base font-bold shadow-lg shadow-primary/20 hover:bg-primary-container transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <ClipboardCheck className="w-5 h-5 shrink-0" /> 예약하기
              </button>
              
              <p className="font-sans text-[11px] text-stone-400 font-semibold tracking-wider">
                평일 저녁 및 주말 필수 예약 권장
              </p>
            </div>

            {/* Info Details Card */}
            <div className="bg-stone-50 p-6 md:p-8 rounded-2xl border border-stone-200/30 space-y-6">
              
              <div className="flex gap-4 items-start">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-sans text-sm font-bold text-stone-900">영업 시간</h4>
                  <p className="font-sans text-xs md:text-sm text-stone-600">매일 11:00 - 22:00</p>
                  <p className="font-sans text-xs text-rose-500 font-semibold uppercase tracking-wider">
                    Break 15:00 - 17:00
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-sans text-sm font-bold text-stone-900">오시는 길</h4>
                  <p className="font-sans text-xs md:text-sm text-stone-600">서울특별시 종로구 대학로9길 35</p>
                  <p className="font-sans text-xs text-stone-400 font-medium font-semibold">혜화역 3번 출구 인근 도보 3분</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-sans text-sm font-bold text-stone-900">문의 번호</h4>
                  <p className="font-sans text-xs md:text-sm text-stone-600 font-mono tracking-wide">02-741-2384</p>
                </div>
              </div>

            </div>

            {/* Map Placeholder Graphic */}
            <div className="rounded-2xl overflow-hidden shadow-md h-44 relative border border-stone-200/30 group">
              <img
                alt="Courtyard map highlighting Hoho Sikdang terracotta pinpoint"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102 select-none"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjOpEQGN_0pgY6fRIz_aMH8KcMd9SdGWStrfNo4Fs4xNTsQYx1jLMzj5w4GLvPD8uV7SBDneIZkhz4X1gZo-TQKpvA6bohwKV5cxz6rXBQ1sB7NJojluLjH_A5m0kexfOfc8ln80HUHM0R6TBsx58gubow-TJ-WX2tSiU9kf_yrs_jkaHB2tYW8lScUAl3J4TEKTdhmhBHPB9pvmVGiElwG71s0B2ueELkJH1tll8WFLi6_ZVsQEMP2OyBPwYdLUC0CsTINhkefhg"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>
        </aside>

      </div>
    </div>
  );
}
