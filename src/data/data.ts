export const recentPosts = [
  {
    id: 1,
    title: 'Integer volutpat fringilla ipsum, nec tempor risus facilisis eget.',
    date: 'Nov 12, 2021',
    comments: 25,
    image: '',
  },
  {
    id: 2,
    title: 'Integer volutpat fringilla ipsum, nec tempor risus facilisis eget.',
    date: 'Nov 12, 2021',
    comments: 25,
    image: '',
  },
  {
    id: 3,
    title: 'Integer volutpat fringilla ipsum, nec tempor risus facilisis eget.',
    date: 'Nov 12, 2021',
    comments: 25,
    image: '',
  },
];

export const galleryImages = ['', '', '', '', '', '', ''];

export const portfolioItems = [
  {
    id: 1,
    title: 'The picture book about Big Data for kids & adults',
    image: '',
  },
  {
    id: 2,
    title: "Your designer's favourite web developer",
    image: '',
  },
  {
    id: 3,
    title: 'This is Norway.',
    image: '',
  },
  {
    id: 4,
    title: 'WE CAPTURE ALL THE FIELD',
    image: '',
  },
];

export const blogDetailCommet = [
  {
    id: 1,
    author: 'Cody Fisher',
    avatar: '',
    content: 'Amet minim mollit non deserunt.',
    time: '1 min ago',
  },
  {
    id: 2,
    author: 'Bessie Cooper',
    avatar: '',
    content:
      'Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.',
    time: '10 min ago',
    replies: [
      {
        id: 3,
        author: 'Bessie Cooper',
        avatar: '',
        content:
          'Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.',
        time: '15 min ago',
      },
    ],
  },
];

interface BlogPost {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Donec accumsan volutpat interdum. Nunc tellus enim.',
    description:
      'Sed sed sollicitudin lacus, nulla ut risus luctus, lobortis lorem vitae, cursus erat. Sed sit amet faucibus ipsum, ut consequat sem.',
    image: '',
  },
  {
    id: 2,
    title: 'Praesent tristique sagittis malesuada. Nulla vulputate pretium',
    description:
      'Donec purus ante, eleget vehicula risus nec, consectetur eleifend nisi. Etiam libero eros, sollicitudin eu pharetra et, eleifend in urna.',
    image: '',
  },
  {
    id: 3,
    title: 'Pharetra vel sapien vel, sagittis pulvinar orci. Pellentesque.',
    description:
      'Nunc vel ipsum justo. Curabitur et eleifend neque. In hac habitasse platea dictumst. Pellentesque sapien ante, pulvinar eget magna id.',
    image: '',
  },
];

interface Job {
  id: number;
  company: string;
  logo: string;
  position: string;
  type: string;
  location: string;
  salary: string;
  date: string;
  status: 'Active' | 'Pending' | 'Rejected';
}

export const jobs: Job[] = [
  {
    id: 1,
    company: 'Upwork',
    logo: '',
    position: 'Networking Engineer',
    type: 'Remote',
    location: 'Washington',
    salary: '$50k-80k/month',
    date: 'Feb 2, 2019 19:28',
    status: 'Active',
  },
  {
    id: 2,
    company: 'Dribbble',
    logo: '',
    position: 'Product Designer',
    type: 'Full Time',
    location: 'Dhaka',
    salary: '$50k-80k/month',
    date: 'Dec 7, 2019 23:26',
    status: 'Active',
  },
];

interface FovoriteJob {
  id: number;
  title: string;
  company: {
    name: string;
    logo: string;
  };
  location: string;
  salary: string;
  type: string;
  deadline: string;
  isExpired: boolean;
}

export const favoritejobs: FovoriteJob[] = [
  {
    id: 1,
    title: 'Technical Support Specialist',
    company: {
      name: 'Google',
      logo: '',
    },
    location: 'Idaho, USA',
    salary: '$15K-$20K',
    type: 'Full Time',
    deadline: 'Job Expire',
    isExpired: true,
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    company: {
      name: 'YouTube',
      logo: '',
    },
    location: 'Minnesota, USA',
    salary: '$10K-$15K',
    type: 'Full Time',
    deadline: '4 Days Remaining',
    isExpired: false,
  },
  {
    id: 3,
    title: 'Senior UX Designer',
    company: {
      name: 'Dribbble',
      logo: '',
    },
    location: 'United Kingdom of Great Britain',
    salary: '$30K-$35K',
    type: 'Full Time',
    deadline: '4 Days Remaining',
    isExpired: false,
  },
  {
    id: 4,
    title: 'Junior Graphic Designer',
    company: {
      name: 'Facebook',
      logo: '',
    },
    location: 'Mymensingh, Bangladesh',
    salary: '$40K-$50K',
    type: 'Full Time',
    deadline: '4 Days Remaining',
    isExpired: false,
  },
  {
    id: 5,
    title: 'Product Designer',
    company: {
      name: 'Twitter',
      logo: '',
    },
    location: 'Sivas, Turkey',
    salary: '$50K-$70K',
    type: 'Full Time',
    deadline: '4 Days Remaining',
    isExpired: false,
  },
  {
    id: 6,
    title: 'Project Manager',
    company: {
      name: 'Unsplash',
      logo: '',
    },
    location: 'Ohio, USA',
    salary: '$50K-$80K',
    type: 'Full Time',
    deadline: '4 Days Remaining',
    isExpired: false,
  },
  {
    id: 7,
    title: 'Marketing Manager',
    company: {
      name: 'Microsoft',
      logo: '',
    },
    location: 'Konya, Turkey',
    salary: '$20K-$25K',
    type: 'Temporary',
    deadline: '4 Days Remaining',
    isExpired: false,
  },
];
