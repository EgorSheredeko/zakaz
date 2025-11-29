"use client";

export default function MiniGame() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white px-6 py-10">
      <div className="bg-pink-50 shadow-xl rounded-3xl p-8 max-w-sm text-center border border-pink-200">
        <img
          src="/а.jpg"
          alt="cute-photo"
          className="w-40 h-40 object-cover rounded-2xl mx-auto mb-4 shadow-lg"
        />

        <h1 className="text-3xl font-bold text-pink-600 mb-2">
          Люблю ❤️
        </h1>

        <p className="text-pink-500 opacity-80 text-lg">
          Просто маленькая милость для тебя, чтобы улыбнулся :)  
        </p>
      </div>
    </div>
  );
}
