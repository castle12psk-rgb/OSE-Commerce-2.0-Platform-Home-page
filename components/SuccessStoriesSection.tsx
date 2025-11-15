
import React from 'react';

const GrowthChart: React.FC = () => (
  <div className="bg-white rounded-xl p-6 h-full flex flex-col justify-center shadow-lg border border-gray-100">
    <h4 className="font-bold text-gray-800 text-lg">플랫폼 도입 후 8년간 매출 5배 성장</h4>
    <div className="mt-4 flex-grow flex items-end space-x-2">
      <div className="w-1/5 h-[20%] bg-corporate-blue-200 rounded-t-md animate-fade-in-up" style={{ animationDelay: '0.1s' }}></div>
      <div className="w-1/5 h-[30%] bg-corporate-blue-200 rounded-t-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}></div>
      <div className="w-1/5 h-[45%] bg-corporate-blue-300 rounded-t-md animate-fade-in-up" style={{ animationDelay: '0.3s' }}></div>
      <div className="w-1/5 h-[70%] bg-corporate-blue-400 rounded-t-md animate-fade-in-up" style={{ animationDelay: '0.4s' }}></div>
      <div className="w-1/5 h-full bg-corporate-blue-600 rounded-t-md animate-fade-in-up relative" style={{ animationDelay: '0.5s' }}>
          <span className="absolute -top-7 right-0 text-corporate-blue-700 font-black text-2xl">5x</span>
      </div>
    </div>
    <div className="flex justify-between text-xs text-gray-500 mt-1">
      <span>도입 전</span>
      <span>8년 후</span>
    </div>
  </div>
);

export const SuccessStoriesSection: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">성공이 증명하는 기술력과 신뢰</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        대기업부터 빠르게 성장하는 스타트업까지, 국내 최고의 기업들이 OSE-Commerce 2.0과 함께 비즈니스 혁신을 이루고 있습니다.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    <div className="bg-gray-50 p-8 md:p-12 rounded-2xl border border-gray-200">
                        <img src="https://picsum.photos/seed/hyundai/150/40" alt="Hyundai/Kia Logo" className="h-10 mb-6" />
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">현대/기아자동차 O2O 플랫폼 구축</h3>
                        <ul className="mt-6 space-y-4 text-gray-600">
                            <li><strong className="text-corporate-blue-800">문제:</strong> 분산된 온라인 채널과 오프라인 정비 서비스 간의 단절된 고객 경험.</li>
                            <li><strong className="text-corporate-blue-800">해결:</strong> 제네시스, 현대샵 등 멤버십몰과 O2O 서비스를 연계하여 온라인 예약부터 위치 기반 정비, 디지털 키 연동까지 끊김 없는(Seamless) 경험 제공.</li>
                            <li><strong className="text-corporate-blue-800">효과:</strong> 고객 편의성 및 브랜드 충성도 극대화, 데이터 기반의 통합 운영 체계 마련.</li>
                        </ul>
                    </div>
                    <div className="bg-gray-50 p-8 md:p-12 rounded-2xl border border-gray-200 flex flex-col">
                        <img src="https://picsum.photos/seed/auto-n/150/40" alt="Auto& Logo" className="h-10 mb-6" />
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">오토앤 B2B/B2C/O2O 통합 플랫폼</h3>
                         <div className="mt-6 flex-grow">
                             <GrowthChart />
                         </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <h4 className="text-xl font-bold text-gray-800">다양한 산업의 리더들이 신뢰합니다</h4>
                    <div className="mt-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
                         <img src="https://picsum.photos/seed/petarium/130/50" alt="Petarium" className="h-10 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
                         <img src="https://picsum.photos/seed/truegolf/130/50" alt="True Golf" className="h-10 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
                         <img src="https://picsum.photos/seed/client1/130/50" alt="Client" className="h-10 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
                         <img src="https://picsum.photos/seed/client2/130/50" alt="Client" className="h-10 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
                    </div>
                </div>
            </div>
        </section>
    );
};
