
import React from 'react';

const CheckListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start">
        <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <span>{children}</span>
    </li>
);

export const PricingSection: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">비즈니스에 최적화된 플랜</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        초기 비용 부담이 적은 구독형부터 비즈니스에 완벽하게 맞춘 구축형까지, 가장 합리적인 방식으로 OSE-Commerce 2.0을 도입하세요.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Subscription Plan */}
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 flex flex-col">
                        <h3 className="text-2xl font-bold text-gray-800">구독형 (Subscription)</h3>
                        <p className="mt-2 text-gray-500">합리적인 월 비용으로 빠르게 시작</p>
                        <p className="mt-6 text-4xl font-black text-gray-900">별도 문의</p>
                        <ul className="mt-8 space-y-4 text-gray-600 flex-grow">
                            <CheckListItem>낮은 초기 도입 비용으로 부담 최소화</CheckListItem>
                            <CheckListItem>AWS 클라우드 기반의 안정적인 인프라 제공</CheckListItem>
                            <CheckListItem>지속적인 기능 업데이트 및 유지보수 지원</CheckListItem>
                            <CheckListItem>비즈니스 성장에 따른 단계별 기능 확장 용이</CheckListItem>
                        </ul>
                        <a href="#contact" className="mt-10 block w-full text-center bg-white text-corporate-blue-700 px-6 py-3 rounded-full font-bold border-2 border-corporate-blue-700 hover:bg-corporate-blue-50 transition-colors">
                            상세 문의하기
                        </a>
                    </div>

                    {/* On-Premise Plan */}
                    <div className="bg-corporate-blue-800 text-white p-8 rounded-2xl shadow-2xl flex flex-col relative ring-2 ring-corporate-blue-500 ring-offset-4 ring-offset-white">
                        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-corporate-blue-500 px-4 py-1.5 rounded-full text-sm font-bold">RECOMMENDED</span>
                        <h3 className="text-2xl font-bold">구축형 (On-Premise)</h3>
                        <p className="mt-2 text-corporate-blue-200">비즈니스 맞춤형 독자 플랫폼 구축</p>
                        <p className="mt-6 text-4xl font-black">별도 협의</p>
                        <ul className="mt-8 space-y-4 text-corporate-blue-100 flex-grow">
                            <CheckListItem>비즈니스 로직에 맞춘 100% 커스터마이징</CheckListItem>
                            <CheckListItem>전담 프로젝트팀의 전문적인 기술 지원</CheckListItem>
                            <CheckListItem>데이터 소유권 및 시스템 독립성 완벽 보장</CheckListItem>
                            <CheckListItem>내/외부 시스템과의 유연하고 심층적인 연동</CheckListItem>
                        </ul>
                        <a href="#contact" className="mt-10 block w-full text-center bg-white text-corporate-blue-800 px-6 py-3 rounded-full font-bold hover:bg-corporate-blue-100 transition-colors">
                            전문가와 상담
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
