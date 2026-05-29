import questions from "../../data/questions";

export default function AssessmentPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold">AI Skill Assessment</h1>

      {questions.map((q, index) => (
        <div key={index} className="bg-white shadow rounded-2xl p-6 mt-6">
          <h2 className="text-xl font-semibold">{q.question}</h2>

          <div className="mt-4 space-y-3">
            {q.options.map((option, i) => (
              <button
                key={i}
                className="block border rounded-xl px-4 py-3 w-full text-left hover:bg-blue-50"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}