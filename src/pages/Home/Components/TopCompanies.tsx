import { Link } from 'react-router-dom';
import { CompanyCard } from '../../../components/CompanyCard/CompanyCard';
import Container from '../../../container/Container';
import { topCompaniesData } from '../../../data/companies';

const TopCompanies = () => {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50" aria-labelledby="top-companies-heading">
      <Container>
        <div className="px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-12">
            <h2 id="top-companies-heading" className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-0">
              Top Companies
            </h2>
            <Link
              to="/companies"
              className="text-blue-600 hover:text-blue-700 flex items-center border-b-2 border-transparent hover:border-blue-600 focus:outline-none transition-all"
              aria-label="View all top companies"
            >
              View All
              <span className="ml-2">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {topCompaniesData.map((company, index) => (
              <Link
                key={company.id || index} // Use company.id or fallback to index if no id exists
                to={`/find-employers/detail/${company.id || index}`}
                aria-label={`View details for ${company.name}`}
              >
                <CompanyCard {...company} />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TopCompanies;
