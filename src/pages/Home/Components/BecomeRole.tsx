import Container from '../../../container/Container';

const BecomeRole = () => {
  return (
    <section className="py-16 bg-gray-50" aria-labelledby="becomeRoleSection">
      <Container>
        <div className="px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <article
              className="bg-gray-100 rounded-lg p-8 relative overflow-hidden"
              role="region"
              aria-labelledby="candidateHeading"
            >
              <header className="relative z-10">
                <h3 id="candidateHeading" className="text-2xl font-bold mb-2">
                  Become a Candidate
                </h3>
                <p className="text-gray-600 mb-6">
                  Discover exciting career opportunities and take the next step in your professional journey.
                </p>
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 inline-flex items-center group"
                  aria-label="Register as a candidate"
                >
                  Register Now
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </header>
              <img
                src="path/to/candidate-image.jpg"
                alt="A person looking at a job opportunity, symbolizing a candidate"
                className="absolute right-0 top-0 h-full w-full object-cover opacity-50"
              />
            </article>

            <article
              className="bg-blue-600 rounded-lg p-8 relative overflow-hidden text-white"
              role="region"
              aria-labelledby="employerHeading"
            >
              <header className="relative z-10">
                <h3 id="employerHeading" className="text-2xl font-bold mb-2">
                  Become an Employer
                </h3>
                <p className="text-blue-100 mb-6">
                  Connect with top talent and grow your business by hiring the right people.
                </p>
                <button
                  className="bg-white text-blue-600 px-6 py-2 rounded hover:bg-blue-50 inline-flex items-center group"
                  aria-label="Register as an employer"
                >
                  Register Now
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </header>
              <img
                src="path/to/employer-image.jpg"
                alt="A person looking to hire, symbolizing an employer"
                className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-20"
              />
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BecomeRole;
