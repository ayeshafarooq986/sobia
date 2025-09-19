export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 items-center bg-gray-100 px-10 py-12">
      {/* Text Left */}
      <div className="space-y-6">
        <h1 className="text-5xl font-bold text-gray-900">Home Page</h1>
        <p className="text-lg text-gray-700 leading-8">
          Welcome to the Home Page.  
          This section explains how coding works in Next.js projects.  
          One side shows text, the other side shows a box-shaped image.
        </p>
      </div>

      {/* Box Image Right */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/front.jpg"
          alt="Home"
          width={250}
          height={250}
          className="border-4 border-gray-400 shadow-lg rounded-md"
        />
      </div>
    </main>
  );
}
