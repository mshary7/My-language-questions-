import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      {/* صندوق المحتوى الأبيض */}
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-md w-full text-center">
        {/* العنوان */}
        <h1 className="text-4xl md:text-5xl font-bold text-purple-500 mb-4">
          اختبار لغتي التفاعلي
        </h1>

        {/* الوصف */}
        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
          يحتوي هذا الاختبار على <span className="font-semibold">211 سؤال</span> في اللغة العربية
        </p>

        {/* زر البدء */}
        <button
          onClick={() => setLocation("/quiz")}
          className="relative inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          ابدأ الاختبار
          <span className="bg-yellow-400 text-purple-600 font-bold rounded-full w-6 h-6 flex items-center justify-center text-sm">
            6
          </span>
        </button>
      </div>
    </div>
  );
}
