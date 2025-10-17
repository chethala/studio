
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const projectImages = {
  project1: PlaceHolderImages.find(img => img.id === 'project1')!,
  project2: PlaceHolderImages.find(img => img.id === 'project2')!,
  project3: PlaceHolderImages.find(img => img.id === 'project3')!,
};

export const portfolioData = {
  name: 'Shruthi',
  summary: 'A dedicated and curious 19-year-old student at Sri Indu College with a foundational background from intermediate studies in Hyderabad. Passionate about technology and eager to apply my growing knowledge to real-world challenges. I am a fast learner, a collaborative team player, and excited to embark on my professional journey.',
  skills: [
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Node.js', level: 70 },
    { name: 'Python', level: 75 },
    { name: 'SQL', level: 60 },
  ],
  projects: [
    {
      title: 'E-commerce Platform',
      description: 'A full-stack web application for online shopping, featuring product catalog, user authentication, and a shopping cart.',
      tags: ['React', 'Node.js', 'MongoDB'],
      image: projectImages.project1,
    },
    {
      title: 'Task Management App',
      description: 'A responsive application to help users organize their tasks, set deadlines, and track their progress.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      image: projectImages.project2,
    },
    {
      title: 'Data Visualization Dashboard',
      description: 'An interactive dashboard to visualize sales data using various charts and graphs.',
      tags: ['JavaScript', 'Python', 'Flask'],
      image: projectImages.project3,
    },
  ],
  contact: {
    email: 'xxxxxxxxxxx@gmail.com',
    phone: '1234567891',
    linkedin: 'linkedin.com/in/shruthi-p',
    github: 'github.com/shruthi-p',
  },
  education: [
    {
      degree: 'B.Tech in Computer Science (Pursuing)',
      institution: 'Sri Indu College of Engineering and Technology',
      period: '2021 - 2025',
    },
     {
      degree: 'Intermediate',
      institution: 'Hyderabad',
      period: '2019 - 2021',
    },
  ],
  achievements: [
    {
      title: 'Secured 10 CGPA in 10th Grade',
      description: 'Achieved a perfect 10 CGPA, demonstrating strong academic foundation.',
    },
    {
      title: 'Successfully Cleared First Semester',
      description: 'Passed all first-semester subjects with good marks, building a solid start to my engineering degree.',
    },
    {
      title: 'Winner, University Hackathon 2023',
      description: 'Developed a prize-winning mobile app for local community engagement within 24 hours.',
    },
    {
      title: "Dean's List for Academic Excellence",
      description: 'Maintained a GPA of 3.8/4.0 for three consecutive semesters.',
    },
  ],
  certifications: [
    {
      name: 'Certified JavaScript Developer',
      issuer: 'Tech Certification Inc.',
      date: 'May 2024',
    },
    {
      name: 'React - The Complete Guide',
      issuer: 'Online Courses Platform',
      date: 'March 2024',
    },
  ],
};

export const resources = [
  {
    title: 'The Ultimate Guide to Starting Your Career in Tech',
    type: 'Article',
    url: '#',
    category: 'Career Advice',
    icon: 'compass',
  },
  {
    title: 'React for Beginners',
    type: 'Video Tutorial',
    url: '#',
    category: 'Web Development',
    icon: 'film',
  },
  {
    title: 'Mastering Data Structures and Algorithms',
    type: 'Online Course',
    url: '#',
    category: 'Computer Science',
    icon: 'graduation-cap',
  },
  {
    title: 'How to Ace Your Technical Interview',
    type: 'E-book',
    url: '#',
    category: 'Interview Prep',
    icon: 'book-marked',
  },
  {
    title: 'Introduction to Machine Learning',
    type: 'Online Course',
    url: '#',
    category: 'AI/ML',
    icon: 'brain-circuit',
  },
  {
    title: 'Building a Strong LinkedIn Profile',
    type: 'Article',
    url: '#',
    category: 'Networking',
    icon: 'linkedin',
  },
];
