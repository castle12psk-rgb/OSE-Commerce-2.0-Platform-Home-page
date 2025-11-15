
import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
}

// FIX: Moved Icon component declaration before its use in the features array to fix block-scoped variable error.
const Icon: React.FC<{ path: string, path2?: string }> = ({ path, path2 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    {path2 && <path strokeLinecap="round" strokeLinejoin="round" d={path2} />}
  </svg>
);

const features = [
  {
    icon: <Icon path="M15 12a3 3 0 11-6 0 3 3 0 016 0z" path2="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />,
    title: '통합 운영 관리',
    description: '온·오프라인 주문, 재고, 정산, 상품, 가맹점 정보를 하나의 대시보드에서 실시간으로 관리하여 운영 효율을 극대화합니다.',
  },
  {
    icon: <Icon path="M8 9l4-4 4 4m0 6l-4 4-4-4" />,
    title: 'Web EDI 기반 B2B 주문',
    description: '공급사와 가맹점 간의 발주 및 주문 프로세스를 디지털화하여 수작업을 최소화하고 정확도를 높입니다.',
  },
  {
    icon: <Icon path="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />,
    title: 'WMS·실시간 재고 관리',
    description: '다수 창고의 재고를 실시간으로 추적하고 관리하여 과재고 및 결품을 방지하고 물류 비용을 최적화합니다.',
  },
  {
    icon: <Icon path="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
    title: '멀티 가맹점 1:N 구조',
    description: '하나의 본사가 다수의 가맹점 및 공급사를 효율적으로 관리할 수 있는 복합적인 비즈니스 구조를 완벽하게 지원합니다.',
  },
  {
    icon: <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" path2="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />,
    title: 'O2O 위치기반 서비스',
    description: '온라인 주문 후 가까운 오프라인 매장에서 픽업하거나, 지도 기반으로 매장을 찾아 예약하는 등 온·오프라인 경험을 연결합니다.',
  },
  {
    icon: <Icon path="M13 10V3L4 14h7v7l9-11h-7z" />,
    title: 'AI-CRM & 분석',
    description: 'AI가 고객 데이터를 분석하여 매출과 이탈 가능성을 예측하고, 개인화된 상품 추천으로 구매 전환율을 향상시킵니다.',
  },
];

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: delay }}>
        <div className="bg-corporate-blue-100 text-corporate-blue-600 rounded-xl h-16 w-16 flex items-center justify-center mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
);


export const CoreFeaturesSection: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">
                        성장을 위한 모든 것, 하나의 플랫폼에
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        통합 운영부터 AI 기반 분석까지, 성공적인 O2O/D2C 비즈니스를 위해 필요한 모든 핵심 기능을 OSE-Commerce 2.0이 제공합니다.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard 
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            delay={`${index * 0.1}s`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};