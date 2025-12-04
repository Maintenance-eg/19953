import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSlider from './components/HeroSlider';
import ServicesGrid from './components/ServicesGrid';
import TestimonialsSlider from './components/TestimonialsSlider';
import AIChatWidget from './components/AIChatWidget';
import FloatingCallButton from './components/FloatingCallButton';
import { Page, BrandPageContent } from './types';
import { SERVICES, HOTLINE, TOSHIBA_CONTENT, KIRIAZI_CONTENT, BRANDS } from './constants';
import { Phone, CheckCircle, AlertTriangle, ShieldCheck, Users, Clock, Award, ChevronRight, Truck, Wrench, Headset, MapPin, BadgeCheck, Search, ArrowLeft, Building2 } from 'lucide-react';
import * as Icons from 'lucide-react';

// --- NEW INTERNAL PAGE COMPONENTS ---

const BrandPage: React.FC<{ content: BrandPageContent; onBack: () => void }> = ({ content, onBack }) => (
  <div className="min-h-screen bg-slate-50 pt-8 pb-12">
    <div className="max-w-7xl mx-auto px-4">
      <div className="py-4">
        <button 
          onClick={onBack}
          className="text-slate-500 hover:text-primary font-medium flex items-center gap-2 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          العودة للرئيسية
        </button>
      </div>

      {/* Hero Header */}
      <div className="bg-slate-900 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl mb-8 md:mb-12 relative isolate">
        <div className="absolute inset-0 z-0 opacity-20">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="url(#grad1)" />
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#1e3a8a', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute -right-20 -top-20 z-0 opacity-10">
           <Award className="w-64 h-64 md:w-96 md:h-96 text-white rotate-12" strokeWidth={0.5} />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-8 md:p-20">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 mb-6 border border-white/20">
              <BadgeCheck className="text-secondary w-3 h-3 md:w-4 md:h-4" />
              <span className="text-xs md:text-sm font-semibold tracking-wide">قسم متخصص ومعتمد</span>
            </div>
            <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">{content.title}</h1>
            <p className="text-base md:text-xl text-slate-300 max-w-lg leading-relaxed">{content.description}</p>
          </div>
          <div className="hidden md:flex justify-end">
             <div className="w-64 h-64 bg-gradient-to-tr from-secondary to-primary rounded-full opacity-20 blur-3xl absolute right-20 top-20 animate-pulse"></div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
           <div className="lg:col-span-2 space-y-8 md:space-y-12">
             <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
               <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 md:mb-6 border-b border-gray-100 pb-4">نبذة عن القسم</h2>
               <p className="text-gray-600 leading-8 text-base md:text-lg">{content.aboutText}</p>
             </div>
             
             <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg md:text-xl text-slate-800 mb-6 md:mb-8 flex items-center gap-2">
                  <Wrench className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  الأجهزة المشمولة بالصيانة:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.devices.map((device, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                      <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-secondary rounded-full flex-shrink-0"></div>
                      <span className="text-slate-700 font-medium text-sm md:text-base">{device}</span>
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 md:p-8 text-white shadow-lg">
                <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8">لماذا تختار {content.title}؟</h3>
                <div className="grid grid-cols-1 gap-4 md:gap-6">
                  {content.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 md:gap-4">
                      <div className="bg-secondary/20 p-1.5 rounded-full text-secondary mt-1">
                        <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <p className="text-slate-200 text-base md:text-lg">{feature}</p>
                    </div>
                  ))}
                </div>
             </div>
           </div>

           {/* Sidebar CTA */}
           <div className="lg:col-span-1">
             <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xl sticky top-28">
               <div className="text-center mb-6 md:mb-8">
                 <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-4 text-primary animate-pulse">
                    <Headset className="w-8 h-8 md:w-10 md:h-10" />
                 </div>
                 <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2">هل تواجه عطلاً؟</h3>
                 <p className="text-gray-500 text-sm">تواصل مباشرة مع مهندسي {content.title}</p>
               </div>
               
               <a 
                 href={`tel:${HOTLINE}`} 
                 className="block w-full bg-secondary hover:bg-blue-600 text-white text-center font-bold py-4 md:py-5 rounded-xl shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-1 mb-6 text-xl md:text-2xl"
               >
                 {HOTLINE}
               </a>
               
               <div className="space-y-3 md:space-y-4 pt-6 border-t border-gray-100">
                 <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                   <Clock className="w-4 h-4 text-primary" />
                   <span>خدمة متوفرة 24/7</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                   <Truck className="w-4 h-4 text-primary" />
                   <span>تغطية شاملة لجميع المحافظات</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                   <ShieldCheck className="w-4 h-4 text-primary" />
                   <span>ضمان معتمد وحقيقي</span>
                 </div>
               </div>
             </div>
           </div>
      </div>
    </div>
  </div>
);

