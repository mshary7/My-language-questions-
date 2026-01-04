interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedAnswer: number | null;
  onAnswerChange?: (answerIndex: number) => void;
  submitted?: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  selectedAnswer,
  onAnswerChange,
  submitted = false,
}: QuestionCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* رأس البطاقة */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-bold text-purple-600">{questionNumber}</span>
          </div>
          <h3 className="text-white text-lg font-semibold flex-1">
            {question.question}
          </h3>
        </div>
      </div>

      {/* الخيارات */}
      <div className="p-6">
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correct;
            const showCorrect = submitted && isCorrect;
            const showIncorrect = submitted && isSelected && !isCorrect;

            return (
              <label
                key={index}
                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  showCorrect
                    ? "border-green-500 bg-green-50"
                    : showIncorrect
                    ? "border-red-500 bg-red-50"
                    : isSelected
                    ? "border-purple-400 bg-purple-50"
                    : "border-gray-200 hover:border-purple-300 bg-white"
                }`}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={index}
                  checked={isSelected}
                  onChange={() => onAnswerChange?.(index)}
                  disabled={submitted}
                  className="w-5 h-5 text-purple-600 cursor-pointer"
                />
                <span
                  className={`mr-4 text-base font-medium ${
                    showCorrect
                      ? "text-green-700"
                      : showIncorrect
                      ? "text-red-700"
                      : "text-gray-700"
                  }`}
                >
                  {option}
                </span>
                {showCorrect && (
                  <span className="mr-auto text-green-600 font-semibold">✓</span>
                )}
                {showIncorrect && (
                  <span className="mr-auto text-red-600 font-semibold">✗</span>
                )}
              </label>
            );
          })}
        </div>

        {/* الشرح بعد الإرسال */}
        {submitted && (
          <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <p className="text-sm font-semibold text-blue-900 mb-2">الشرح:</p>
            <p className="text-blue-800 leading-relaxed text-sm">{question.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
