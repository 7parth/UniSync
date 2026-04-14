require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Event = require('./models/Event');
const Club = require('./models/Club');

// Helper to create dates relative to now
const daysFromNow = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

const events = [
  {
    title: 'Annual Spring Festival 2025',
    description: 'Celebrate the new season with live music, food stalls from local artisans, and the highly anticipated annual talent showcase at the Great Lawn.',
    date: daysFromNow(14),
    time: '10:00 AM - 8:00 PM',
    location: 'Central Quad',
    category: 'Festival',
    tags: ['Music', 'Food'],
    isFeatured: true,
    capacity: 1000,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
  },
  {
    title: 'Autumn 24h Hackathon',
    description: 'Build something incredible in just 24 hours. Connect with mentors from top tech firms and win over $5,000 in prizes.',
    date: daysFromNow(45),
    time: '6:00 PM - 6:00 PM',
    location: 'Engineering Hall',
    category: 'Technology',
    tags: ['Tech', 'Innovation'],
    isFeatured: false,
    capacity: 200,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
  },
  {
    title: 'Design Thinking Workshop',
    description: 'Learn to solve complex problems through empathy, ideation, and rapid prototyping in this hands-on 3-hour session.',
    date: daysFromNow(7),
    time: '2:00 PM - 5:00 PM',
    location: 'Creative Arts Suite',
    category: 'Workshop',
    tags: ['Design', 'Workshop'],
    isFeatured: false,
    capacity: 50,
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80',
  },
  {
    title: 'Art in the Dark',
    description: 'An immersive night art experience featuring student installations and live performances in Gallery B.',
    date: daysFromNow(30),
    time: '7:00 PM - 10:00 PM',
    location: 'Gallery B',
    category: 'Arts',
    tags: ['Art', 'Performance'],
    isFeatured: false,
    capacity: 80,
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80',
  },
  {
    title: 'AI & Machine Learning Symposium',
    description: 'Explore the latest advances in artificial intelligence and machine learning with talks from industry experts and live demos.',
    date: daysFromNow(21),
    time: '9:00 AM - 5:00 PM',
    location: 'Science Auditorium',
    category: 'Technology',
    tags: ['AI', 'Tech'],
    isFeatured: false,
    capacity: 150,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
  },
];

const clubs = [
  {
    name: 'Dev Society',
    description: 'Building the future through code. Dev Society is the premier hub for student developers. We host weekly hackathons, technical workshops, and collaborate on large-scale open source projects.',
    category: 'Technology',
    meetingDay: 'Every Tuesday',
    meetingLocation: 'Tech Wing 402',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    officers: [
      { name: 'Sarah Jenkins', role: 'President' },
      { name: 'Marcus Chen', role: 'Technical Lead' },
      { name: 'Jordan Taylor', role: 'Operations' },
    ],
    upcomingMeetings: [
      { title: 'Intro to Rust Programming', date: daysFromNow(5), time: '6:00 PM - 8:00 PM', location: 'Tech Hall B' },
      { title: 'Spooky Hack Night', date: daysFromNow(12), time: '7:00 PM - 11:00 PM', location: 'Innovation Lab' },
    ],
  },
  {
    name: 'Grandmasters Club',
    description: 'Master the board, join weekly tournaments and strategy workshops for all skill levels.',
    category: 'Academic',
    meetingDay: 'Every Friday',
    meetingLocation: 'Student Union Room 3',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800&q=80',
    officers: [{ name: 'Priya Sharma', role: 'President' }],
    upcomingMeetings: [],
  },
  {
    name: 'Fine Arts Collective',
    description: 'A space for traditional and digital artists to create, critique, and showcase their work.',
    category: 'Creative Arts',
    meetingDay: 'Every Wednesday',
    meetingLocation: 'Arts Building Studio 2',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80',
    officers: [{ name: 'Mia Torres', role: 'President' }],
    upcomingMeetings: [],
  },
  {
    name: 'Outdoor Explorers',
    description: 'Weekend treks, camping trips, and environmental conservation projects across the region.',
    category: 'Sports',
    meetingDay: 'Every Saturday',
    meetingLocation: 'Campus Rec Center',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    officers: [{ name: 'Jake Wilson', role: 'President' }],
    upcomingMeetings: [],
  },
  {
    name: 'Debate Union',
    description: 'Sharp minds, powerful voices. Competitive debating and public speaking workshops.',
    category: 'Academic',
    meetingDay: 'Every Thursday',
    meetingLocation: 'Humanities Hall 101',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
    officers: [{ name: 'Aisha Patel', role: 'President' }],
    upcomingMeetings: [],
  },
];

const seed = async () => {
  await connectDB();
  await Event.deleteMany({});
  await Club.deleteMany({});
  await Event.insertMany(events);
  await Club.insertMany(clubs);
  console.log('Database seeded successfully');
  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
