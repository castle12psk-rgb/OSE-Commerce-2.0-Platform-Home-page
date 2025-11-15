import React from 'react';

const CursorIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.34315 2.82843L19.1716 15.6569L14.9289 19.8995L2.09958 7.07107L6.34315 2.82843Z" fill="currentColor"/>
    </svg>
);

export const HeroSection: React.FC = () => {
  return (
    <section className="bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">

          {/* Left Column: Text Content */}
          <div className="pt-24 pb-12 lg:pt-0 lg:pb-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <a href="#" className="text-2xl tracking-tight text-gray-800 mb-8 inline-block">
                <span className="font-black">OSANG</span><span className="font-medium"> TECHNOLOGY</span>
            </a>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
              OSE-Commerce 2.0으로<br/>
              <span className="text-corporate-blue-700">온·오프라인 비즈니스를</span><br/>
              지능적으로 통합하세요
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-xl">
              B2B부터 O2O, D2C까지 모든 커머스를 하나의 플랫폼에서 경험하며 새로운 성장의 기회를 만드세요.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
                <a href="#contact" className="w-full sm:w-auto bg-corporate-blue-700 text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-corporate-blue-800 transition-transform hover:scale-105 shadow-lg">
                  도입 문의하기
                </a>
                <a href="#features" className="w-full sm:w-auto bg-transparent text-gray-700 font-bold px-8 py-3 rounded-full text-lg hover:bg-gray-200 transition-colors">
                  자세히 알아보기
                </a>
            </div>
          </div>
          
          {/* Right Column: Image */}
          <div className="relative hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
                {/* Decorative blobs */}
                <div className="absolute -top-16 -left-16 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"></div>
                <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob" style={{ animationDelay: '2s' }}></div>
                <div className="absolute -bottom-8 left-24 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob" style={{ animationDelay: '4s' }}></div>
                
                {/* Image container */}
                <div className="relative p-4">
                    <img
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400"
                        alt="OSE-Commerce 2.0 Dashboard"
                        className="rounded-2xl shadow-2xl object-cover w-full h-full ring-1 ring-gray-900/10"
                    />
                    
                    {/* Mario Cursor */}
                    <div className="absolute top-[20%] right-[-30px] transform -translate-y-1/2">
                        <div className="relative">
                            <div className="text-blue-500 transform -rotate-12">
                                <CursorIcon />
                            </div>
                            <span className="absolute top-5 left-5 bg-blue-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md whitespace-nowrap">Mario</span>
                        </div>
                    </div>

                    {/* Melissa Cursor */}
                     <div className="absolute bottom-[25%] left-[-30px] transform -translate-y-1/2">
                        <div className="relative">
                            <div className="text-green-500 transform rotate-12">
                                <CursorIcon />
                            </div>
                            <span className="absolute top-5 left-5 bg-green-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md whitespace-nowrap">Melissa</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};