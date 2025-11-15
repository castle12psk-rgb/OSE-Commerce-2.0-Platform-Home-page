
import React from 'react';

const PainPoint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start space-x-3">
        <div className="flex-shrink-0 pt-1">
            <svg className="w-5 h-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
        </div>
        <span className="text-gray-600">{children}</span>
    </li>
);

const SolutionPoint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start space-x-3">
        <div className="flex-shrink-0 pt-1">
            <svg className="w-5 h-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
        </div>
        <span className="text-gray-700">{children}</span>
    </li>
);

export const WhyOseCommerceSection: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">
                        복잡성은 낮추고, 효율성은 높이고
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        분산된 시스템, 수작업의 반복, 데이터 활용의 부재. OSE-Commerce 2.0은 비즈니스가 마주한 고질적인 문제들을 해결하고 새로운 성장의 기회를 제공합니다.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 transform transition-transform duration-300 hover:-translate-y-2">
                        <h3 className="text-2xl font-bold text-gray-800">기존 방식의 한계 (AS-IS)</h3>
                        <p className="mt-2 text-gray-500">흩어진 채널과 데이터, 반복되는 수작업</p>
                        <ul className="mt-6 space-y-4">
                            <PainPoint>채널별로 분산된 주문, 재고 데이터 통합 관리의 어려움</PainPoint>
                            <PainPoint>가맹점별 운영 현황 실시간 파악 불가로 인한 대응 지연</PainPoint>
                            <PainPoint>엑셀 기반의 수기 정산으로 인한 잦은 오류 및 업무 과중</PainPoint>
                            <PainPoint>고객 데이터가 파편화되어 실질적인 마케팅 활용 불가</PainPoint>
                        </ul>
                    </div>
                    <div className="bg-corporate-blue-50 p-8 rounded-2xl border border-corporate-blue-200 transform transition-transform duration-300 hover:-translate-y-2">
                        <h3 className="text-2xl font-bold text-corporate-blue-900">OSE-Commerce의 해결책 (TO-BE)</h3>
                        <p className="mt-2 text-corporate-blue-700">하나의 플랫폼, 지능적인 통합 운영</p>
                        <ul className="mt-6 space-y-4">
                            <SolutionPoint>클라우드 기반 단일 플랫폼에서 모든 채널 데이터 실시간 통합</SolutionPoint>
                            <SolutionPoint>본사-가맹점-공급사를 잇는 1:N 구조로 투명한 현황 공유</SolutionPoint>
                            <SolutionPoint>주문-재고-정산 프로세스 자동화로 업무 효율성 극대화</SolutionPoint>
                            <SolutionPoint>AI 기반 CRM으로 고객 분석 및 개인화 마케팅 자동 실행</SolutionPoint>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
