
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold">OSE-Commerce 2.0</h3>
            <p className="mt-2 text-gray-400 max-w-md">
              클라우드 기반의 통합 커머스 혁신 플랫폼. 온·오프라인 비즈니스를 지능적으로 통합하여 새로운 성장의 기회를 만듭니다.
            </p>
          </div>
          <div>
            <h4 className="font-semibold tracking-wider uppercase text-gray-300">메뉴</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#why" className="text-gray-400 hover:text-white transition-colors">도입효과</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">핵심기능</a></li>
              <li><a href="#success" className="text-gray-400 hover:text-white transition-colors">성공사례</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors">요금안내</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold tracking-wider uppercase text-gray-300">문의</h4>
            <ul className="mt-4 space-y-2">
              <li className="text-gray-400">osang@osangtech.co.kr</li>
              <li className="text-gray-400">+82 10 8309 7274</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Osang Technology Co., Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
