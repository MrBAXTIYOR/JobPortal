import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const TopHeader = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Home');
  
  const handleClick = (e: string) => {
    setCurrentPage(e);
  };
  
  const result = location.pathname.slice(1);

  // Helper function to generate active class for links
  const getActiveClass = (page: string) => 
    result === page || currentPage === page
      ? 'border-b-2 border-blue-600 !text-blue-700 pb-1'
      : '';

  return (
    <>
      {/* SEO meta tags */}
      <Helmet>
        <title>JobPilot - Home</title>
        <meta
          name="description"
          content="JobPilot is the best platform to find your dream job or hire top talent. Explore various job opportunities and employers."
        />
        <meta name="keywords" content="jobs, recruitment, hiring, find job, candidates, employers" />
        <meta property="og:title" content="JobPilot - Find Your Dream Job or Hire Top Talent" />
        <meta
          property="og:description"
          content="JobPilot connects job seekers with top employers. Explore job listings and find the perfect candidate for your business."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta
          property="og:image"
          content="https://yourplatform.com/path-to-image.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@yourtwitterhandle" />
        <meta name="twitter:title" content="JobPilot - Find Your Dream Job or Hire Top Talent" />
        <meta
          name="twitter:description"
          content="Find the best job opportunities or hire top talent through JobPilot."
        />
      </Helmet>

      <nav className="bg-[#F1F2F4] border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Side */}
            <div className="flex items-center">
              <div className="hidden md:flex space-x-4">
                <Link
                  to="/"
                  className={`text-gray-700 hover:text-blue-600 ${getActiveClass('')}`}
                  onClick={() => handleClick('')}
                  aria-label="Go to Home"
                >
                  Home
                </Link>
                <Link
                  to="/find-job"
                  className={`text-gray-700 hover:text-blue-600 ${getActiveClass('find-job')}`}
                  onClick={() => handleClick('Find Job')}
                  aria-label="Find job opportunities"
                >
                  Find Job
                </Link>
                <Link
                  to="/find-employers"
                  className={`text-gray-700 hover:text-blue-600 ${getActiveClass('find-employers')}`}
                  onClick={() => handleClick('Employers')}
                  aria-label="Find employers"
                >
                  Employers
                </Link>
                <Link
                  to="/candidates"
                  className={`text-gray-700 hover:text-blue-600 ${getActiveClass('Candidates')}`}
                  onClick={() => handleClick('Candidates')}
                  aria-label="Browse candidates"
                >
                  Candidates
                </Link>
                <Link
                  to="/pricing-plans"
                  className={`text-gray-700 hover:text-blue-600 ${getActiveClass('Pricing Plans')}`}
                  onClick={() => handleClick('Pricing Plans')}
                  aria-label="Explore pricing plans"
                >
                  Pricing Plans
                </Link>
                <Link
                  to="/customer-supports"
                  className={`text-gray-700 hover:text-blue-600 ${getActiveClass('Customer Supports')}`}
                  onClick={() => handleClick('Customer Supports')}
                  aria-label="Customer support"
                >
                  Customer Supports
                </Link>
              </div>
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="text-gray-700 focus:outline-none"
                  aria-label="Open menu"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16m-7 6h7"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 cursor-pointer">+1-202-555-0178</span>
              <select
                className="border border-gray-300 rounded-md p-1 text-gray-700"
                aria-label="Language selection"
              >
                <option value="en">English</option>
                <option value="uz">Uzbek</option>
                <option value="ru">Russian</option>
              </select>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`z-[9999] md:hidden fixed top-0 left-0 w-[50%] h-full bg-gray-800 transition-transform duration-300 ${
              isMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            {/* X Button */}
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-4 right-[6px] text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg focus:outline-none"
              aria-label="Close menu"
            >
              X
            </button>
            <Link
              to="/"
              className="block text-white hover:text-blue-200 py-3 px-4 mt-10"
              aria-label="Go to Home"
            >
              Home
            </Link>
            <Link
              to="/find-job"
              className="block text-white hover:text-blue-200 py-3 px-4"
              aria-label="Find job opportunities"
            >
              Find Job
            </Link>
            <Link
              to="/find-employers"
              className="block text-white hover:text-blue-200 py-3 px-4"
              aria-label="Find employers"
            >
              Employers
            </Link>
            <Link
              to="/candidates"
              className="block text-white hover:text-blue-200 py-3 px-4"
              aria-label="Browse candidates"
            >
              Candidates
            </Link>
            <Link
              to="/pricing-plans"
              className="block text-white hover:text-blue-200 py-3 px-4"
              aria-label="Explore pricing plans"
            >
              Pricing Plans
            </Link>
            <Link
              to="/customer-supports"
              className="block text-white hover:text-blue-200 py-3 px-4"
              aria-label="Customer support"
            >
              Customer Supports
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default TopHeader;
