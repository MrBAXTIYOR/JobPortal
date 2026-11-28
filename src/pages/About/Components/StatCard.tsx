interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label }) => {
  return (
    <div className="flex items-center space-x-4" role="region" aria-labelledby={`stat-card-${label}`}>
      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0" aria-hidden="true">
        {icon}
      </div>
      <div>
        <h3 id={`stat-card-${label}`} className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-gray-500">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
