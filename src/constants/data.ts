import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiPython,
  SiTensorflow,
  SiThreedotjs,
} from 'react-icons/si'
import { TbBrandAws, TbBrandAzure, TbBrandFramerMotion, TbBrain } from 'react-icons/tb'
import type { IconType } from 'react-icons'

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  gradient: string
}

export interface Stat {
  label: string
  value: number
  suffix: string
}

export interface ProcessStep {
  id: string
  title: string
  description: string
  number: string
}

export interface TechItem {
  name: string
  icon: IconType
  color: string
}

export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
  category: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
}

export interface Achievement {
  id: string
  title: string
  year: string
  organization: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const services: Service[] = [
  {
    id: 'ai',
    title: 'AI Development',
    description: 'Custom machine learning models, LLM integrations, and intelligent automation systems that transform your business operations.',
    icon: '🧠',
    gradient: 'from-indigo-600/20 to-purple-600/20',
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'High-performance web applications built with modern frameworks, optimized for speed, scalability, and exceptional user experience.',
    icon: '🌐',
    gradient: 'from-cyan-600/20 to-blue-600/20',
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android devices.',
    icon: '📱',
    gradient: 'from-purple-600/20 to-pink-600/20',
  },
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Scalable cloud architecture on AWS, Azure, and GCP with microservices, serverless, and container orchestration.',
    icon: '☁️',
    gradient: 'from-blue-600/20 to-indigo-600/20',
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    description: 'User-centered design systems, interactive prototypes, and pixel-perfect interfaces that captivate and convert.',
    icon: '🎨',
    gradient: 'from-pink-600/20 to-rose-600/20',
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'CI/CD pipelines, infrastructure as code, monitoring, and automated deployment strategies for reliable delivery.',
    icon: '⚙️',
    gradient: 'from-emerald-600/20 to-teal-600/20',
  },
  {
    id: 'automation',
    title: 'Automation',
    description: 'Intelligent workflow automation, RPA solutions, and process optimization that eliminate manual bottlenecks.',
    icon: '🤖',
    gradient: 'from-amber-600/20 to-orange-600/20',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Software',
    description: 'Robust enterprise-grade systems with advanced security, compliance, and integration capabilities.',
    icon: '🏢',
    gradient: 'from-violet-600/20 to-indigo-600/20',
  },
]

export const stats: Stat[] = [
  { label: 'Projects Delivered', value: 250, suffix: '+' },
  { label: 'Happy Clients', value: 120, suffix: '+' },
  { label: 'Countries', value: 35, suffix: '+' },
  { label: 'Years Experience', value: 8, suffix: '+' },
  { label: 'Success Rate', value: 98, suffix: '%' },
]

export const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    description: 'Deep dive into your vision, market, and users. We research, analyze, and define the strategic foundation.',
  },
  {
    id: 'design',
    number: '02',
    title: 'Design',
    description: 'Craft intuitive experiences with wireframes, prototypes, and design systems that align with your brand.',
  },
  {
    id: 'develop',
    number: '03',
    title: 'Develop',
    description: 'Build with cutting-edge technologies, agile sprints, and rigorous quality assurance at every step.',
  },
  {
    id: 'deploy',
    number: '04',
    title: 'Deploy',
    description: 'Launch with confidence using automated pipelines, monitoring, and zero-downtime deployment strategies.',
  },
  {
    id: 'scale',
    number: '05',
    title: 'Scale',
    description: 'Optimize performance, expand features, and grow your platform to meet evolving business demands.',
  },
]

export const techStack: TechItem[] = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'Express', icon: SiExpress, color: '#FFFFFF' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'AWS', icon: TbBrandAws, color: '#FF9900' },
  { name: 'Azure', icon: TbBrandAzure, color: '#0078D4' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
  { name: 'OpenAI', icon: TbBrain, color: '#412991' },
  { name: 'Three.js', icon: SiThreedotjs, color: '#FFFFFF' },
  { name: 'GSAP', icon: SiThreedotjs, color: '#88CE02' },
  { name: 'Framer Motion', icon: TbBrandFramerMotion, color: '#0055FF' },
]