const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-white">
    {/* Header */}
    <div className="relative h-[300px] md:h-[400px] bg-slate-900 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
      <Building2 className="absolute text-white/5 w-[300px] h-[300px] md:w-[500px] md:h-[500px] -right-20 -bottom-20 md:-right-40 md:-bottom-40 rotate-12" strokeWidth={0.5} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center text-center">
        <span className="text-secondary font-bold tracking-widest uppercase mb-2 md:mb-4 text-sm">قصتنا</span>
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-4 md:mb-6">من نحن</h1>
        <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">بي تك - الإسم الأول في عالم صيانة الأجهزة المنزلية منذ أكثر من 20 عاماً.</p>
      </div>
    </div>

    {/* Vision & Mission */}
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 md:mb-8 leading-tight">
            نحن نعيد الحياة <br />
            <span className="text-primary">لأجهزتك المنزلية</span>
          </h2>
          <p className="text-gray-600 leading-7 md:leading-8 mb-6 md:mb-8 text-base md:text-lg text-justify">
            نسعى في بي تك لأن نكون الخيار الأول والموثوق لكل أسرة مصرية عند الحاجة لصيانة الأجهزة المنزلية. نحن نؤمن بأن الصيانة ليست مجرد إصلاح عطل، بل هي استعادة لكفاءة وأداء الجهاز ليعمل كالجديد تماماً.
          </p>
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-2 md:p-3 rounded-xl text-primary">
                 <BadgeCheck className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base md:text-lg">قطع غيار أصلية</h4>
                <p className="text-gray-600 text-sm md:text-base">نستخدم فقط قطع الغيار الأصلية لضمان عمر أطول للجهاز.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-2 md:p-3 rounded-xl text-primary">
                 <Users className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base md:text-lg">فريق هندسي محترف</h4>
                <p className="text-gray-600 text-sm md:text-base">مهندسون وفنيون مدربون على أعلى مستوى من الكفاءة.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 md:gap-6">
           <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 text-center transform hover:-translate-y-2 transition-transform duration-300">
              <Users className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-3 md:mb-4" />
              <h3 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-2">+50k</h3>
              <p className="text-gray-500 font-medium text-sm md:text-base">عميل سعيد</p>
           </div>
           <div className="bg-slate-900 p-6 md:p-8 rounded-3xl shadow-lg border border-gray-800 text-center transform translate-y-8 hover:translate-y-6 transition-transform duration-300">
              <Clock className="w-10 h-10 md:w-12 md:h-12 text-secondary mx-auto mb-3 md:mb-4" />
              <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-2">24/7</h3>
              <p className="text-slate-400 font-medium text-sm md:text-base">دعم متواصل</p>
           </div>
           <div className="bg-secondary/10 p-6 md:p-8 rounded-3xl shadow-lg border border-secondary/20 text-center transform hover:-translate-y-2 transition-transform duration-300">
              <Award className="w-10 h-10 md:w-12 md:h-12 text-secondary mx-auto mb-3 md:mb-4" />
              <h3 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-2">20+</h3>
              <p className="text-gray-500 font-medium text-sm md:text-base">سنة خبرة</p>
           </div>
           <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 text-center transform translate-y-8 hover:translate-y-6 transition-transform duration-300">
              <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-3 md:mb-4" />
              <h3 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-2">100%</h3>
              <p className="text-gray-500 font-medium text-sm md:text-base">ضمان حقيقي</p>
           </div>
        </div>
      </div>
    </div>
  </div>
);

