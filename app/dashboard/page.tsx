export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
        <div className="bg-white shadow rounded-2xl p-6">
          <h2 className="text-2xl font-semibold">AI Skill Assessment</h2>
          <p className="mt-2">Analyze strengths and career potential.</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-6">
          <h2 className="text-2xl font-semibold">Nearby Opportunities</h2>
          <p className="mt-2">Jobs, internships, and training centers.</p>
        </div>
      </div>
    </div>
  );
}