export const projects: Project[] = [
  {
    id: 'neural-analytics',
    title: 'Neural Analytics Platform',
    description: 'AI-powered analytics dashboard processing 10M+ data points daily with real-time predictive insights.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    technologies: ['React', 'Python', 'TensorFlow', 'AWS'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'AI / Analytics',
  },
  {
    id: 'cloudvault',
    title: 'CloudVault Enterprise',
    description: 'Secure cloud storage solution with end-to-end encryption serving 500K+ enterprise users globally.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Azure'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'Cloud / Security',
  },
  {
    id: 'mindflow',
    title: 'MindFlow AI Assistant',
    description: 'Conversational AI platform with custom LLM fine-tuning and multi-modal interaction capabilities.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    technologies: ['React', 'OpenAI', 'Python', 'Docker'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'AI / SaaS',
  },
  {
    id: 'pulse-health',
    title: 'Pulse Health Monitor',
    description: 'Cross-platform health tracking app with wearable integration and AI-driven health recommendations.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'Mobile / Health',
  },
  {
    id: 'devops-hub',
    title: 'DevOps Command Hub',
    description: 'Unified DevOps platform with automated CI/CD, infrastructure monitoring, and deployment orchestration.',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    technologies: ['Next.js', 'Kubernetes', 'Docker', 'Go'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'DevOps / Platform',
  },
]

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechVentures Inc.',
    content: 'NexMind Labs transformed our legacy platform into a modern, AI-powered system. Their attention to detail and technical expertise is unmatched.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Williams',
    role: 'Founder & CEO',
    company: 'DataPulse',
    content: 'Working with NexMind was a game-changer. They delivered a scalable cloud architecture that reduced our costs by 40% while improving performance.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'VP of Product',
    company: 'InnovateCorp',
    content: 'The UI/UX design team at NexMind created an experience our users absolutely love. Conversion rates increased by 65% after the redesign.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
  },
  {
    id: '4',
    name: 'James Park',
    role: 'Director of Engineering',
    company: 'ScaleForce',
    content: 'Their DevOps expertise helped us achieve 99.99% uptime. The automated deployment pipeline they built saves us 20 hours per week.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    rating: 5,
  },
  {
    id: '5',
    name: 'Aisha Patel',
    role: 'Head of Innovation',
    company: 'FutureLabs',
    content: 'NexMind Labs built our AI product from concept to launch in record time. Their machine learning expertise is world-class.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    rating: 5,
  },
  {
    id: '6',
    name: 'David Thompson',
    role: 'COO',
    company: 'GlobalReach',
    content: 'From mobile apps to enterprise software, NexMind delivers excellence across every platform. They are our go-to technology partner.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    rating: 5,
  },
]

export const achievements: Achievement[] = [
  { id: '1', title: 'Best AI Innovation', year: '2025', organization: 'Tech Excellence Awards' },
  { id: '2', title: 'Top Software Agency', year: '2025', organization: 'Clutch Global' },
  { id: '3', title: 'AWS Advanced Partner', year: '2024', organization: 'Amazon Web Services' },
  { id: '4', title: 'Design Excellence', year: '2024', organization: 'Awwwards Honorable Mention' },
  { id: '5', title: 'ISO 27001 Certified', year: '2024', organization: 'International Organization for Standardization' },
  { id: '6', title: 'Google Cloud Partner', year: '2023', organization: 'Google Cloud Platform' },
]

export const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'What types of projects does NexMind Labs specialize in?',
    answer: 'We specialize in AI development, web and mobile applications, cloud architecture, enterprise software, UI/UX design, DevOps, and automation solutions. Our team handles projects from MVP to enterprise scale.',
  },
  {
    id: '2',
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on scope and complexity. A typical MVP takes 8-12 weeks, while enterprise solutions may take 4-6 months. We provide detailed timelines during our discovery phase.',
  },
  {
    id: '3',
    question: 'Do you work with startups or only enterprise clients?',
    answer: 'We work with organizations of all sizes - from ambitious startups to Fortune 500 companies. Our flexible engagement models adapt to your budget, timeline, and growth stage.',
  },
  {
    id: '4',
    question: 'What is your development methodology?',
    answer: 'We follow an agile methodology with 2-week sprints, continuous integration, and regular client demos. Our process includes discovery, design, development, deployment, and ongoing scale support.',
  },
  {
    id: '5',
    question: 'Do you provide ongoing support after launch?',
    answer: 'Absolutely. We offer comprehensive post-launch support including monitoring, maintenance, feature updates, performance optimization, and 24/7 emergency response for critical systems.',
  },
  {
    id: '6',
    question: 'How do you ensure project security and data privacy?',
    answer: 'Security is embedded in every layer of our development process. We follow OWASP guidelines, implement end-to-end encryption, conduct regular security audits, and maintain ISO 27001 compliance.',
  },
]

export const aboutContent = {
  whoWeAre: 'NexMind Labs is a forward-thinking software engineering company at the intersection of artificial intelligence, cloud computing, and human-centered design. We transform ambitious ideas into powerful digital products.',
  vision: 'To be the global leader in intelligent software solutions, empowering businesses to harness the full potential of AI and modern technology.',
  mission: 'To deliver exceptional software products that drive innovation, efficiency, and growth for our clients through cutting-edge technology and unparalleled craftsmanship.',
  philosophy: 'We believe technology should be invisible yet transformative. Every line of code we write, every interface we design, serves one purpose - creating meaningful impact for businesses and their users.',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const footerLinks = {
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  services: [
    { label: 'AI Development', href: '#services' },
    { label: 'Web Development', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
    { label: 'Cloud Solutions', href: '#services' },
  ],
  resources: [
    { label: 'Case Studies', href: '#projects' },
    { label: 'Documentation', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}
