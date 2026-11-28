import { Link } from 'react-router-dom';
import JobCard from '../../../components/JobCard/JobCard';
import Container from '../../../container/Container';
import { jobs } from '../../../data/jobs';

const FeaturedJobs: React.FC = () => {
  return (
    <Container>
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="px-4 sm:px-6">
          <div className="flex sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-12">
            <h2 id="featuredJobsHeading" className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-0">
              Featured Job
            </h2>
            <Link
              to="/jobs"
              className="text-blue-600 hover:text-blue-700 flex items-center border-b-2 border-transparent hover:border-blue-600 focus:outline-none transition-all"
              aria-label="View all featured jobs"
            >
              View All
              <span className="ml-2">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {jobs.map((job, index) => (
              <Link
                key={index}
                to={`/find-job/detail/`}
                role="link"
                aria-labelledby={`jobTitle-${index}`}
                aria-describedby={`jobDesc-${index}`}
              >
                <JobCard
                  {...job}
                  id={`jobTitle-${index}`} // Ensure job titles are uniquely referenced
                  aria-describedby={`jobDesc-${index}`} // Correctly place the job description ID
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default FeaturedJobs;
