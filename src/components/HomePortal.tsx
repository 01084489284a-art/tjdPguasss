import { useState, FormEvent } from 'react';
import { Search, MapPin, Heart, ThumbsUp, ArrowRight, Utensils, Zap, BookOpen } from 'lucide-react';
import { RESTAURANTS } from '../data';
import { Restaurant, ViewType } from '../types';

interface HomePortalProps {
  onNavigate: (view: ViewType, restaurantId?: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function HomePortal({ onNavigate, favorites, onToggleFavorite }: HomePortalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'korean' | 'japanese' | 'chinese' | 'western'>('all');

  // Filter restaurants based on query and category
  const filteredRestaurants = RESTAURANTS.filter(r => {
    const matchesCategory = activeCategory === 'all' || r.category === activeCategory;
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (r.signature && r.signature.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (r.tags && r.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const koreanRest = RESTAURANTS.find(r => r.id === 'jeongdon');
  const solsolRest = RESTAURANTS.find(r => r.id === 'solsol');
  const hohoRest = RESTAURANTS.find(r => r.id === 'hohosikdang');
  const butanRest = RESTAURANTS.find(r => r.id === 'butanchu');
  const jinachunRest = RESTAURANTS.find(r => r.id === 'jinachun');
  const manliRest = RESTAURANTS.find(r => r.id === 'manliseong');
  const yijakRest = RESTAURANTS.find(r => r.id === 'yijakdang');

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <header className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <img
          alt="Hyehwa alleyway with traditional and modern storefronts"
          className="absolute inset-0 w-full h-full object-cover select-none"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE7OoCiarIUlRj5v87fIuhb-Slvm67LXOPNDiMQBN6c7AqSFvSK57OcL12i7gXeOGTCj-1pZaDioTLS62iZVADBnk7w6onaMgowJ1qcZpNC0nFCptsyMFRVYDnKfeuJWq0Um3ww8Zlt45AMYgaEyraLy0qZJZa8wKkPh-ooNojesJQHBglpCNipsV0qS_LX6TNuDxUxU-VWK7PCyCuBl7_XyZ9Wc8xnu80rogl6JtMhwNZ-T2s5B52aKZ5TpZeyPXWrWUKNKbWLhk"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/85"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="inline-block bg-primary/20 backdrop-blur-md text-primary-fixed border border-primary/30 text-xs px-3 py-1 rounded-full mb-4 tracking-wider font-semibold uppercase">
            대학로 명소 안내판
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight tracking-tight mb-4">
            혜화의 맛, 정화의 감동
          </h2>
          <p className="font-sans text-base md:text-xl text-stone-200/90 font-light mb-8 max-w-2xl mx-auto">
            정화예술대학교 학생들을 위한 엄선된 대학로 맛집 가이드
          </p>
          
          <form onSubmit={handleSearchSubmit} className="bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-2xl mx-auto border border-stone-200/30">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 w-full">
              <Search className="w-5 h-5 text-stone-400 shrink-0" />
              <input
                className="border-none ring-0 focus:outline-none focus:ring-0 w-full text-stone-800 placeholder:text-stone-400/80 text-sm md:text-base bg-transparent font-sans"
                placeholder="어떤 메뉴를 찾으시나요? (예: 사케동, 돈카츠, 스테이크)"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="w-full md:w-auto px-6 py-3 bg-primary text-white text-sm md:text-base font-medium rounded-xl hover:bg-primary-container transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
            >
              검색하기
            </button>
          </form>
        </div>
      </header>

      {/* Filter Bar (Sticky overlap below Hero) */}
      <section className="max-w-6xl mx-auto px-4 -translate-y-1/2 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-3 flex flex-wrap justify-center gap-2 border border-stone-200/50">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeCategory === 'all'
                ? 'bg-primary text-white shadow-md'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/30'
            }`}
          >
            <Utensils className="w-4 h-4" /> 전체보기
          </button>
          <button
            onClick={() => setActiveCategory('korean')}
            className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeCategory === 'korean'
                ? 'bg-primary text-white shadow-md'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/30'
            }`}
          >
            🇰🇷 한식
          </button>
          <button
            onClick={() => setActiveCategory('japanese')}
            className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeCategory === 'japanese'
                ? 'bg-primary text-white shadow-md'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/30'
            }`}
          >
            🇯🇵 일식
          </button>
          <button
            onClick={() => setActiveCategory('chinese')}
            className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeCategory === 'chinese'
                ? 'bg-primary text-white shadow-md'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/30'
            }`}
          >
            🇨🇳 중식
          </button>
          <button
            onClick={() => setActiveCategory('western')}
            className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeCategory === 'western'
                ? 'bg-primary text-white shadow-md'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/30'
            }`}
          >
            🍝 양식
          </button>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 space-y-16 pb-20">
        
        {/* Dynamic Search Results Notice (if searching) */}
        {searchQuery && (
          <div className="p-4 bg-stone-100 rounded-xl border border-stone-200/60 font-sans text-stone-600 text-sm">
            검색어 <strong className="text-primary">"{searchQuery}"</strong>에 대한 검색결과: <span className="font-bold">{filteredRestaurants.length}</span>개의 맛집이 검색되었습니다.
          </div>
        )}

        {/* DEFAULT VIEW OR SEARCH RESULTS LIST */}
        {(activeCategory === 'all' && !searchQuery) ? (
          <>
            {/* 1. Korean Section */}
            {koreanRest && (
              <section id="korean" className="scroll-mt-24 space-y-6">
                <div className="flex items-end justify-between border-b border-stone-200 pb-3">
                  <div>
                    <span className="text-primary font-sans text-xs tracking-widest block mb-1 font-bold uppercase">
                      TRADITIONAL FLAVOR
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-stone-900 font-bold">
                      Korean Cuisine
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Big Card - Jeongdon */}
                  <div className="lg:col-span-8 bg-white rounded-2xl overflow-hidden shadow-md border border-stone-200/50 hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-video lg:h-96 w-full overflow-hidden">
                      <img
                        alt="Delicious Japanese style katsu feast served under clean visual lights"
                        className="w-full h-full object-cover select-none transition-transform duration-700 hover:scale-105"
                        src={koreanRest.image}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 md:p-8">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-serif text-2xl text-stone-900 font-bold mb-1 flex items-center gap-2">
                            {koreanRest.name}
                            <span className="bg-primary-fixed text-on-primary-fixed text-[11px] px-2.5 py-0.5 rounded-full font-sans font-bold tracking-wider">
                              Top Rated
                            </span>
                          </h4>
                          <p className="text-stone-500 font-sans text-sm md:text-base leading-relaxed">
                            {koreanRest.description}
                          </p>
                        </div>
                        <button
                          onClick={() => onToggleFavorite(koreanRest.id)}
                          className={`p-2 rounded-full transition-all ${
                            favorites.includes(koreanRest.id)
                              ? 'bg-rose-50 text-rose-500'
                              : 'bg-stone-50 hover:bg-stone-100 text-stone-400'
                          }`}
                        >
                          <Heart className="w-5 h-5 fill-current" />
                        </button>
                      </div>
                      
                      {koreanRest.quote && (
                        <div className="bg-stone-50 p-4 rounded-xl mb-6 italic text-stone-600 font-sans text-sm md:text-base border-l-4 border-primary">
                          {koreanRest.quote}
                        </div>
                      )}
                      
                      <button 
                        onClick={() => onNavigate('restaurant_detail', 'hohosikdang')} // Jump directly to detailed flow / or let's use standard routing
                        className="w-full md:w-auto px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 rounded-xl font-sans text-sm md:text-base font-semibold flex items-center justify-center gap-2"
                      >
                        상세 정보 확인하기 <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column - Solsol */}
                  {solsolRest && (
                    <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-md border border-stone-200/50 hover:shadow-lg transition-all duration-300 space-y-4">
                      <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-serif text-xl text-stone-900 font-bold mb-1">
                            {solsolRest.name}
                          </h4>
                          <span className="text-stone-400 text-xs font-sans block mb-2 font-semibold">
                            추천: {solsolRest.signature}
                          </span>
                        </div>
                        <button
                          onClick={() => onToggleFavorite(solsolRest.id)}
                          className={`p-2.5 rounded-full transition-all ${
                            favorites.includes(solsolRest.id)
                              ? 'bg-rose-50 text-rose-500'
                              : 'bg-stone-50 hover:bg-stone-100 text-stone-400'
                          }`}
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                      <p className="text-stone-500 font-sans text-sm leading-relaxed">
                        {solsolRest.description}
                      </p>
                      <button 
                        onClick={() => alert('공연 관람객 특가 제휴 예정 매장입니다.')}
                        className="text-primary font-sans text-sm font-bold tracking-wider inline-flex items-center gap-1 hover:underline"
                      >
                        자세히 보기 <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 2. Japanese Section */}
            {hohoRest && (
              <section id="japanese" className="scroll-mt-24 space-y-6">
                <div className="flex items-end justify-between border-b border-stone-200 pb-3">
                  <div>
                    <span className="text-primary font-sans text-xs tracking-widest block mb-1 font-bold uppercase">
                      ZEN AESTHETICS
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-stone-900 font-bold">
                      Japanese Cuisine
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Card - Hoho Sikdang */}
                  <div 
                    onClick={() => onNavigate('restaurant_detail', 'hohosikdang')}
                    className="lg:col-span-7 bg-white rounded-2xl overflow-hidden shadow-md border border-stone-200/50 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row group cursor-pointer"
                  >
                    <div className="md:w-1/2 aspect-square md:aspect-auto overflow-hidden">
                      <img
                        alt="Stunning modern cozy interior with high quality timber paneling and courtyard garden"
                        className="h-full w-full object-cover select-none transition-transform duration-700 group-hover:scale-105"
                        src={hohoRest.image}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="md:w-1/2 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-serif text-xl md:text-2xl text-stone-900 font-bold group-hover:text-primary transition-colors">
                            {hohoRest.name}
                          </h4>
                        </div>
                        <p className="text-stone-500 font-sans text-xs md:text-sm leading-relaxed mb-4">
                          {hohoRest.description}
                        </p>
                        {hohoRest.quote && (
                          <div className="text-stone-600 font-sans text-xs md:text-sm italic border-l-2 border-primary/60 pl-2 py-0.5 mb-4 font-medium">
                            {hohoRest.quote}
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex gap-2.5 flex-wrap">
                          {hohoRest.tags?.map((tag, idx) => (
                            <span key={idx} className="text-primary font-sans text-xs font-bold bg-primary-fixed/30 px-2.5 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="text-xs text-primary font-bold flex items-center gap-1">
                          지금 예약 가능한 좌석 보기 <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Card - Butanchu */}
                  {butanRest && (
                    <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-md border border-stone-200/50 hover:shadow-xl transition-all duration-300 flex items-center gap-6">
                      <div className="w-24 h-24 bg-stone-100 rounded-xl flex-shrink-0 overflow-hidden border border-stone-200/20 shadow-inner">
                        <img
                          alt="Rich hearty ramen cooked style"
                          className="w-full h-full object-cover select-none hover:scale-110 transition-transform duration-500"
                          src={butanRest.image}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-lg text-stone-900 font-bold">
                            {butanRest.name}
                          </h4>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(butanRest.id);
                            }}
                            className={`p-1.5 rounded-full transition-all ${
                              favorites.includes(butanRest.id)
                                ? 'bg-rose-50 text-rose-500'
                                : 'bg-stone-50 hover:bg-stone-100 text-stone-400'
                            }`}
                          >
                            <Heart className="w-4 h-4 fill-current" />
                          </button>
                        </div>
                        <p className="text-stone-400 text-xs font-semibold font-sans">
                          {butanRest.signature}
                        </p>
                        <p className="text-stone-500 font-sans text-xs leading-relaxed">
                          진한 육수의 깊은 맛, 내 입맛에 맞게 조절 가능합니다. 대학로 라멘 랭킹 강호!
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 3. Chinese & Western Grid Split */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Chinese Cuisine Section */}
              {jinachunRest && manliRest && (
                <section id="chinese" className="scroll-mt-24 space-y-6">
                  <h3 className="font-serif text-2xl text-stone-900 font-bold border-b border-stone-200 pb-3">
                    Chinese Cuisine
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/50 hover:shadow-md transition-all border-l-4 border-l-primary relative">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-serif text-lg text-stone-900 font-bold">
                          {jinachunRest.name}
                        </h4>
                        <span className="text-primary text-xs font-semibold tracking-wider font-sans uppercase">
                          {jinachunRest.extraInfo}
                        </span>
                      </div>
                      <p className="text-stone-500 font-sans text-xs md:text-sm leading-relaxed mt-2">
                        {jinachunRest.description}
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/50 hover:shadow-md transition-all">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-serif text-lg text-stone-900 font-bold">
                          {manliRest.name}
                        </h4>
                        <span className="text-stone-400 text-xs font-sans font-medium">
                          {manliRest.signature}
                        </span>
                      </div>
                      <p className="text-stone-500 font-sans text-xs md:text-sm leading-relaxed mt-2">
                        {manliRest.description}
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Western Cuisine Section */}
              {yijakRest && (
                <section id="western" className="scroll-mt-24 space-y-6">
                  <h3 className="font-serif text-2xl text-stone-900 font-bold border-b border-stone-200 pb-3">
                    Western Cuisine
                  </h3>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200/50 hover:shadow-lg transition-all">
                    <div className="relative aspect-video h-48 w-full overflow-hidden">
                      <img
                        alt="Creamy premium green basil pesto pasta plate served cleanly"
                        className="w-full h-full object-cover select-none hover:scale-105 transition-transform duration-500"
                        src={yijakRest.image}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-lg text-stone-900 font-bold">
                          {yijakRest.name}
                        </h4>
                        <button
                          onClick={() => onToggleFavorite(yijakRest.id)}
                          className={`p-1.5 rounded-full transition-all ${
                            favorites.includes(yijakRest.id)
                              ? 'bg-rose-50 text-rose-500'
                              : 'bg-stone-50 hover:bg-stone-100 text-stone-400'
                          }`}
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                      <p className="text-stone-500 font-sans text-xs md:text-sm leading-relaxed">
                        {yijakRest.description}
                      </p>
                      {yijakRest.quote && (
                        <p className="text-stone-600 font-sans text-xs md:text-sm italic bg-stone-50 p-2.5 rounded-lg border-l-2 border-primary">
                          {yijakRest.quote}
                        </p>
                      )}
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-stone-400 text-xs font-sans font-semibold">
                          {yijakRest.signature}
                        </span>
                        <ThumbsUp className="w-4 h-4 text-primary shrink-0" />
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </div>
          </>
        ) : (
          /* GRID OF FILTERED/SEARCHED RESULTS */
          <section className="space-y-6">
            <h3 className="font-serif text-2xl text-stone-900 font-bold border-b border-stone-200 pb-3 capitalize">
              {activeCategory === 'all' ? '전체' : activeCategory} 검색결과 ({filteredRestaurants.length})
            </h3>
            {filteredRestaurants.length === 0 ? (
              <div className="text-center py-20 bg-stone-50 rounded-2xl border border-stone-200/50">
                <Utensils className="w-12 h-12 text-stone-300 mx-auto mb-4" />
                <p className="font-sans text-stone-500 text-base">
                  현재 검색 조건에 부합하는 등록된 매장이 없습니다.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="mt-4 px-4 py-2 bg-primary text-white text-xs font-semibold rounded-lg hover:opacity-90"
                >
                  필터 초기화
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRestaurants.map(r => (
                  <div
                    key={r.id}
                    onClick={() => r.id === 'hohosikdang' ? onNavigate('restaurant_detail', 'hohosikdang') : alert('예약 시스템 준비 중인 맛집입니다. 현재 호호식당 예약을 바로 이용해보세요!')}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden">
                        <img
                          alt={`${r.name} dish`}
                          className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500"
                          src={r.image}
                          referrerPolicy="no-referrer"
                        />
                        {r.topRated && (
                          <span className="absolute top-3 left-3 bg-primary text-white text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm shadow-sm">
                            TOP RATED
                          </span>
                        )}
                        <span className="absolute top-3 right-3 bg-neutral-900/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-full capitalize font-sans">
                          {r.category === 'korean' ? '한식' : r.category === 'japanese' ? '일식' : r.category === 'chinese' ? '중식' : '양식'}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <h4 className="font-serif text-lg md:text-xl text-stone-900 font-bold group-hover:text-primary transition-colors flex justify-between items-center">
                          {r.name}
                        </h4>
                        {r.signature && (
                          <span className="text-primary text-[11px] bg-primary/10 px-2 py-0.5 rounded-md font-sans font-bold">
                            {r.signature}
                          </span>
                        )}
                        <p className="text-stone-500 font-sans text-xs md:text-sm leading-relaxed line-clamp-2 pt-1">
                          {r.description}
                        </p>
                      </div>
                    </div>
                    <div className="p-5 pt-0 border-t border-stone-100/50 flex justify-between items-center mt-3">
                      <span className="text-[11px] text-stone-400 font-sans font-medium">상세보기 및 빠른 매칭</span>
                      <ArrowRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Location Section */}
        <section className="bg-stone-100 rounded-3xl overflow-hidden shadow-sm border border-stone-200/50">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
              <div>
                <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-widest px-2 py-1 rounded-sm uppercase mb-2">CAMPUS CONNECT</span>
                <h3 className="font-serif text-2xl md:text-3xl text-stone-900 font-bold leading-tight">
                  Location Guide
                </h3>
              </div>
              <p className="font-sans text-sm md:text-base text-stone-600 leading-relaxed">
                정화예술대학교 대학로 캠퍼스 <br />
                <span className="text-primary font-bold text-lg md:text-xl">도보 5~10분 거리</span>의 알짜배기 맛집들만 모았습니다.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-0.5 shrink-0">
                    <MapPin className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <p className="font-sans text-xs md:text-sm text-stone-600">
                    혜화역 1/2번 출구 중심의 활성화된 대학로 극장 뒤 맛집 골목
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-0.5 shrink-0">
                    <ThumbsUp className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <p className="font-sans text-xs md:text-sm text-stone-600">
                    공연 관람객 및 주말 데이트 인파가 몰리는 시간대에는 캐치테이블 및 사전예약 이용 필수 권장!
                  </p>
                </div>
              </div>
            </div>
            
            <div className="h-64 lg:h-auto overflow-hidden relative border-t lg:border-t-0 lg:border-l border-stone-200/50">
              <img
                alt="Stylized digital clean vector map highlighting Hyehwa-dong area"
                className="w-full h-full object-cover filter brightness-[0.98] select-none hover:scale-102 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8MvzXET2zcZuVle49pAVzaFWveV7FMDxAtFuKkU05fdVe7LvGGXzyvakJljJZlL482eumsJFdX9RaJkH_iCYhI6nlf4xVkywIBrCGt0LDa5TMr2T_NReGOsucbPsjXyY8mejSaVtlcxh-j9rEpuCc_P8R1xe5u5T1EVMYnlp1lLkIoCo5WhpTXYAaSH4GzYPJHyOCL8GDa7qwbELiXlt_C9zkxA7FBMpREtMBbU80Ng0QfbEqaBDkkMaWIlNFIc4PD1KTfn5B2Ls"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Quick Tips & Info Badges */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center border-t border-stone-200 pt-16">
          <div className="p-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <h5 className="font-serif text-lg text-stone-900 font-bold">CatchTable Matching</h5>
            <p className="font-sans text-xs md:text-sm text-stone-500 leading-relaxed max-w-xs mx-auto">
              맛집 입구에서 기나긴 대기 없이, 간편하게 캐치테이블 연동으로 원격 매칭 서비스를 체험해보세요.
            </p>
          </div>
          <div className="p-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <h5 className="font-serif text-lg text-stone-900 font-bold">Public Transport</h5>
            <p className="font-sans text-xs md:text-sm text-stone-500 leading-relaxed max-w-xs mx-auto">
              혜화역 4호선 1번 및 2번 출구 인근에 밀집해 있어 대중교통 이용이 매우 편리하고 가깝습니다.
            </p>
          </div>
          <div className="p-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-sm">
              <Utensils className="w-5 h-5" />
            </div>
            <h5 className="font-serif text-lg text-stone-900 font-bold">Student Perks</h5>
            <p className="font-sans text-xs md:text-sm text-stone-500 leading-relaxed max-w-xs mx-auto">
              정화예대 모바일 학생증 소지 후 제시할 시, 무료 음료 또는 특별 할인 디저트 패키지 (일부 가맹 제휴 매장) 혜택 제공!
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
