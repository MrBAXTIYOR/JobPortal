import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileSearch } from 'lucide-react';
import { Helmet } from 'react-helmet';

import TopHeader from './TopHeader';
import Container from '../../../container/Container';

const Header = () => {
  return (
    <>
      <Helmet>
        <title>JobPilot - Find Your Dream Job and Hire Top Talent</title>
        <meta
          name="description"
          content="JobPilot is the ultimate platform for job seekers and employers. Find your dream job or hire top talent with ease."
        />
        <meta name="keywords" content="job search, jobs, employment, hire, recruitment" />
        <meta property="og:title" content="JobPilot - Find Your Dream Job and Hire Top Talent" />
        <meta
          property="og:description"
          content="JobPilot connects employers with top candidates. Post job openings or apply for your dream job today."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourplatform.com" />
        <meta
          property="og:image"
          content="https://yourplatform.com/path-to-image.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@yourtwitterhandle" />
        <meta name="twitter:title" content="JobPilot - Find Your Dream Job and Hire Top Talent" />
        <meta
          name="twitter:description"
          content="Find the best job opportunities or hire top talent through JobPilot."
        />
      </Helmet>

      <header className="border-b">
        <TopHeader />
        <Container>
          <div className="py-3">
            <div className="flex gap-3 items-center justify-between">
              {/* Logo Section */}
              <div className="flex items-center text-blue-600">
                <Link to="/" aria-label="Go to homepage">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                    <span className="text-xl font-bold text-gray-900">
                      JobPilot
                    </span>
                  </div>
                </Link>
              </div>

              {/* Search Section */}
              <div className="hidden sm:flex items-center bg-gray-50 border border-gray-300 rounded-md px-4 py-2 w-full md:w-[80%] lg:w-[668px] h-[50px] mx-auto">
                <div className="flex items-center space-x-2">
                  <img
                    src="path_to_flag_image"
                    alt="Flag representing the country India"
                    className="w-6 h-4"
                  />
                  <select
                    className="bg-transparent text-gray-700 text-sm focus:outline-none"
                    aria-label="Select country"
                  >
                    <option value="india">India</option>
                    <option value="usa">USA</option>
                    <option value="uk">UK</option>
                  </select>
                </div>

                <div className="h-6 border-l border-gray-300 mx-4"></div>

                <div className="flex items-center flex-1">
                  <FileSearch className="text-blue-500 w-5 h-5 mr-2" />
                  <input
                    type="text"
                    placeholder="Job title, keyword, company"
                    className="w-full bg-transparent text-sm text-gray-700 focus:outline-none"
                    aria-label="Search for jobs"
                  />
                </div>
              </div>

              {/* User Actions Section */}
              <div className="flex flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                <Link
                  to="/sign-in"
                  className="text-blue-600 font-medium hover:underline"
                  aria-label="Sign in to your account"
                >
                  Sign In
                </Link>

                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 w-full sm:w-auto"
                  aria-label="Post a job"
                >
                  Post A Job
                </button>
              </div>
            </div>
          </div>
        </Container>
      </header>
    </>
  );
};

export default Header;
