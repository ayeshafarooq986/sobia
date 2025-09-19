export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 items-center bg-yellow-50 px-10 py-12">
      {/* Text Left */}
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-yellow-800">Contact Us</h1>
        <p className="text-lg text-gray-800 leading-8">
          On the Contact page, you can connect with us.  
          We use coding to create pages that display both text and images.  
          Here the image is displayed as a simple straight box.
        </p>
      </div>

      {/* Box Image Right */}
      <div className="flex justify-center md:justify-end mt-8 md:mt-0">
        <img
          src="/front.jpg"
          alt="Contact"
          width={250}
          height={250}
          className="border-4 border-yellow-600 shadow-md rounded-md"
        />
      </div>
    </div>
  );
}
