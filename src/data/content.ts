export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Insights', href: '#insights' },
];

export const services = [
  {
    title: 'Custom Software Development',
    description: 'We architect bespoke software tailored to your operational DNA. From high-throughput backends to elegant consumer interfaces, our engineering is built to scale with your ambition.',
    tags: ['Enterprise Architecture', 'Microservices', 'API Design'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Web Development',
    description: 'Performance-first web platforms that serve millions without breaking stride. We specialize in progressive web apps, headless commerce, and marketing experiences that convert.',
    tags: ['React / Next.js', 'Headless CMS', 'WebGL'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Mobile App Development',
    description: 'Native-feel applications for iOS and Android engineered for engagement. We build with Flutter and React Native to deliver consistent, beautiful experiences across devices.',
    tags: ['Flutter', 'React Native', 'iOS / Android'],
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'ERP Solutions',
    description: 'Unify your business operations under one intelligent platform. Our ERP implementations streamline manufacturing, supply chain, finance, and HR into a single source of truth.',
    tags: ['Odoo', 'SAP Integration', 'Custom ERP'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'POS Solutions',
    description: 'Transaction systems engineered for speed and reliability. Whether table-service dining or multi-location retail, our POS keeps revenue flowing and customers smiling.',
    tags: ['Restaurant POS', 'Retail POS', 'Cloud Sync'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'AI Solutions',
    description: 'We integrate machine learning and generative AI into real business workflows. From predictive analytics to intelligent document processing, we make AI practical.',
    tags: ['Predictive Models', 'NLP', 'Computer Vision'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'UI/UX Design',
    description: 'Our design practice sits at the intersection of psychology and craft. We create interfaces that feel inevitable—beautiful, intuitive, and obsessively user-tested.',
    tags: ['Design Systems', 'User Research', 'Prototyping'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Cloud Solutions',
    description: 'Cloud infrastructure designed for resilience. We migrate, optimize, and manage workloads on AWS, Azure, and GCP so your technology scales effortlessly.',
    tags: ['AWS / Azure / GCP', 'DevOps', 'Serverless'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80',
  },
];

export const products = [
  {
    id: 'restaurant-pos',
    name: 'Restaurant POS',
    category: 'Hospitality',
    description: 'A complete dining ecosystem covering kitchen display systems, QR ordering, staff management, and real-time table analytics. Built for speed during the dinner rush.',
    color: 'bg-brand-accent/10 text-brand-accent',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'retail-pos',
    name: 'Retail POS',
    category: 'Commerce',
    description: 'Omnichannel point of sale connecting your storefront, warehouse, and online catalog. Real-time inventory, loyalty programs, and lightning-fast checkout.',
    color: 'bg-brand-green/10 text-brand-green',
    image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'manufacturing-erp',
    name: 'Manufacturing ERP',
    category: 'Industry',
    description: 'Plan, produce, and perfect. From BOM to shipping, this ERP handles production planning, quality control, and vendor management on a single pane of glass.',
    color: 'bg-brand-beige text-brand-primary',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
  },
];

export const industries = [
  { name: 'Restaurants', count: '120+ Clients', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Retail', count: '85+ Clients', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Manufacturing', count: '60+ Clients', image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=80' },
  { name: 'Healthcare', count: '40+ Clients', image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7aaa3e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Logistics', count: '35+ Clients', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Finance', count: '50+ Clients', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
];

export const portfolio = [
  {
    client: 'Aurora Dining Group',
    title: 'Resherving the dining experience',
    description: 'A unified POS and kitchen system deployed across 45 locations in the UAE and KSA.',
    tags: ['Restaurant POS', 'Cloud'],
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    size: 'large',
  },
  {
    client: 'Northline Manufacturing',
    title: 'Visibility on the factory floor',
    description: 'Custom ERP integrating IoT sensors, inventory, and payroll for a German manufacturer.',
    tags: ['ERP', 'IoT'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
  },
  {
    client: 'Civic Health Labs',
    title: 'Patient-first mobile care',
    description: 'Telehealth application serving200k+ patients across the UK and Canada.',
    tags: ['Mobile', 'Healthcare'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
  },
  {
    client: 'Bayfront Retail',
    title: 'Omnichannel retail backbone',
    description: 'End-to-end e-commerce and POS integration with real-time warehousing analytics.',
    tags: ['Retail', 'Web'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    size: 'small',
  },
  {
    client: 'Terra Logistics',
    title: 'Smarter supply chains',
    description: 'Predictive logistics platform powered by custom AI and route optimization algorithms.',
    tags: ['AI', 'Cloud'],
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80',
    size: 'small',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'We immerse ourselves in your business—mapping stakeholders, auditing legacy systems, and defining measurable success criteria.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Wireframes evolve into high-fidelity prototypes. Every interaction is user-tested before a single line of production code is written.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Agile sprints deliver working software every two weeks. Our code reviews, CI/CD, and documentation keep quality consistently high.',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Blue-green deployments, automated monitoring, and security hardening ensure your launch day is uneventful—in the best way possible.',
  },
  {
    number: '05',
    title: 'Support',
    description: 'Our partnership continues withSLAs, iterative enhancements, and scaling support as your user base grows.',
  },
];

export const techStack = [
  'React', 'Next.js', 'Node.js', 'Python', 'Go', 'Flutter',
  'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Azure', 'Docker',
  'Kubernetes', 'Terraform', 'Figma', 'TensorFlow',
];

export const insights = [
  {
    title: 'Why Enterprise Software Projects Fail (And How Yours Won\'t)',
    category: 'Strategy',
    date: 'July 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Design Systems at Scale: Lessons from Global Rollouts',
    category: 'Design',
    date: 'June 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The ROI of POS Integration in Multi-Location Restaurants',
    category: 'Product',
    date: 'June 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  },
];

export const testimonials = [
  {
    quote: '9 Tech Solutions replaced our legacy ERP in under five months. Their team felt like an extension of ours—deeply technical, yet refreshingly human.',
    author: 'Elena Richter',
    role: 'COO, Northline Manufacturing',
    location: 'Germany',
  },
  {
    quote: 'The attention to UX detail was immediate. Our staff training time dropped by 70% after switching to their restaurant POS.',
    author: 'Omar Al-Farsi',
    role: 'Director of Operations, Aurora Dining',
    location: 'UAE',
  },
  {
    quote: 'They built our entire telehealth infrastructure—secure, HIPAA-aware, and beautiful. Our patients actually commented on how easy the app was to use.',
    author: 'Sarah Jenkins',
    role: 'Head of Digital, Civic Health Labs',
    location: 'United Kingdom',
  },
];
