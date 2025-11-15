
import React, { useState } from 'react';

const useCases = [
  {
    industry: '제조/유통',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    title: 'D2C 채널 강화 및 B2B 유통망 디지털화',
    steps: ['온라인 D2C몰 구축', 'B2B 주문 자동화', '실시간 재고 연동', 'AI 수요 예측'],
  },
  {
    industry: '프랜차이즈',
    icon: 'M3 21v-4.5m0 0A18.125 18.125 0 0011.186 2.302a18.125 18.125 0 0010.633 14.198M3 16.5h18m-9-1.5a9 9 0 110-18 9 9 0 010 18z',
    title: '본사-가맹점 통합 운영 및 O2O 서비스 도입',
    steps: ['가맹점 통합관리', '온라인 주문/예약', '위치기반 매장연결', '통합 마케팅'],
  },
  {
    industry: '모빌리티',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    title: '온·오프라인 연계(O2O) 서비스 플랫폼 구축',
    steps: ['온라인 정비 예약', '위치기반 서비스', 'IoT 차량 데이터 연동', '부품 재고 관리'],
  },
  {
    industry: '리셀링',
    icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
    title: 'C2C 거래 및 검수 프로세스 디지털화',
    steps: ['판매자 상품 등록', '온라인 본사 검수', '구매자 매칭', '통합 정산'],
  },
];

const CaseIcon: React.FC<{ path: string }> = ({ path }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
);

export const UseCasesSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState(0);
    const activeCase = useCases[activeTab];

    return (
        <section className="py-20 md:py-32 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">어떤 비즈니스든, 성공적인 디지털 전환</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        제조, 유통부터 모빌리티, 리셀링까지. OSE-Commerce 2.0은 다양한 산업 분야에 유연하게 적용되어 비즈니스 모델에 최적화된 솔루션을 제공합니다.
                    </p>
                </div>
                <div className="mt-16 max-w-5xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8">
                        {useCases.map((useCase, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`flex items-center px-4 py-3 md:px-6 md:py-3 rounded-full font-bold transition-all duration-300 ${
                                    activeTab === index 
                                        ? 'bg-corporate-blue-700 text-white shadow-lg' 
                                        : 'bg-white text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                <CaseIcon path={useCase.icon} />
                                <span>{useCase.industry}</span>
                            </button>
                        ))}
                    </div>

                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl transition-all duration-500 min-h-[300px]">
                        <h3 className="text-2xl font-bold text-gray-800 text-center">{activeCase.title}</h3>
                        <div className="mt-8 flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
                            {activeCase.steps.map((step, index) => (
                                <React.Fragment key={step}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="bg-corporate-blue-100 text-corporate-blue-700 w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold">{index + 1}</div>
                                        <p className="mt-3 font-semibold text-gray-700">{step}</p>
                                    </div>
                                    {index < activeCase.steps.length - 1 && (
                                        <div className="text-corporate-blue-400 text-2xl transform md:rotate-0 rotate-90">
                                           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
