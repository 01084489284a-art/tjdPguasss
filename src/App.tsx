import { useState, useEffect } from 'react';
import { ViewType } from './types';
import HomePortal from './components/HomePortal';
import RestaurantDetail from './components/RestaurantDetail';
import ReservationPortal from './components/ReservationPortal';
import { Heart, Search, Menu, X, Landmark, Utensils } from 'lucide-react';
import { RESTAURANTS } from './data';

export default function App() {
  const [view, setView] = useState<ViewType>('home');
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [favorites, setFavorites] = useState<string[]>(['hohosikdang']); // Default pre-favorite
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor screen scrolls to add frosted background effect to the global header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Back to top scroll or trigger view transitions
  const handleNavigate = (nextView: ViewType, id?: string) => {
    setView(nextView);
    setSelectedId(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const favoriteItems = RESTAURANTS.filter(r => favorites.includes(r.id));

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans selection:bg-primary-container selection:text-white bg-[#fcf9f8] text-stone-800">
      
      {/* Global Navigation Bar */}
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-stone-200/50 shadow-md py-4' 
          : 'bg-gradient-to-b from-stone-950/60 to-transparent py-5 text-white'
      }`}>
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 bg-primary text-white rounded-xl flex items-center justify-center font-serif text-lg font-black tracking-wide shadow-md group-hover:bg-primary-container transition-colors">
              H
            </div>
            <div className="text-left leading-tight">
              <span className={`font-serif text-lg md:text-xl font-black block transition-colors group-hover:text-primary ${
                isScrolled ? 'text-stone-900' : 'text-white'
              }`}>
                Hyehwa Eats
              </span>
              <span className={`text-[10px] tracking-widest uppercase block ${
                isScrolled ? 'text-stone-400' : 'text-stone-300'
              }`}>
                대학로 맛집 가이드
              </span>
            </div>
          </div>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <button
              onClick={() => handleNavigate('home')}
              className={`hover:text-primary transition-all cursor-pointer ${
                view === 'home' ? 'text-primary font-bold' : (isScrolled ? 'text-stone-600' : 'text-stone-200')
              }`}
            >
              홈 가이드
            </button>
            <span className={isScrolled ? 'text-stone-200' : 'text-white/20'}>|</span>
            <button
              onClick={() => handleNavigate('restaurant_detail', 'hohosikdang')}
              className={`hover:text-primary transition-all cursor-pointer ${
                view === 'restaurant_detail' ? 'text-primary font-bold' : (isScrolled ? 'text-stone-600' : 'text-stone-200')
              }`}
            >
              호호식당
            </button>
            <button
              onClick={() => handleNavigate('reservation', 'hohosikdang')}
              className="px-4.5 py-2 bg-primary text-white text-xs font-bold rounded-xl shadow-md hover:bg-primary-container transition-all active:scale-95 cursor-pointer"
            >
              실시간 예약
            </button>
          </div>

          {/* Favorites & Cart items */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFavoritesOpen(!isFavoritesOpen)}
              className={`p-2 rounded-xl transition-all relative cursor-pointer border ${
                isScrolled 
                  ? 'bg-stone-50 hover:bg-stone-100 border-stone-200/50 text-stone-600' 
                  : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-primary text-primary' : 'fill-current'}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-primary text-white font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Mobile Menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-xl md:hidden cursor-pointer border ${
                isScrolled 
                  ? 'bg-stone-50 border-stone-200/50 text-stone-700' 
                  : 'bg-white/10 border-white/10 text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Navigation overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-24 px-6 flex flex-col justify-between pb-10 shadow-2xl animate-fadeIn md:hidden">
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-stone-400 font-bold border-b pb-2">가맹 메뉴판 바로가기</h3>
            <div className="flex flex-col gap-4 text-base font-bold text-stone-800">
              <button
                onClick={() => handleNavigate('home')}
                className="text-left py-2 border-b border-stone-100 text-stone-800 hover:text-primary transition-all cursor-pointer"
              >
                🏠 홈 가이드 (Home Feed)
              </button>
              <button
                onClick={() => handleNavigate('restaurant_detail', 'hohosikdang')}
                className="text-left py-2 border-b border-stone-100 text-stone-800 hover:text-primary transition-all cursor-pointer"
              >
                🎏 호호식당 소개 (Hoho Details)
              </button>
              <button
                onClick={() => handleNavigate('reservation', 'hohosikdang')}
                className="text-left py-2 border-b border-stone-100 text-primary hover:text-primary-container font-bold transition-all cursor-pointer"
              >
                📅 호호식당 실시간 예약 (Book Now)
              </button>
            </div>
          </div>

          <div className="text-center p-4 bg-stone-50 rounded-2xl border border-stone-200/50">
            <span className="text-xs text-stone-400 block mb-1">정화예대 대학로 캠퍼스 제휴 공식 포털</span>
            <span className="text-xs text-primary font-bold">Hyehwa Eats © 2026</span>
          </div>
        </div>
      )}

      {/* Floating Favorites panel Drawer */}
      {isFavoritesOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-2xl flex flex-col justify-between animate-slideRight">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-stone-200/60 pb-4">
                <div className="flex items-center gap-1.5 font-serif text-lg font-bold text-stone-900">
                  <Heart className="w-4 h-4 text-primary fill-current" />
                  나의 혜화 단골집 ({favorites.length})
                </div>
                <button
                  onClick={() => setIsFavoritesOpen(false)}
                  className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-400 hover:text-stone-700 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {favoriteItems.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <Heart className="w-10 h-10 text-stone-200 mx-auto fill-current" />
                  <p className="text-xs md:text-sm text-stone-400 font-sans">
                    즐겨찾기한 매장이 아직 없습니다. <br /> 마음에 드는 맛집의 하트(♥)를 탭해보세요!
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-stone-100/80 max-h-[70vh] overflow-y-auto pr-1">
                  {favoriteItems.map(item => (
                    <div key={item.id} className="py-4 flex gap-3.5 items-center justify-between group">
                      <div 
                        onClick={() => {
                          setIsFavoritesOpen(false);
                          if (item.id === 'hohosikdang') {
                            handleNavigate('restaurant_detail', 'hohosikdang');
                          } else {
                            alert('해당 제휴점의 상세 정보는 현재 준비 단계에 있습니다.');
                          }
                        }}
                        className="flex gap-3 items-center cursor-pointer flex-1"
                      >
                        <div className="w-12 h-12 rounded-lg bg-stone-100 shrink-0 overflow-hidden shadow-inner">
                          <img
                            alt={`${item.name} thumb`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            src={item.image}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <h4 className="font-serif text-sm font-bold text-stone-900 group-hover:text-primary transition-colors">
                            {item.name}
                          </h4>
                          <span className="text-[10px] bg-primary/10 text-primary py-0.5 px-1.5 rounded-sm font-sans font-bold uppercase tracking-wider block w-fit mt-0.5">
                            {item.category === 'korean' ? '한식' : item.category === 'japanese' ? '일식' : item.category === 'chinese' ? '중식' : '양식'}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className="text-stone-300 hover:text-rose-500 transition-colors p-1"
                        title="제거"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-stone-200/60 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsFavoritesOpen(false);
                  handleNavigate('home');
                }}
                className="w-full py-3 border border-stone-200 hover:bg-stone-50 text-stone-600 font-semibold text-xs rounded-xl transition-all"
              >
                다른 매장 더 탐색하러 가기
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Render current selected View tab */}
      <div className="flex-1 w-full pt-0">
        {view === 'home' && (
          <HomePortal 
            onNavigate={handleNavigate} 
            favorites={favorites} 
            onToggleFavorite={toggleFavorite} 
          />
        )}
        {view === 'restaurant_detail' && (
          <RestaurantDetail 
            onNavigate={handleNavigate} 
            favorites={favorites} 
            onToggleFavorite={toggleFavorite} 
          />
        )}
        {view === 'reservation' && (
          <ReservationPortal onNavigate={handleNavigate} />
        )}
      </div>

      {/* Global Footer */}
      <footer className="bg-stone-950 text-stone-400 py-16 px-6 border-t border-stone-900 font-sans">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo brand grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-serif text-sm font-black shadow-inner">
                H
              </div>
              <span className="font-serif text-lg font-black text-white tracking-wide">
                Hyehwa Eats
              </span>
            </div>
            <p className="text-stone-500 text-xs leading-relaxed font-light">
              정화예술대학교와 성신여대, 성균관대 등 대학로 청년 문화예술인과 함께 숨쉬는 로컬 미식 거점을 소개합니다.
            </p>
          </div>

          <div className="space-y-3.5">
            <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">가맹 제휴점 문의</h5>
            <p className="text-stone-500 text-xs leading-relaxed">
              정화예대 모바일 학생증 제휴 신규 매장 확장 <br />
              이메일: partner@hyehwaeats.org <br />
              전화번호: 02-315-7822
            </p>
          </div>

          <div className="space-y-3.5">
            <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">예약 지원 공지</h5>
            <p className="text-stone-500 text-xs leading-relaxed">
              * 호호식당 온라인 예약 시스템은 정화예대 캠퍼스 지원망을 통해 개발 및 실시간 매칭 동기화가 보장됩니다.
            </p>
          </div>

          <div className="space-y-3.5">
            <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">소셜 태그</h5>
            <p className="text-stone-500 text-xs font-semibold">
              #혜화잇츠 #대학로맛집 #정화예대맛집 #한옥맛집 #맛스타
            </p>
          </div>

        </div>

        <div className="max-w-6xl mx-auto border-t border-stone-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-600">
          <p>Hyehwa Eats Guide Portal © 2026. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-stone-400 transition cursor-pointer">이용약관</span>
            <span className="hover:text-stone-400 transition cursor-pointer">개인정보처리방침</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
