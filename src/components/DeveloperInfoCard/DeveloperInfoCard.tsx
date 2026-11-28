interface TestimonialCardProps {
  content: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

const DeveloperInfoCard = ({
  content,
  author,
  role,
  avatar,
  rating,
}: TestimonialCardProps) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm" role="region" aria-labelledby="testimonial-card">
      <div className="flex gap-1 mb-4" aria-label={`Rating: ${rating} out of 5 stars`}>
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-gray-600 mb-6">{content}</p>
      <div className="flex items-center gap-3">
        <img 
          src={avatar || '/path/to/default/avatar.png'}  // Default avatar image if no avatar URL
          alt={`Avatar of ${author}`}  // Make sure alt text is meaningful for accessibility
          className="w-12 h-12 rounded-full" 
        />
        <div>
          <h4 className="font-semibold">{author}</h4>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default DeveloperInfoCard;
