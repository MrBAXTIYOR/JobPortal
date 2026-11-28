import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  jobCount: number;
}

const CategoryCard = ({ icon: Icon, title, jobCount }: CategoryCardProps) => {
  return (
    <div className="group bg-white p-6 rounded-lg hover:shadow-md transition duration-500">
      <div className="flex items-center mb-4">
        <div className="bg-blue-50 rounded-md p-2 w-[68px] h-[68px] flex items-center justify-center group-hover:bg-blue-600 duration-500">
          <Icon className="text-blue-600 group-hover:text-white" aria-label={title} />
        </div>
        <div className="ml-4">
          <h3 className="font-semibold group-hover:text-blue-600 duration-500">{title}</h3>
          <p className="text-sm text-gray-600">{jobCount} open positions</p>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