const AllServicesPage: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen bg-slate-50 pt-8 pb-12">
    <div className="max-w-7xl mx-auto px-4">
      <div className="py-8 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6">جميع خدمات الصيانة</h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          سواء كنت تواجه مشكلة في الغسالة، الثلاجة، أو التكييف، لدينا الخبراء والتقنيات اللازمة لإعادتها للعمل بكفاءة.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-8 md:mt-12">
        {SERVICES.map((service) => {
             // Map service icon strings to specific Lucide components
             let IconComponent: any = (Icons as any).Wrench;
             switch (service.icon) {
               case 'washing-machine': IconComponent = (Icons as any).WashingMachine || (Icons as any).Waves; break;
               case 'refrigerator': IconComponent = (Icons as any).Refrigerator || (Icons as any).Box; break;
               case 'snowflake': IconComponent = (Icons as any).Snowflake; break;
               case 'wind': IconComponent = (Icons as any).AirVent || (Icons as any).Wind; break;
               case 'flame': IconComponent = (Icons as any).Flame; break;
               case 'droplets': IconComponent = (Icons as any).Dishwasher || (Icons as any).Droplets; break;
               case 'thermometer': IconComponent = (Icons as any).Heater || (Icons as any).Thermometer; break;
               case 'zap': IconComponent = (Icons as any).Microwave || (Icons as any).Zap; break;
               case 'tv': IconComponent = (Icons as any).Tv || (Icons as any).Monitor; break;
               case 'fan': IconComponent = (Icons as any).Fan; break;
               default: IconComponent = (Icons as any).Wrench;
             }

          return (
          <div key={service.id} className="bg-white rounded-2xl md:rounded-3xl shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 group flex flex-col">
             {/* Icon Header */}
             <div className="h-40 md:h-48 bg-slate-50 flex items-center justify-center relative overflow-hidden group-hover:bg-primary/5 transition-colors">
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-400 via-gray-100 to-white"></div>
               <IconComponent className="w-16 h-16 md:w-20 md:h-20 text-slate-400 group-hover:text-primary relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12" strokeWidth={1} />
             </div>
             
             <div className="p-6 md:p-8 flex-1 flex flex-col">
               <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 md:mb-4">{service.title}</h3>
               <p className="text-gray-600 mb-6 md:mb-8 leading-relaxed flex-1 text-sm md:text-base">{service.description}</p>
               <button 
                 onClick={() => onNavigate(service.page)}
                 className="w-full bg-white border-2 border-slate-100 hover:border-secondary hover:bg-secondary hover:text-white text-slate-700 font-bold py-3 md:py-4 rounded-xl transition-all flex items-center justify-center gap-2 group-hover:shadow-lg text-sm md:text-base"
               >
                 حجز صيانة
                 <ChevronRight className="w-4 h-4 md:w-5 md:h-5 rtl:rotate-180" />
               </button>
             </div>
          </div>
        )})}
      </div>
    </div>
  </div>
);

