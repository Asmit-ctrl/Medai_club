import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

import User from '../models/User.js';
import TeamMember from '../models/TeamMember.js';
import Event from '../models/Event.js';
import Project from '../models/Project.js';
import Content from '../models/Content.js';
import Stats from '../models/Stats.js';

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/medai_club');
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await TeamMember.deleteMany({});
    await Event.deleteMany({});
    await Project.deleteMany({});
    await Content.deleteMany({});
    await Stats.deleteMany({});

    console.log('Cleared existing data...');

    // Create Admin User
    const adminUser = await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@medaiclub.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123456',
      role: 'admin'
    });
    console.log('Admin user created:', adminUser.email);

    // Create Member User
    const memberUser = await User.create({
      name: 'Core Member',
      email: 'member@medaiclub.com',
      password: 'Member@123456',
      role: 'member'
    });
    console.log('Member user created:', memberUser.email);

    // Create Regular User
    const regularUser = await User.create({
      name: 'Regular User',
      email: 'user@medaiclub.com',
      password: 'User@123456',
      role: 'user'
    });
    console.log('Regular user created:', regularUser.email);

    // Create Team Members
    const teamMembers = await TeamMember.insertMany([
      {
        name: 'Dr. Sarah Johnson',
        role: 'Faculty Advisor',
        category: 'faculty',
        bio: 'Professor of Computer Science with expertise in Medical AI and Machine Learning.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300',
        email: 'sarah.johnson@university.edu',
        linkedin: 'https://linkedin.com/in/sarahjohnson',
        order: 1
      },
      {
        name: 'Dr. Michael Chen',
        role: 'Faculty Co-Advisor',
        category: 'faculty',
        bio: 'Associate Professor specializing in Healthcare Informatics and AI Applications.',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300',
        email: 'michael.chen@university.edu',
        linkedin: 'https://linkedin.com/in/michaelchen',
        order: 2
      },
      {
        name: 'Alex Thompson',
        role: 'President',
        category: 'core',
        bio: 'Final year CS student passionate about AI in healthcare. Leading the club initiatives.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
        linkedin: 'https://linkedin.com/in/alexthompson',
        github: 'https://github.com/alexthompson',
        order: 1
      },
      {
        name: 'Emily Rodriguez',
        role: 'Vice President',
        category: 'core',
        bio: 'ML enthusiast focusing on medical image analysis and diagnostic AI systems.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
        linkedin: 'https://linkedin.com/in/emilyrodriguez',
        github: 'https://github.com/emilyrodriguez',
        order: 2
      },
      {
        name: 'David Park',
        role: 'Technical Lead',
        category: 'core',
        bio: 'Full-stack developer with experience in building healthcare applications.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300',
        linkedin: 'https://linkedin.com/in/davidpark',
        github: 'https://github.com/davidpark',
        order: 3
      },
      {
        name: 'Priya Sharma',
        role: 'Research Lead',
        category: 'core',
        bio: 'Research-focused member working on NLP applications in medical records.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
        linkedin: 'https://linkedin.com/in/priyasharma',
        order: 4
      },
      {
        name: 'James Wilson',
        role: 'Events Coordinator',
        category: 'core',
        bio: 'Organizing workshops, hackathons, and speaker sessions for the club.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
        linkedin: 'https://linkedin.com/in/jameswilson',
        order: 5
      },
      {
        name: 'Lisa Chen',
        role: 'Member',
        category: 'member',
        bio: 'Interested in AI-powered drug discovery.',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
        order: 1
      },
      {
        name: 'Ryan Kumar',
        role: 'Member',
        category: 'member',
        bio: 'Working on computer vision for radiology.',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300',
        order: 2
      }
    ]);
    console.log(`${teamMembers.length} team members created`);

    // Create Events
    const events = await Event.insertMany([
      {
        title: 'AI in Healthcare Workshop',
        description: 'Join us for an intensive workshop on applying artificial intelligence in healthcare. Learn about machine learning models for disease prediction, medical image analysis, and patient data processing. Hands-on sessions included.',
        shortDescription: 'Learn AI applications in healthcare with hands-on sessions.',
        date: new Date('2026-02-15'),
        time: '10:00 AM - 4:00 PM',
        location: 'Engineering Building, Room 302',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
        category: 'workshop',
        registrationLink: 'https://forms.google.com/workshop',
        isFeatured: true,
        createdBy: adminUser._id
      },
      {
        title: 'MedAI Hackathon 2026',
        description: 'Our flagship 24-hour hackathon focused on solving real healthcare challenges using AI. Form teams, build solutions, and win prizes. Open to all skill levels. Mentors from industry will be available.',
        shortDescription: '24-hour hackathon to solve healthcare challenges with AI.',
        date: new Date('2026-03-20'),
        endDate: new Date('2026-03-21'),
        time: '9:00 AM',
        location: 'Innovation Center',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600',
        category: 'hackathon',
        registrationLink: 'https://forms.google.com/hackathon',
        isFeatured: true,
        createdBy: adminUser._id
      },
      {
        title: 'Guest Lecture: AI Ethics in Medicine',
        description: 'Dr. Amanda Foster from Stanford will discuss the ethical implications of AI in medical decision-making. Topics include bias in medical AI, patient privacy, and regulatory frameworks.',
        shortDescription: 'Stanford expert discusses AI ethics in medical applications.',
        date: new Date('2026-02-28'),
        time: '2:00 PM - 4:00 PM',
        location: 'Auditorium A',
        image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600',
        category: 'seminar',
        isFeatured: false,
        createdBy: adminUser._id
      },
      {
        title: 'Introduction to Medical Imaging AI',
        description: 'A beginner-friendly session covering the basics of AI in medical imaging. Perfect for students new to the field.',
        shortDescription: 'Beginner session on AI for medical imaging.',
        date: new Date('2025-12-10'),
        time: '3:00 PM - 5:00 PM',
        location: 'Computer Lab 101',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600',
        category: 'workshop',
        createdBy: adminUser._id
      },
      {
        title: 'Club Orientation Meeting',
        description: 'Welcome meeting for new members. Learn about club activities, ongoing projects, and how to get involved.',
        shortDescription: 'Welcome meeting for new club members.',
        date: new Date('2025-11-05'),
        time: '5:00 PM',
        location: 'Student Center',
        image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600',
        category: 'meetup',
        createdBy: adminUser._id
      },
      {
        title: 'Private Strategy Meeting (Hidden)',
        description: 'This is a hidden event for testing. Should only appear in admin panel, NOT on public website.',
        shortDescription: 'Hidden test event - internal only.',
        date: new Date('2026-03-01'),
        time: '2:00 PM',
        location: 'Conference Room B',
        category: 'meetup',
        isActive: false, // HIDDEN FROM PUBLIC
        isFeatured: false,
        createdBy: adminUser._id
      }
    ]);
    console.log(`${events.length} events created (${events.filter(e => !e.isActive).length} hidden from public)`);

    // Create Projects
    const projects = await Project.insertMany([
      {
        title: 'MedScan AI',
        description: 'An AI-powered medical image analysis tool that helps radiologists detect abnormalities in X-rays and MRIs. Using deep learning models trained on thousands of medical images, MedScan can identify potential issues with high accuracy, serving as a second opinion for medical professionals.',
        shortDescription: 'AI tool for detecting abnormalities in medical images.',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600',
        tags: ['AI', 'Healthcare', 'Computer Vision', 'Deep Learning'],
        technologies: ['Python', 'TensorFlow', 'React', 'FastAPI'],
        githubLink: 'https://github.com/medai-club/medscan-ai',
        status: 'in-progress',
        isFeatured: true,
        teamMembers: [
          { name: 'Emily Rodriguez', role: 'Project Lead' },
          { name: 'Ryan Kumar', role: 'ML Engineer' }
        ],
        createdBy: adminUser._id
      },
      {
        title: 'HealthBot NLP',
        description: 'A conversational AI chatbot designed to answer health-related questions and provide preliminary symptom assessment. Built with natural language processing capabilities to understand medical queries and provide helpful, accurate responses while always recommending professional consultation.',
        shortDescription: 'NLP chatbot for health queries and symptom assessment.',
        image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=600',
        tags: ['NLP', 'Healthcare', 'Chatbot', 'AI'],
        technologies: ['Python', 'Transformers', 'Node.js', 'MongoDB'],
        githubLink: 'https://github.com/medai-club/healthbot-nlp',
        status: 'completed',
        isFeatured: true,
        teamMembers: [
          { name: 'Priya Sharma', role: 'Project Lead' },
          { name: 'David Park', role: 'Backend Developer' }
        ],
        createdBy: adminUser._id
      },
      {
        title: 'Drug Interaction Predictor',
        description: 'Machine learning model to predict potential drug interactions based on molecular structures and patient data. Helps healthcare providers identify risky drug combinations before prescribing.',
        shortDescription: 'ML model to predict drug interactions.',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600',
        tags: ['ML', 'Healthcare', 'Drug Discovery'],
        technologies: ['Python', 'Scikit-learn', 'RDKit', 'Flask'],
        githubLink: 'https://github.com/medai-club/drug-interaction',
        status: 'in-progress',
        isFeatured: false,
        teamMembers: [
          { name: 'Lisa Chen', role: 'Research Lead' }
        ],
        createdBy: memberUser._id
      },
      {
        title: 'Patient Risk Assessment Tool',
        description: 'A comprehensive risk assessment tool using machine learning to predict patient outcomes based on electronic health records. Helps healthcare providers prioritize care for high-risk patients.',
        shortDescription: 'ML tool for patient risk assessment.',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600',
        tags: ['ML', 'Healthcare', 'Risk Assessment'],
        technologies: ['Python', 'XGBoost', 'React', 'PostgreSQL'],
        status: 'planning',
        isFeatured: false,
        createdBy: memberUser._id
      },
      {
        title: 'ECG Anomaly Detection',
        description: 'Deep learning model for real-time ECG anomaly detection. Identifies irregular heart rhythms and potential cardiac issues from ECG signals.',
        shortDescription: 'Real-time ECG anomaly detection using deep learning.',
        image: 'https://images.unsplash.com/photo-1628348070889-cb656235b4eb?w=600',
        tags: ['Deep Learning', 'Healthcare', 'Signal Processing'],
        technologies: ['Python', 'PyTorch', 'NumPy'],
        githubLink: 'https://github.com/medai-club/ecg-detection',
        status: 'completed',
        isFeatured: false,
        createdBy: adminUser._id
      },
      {
        title: 'AI Diagnostics Portal (Hidden)',
        description: 'This is a test project that is HIDDEN from the public website. Only admins should see this in the admin panel.',
        shortDescription: 'Hidden test project - should not appear on public site.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
        tags: ['AI', 'Diagnostics', 'Web Portal'],
        technologies: ['React', 'Node.js', 'MongoDB'],
        status: 'in-progress',
        isActive: false, // HIDDEN FROM PUBLIC
        isFeatured: false,
        createdBy: adminUser._id
      }
    ]);
    console.log(`${projects.length} projects created (${projects.filter(p => !p.isActive).length} hidden from public)`);

    // Create Content
    const contentItems = await Content.insertMany([
      // Home page content
      {
        page: 'home',
        section: 'hero',
        key: 'title',
        value: 'Med AI Club',
        type: 'text'
      },
      {
        page: 'home',
        section: 'hero',
        key: 'subtitle',
        value: 'Innovating Healthcare Through Artificial Intelligence',
        type: 'text'
      },
      {
        page: 'home',
        section: 'hero',
        key: 'description',
        value: 'Join us in exploring the intersection of medicine and artificial intelligence. We are a community of students, researchers, and professionals working together to revolutionize healthcare.',
        type: 'text'
      },
      {
        page: 'home',
        section: 'hero',
        key: 'ctaText',
        value: 'Join Us Today',
        type: 'text'
      },
      {
        page: 'home',
        section: 'features',
        key: 'items',
        value: [
          {
            icon: 'brain',
            title: 'AI Research',
            description: 'Explore cutting-edge AI technologies in healthcare'
          },
          {
            icon: 'users',
            title: 'Community',
            description: 'Connect with like-minded students and professionals'
          },
          {
            icon: 'code',
            title: 'Projects',
            description: 'Work on real-world healthcare AI projects'
          },
          {
            icon: 'calendar',
            title: 'Events',
            description: 'Attend workshops, hackathons, and seminars'
          }
        ],
        type: 'json'
      },
      // About page content
      {
        page: 'about',
        section: 'main',
        key: 'title',
        value: 'About Med AI Club',
        type: 'text'
      },
      {
        page: 'about',
        section: 'main',
        key: 'description',
        value: 'Med AI Club is a student-led organization dedicated to exploring and advancing the application of artificial intelligence in healthcare and medicine. Founded in 2024, we bring together students from diverse backgrounds including computer science, medicine, bioengineering, and data science.',
        type: 'text'
      },
      {
        page: 'about',
        section: 'vision',
        key: 'title',
        value: 'Our Vision',
        type: 'text'
      },
      {
        page: 'about',
        section: 'vision',
        key: 'description',
        value: 'To be a leading student community driving innovation at the intersection of artificial intelligence and healthcare, creating solutions that improve patient outcomes and advance medical research.',
        type: 'text'
      },
      {
        page: 'about',
        section: 'mission',
        key: 'title',
        value: 'Our Mission',
        type: 'text'
      },
      {
        page: 'about',
        section: 'mission',
        key: 'description',
        value: 'To educate, inspire, and empower students to apply AI technologies in solving healthcare challenges through workshops, projects, and collaborative research.',
        type: 'text'
      },
      {
        page: 'about',
        section: 'whatWeDo',
        key: 'items',
        value: [
          {
            title: 'Workshops & Training',
            description: 'Regular hands-on sessions on AI/ML tools and healthcare applications'
          },
          {
            title: 'Research Projects',
            description: 'Collaborative projects solving real healthcare problems'
          },
          {
            title: 'Hackathons',
            description: 'Competitive events to build innovative healthcare solutions'
          },
          {
            title: 'Industry Connect',
            description: 'Guest lectures and networking with healthcare AI professionals'
          }
        ],
        type: 'json'
      },
      // Contact page content
      {
        page: 'contact',
        section: 'main',
        key: 'title',
        value: 'Contact Us',
        type: 'text'
      },
      {
        page: 'contact',
        section: 'main',
        key: 'description',
        value: 'Have questions or want to learn more about Med AI Club? We\'d love to hear from you!',
        type: 'text'
      },
      {
        page: 'contact',
        section: 'info',
        key: 'email',
        value: 'contact@medaiclub.com',
        type: 'text'
      },
      {
        page: 'contact',
        section: 'info',
        key: 'location',
        value: 'Engineering Building, Room 205, University Campus',
        type: 'text'
      },
      // AI Showcase page content
      {
        page: 'ai-showcase',
        section: 'main',
        key: 'title',
        value: 'AI Showcase',
        type: 'text'
      },
      {
        page: 'ai-showcase',
        section: 'main',
        key: 'description',
        value: 'Experience our AI demos and see artificial intelligence in action. This section is under development - exciting features coming soon!',
        type: 'text'
      },
      {
        page: 'ai-showcase',
        section: 'main',
        key: 'status',
        value: 'under-development',
        type: 'text'
      }
    ]);
    console.log(`${contentItems.length} content items created`);

    // Create Stats
    const stats = await Stats.insertMany([
      { key: 'members', value: teamMembers.length, label: 'Team Members', icon: 'users', order: 1 },
      { key: 'events', value: events.length, label: 'Events', icon: 'calendar', order: 2 },
      { key: 'projects', value: projects.length, label: 'Projects', icon: 'code', order: 3 },
      { key: 'workshops', value: 12, label: 'Workshops', icon: 'book', order: 4 }
    ]);
    console.log(`${stats.length} stats created`);

    console.log('\n✅ Seed data created successfully!');
    console.log('\n📝 Login credentials:');
    console.log('   Admin: admin@medaiclub.com / Admin@123456');
    console.log('   Member: member@medaiclub.com / Member@123456');
    console.log('   User: user@medaiclub.com / User@123456');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
