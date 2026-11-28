import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Container from '../../../container/Container';

const AboutMissionReviews = () => {
  return (
    <Container>
      <section className="px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <img
              src=""
              alt="Person working at a desk with a computer"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="md:col-span-1">
            <img
              src=""
              alt="Team collaborating in a meeting"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="md:col-span-1">
            <img
              src=""
              alt="Office space with people working"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <p className="text-blue-600 font-medium mb-4">Our Mission:</p>
            <h2 className="text-4xl font-bold mb-6" id="about-mission-heading">
              Our mission is to help people find the perfect job.
            </h2>
            <p className="text-gray-600">
              We connect talented professionals with leading companies to create meaningful career opportunities and drive business success.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src=""
              alt="Illustration showing job placement"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="bg-gray-50 mt-[20px]">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img
              src=""
              alt="Team having a discussion in an office setting"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-1/2">
            <h3 className="text-blue-600 font-medium mb-4">Testimonial</h3>
            <h2 className="text-3xl font-bold mb-8">What our people say</h2>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    aria-hidden="true" // Icon elements don't need to be read by screen readers
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Working with this platform has been an incredible experience. They helped me find my dream job within weeks. The team is professional and truly cares about matching the right talent with the right opportunity."
              </p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold">John Wick</h4>
                  <p className="text-gray-600">Product Designer</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                className="p-2 rounded-full bg-blue-600 text-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                className="p-2 rounded-full bg-blue-600 text-white"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default AboutMissionReviews;
