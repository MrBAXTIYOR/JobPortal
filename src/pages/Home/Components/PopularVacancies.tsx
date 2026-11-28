import Container from '../../../container/Container';
import { vacanciesData } from '../../../data/vacancies';

const PopularVacancies = () => {
  return (
    <Container>
      <div className="px-4 py-16">
        <h2
          id="popularVacanciesHeading"
          className="text-3xl font-bold text-gray-900 mb-8"
          aria-labelledby="popularVacanciesHeading"
        >
          Most Popular Vacancies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vacanciesData.map((job, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-lg transition-shadow cursor-pointer"
              role="region"
              aria-labelledby={`vacancy-${index}-title`}
              tabIndex={0}  // Makes the job item focusable
            >
              <h3
                id={`vacancy-${index}-title`}
                className="inline-block text-lg font-semibold text-gray-900 mb-2 hover:text-[#0A65CC] border-b-2 border-transparent hover:border-[#0A65CC]"
                tabIndex={0}
              >
                {job.title}
              </h3>

              <p className="text-sm text-gray-600" aria-describedby={`vacancy-${index}-positions`}>
                {job.positions}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};
export default PopularVacancies;
