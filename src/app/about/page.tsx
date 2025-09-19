const AboutPage = () => {
  return (
    <section className="min-h-screen grid md:grid-cols-2 items-center bg-green-50 px-10 py-12">
      {/* Box Image Left */}
      <div className="flex justify-center md:justify-start mb-8 md:mb-0">
        <img
          src="/front.jpg"
          alt="About"
          width={250}
          height={250}
          className="border-4 border-green-600 shadow-md rounded-md"
        />
      </div>

      {/* Text Right */}
      <div className="space-y-6">
        <h2 className="text-4xl font-semibold text-green-800">About Us</h2>
        <p className="text-lg text-gray-700 leading-7">
          The About page describes the purpose of this project.  
          Coding is used to build interactive and useful applications.  
          Each page is styled with a unique layout for practice.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
