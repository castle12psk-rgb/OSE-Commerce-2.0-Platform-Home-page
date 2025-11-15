
import React from 'react';

const Layer: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="relative border-t border-dashed border-gray-300 py-10">
    <span className="absolute -top-4 left-4 bg-corporate-blue-100 text-corporate-blue-800 text-sm font-bold px-3 py-1 rounded-full">{title}</span>
    {children}
  </div>
);

const Block: React.FC<{ title: string; desc: string; isAi?: boolean; id: string }> = ({ title, desc, isAi, id }) => (
  <div id={id} className={`bg-white p-6 rounded-xl shadow-md border ${isAi ? 'border-red-400 bg-red-50' : 'border-gray-200'} h-full flex flex-col justify-center`}>
    <h4 className={`text-lg font-bold ${isAi ? 'text-red-700' : 'text-gray-800'}`}>{title}</h4>
    <p className="text-sm text-gray-500 mt-1">{desc}</p>
  </div>
);

export const ArchitectureSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900">견고하고 유연한 플랫폼 아키텍처</h2>
          <p className="mt-4 text-lg text-gray-600">안정적인 서비스 운영과 비즈니스 확장을 모두 지원하는 전문가 수준의 계층형 시스템 아키텍처를 확인하세요.</p>
        </div>
        <div className="mt-16 relative max-w-5xl mx-auto">
          <svg className="absolute inset-0 w-full h-full z-0" aria-hidden="true">
            <defs>
              <marker id="arrowhead-request" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
              </marker>
              <marker id="arrowhead-data" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#16a34a" />
              </marker>
            </defs>
            {/* L1 -> L2 */}
            <path d="M 25%, 110 C 25%, 150, 25%, 150, 25%, 190" stroke="#3b82f6" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-request)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.2s'}}/>
            <path d="M 75%, 110 C 75%, 150, 75%, 150, 75%, 190" stroke="#3b82f6" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-request)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.4s'}}/>
            {/* L2 -> L3 */}
            <path d="M 50%, 280 C 50%, 320, 50%, 320, 50%, 360" stroke="#3b82f6" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-request)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.6s'}}/>
            {/* L3 -> L4 */}
            <path d="M 50%, 490 C 50%, 530, 50%, 530, 50%, 570" stroke="#3b82f6" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-request)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.8s'}}/>
            {/* L4 <-> DB */}
            <path d="M 50%, 630 C 50%, 630, 75%, 630, 83%, 630" stroke="#3b82f6" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-request)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '1.0s'}}/>
            <path d="M 83%, 650 C 75%, 650, 50%, 650, 50%, 650" stroke="#16a34a" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-data)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '1.2s'}}/>
            {/* Data Flow Up */}
            <path d="M 50%, 570 C 50%, 530, 50%, 530, 50%, 490" stroke="#16a34a" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-data)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '1.4s'}}/>
            <path d="M 50%, 360 C 50%, 320, 50%, 320, 50%, 280" stroke="#16a34a" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-data)" className="animate-draw" style={{strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '1.6s'}}/>
            {/* Data Flow Animation */}
            <path d="M 50%, 650 L 50%, 280" stroke="#16a34a" strokeWidth="4" fill="none" strokeLinecap="round" className="animate-flow opacity-30" style={{strokeDasharray: '10, 20', strokeDashoffset: 2000 }}/>

          </svg>
          <div className="relative z-10 space-y-4">
            <Layer title="Layer 1: User & Access">
              <div className="grid grid-cols-2 gap-8">
                <Block id="l1-user" title="사용자 그룹 & 채널" desc="본사, 가맹점, 일반고객 / Web, App, POS" />
                <Block id="l1-external" title="외부 시스템" desc="PG/VAN, 택배사, 제휴사 연동" />
              </div>
            </Layer>
            <Layer title="Layer 2: Application">
              <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Block id="l2-front" title="Frontend Application" desc="사용자에게 제공되는 UI/UX 인터페이스" />
                <Block id="l2-api" title="Open API Gateway" desc="외부 시스템 연동을 위한 표준 API" />
              </div>
            </Layer>
            <Layer title="Layer 3: Business Logic & Service">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <Block id="l3-main" title="통합 관리 서비스" desc="상품, 주문, 정산, 회원 등 핵심 로직" />
                <Block id="l3-partner" title="파트너 서비스" desc="가맹점, 공급사 전용 기능" />
                <Block id="l3-ai" title="지능형 서비스" desc="AI 분석 기반 추천, 예측 로직" isAi={true}/>
              </div>
            </Layer>
            <Layer title="Layer 4: Core Engine & Data">
              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2">
                  <Block id="l4-core" title="Core Engine" desc="데이터 통합, 인증, AI 분석 엔진" isAi={true} />
                </div>
                <Block id="l4-db" title="통합 데이터베이스" desc="RDBMS (MySQL) / NoSQL (MongoDB)" />
              </div>
            </Layer>
          </div>
        </div>
      </div>
    </section>
  );
};