const AllBrandsPage: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredBrands = BRANDS.filter(brand => 
    brand.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-12 md:pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 md:mb-6">ماركات عالمية نتميز بصيانتها</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg mb-8 md:mb-10">
             نحن مركز خدمة معتمد لأكبر الماركات العالمية. ابحث عن ماركة جهازك لنقدم لك الدعم المناسب.
          </p>
          
          <div className="max-w-xl mx-auto relative group">
            <Search className="absolute top-1/2 right-5 -translate-y-1/2 text-gray-400 w-5 h-5 md:w-6 md:h-6 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="ابحث عن اسم الماركة..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-6 pr-14 py-4 md:py-5 rounded-full border-2 border-gray-200 shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none text-base md:text-lg transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredBrands.map((brand) => (
            <div 
              key={brand.id}
              onClick={() => brand.page !== Page.HOME && brand.page !== Page.CONTACT ? onNavigate(brand.page) : onNavigate(Page.CONTACT)}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl shadow-sm cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-white border border-gray-100"
            >
              <div className={`h-32 md:h-48 ${brand.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500"></div>
                <Award className="absolute -bottom-8 -right-8 text-white/10 w-32 h-32 md:w-40 md:h-40 transform rotate-12 group-hover:scale-110 transition-transform duration-700" />
                
                <h3 className="text-xl md:text-2xl font-black text-white z-10 tracking-wider text-center px-4 drop-shadow-md">
                  {brand.name.replace('صيانة ', '')}
                </h3>
              </div>
              <div className="p-5 md:p-6">
                <p className="text-gray-600 text-xs md:text-sm mb-4 md:mb-6 h-8 md:h-10 line-clamp-2 font-medium">
                  {brand.description}
                </p>
                <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                  <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold">صيانة فورية</span>
                  {brand.page !== Page.CONTACT && brand.page !== Page.HOME ? (
                    <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 text-primary group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <Phone className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PrivacyPolicyPage: React.FC = () => (
  <div className="min-h-screen bg-slate-50 pt-12 md:pt-24 pb-12">
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-12">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 md:mb-8 border-b pb-4 md:pb-6">سياسة الخصوصية</h1>
        
        <div className="space-y-8 md:space-y-10 text-gray-700 leading-8">
          <section>
            <h2 className="text-lg md:text-xl font-bold text-primary mb-4 flex items-center gap-2">
              <span className="w-2 h-6 md:h-8 bg-secondary rounded-full"></span>
              1. مقدمة
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              نحرص في بي تك لصيانة الاجهزة المنزلية (19953) على حماية خصوصية بيانات عملائنا. توضح هذه الوثيقة كيفية جمع واستخدام وحماية البيانات الشخصية التي تقدمها لنا عند استخدام موقعنا أو الاتصال بنا.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-bold text-primary mb-4 flex items-center gap-2">
               <span className="w-2 h-6 md:h-8 bg-secondary rounded-full"></span>
               2. البيانات التي نجمعها
            </h2>
            <ul className="list-disc pr-6 space-y-2 text-gray-600 text-sm md:text-base">
              <li>البيانات الشخصية: الاسم، رقم الهاتف، العنوان، والبريد الإلكتروني.</li>
              <li>بيانات الجهاز: نوع الجهاز، الموديل، ووصف العطل.</li>
              <li>سجلات الاتصال: المحادثات مع خدمة العملاء لغرض تحسين الجودة.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-bold text-primary mb-4 flex items-center gap-2">
               <span className="w-2 h-6 md:h-8 bg-secondary rounded-full"></span>
               3. كيف نستخدم بياناتك
            </h2>
            <p className="text-gray-600 text-sm md:text-base">نستخدم البيانات فقط للأغراض التالية:</p>
            <ul className="list-disc pr-6 space-y-2 mt-2 text-gray-600 text-sm md:text-base">
              <li>تنسيق مواعيد الصيانة وإرسال الفنيين.</li>
              <li>التواصل معك بخصوص حالة الطلب أو العروض الخاصة.</li>
              <li>تحسين جودة خدماتنا وموقعنا الإلكتروني.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  </div>
);


// --- EXISTING COMPONENTS (ServiceDetail, ContactPage) ---

const ServiceDetail: React.FC<{ serviceId: string; onBack: () => void }> = ({ serviceId, onBack }) => {
  const service = SERVICES.find(s => s.page === serviceId);

  if (!service) return <div>Service not found</div>;

  // Determine Icon Component dynamically
  let IconComponent: any = (Icons as any).Wrench;
  switch (service.icon) {
    case 'washing-machine': IconComponent = (Icons as any).WashingMachine || (Icons as any).Waves; break;
    case 'refrigerator': IconComponent = (Icons as any).Refrigerator || (Icons as any).Box; break;
    case 'snowflake': IconComponent = (Icons as any).Snowflake; break;
    case 'wind': IconComponent = (Icons as any).AirVent || (Icons as any).Wind; break;
    case 'flame': IconComponent = (Icons as any).Flame; break;
    case 'droplets': IconComponent = (Icons as any).Dishwasher || (Icons as any).Droplets; break;
    case 'thermometer': IconComponent = (Icons as any).Heater || (Icons as any).Thermometer; break;
    case 'zap': IconComponent = (Icons as any).Microwave || (Icons as any).Zap; break;
    case 'tv': IconComponent = (Icons as any).Tv || (Icons as any).Monitor; break;
    case 'fan': IconComponent = (Icons as any).Fan; break;
    default: IconComponent = (Icons as any).Wrench;
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="py-4">
          <button 
            onClick={onBack}
            className="text-slate-500 hover:text-primary font-medium flex items-center gap-2 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            العودة لجميع الخدمات
          </button>
        </div>
        
        <div className="bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          {/* Header Icon Header */}
          <div className="h-[250px] md:h-[350px] relative bg-slate-900 overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
             {/* Huge Faint Icon */}
             <IconComponent className="w-64 h-64 md:w-96 md:h-96 text-white/5 absolute -right-10 -bottom-10 rotate-12" strokeWidth={0.5} />
             
             <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 flex flex-col justify-center h-full">
               <div className="inline-flex items-center gap-2 text-secondary font-bold tracking-wider uppercase mb-2 md:mb-4">
                 <Wrench className="w-3 h-3 md:w-4 md:h-4" />
                 <span className="text-xs md:text-sm">خدمة صيانة شاملة</span>
               </div>
               <h1 className="text-3xl md:text-6xl font-extrabold text-white mb-4 md:mb-6">{service.title}</h1>
               <p className="text-base md:text-xl text-slate-300 max-w-2xl font-light">{service.description}</p>
             </div>
          </div>

          <div className="p-6 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <div className="lg:col-span-2">
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 md:mb-6 flex items-center gap-2">
                <span className="w-1 h-6 md:h-8 bg-primary rounded-full"></span>
                تفاصيل الخدمة
              </h3>
              <p className="text-gray-600 leading-7 md:leading-9 text-base md:text-lg mb-8 md:mb-12 text-justify">
                {service.longDescription}
              </p>

              <div className="bg-red-50 p-6 md:p-8 rounded-2xl border border-red-100 mb-8 md:mb-10">
                <h4 className="font-bold text-red-800 mb-4 md:mb-6 flex items-center gap-3 text-lg md:text-xl">
                  <div className="bg-red-200 p-2 rounded-lg">
                    <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-red-700" />
                  </div>
                  أعطال شائعة تستدعي الصيانة الفورية:
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {service.commonFaults.map((fault, index) => (
                    <li key={index} className="flex items-start gap-3 text-red-900/80 font-medium text-sm md:text-base">
                      <div className="mt-1.5 w-1.5 h-1.5 md:w-2 md:h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                      <span>{fault}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 md:mb-6">مميزات خدمة بي تك:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
                 <div className="p-4 bg-slate-50 rounded-xl text-center">
                    <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
                    <h5 className="font-bold text-slate-800 text-sm md:text-base">ضمان معتمد</h5>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-xl text-center">
                    <Clock className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
                    <h5 className="font-bold text-slate-800 text-sm md:text-base">صيانة فورية</h5>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-xl text-center">
                    <Users className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
                    <h5 className="font-bold text-slate-800 text-sm md:text-base">فنيين متخصصين</h5>
                 </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl sticky top-28">
                <div className="text-center mb-6 md:mb-8">
                  <span className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest">احجز الآن</span>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-800 mt-2 mb-4">صيانة {service.title}</h3>
                  <p className="text-gray-500 text-xs md:text-sm">للحجز الفوري يرجى الاتصال على الخط الساخن</p>
                </div>
                
                <div className="bg-gradient-to-br from-secondary to-primary p-6 rounded-2xl text-center shadow-lg shadow-blue-200 mb-6">
                   <p className="text-white/90 font-medium mb-4 text-xs md:text-sm">
                     نحن نعتمد نظام الحجز الهاتفي المباشر لضمان سرعة الاستجابة وتحديد العطل بدقة.
                   </p>
                   <a 
                     href={`tel:${HOTLINE}`} 
                     className="w-full bg-white text-primary font-bold py-3 md:py-4 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-3 text-lg md:text-xl"
                   >
                     <Phone className="w-5 h-5 md:w-6 md:h-6" />
                     {HOTLINE}
                   </a>
                   <p className="mt-4 text-[10px] md:text-xs text-white/70 font-medium">متاحون 24 ساعة طوال أيام الأسبوع</p>
                </div>

                <div className="flex items-center justify-center gap-2 text-gray-400 text-[10px] md:text-xs">
                  <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" />
                  <span>تطبق الشروط والأحكام</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC = () => (
    <div className="min-h-screen bg-slate-50 pt-12 md:pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
            <span className="text-secondary font-bold tracking-wider uppercase text-xs md:text-sm">تواصل معنا</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 md:mb-12 mt-2">نحن هنا لمساعدتك</h1>
            
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-8 md:mb-12">
                <div className="p-8 md:p-12">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                    <Phone className="w-8 h-8 md:w-10 md:h-10 text-secondary" />
                  </div>
                  <p className="text-lg md:text-xl mb-4 text-gray-500 font-medium">الخط الساخن الموحد</p>
                  <a href={`tel:${HOTLINE}`} className="text-4xl md:text-8xl font-black text-slate-900 tracking-tighter block mb-8 md:mb-12 hover:text-secondary transition-colors">
                      {HOTLINE}
                  </a>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center border-t border-gray-100 pt-8 md:pt-12">
                      <div>
                          <Headset className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
                          <h3 className="font-bold text-base md:text-lg mb-1 text-slate-800">خدمة العملاء</h3>
                          <p className="text-gray-500 text-xs md:text-sm">متاحون 7 أيام في الأسبوع</p>
                      </div>
                       <div>
                          <Wrench className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
                          <h3 className="font-bold text-base md:text-lg mb-1 text-slate-800">الدعم الفني</h3>
                          <p className="text-gray-500 text-xs md:text-sm">من 9 صباحاً حتى 10 مساءً</p>
                      </div>
                       <div>
                          <div className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3 flex items-center justify-center font-bold text-lg md:text-xl">@</div>
                          <h3 className="font-bold text-base md:text-lg mb-1 text-slate-800">البريد الإلكتروني</h3>
                          <p className="text-gray-500 text-xs md:text-sm font-sans">info@19953.com</p>
                      </div>
                  </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="p-4 md:p-6 bg-slate-900 text-white flex justify-between items-center">
                <div className="text-right">
                   <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 text-secondary" />
                    نطاق التغطية
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm mt-1">نصلك أينما كنت في جميع محافظات الجمهورية</p>
                </div>
                <div className="hidden md:block text-slate-500 text-xs">
                   * القاهرة - الجيزة - الإسكندرية - الدلتا - الصعيد
                </div>
              </div>
              <div className="w-full h-64 md:h-96 bg-gray-100 relative group">
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors pointer-events-none"></div>
                <iframe 
                   width="100%" 
                   height="100%" 
                   frameBorder="0" 
                   style={{ border: 0 }}
                   src="https://maps.google.com/maps?q=Cairo,Egypt&t=&z=10&ie=UTF8&iwloc=&output=embed"
                   allowFullScreen
                   title="Map of Service Areas"
                   className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                 ></iframe>
              </div>
            </div>
        </div>
    </div>
);

// --- MAIN APP ---

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && Object.values(Page).includes(hash as Page)) {
        setCurrentPage(hash as Page);
      } else {
        setCurrentPage(Page.HOME);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: Page) => {
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  const isServicePage = [
    Page.WASHING_MACHINES, Page.REFRIGERATORS, Page.DEEP_FREEZERS, Page.AIR_CONDITIONERS, 
    Page.STOVES, Page.DISHWASHERS, Page.HEATERS, Page.MICROWAVES, Page.SCREENS, Page.DRYERS
  ].includes(currentPage);

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-white">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={navigate} 
      />

      <main className="flex-grow pt-32 md:pt-40">
        {currentPage === Page.HOME && (
          <>
            <HeroSlider onNavigate={navigate} />
            
            {/* Why Us Section - Redesigned */}
            <section className="py-16 md:py-24 bg-white relative overflow-hidden">
               {/* Subtle background decoration */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

               <div className="max-w-7xl mx-auto px-4 relative z-10">
                 <div className="text-center mb-12 md:mb-20">
                   <span className="text-secondary font-bold tracking-wider text-xs md:text-sm uppercase mb-2 block">لماذا نحن؟</span>
                   <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 md:mb-6">التميز في كل تفصيلة</h2>
                   <div className="w-16 h-1.5 md:w-20 bg-secondary mx-auto rounded-full"></div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {[
                      { icon: Truck, title: 'سرعة استجابة', desc: 'نصلك في نفس اليوم بفضل أسطولنا المنتشر في جميع المحافظات.' },
                      { icon: ShieldCheck, title: 'ضمان حقيقي', desc: 'شهادة ضمان معتمدة على قطع الغيار والصيانة لراحة بالك التامة.' },
                      { icon: Headset, title: 'دعم 24/7', desc: 'فريق خدمة عملاء متخصص جاهز للرد على استفساراتك في أي وقت.' }
                    ].map((item, idx) => (
                      <div key={idx} className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-slate-50 border border-slate-100 text-center hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-sm group-hover:shadow-md border border-slate-100 group-hover:border-secondary/20 transition-all">
                          <item.icon className="w-8 h-8 md:w-10 md:h-10 text-slate-600 group-hover:text-secondary transition-colors" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-slate-800">{item.title}</h3>
                        <p className="text-gray-500 leading-relaxed text-base md:text-lg">{item.desc}</p>
                      </div>
                    ))}
                 </div>
               </div>
            </section>

            <ServicesGrid onNavigate={navigate} />

            {/* General Maintenance Info Section - Redesigned */}
            <section className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0"></div>
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
               
               <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-10 md:gap-16 relative z-10">
                  {/* Visual Element */}
                  <div className="lg:w-1/2 w-full hidden md:block">
                    <div className="relative group">
                       <div className="absolute inset-0 bg-secondary/30 rounded-3xl blur-2xl transform rotate-3 group-hover:rotate-6 transition-transform"></div>
                       <div className="bg-slate-800 rounded-3xl p-1 shadow-2xl relative overflow-hidden border border-slate-700">
                          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-12 flex items-center justify-center h-96 relative overflow-hidden">
                             <Wrench className="w-48 h-48 text-slate-700 opacity-50 group-hover:text-secondary/20 transition-colors duration-500" />
                             {/* Floating badges */}
                             <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-lg animate-bounce">
                                <Award className="w-8 h-8 text-secondary" />
                             </div>
                             <div className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-lg animate-pulse delay-75">
                                <ShieldCheck className="w-8 h-8 text-green-400" />
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="lg:w-1/2 text-center lg:text-right">
                    <span className="text-secondary font-bold tracking-wider uppercase mb-2 block text-sm">نصائح الخبراء</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-6 md:mb-8 leading-tight">أهمية الصيانة الدورية <br /><span className="text-slate-400">تحافظ على استثمارك</span></h2>
                    <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 font-light">
                      تجاهل الأعطال الصغيرة اليوم قد يكلفك الكثير غداً. الصيانة الوقائية ليست مجرد خيار، بل هي ضرورة لضمان كفاءة أجهزتك وسلامة أسرتك.
                    </p>
                    
                    <div className="space-y-4 md:space-y-6 mb-8 md:mb-10 text-right">
                      <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                        <div className="bg-green-500/20 p-2 rounded-lg text-green-400"><CheckCircle className="w-5 h-5 md:w-6 md:h-6" /></div>
                        <span className="text-base md:text-lg">توفير ما يصل إلى 30% من استهلاك الكهرباء</span>
                      </div>
                      <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                        <div className="bg-secondary/20 p-2 rounded-lg text-secondary"><CheckCircle className="w-5 h-5 md:w-6 md:h-6" /></div>
                        <span className="text-base md:text-lg">إطالة العمر الافتراضي للجهاز لسنوات إضافية</span>
                      </div>
                    </div>

                    <a href={`tel:${HOTLINE}`} className="inline-flex items-center gap-3 bg-white text-slate-900 px-6 md:px-8 py-3 md:py-4 rounded-full font-bold hover:bg-slate-200 transition-colors shadow-lg shadow-white/10 text-base md:text-lg">
                      <Phone className="w-5 h-5" />
                      استشر خبيراً مجاناً
                    </a>
                  </div>
               </div>
            </section>

            {/* CTA Strip */}
            <div className="bg-secondary py-12 md:py-20 text-white text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-blue-600"></div>
              {/* Pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <div className="relative z-10 max-w-4xl mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 tracking-tight">جاهزون لخدمتك الآن</h2>
                <p className="text-lg md:text-2xl text-blue-100 mb-8 md:mb-12 font-light">فريقنا الهندسي المتنقل بالقرب منك في جميع المحافظات</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
                   <a href={`tel:${HOTLINE}`} className="w-full sm:w-auto bg-white text-secondary px-8 md:px-12 py-4 md:py-5 rounded-full font-bold text-xl md:text-2xl hover:bg-slate-50 transition-all shadow-xl hover:-translate-y-1 inline-flex items-center justify-center gap-3">
                    <Phone className="w-6 h-6 md:w-7 md:h-7" />
                    {HOTLINE}
                  </a>
                  <button onClick={() => navigate(Page.ALL_SERVICES)} className="w-full sm:w-auto bg-blue-700 text-white border border-blue-500 px-8 md:px-12 py-4 md:py-5 rounded-full font-bold text-lg md:text-xl hover:bg-blue-800 transition-all inline-flex items-center justify-center gap-3">
                    عرض الخدمات
                  </button>
                </div>
              </div>
            </div>
            
            <TestimonialsSlider />
          </>
        )}

        {isServicePage && (
            <ServiceDetail serviceId={currentPage} onBack={() => navigate(Page.ALL_SERVICES)} />
        )}
        
        {currentPage === Page.BRAND_TOSHIBA && (
          <BrandPage content={TOSHIBA_CONTENT} onBack={() => navigate(Page.HOME)} />
        )}
        
        {currentPage === Page.BRAND_KIRIAZI && (
          <BrandPage content={KIRIAZI_CONTENT} onBack={() => navigate(Page.HOME)} />
        )}
        
        {currentPage === Page.ALL_BRANDS && (
          <AllBrandsPage onNavigate={navigate} />
        )}

        {currentPage === Page.CONTACT && <ContactPage />}
        
        {currentPage === Page.ABOUT_US && <AboutPage />}
        
        {currentPage === Page.ALL_SERVICES && <AllServicesPage onNavigate={navigate} />}
        
        {currentPage === Page.PRIVACY_POLICY && <PrivacyPolicyPage />}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingCallButton />
      <AIChatWidget />
    </div>
  );
}

export default App;