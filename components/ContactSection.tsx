
import React from 'react';

export const ContactSection: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900">
                            당신의 비즈니스 혁신, 지금 시작하세요.
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 max-w-lg">
                            OSE-Commerce 2.0 전문가가 귀사의 비즈니스 모델과 목표를 진단하고, 가장 성공적인 디지털 전환 전략을 제안해 드립니다.
                        </p>
                        <div className="mt-8 space-y-4 text-gray-700">
                           <div className="flex items-center">
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-corporate-blue-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                               <span>osang@osangtech.co.kr</span>
                           </div>
                           <div className="flex items-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-corporate-blue-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                              <span>+82 10 8309 7274</span>
                           </div>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
                        <form action="#" method="POST" className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="company-name" className="block text-sm font-bold text-gray-700">회사명</label>
                                    <input type="text" name="company-name" id="company-name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-corporate-blue-500 focus:border-corporate-blue-500" />
                                </div>
                                <div>
                                    <label htmlFor="contact-name" className="block text-sm font-bold text-gray-700">담당자명</label>
                                    <input type="text" name="contact-name" id="contact-name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-corporate-blue-500 focus:border-corporate-blue-500" />
                                </div>
                            </div>
                             <div>
                                <label htmlFor="email" className="block text-sm font-bold text-gray-700">이메일</label>
                                <input type="email" name="email" id="email" autoComplete="email" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-corporate-blue-500 focus:border-corporate-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="phone-number" className="block text-sm font-bold text-gray-700">연락처</label>
                                <input type="text" name="phone-number" id="phone-number" autoComplete="tel" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-corporate-blue-500 focus:border-corporate-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-gray-700">도입 목적 및 문의사항</label>
                                <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-corporate-blue-500 focus:border-corporate-blue-500"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-corporate-blue-700 hover:bg-corporate-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-corporate-blue-500 transition-transform hover:scale-105">
                                    무료 컨설팅 신청
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
