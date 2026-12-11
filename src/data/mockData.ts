import { Issue, User } from '../types';
import { createCivicIllustration } from '../utils/formatters';

export const DEMO_USERS: User[] = [
  {
    id: 'user-citizen-1',
    name: 'Aarav Sharma',
    email: 'citizen@swachhnagar.in',
    password: 'password123',
    role: 'citizen',
    ward: 'Ward 12 – Indiranagar',
    phone: '+91 98765 43210',
    joinedAt: '2026-08-14T09:30:00Z',
  },
  {
    id: 'user-citizen-2',
    name: 'Priya Nair',
    email: 'priya@swachhnagar.in',
    password: 'password123',
    role: 'citizen',
    ward: 'Ward 08 – MG Road',
    phone: '+91 98111 22334',
    joinedAt: '2026-09-02T14:15:00Z',
  },
  {
    id: 'user-admin-1',
    name: 'Rajeshwari Kulkarni',
    email: 'admin@swachhnagar.in',
    password: 'admin123',
    role: 'admin',
    ward: 'Central Municipal HQ',
    phone: '+91 90000 11223',
    department: 'Municipal Commissionerate',
    joinedAt: '2026-06-01T08:00:00Z',
  },
];

export const INITIAL_ISSUES: Issue[] = [
  {
    id: 'SN-2026-101',
    title: 'Overflowing community waste bins near Metro Gate 2',
    description:
      'Three municipal waste bins outside Metro Gate 2 have not been cleared for 48 hours. Wet waste is spilling onto the pedestrian footpath, creating foul odour and stray animal hazard.',
    category: 'Garbage Collection',
    severity: 'High',
    status: 'In Progress',
    imageUrl: createCivicIllustration(
      'Garbage Collection',
      'Metro Gate 2 Waste Overflow'
    ),
    location: {
      address: '100 Feet Road, Metro Gate 2, Indiranagar',
      ward: 'Ward 12 – Indiranagar',
      lat: 12.9784,
      lng: 77.6408,
    },
    reporterId: 'user-citizen-1',
    reporterName: 'Aarav Sharma',
    assignedDepartment: 'Solid Waste Management Dept.',
    upvotes: 34,
    upvotedBy: ['user-citizen-2'],
    comments: [
      {
        id: 'c-101-1',
        authorId: 'user-citizen-2',
        authorName: 'Priya Nair',
        authorRole: 'citizen',
        text: 'Same issue near the bus shelter 100m ahead. Morning commuters have to walk on the carriageway.',
        createdAt: '2026-12-09T09:40:00Z',
      },
      {
        id: 'c-101-2',
        authorId: 'user-admin-1',
        authorName: 'Rajeshwari Kulkarni',
        authorRole: 'admin',
        text: 'Compactor vehicle #KA-01-G-4412 has been dispatched to Ward 12 for clearance today.',
        createdAt: '2026-12-10T11:15:00Z',
      },
    ],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Complaint logged by citizen with geo-tagged photo.',
        updatedBy: 'Aarav Sharma',
        timestamp: '2026-12-09T08:15:00Z',
      },
      {
        status: 'In Progress',
        note: 'Assigned to Solid Waste Management Zone-B crew for urgent pickup.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-10T11:15:00Z',
      },
    ],
    createdAt: '2026-12-09T08:15:00Z',
    updatedAt: '2026-12-10T11:15:00Z',
  },
  {
    id: 'SN-2026-102',
    title: 'Deep pothole cluster at Church Street Junction',
    description:
      'Multiple deep potholes formed after recent rains right at the pedestrian crossing. Two-wheelers are forced to swerve abruptly during peak traffic.',
    category: 'Road Damage',
    severity: 'High',
    status: 'Reported',
    imageUrl: createCivicIllustration(
      'Road Damage',
      'Church Street Junction Potholes'
    ),
    location: {
      address: 'Church Street & Brigade Cross, MG Road',
      ward: 'Ward 08 – MG Road',
      lat: 12.9752,
      lng: 77.6046,
    },
    reporterId: 'user-citizen-2',
    reporterName: 'Priya Nair',
    assignedDepartment: 'Public Works & Roads Dept.',
    upvotes: 52,
    upvotedBy: ['user-citizen-1'],
    comments: [
      {
        id: 'c-102-1',
        authorId: 'user-citizen-1',
        authorName: 'Aarav Sharma',
        authorRole: 'citizen',
        text: 'Upvoted. Almost had a skid here yesterday evening because water filled the craters.',
        createdAt: '2026-12-10T18:20:00Z',
      },
    ],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Issue submitted via mobile location picker.',
        updatedBy: 'Priya Nair',
        timestamp: '2026-12-10T16:00:00Z',
      },
    ],
    createdAt: '2026-12-10T16:00:00Z',
    updatedAt: '2026-12-10T16:00:00Z',
  },
  {
    id: 'SN-2026-103',
    title: 'Blocked stormwater drain causing waterlogging',
    description:
      'Silt and plastic debris have completely choked the corner stormwater grate near Vidhana Soudha East Gate. Even light drizzle creates knee-deep stagnation.',
    category: 'Drainage Problems',
    severity: 'High',
    status: 'Resolved',
    imageUrl: createCivicIllustration(
      'Drainage Problems',
      'East Gate Stormwater Drain'
    ),
    location: {
      address: 'Ambedkar Veedhi, Near East Gate',
      ward: 'Ward 04 – Central',
      lat: 12.9796,
      lng: 77.5913,
    },
    reporterId: 'user-citizen-1',
    reporterName: 'Aarav Sharma',
    assignedDepartment: 'Stormwater & Sewerage Dept.',
    upvotes: 41,
    upvotedBy: ['user-citizen-1', 'user-citizen-2'],
    comments: [
      {
        id: 'c-103-1',
        authorId: 'user-admin-1',
        authorName: 'Rajeshwari Kulkarni',
        authorRole: 'admin',
        text: 'Desilting jetting machine cleared 240 kg of silt and plastic waste. Grate cover replaced.',
        createdAt: '2026-12-06T15:30:00Z',
      },
    ],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Reported during morning commute.',
        updatedBy: 'Aarav Sharma',
        timestamp: '2026-12-03T08:45:00Z',
      },
      {
        status: 'In Progress',
        note: 'Stormwater maintenance crew scheduled for desilting.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-04T10:10:00Z',
      },
      {
        status: 'Resolved',
        note: 'Drain cleared, flow restored, and iron mesh reinstalled.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-06T15:30:00Z',
      },
    ],
    createdAt: '2026-12-03T08:45:00Z',
    updatedAt: '2026-12-06T15:30:00Z',
  },
  {
    id: 'SN-2026-104',
    title: '6 consecutive LED streetlights non-functional on 12th Main',
    description:
      'Entire stretch from 12th Main Park corner to the primary school gate has been pitch dark after 6:30 PM for four nights.',
    category: 'Streetlights',
    severity: 'Medium',
    status: 'In Progress',
    imageUrl: createCivicIllustration(
      'Streetlights',
      '12th Main Dark Street Stretch'
    ),
    location: {
      address: '12th Main Road, HAL 2nd Stage',
      ward: 'Ward 12 – Indiranagar',
      lat: 12.9718,
      lng: 77.6382,
    },
    reporterId: 'user-citizen-2',
    reporterName: 'Priya Nair',
    assignedDepartment: 'Urban Electrical & Lighting',
    upvotes: 28,
    upvotedBy: [],
    comments: [],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Feeder pillar fault suspected along 6 poles.',
        updatedBy: 'Priya Nair',
        timestamp: '2026-12-08T20:10:00Z',
      },
      {
        status: 'In Progress',
        note: 'Electrical maintenance van inspecting underground feeder cable.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-10T09:25:00Z',
      },
    ],
    createdAt: '2026-12-08T20:10:00Z',
    updatedAt: '2026-12-10T09:25:00Z',
  },
  {
    id: 'SN-2026-105',
    title: 'Leaking municipal main water pipeline wasting potable water',
    description:
      'Continuous clean water leakage from a cracked valve chamber near Jayanagar 4th Block Market. Water has been flowing down the lane since early morning.',
    category: 'Water Supply',
    severity: 'High',
    status: 'Resolved',
    imageUrl: createCivicIllustration(
      'Water Supply',
      'Jayanagar Valve Chamber Leak'
    ),
    location: {
      address: '11th Main, 4th Block Market, Jayanagar',
      ward: 'Ward 18 – Jayanagar',
      lat: 12.9299,
      lng: 77.5838,
    },
    reporterId: 'user-citizen-1',
    reporterName: 'Aarav Sharma',
    assignedDepartment: 'Municipal Water Board',
    upvotes: 47,
    upvotedBy: ['user-citizen-1'],
    comments: [
      {
        id: 'c-105-1',
        authorId: 'user-citizen-1',
        authorName: 'Aarav Sharma',
        authorRole: 'citizen',
        text: 'Confirmed fixed! Pressure in nearby taps is back to normal too.',
        createdAt: '2026-12-05T17:00:00Z',
      },
    ],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Valve gasket rupture reported.',
        updatedBy: 'Aarav Sharma',
        timestamp: '2026-12-04T07:10:00Z',
      },
      {
        status: 'In Progress',
        note: 'Water Board emergency team shut off sub-valve for repair.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-04T11:30:00Z',
      },
      {
        status: 'Resolved',
        note: 'Flange gasket replaced and pressure tested.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-05T14:20:00Z',
      },
    ],
    createdAt: '2026-12-04T07:10:00Z',
    updatedAt: '2026-12-05T14:20:00Z',
  },
  {
    id: 'SN-2026-106',
    title: 'Public toilet complex requires urgent sanitation & water refill',
    description:
      'The community sanitation block near Majestic Bus Terminus has broken latch doors in two stalls and no running water in the washbasin area.',
    category: 'Public Sanitation',
    severity: 'Medium',
    status: 'Reported',
    imageUrl: createCivicIllustration(
      'Public Sanitation',
      'Terminus Sanitation Block'
    ),
    location: {
      address: 'Gubbi Thotadappa Road, Majestic',
      ward: 'Ward 06 – Majestic',
      lat: 12.9767,
      lng: 77.5713,
    },
    reporterId: 'user-citizen-2',
    reporterName: 'Priya Nair',
    assignedDepartment: 'Public Health & Sanitation',
    upvotes: 19,
    upvotedBy: [],
    comments: [],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Submitted by daily transit commuter.',
        updatedBy: 'Priya Nair',
        timestamp: '2026-12-11T07:50:00Z',
      },
    ],
    createdAt: '2026-12-11T07:50:00Z',
    updatedAt: '2026-12-11T07:50:00Z',
  },
  {
    id: 'SN-2026-107',
    title: 'Fallen tree branch obstructing cycle track near Cubbon Park',
    description:
      'A large dry eucalyptus branch fell overnight across the dedicated cycle lane and footpath on Kasturba Road.',
    category: 'Other Issues',
    severity: 'Low',
    status: 'Resolved',
    imageUrl: createCivicIllustration(
      'Other Issues',
      'Kasturba Road Cycle Track'
    ),
    location: {
      address: 'Kasturba Road, Opposite Cubbon Park Gate',
      ward: 'Ward 04 – Central',
      lat: 12.9763,
      lng: 77.5955,
    },
    reporterId: 'user-citizen-1',
    reporterName: 'Aarav Sharma',
    assignedDepartment: 'General Municipal Cell',
    upvotes: 15,
    upvotedBy: [],
    comments: [],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Reported by morning cyclists.',
        updatedBy: 'Aarav Sharma',
        timestamp: '2026-12-01T06:40:00Z',
      },
      {
        status: 'Resolved',
        note: 'Horticulture crew cleared debris and swept cycle track.',
        updatedBy: 'Rajeshwari Kulkarni',
        timestamp: '2026-12-01T13:05:00Z',
      },
    ],
    createdAt: '2026-12-01T06:40:00Z',
    updatedAt: '2026-12-01T13:05:00Z',
  },
  {
    id: 'SN-2026-108',
    title: 'Missed door-to-door segregated waste pickup in Koramangala 4th Block',
    description:
      'Collection auto did not arrive on 3rd Cross for three consecutive mornings, causing households to stack bags near the corner pole.',
    category: 'Garbage Collection',
    severity: 'Medium',
    status: 'Reported',
    imageUrl: createCivicIllustration(
      'Garbage Collection',
      'Koramangala 4th Block Route'
    ),
    location: {
      address: '3rd Cross, 4th Block, Koramangala',
      ward: 'Ward 15 – Koramangala',
      lat: 12.9352,
      lng: 77.6245,
    },
    reporterId: 'user-citizen-2',
    reporterName: 'Priya Nair',
    assignedDepartment: 'Solid Waste Management Dept.',
    upvotes: 23,
    upvotedBy: [],
    comments: [],
    statusHistory: [
      {
        status: 'Reported',
        note: 'Citizen requested restoration of 8 AM collection beat.',
        updatedBy: 'Priya Nair',
        timestamp: '2026-12-11T09:20:00Z',
      },
    ],
    createdAt: '2026-12-11T09:20:00Z',
    updatedAt: '2026-12-11T09:20:00Z',
  },
];

export const MONTHLY_TREND_SEED = [
  { month: 'Jul', reported: 42, resolved: 35 },
  { month: 'Aug', reported: 56, resolved: 48 },
  { month: 'Sep', reported: 64, resolved: 53 },
  { month: 'Oct', reported: 51, resolved: 46 },
  { month: 'Nov', reported: 70, resolved: 61 },
];
