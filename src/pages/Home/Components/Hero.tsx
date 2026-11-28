import { useState } from 'react';
import JobSearch from '../../../components/JobSearch/JobSearch';
import hero_img from '../../../assets/hero_img.svg';
import Container from '../../../container/Container';

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  return (
    <Container>
      <div className="px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1
            id="heroHeading"
            className="text-4xl font-bold text-gray-900 mb-4"
            aria-labelledby="heroHeading"
          >
            Find a job that suits
            <br />
            your interest & skills.
          </h1>
          <p className="text-gray-600 mb-8" aria-describedby="heroDescription">
            Discover thousands of job opportunities with all the information you
            need. It's your future.
          </p>
          <JobSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            location={location}
            setLocation={setLocation}
            aria-label="Job search form"
          />
          <div className="mt-4 text-sm text-gray-600" role="region" aria-labelledby="popularTags">
            <span className="font-medium" id="popularTags">
              Popular:
            </span>
            <span className="space-x-2">
              {['Designer', 'Developer', 'Marketing', 'Sales', 'Finance'].map((tag) => (
                <button
                  key={tag}
                  className="hover:text-blue-600"
                  onClick={() => setSearchQuery(tag)}
                  aria-label={`Search for ${tag} jobs`}
                >
                  {tag}
                </button>
              ))}
            </span>
          </div>
        </div>
        <div className="hidden lg:block" aria-hidden="true">
          <img
            src={hero_img}
            alt="Illustration of a person working on a computer searching for jobs"
            className="w-full h-auto"
          />
        </div>
      </div>
    </Container>
  );
};

export default Hero;
