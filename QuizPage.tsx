import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import QuestionCard from "@/components/QuestionCard";
import ReviewCard from "@/components/ReviewCard";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export default function QuizPage() {
  const [, setLocation] = useLocation();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("/questions.json");
        const data = await response.json();
        setQuestions(data.questions);
        setAnswers(new Array(data.questions.length).fill(null));
        setLoading(false);
      } catch (error) {
        console.error("Error loading questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الأسئلة...</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <ReviewCard
        questions={questions}
        answers={answers}
        onRestart={() => {
          setCurrentIndex(0);
          setAnswers(new Array(questions.length).fill(null));
          setSubmitted(false);
        }}
      />
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const answeredCount = answers.filter((a) => a !== null).length;

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-purple-600">اختبار لغتي</h1>
            <div className="text-sm text-gray-600 font-semibold">
              {currentIndex + 1} / {questions.length}
            </div>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              selectedAnswer={answers[currentIndex]}
              onAnswerChange={handleAnswer}
              submitted={false}
            />
          )}
        </div>
      </main>

      {/* Navigation Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Navigation Buttons */}
            <div className="flex gap-4 justify-between items-center mb-6">
              <Button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                variant="outline"
                className="px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← السابق
              </Button>

              <div className="text-sm text-gray-600 font-semibold">
                تم الإجابة على {answeredCount} من {questions.length}
              </div>

              {currentIndex === questions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 font-semibold"
                >
                  إرسال الإجابات
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 font-semibold"
                >
                  التالي →
                </Button>
              )}
            </div>

            {/* Question Numbers Grid */}
            <div className="flex gap-2 flex-wrap justify-center">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-9 h-9 rounded-lg font-semibold transition-all text-sm ${
                    index === currentIndex
                      ? "bg-purple-500 text-white shadow-lg"
                      : answers[index] !== null
                      ? "bg-green-100 text-green-700 border border-green-300"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                  title={`السؤال ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
