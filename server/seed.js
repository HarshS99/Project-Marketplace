const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Project = require('./models/Project');

dotenv.config();

const sampleProjects = [
  {
    title: 'AI Chatbot Development',
    description:
      'End-to-end custom AI chatbot powered by GPT, integrated with your website or app for customer support, lead generation, and FAQs. Includes training on your business data.',
    category: 'AI/ML',
    price: 2499,
    featured: true,
    tags: ['chatbot', 'openai', 'nlp', 'customer support'],
  },
  {
    title: 'Full-Stack E-Commerce Platform',
    description:
      'Production-ready e-commerce solution with product management, cart, checkout, Stripe payments, order tracking, and admin dashboard. Built with React + Node.js + MongoDB.',
    category: 'Web Development',
    price: 3999,
    featured: true,
    tags: ['ecommerce', 'react', 'stripe', 'mongodb'],
  },
  {
    title: 'Machine Learning Predictive Model',
    description:
      'Custom ML model built for your business use case — churn prediction, demand forecasting, fraud detection, or recommendation engine. Delivered with API integration.',
    category: 'AI/ML',
    price: 4999,
    featured: true,
    tags: ['machine learning', 'python', 'sklearn', 'api'],
  },
  {
    title: 'Cross-Platform Mobile App',
    description:
      'React Native mobile application for iOS and Android. Includes user auth, push notifications, offline support, and backend API integration.',
    category: 'Mobile App',
    price: 5499,
    featured: false,
    tags: ['react native', 'ios', 'android', 'mobile'],
  },
  {
    title: 'Data Analytics Dashboard',
    description:
      'Interactive business intelligence dashboard with real-time data visualization, custom charts, KPI tracking, and CSV/Excel export. Built with React + D3.js.',
    category: 'Data Science',
    price: 2999,
    featured: true,
    tags: ['analytics', 'dashboard', 'visualization', 'd3'],
  },
  {
    title: 'Cloud Infrastructure Setup (DevOps)',
    description:
      'Complete CI/CD pipeline, Dockerization, Kubernetes orchestration, and AWS/GCP deployment. Includes monitoring with Prometheus + Grafana.',
    category: 'DevOps',
    price: 3499,
    featured: false,
    tags: ['docker', 'kubernetes', 'aws', 'ci/cd'],
  },
  {
    title: 'Smart Resume Parser',
    description:
      'AI-powered tool that extracts skills, experience, and education from resumes and ranks candidates based on job descriptions using semantic NLP.',
    category: 'AI/ML',
    price: 1999,
    featured: false,
    tags: ['nlp', 'resume', 'python', 'recruitment'],
  },
  {
    title: 'Blockchain NFT Marketplace',
    description:
      'Decentralized NFT marketplace with wallet connect (MetaMask), ERC-721 token minting, auction system, and Solidity smart contracts.',
    category: 'Blockchain',
    price: 7999,
    featured: false,
    tags: ['solidity', 'nft', 'ethereum', 'web3'],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@marketplace.com',
      password: 'Admin@123',
      role: 'admin',
    });
    console.log(`✅ Admin created: ${admin.email} / Admin@123`);

    // Create sample user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@marketplace.com',
      password: 'User@123',
      role: 'user',
    });
    console.log(`✅ Sample user: ${user.email} / User@123`);

    // Seed projects
    await Project.insertMany(sampleProjects);
    console.log(`✅ ${sampleProjects.length} projects seeded`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
