
import React from 'react';

const techStack = [
  { name: 'AWS Cloud', description: '안정적이고 확장성 높은 클라우드 인프라', logo: '☁️' },
  { name: 'ISMS-P & OWASP', description: '검증된 표준을 준수하는 강력한 보안', logo: '🛡️' },
  { name: 'React & TypeScript', description: '최신 기술 기반의 빠르고 안정적인 UI', logo: '⚛️' },
  { name: 'Open API Gateway', description: '유연한 외부 시스템 연동 및 확장 지원', logo: '↔️' },
  { name: 'Core & AI Engine', description: '독자 개발된 핵심 엔진과 AI 분석 기술', logo: '⚙️' },
  { name: 'MySQL & MongoDB', description: '정형/비정형 데이터에 최적화된 DB 설계', logo: '🗃️' },
];

const TechCard: React.FC<{ name: string; description: string; logo: string; }> = ({ name, description, logo }) => (
    <div className="bg-white p-6 rounded-xl text-center border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all">
        <div className="text-4xl mb-4">{logo}</div>
        <h4 className="font-bold text-lg text-gray-800">{name}</h4>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
    </div>
);


export const TechnologySection: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">신뢰의 기반, 독보적인 기술력</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        안정성과 유연성을 모두 갖춘 최신 기술 스택으로 고객의 비즈니스를 안전하고 강력하게 지원합니다.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
                    {techStack.map((tech) => (
                        <TechCard key={tech.name} {...tech} />
                    ))}
                </div>
            </div>
        </section>
    );
};
