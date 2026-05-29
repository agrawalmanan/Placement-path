export default function LoginPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Login</h1>
      <input className="border p-3 rounded-xl mt-5 w-full" placeholder="Email or Mobile Number" />
      <input className="border p-3 rounded-xl mt-4 w-full" type="password" placeholder="Password" />
      <button className="bg-blue-600 text-white px-5 py-3 rounded-xl mt-5">
        Login
      </button>
    </div>
  );
}