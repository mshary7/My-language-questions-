import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import QuestionCard from "./QuestionCard";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface ReviewCardProps {
  questions: Question[];
  answers: (number | null)[];
  onRestart: () => void;
}

export default function ReviewCard({
  questions,
  answers,
  onRestart,
}: ReviewCardProps) {
  const [, setLocation] = useLocation();
  
  const correctCount = answers.filter((a, i) => a === questions[i]?.correct).length;
  const percentage = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-purple-600 text-center">
            نتائج الاختبار
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Score Card */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="mb-6">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-4xl font-bold text-white">{percentage}%</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {correctCount} من {questions.length}
              </h2>
              <p className="text-gray-600">
                لقد أجبت بشكل صحيح على {correctCount} أسئلة من أصل {questions.length}
              </p>
            </div>

            {/* Performance Message */}
            <div className="mb-6 p-4 rounded-lg bg-gray-50">
              {percentage >= 80 && (
                <p className="text-lg font-semibold text-green-600">
                  ممتاز! أداء رائع جداً 🎉
                </p>
              )}
              {percentage >= 60 && percentage < 80 && (
                <p className="text-lg font-semibold text-blue-600">
                  جيد جداً! استمر في التحسن 👍
                </p>
              )}
              {percentage >= 40 && percentage < 60 && (
                <p className="text-lg font-semibold text-yellow-600">
                  جيد! لكن يمكنك التحسن أكثر 💪
                </p>
              )}
              {percentage < 40 && (
                <p className="text-lg font-semibold text-orange-600">
                  حاول مرة أخرى وركز على الشروحات 📚
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                onClick={onRestart}
                className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-2 rounded-lg font-semibold"
              >
                إعادة الاختبار
              </Button>
              <Button
                onClick={() => setLocation("/")}
                variant="outline"
                className="px-8 py-2 rounded-lg font-semibold"
              >
                الصفحة الرئيسية
              </Button>
            </div>
          </div>
        </div>

        {/* Review Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            مراجعة الأسئلة والإجابات
          </h3>
          <div className="space-y-4">
            {questions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                questionNumber={index + 1}
                selectedAnswer={answers[index]}
                submitted={true}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>© 2025 اختبار لغتي التفاعلي</p>
        </div>
      </footer>
    </div>
  );
}
