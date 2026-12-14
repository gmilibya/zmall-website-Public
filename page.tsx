export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900 text-white text-center p-6">
      <div className="bg-white p-4 rounded-2xl mb-6">
        <h1 className="text-4xl font-extrabold text-blue-900">Z<span className="text-yellow-500">MALL</span></h1>
      </div>
      <h2 className="text-3xl font-bold mb-4">تسوق أذكى .. لحياة أفضل</h2>
      <p className="text-gray-300 mb-8 max-w-md">مرحباً بك في الموقع الرسمي لشركة زي مول.</p>
      <button className="bg-yellow-500 text-blue-900 font-bold px-8 py-3 rounded-xl">ابدأ التسوق</button>
    </main>
  )
}