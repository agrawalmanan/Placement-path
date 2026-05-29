export default function SignupPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Sign Up</h1>
      <input className="border p-3 rounded-xl mt-5 w-full" placeholder="Full Name" />
      <input className="border p-3 rounded-xl mt-4 w-full" placeholder="Email" />
      <input className="border p-3 rounded-xl mt-4 w-full" placeholder="Mobile Number" />
      <button className="bg-green-600 text-white px-5 py-3 rounded-xl mt-5">
        Create Account
      </button>
    </div>
  );
}