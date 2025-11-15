
import React from 'react';

const DashboardMockup: React.FC = () => (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[700px] z-10">
        <div className="absolute top-[15%] right-[5%] w-[45%] h-[55%] bg-white/70 backdrop-blur-sm rounded-2xl shadow-2xl p-4 border border-gray-200/50 transform rotate-3 transition-transform duration-500 hover:scale-105 hover:rotate-2">
            <div className="w-full h-4 bg-gray-200 rounded-t-lg flex items-center px-2 space-x-1.5">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="p-4 space-y-3">
                <div className="h-8 bg-gray-100 rounded"></div>
                <div className="h-24 bg-corporate-blue-50 rounded"></div>
                <div className="grid grid-cols-2 gap-3">
                    <div className="h-16 bg-gray-100 rounded"></div>
                    <div className="h-16 bg-gray-100 rounded"></div>
                </div>
            </div>
        </div>
        <div className="absolute bottom-[10%] left-[10%] w-[35%] h-[40%] bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-4 border border-gray-200/50 transform -rotate-6 transition-transform duration-500 hover:scale-105 hover:-rotate-4">
             <div className="w-full h-4 bg-gray-200 rounded-t-lg"></div>
             <div className="p-2 space-y-2 mt-2">
                <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 rounded-full bg-corporate-blue-100"></div>
                    <div className="flex-1 h-8 bg-gray-100 rounded"></div>
                </div>
                <div className="h-12 bg-gray-100 rounded"></div>
             </div>
        </div>
    </div>
);


export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-[-1]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://cdn.pixabay.com/photo/2020/05/29/21/57/abstract-5237424_1280.jpg"
        >
          <source
            src="https://cdn.pixabay.com/video/2020/05/29/40572-425837205_large.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="absolute inset-0 bg-black/60 z-0"></div>
       <DashboardMockup />
      <div className="container mx-auto px-6 relative z-20 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight animate-fade-in-up">
          <span className="bg-gradient-to-r from-corporate-blue-500 to-corporate-blue-300 bg-clip-text text-transparent">클라우드 기반 통합 커머스</span> 혁신의 완성
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          온·오프라인을 잇는 O2O/D2C 비즈니스의 새로운 표준. AI 기반 지능형 운영으로 복잡한 커머스 환경을 통합하고 비즈니스 성장을 극대화하세요.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a href="#features" className="w-full sm:w-auto bg-corporate-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-corporate-blue-800 transition-all transform hover:scale-105">
            핵심 기능 알아보기
          </a>
          <a href="#contact" className="w-full sm:w-auto bg-white/90 text-gray-800 px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-white transition-all border border-transparent transform hover:scale-105">
            전문가와 상담하기
          </a>
        </div>
      </div>
    </section>
  );
};
