// Enhanced mock data for Smart Complaint System
export const mockComplaints = [
  {
    id: "CMP001",
    name: "Rajesh Kumar",
    phone: "9876543210",
    email: "rajesh@example.com",
    category: "Road Maintenance",
    description: "Urgent: Major potholes causing accidents on Main Street",
    status: "In Progress",
    priority: "High",
    dateSubmitted: "2024-01-15",
    estimatedResolution: "2024-01-25",
    assignedOfficer: "Officer Sharma",
    location: "Sector 12, Main Street",
    timeline: [
      { status: "Submitted", date: "2024-01-15", completed: true },
      { status: "Reviewing", date: "2024-01-16", completed: true },
      { status: "In Progress", date: "2024-01-18", completed: true },
      { status: "Resolved", date: null, completed: false }
    ],
    rating: null
  },
  {
    id: "CMP002",
    name: "Priya Sharma",
    phone: "9876543211",
    email: "priya@example.com",
    category: "Water Supply",
    description: "No water supply for 3 days in residential area",
    status: "Resolved",
    priority: "High",
    dateSubmitted: "2024-01-10",
    estimatedResolution: "2024-01-15",
    assignedOfficer: "Officer Patel",
    location: "Sector 8, Block A",
    timeline: [
      { status: "Submitted", date: "2024-01-10", completed: true },
      { status: "Reviewing", date: "2024-01-11", completed: true },
      { status: "In Progress", date: "2024-01-12", completed: true },
      { status: "Resolved", date: "2024-01-14", completed: true }
    ],
    rating: 5
  },
  {
    id: "CMP003",
    name: "Amit Patel",
    phone: "9876543212",
    email: "amit@example.com",
    category: "Electricity",
    description: "Street light not working near park",
    status: "Pending",
    priority: "Low",
    dateSubmitted: "2024-01-20",
    estimatedResolution: "2024-02-05",
    assignedOfficer: "Officer Singh",
    location: "Park Avenue",
    timeline: [
      { status: "Submitted", date: "2024-01-20", completed: true },
      { status: "Reviewing", date: null, completed: false },
      { status: "In Progress", date: null, completed: false },
      { status: "Resolved", date: null, completed: false }
    ],
    rating: null
  },
  {
    id: "CMP004",
    name: "Sneha Reddy",
    phone: "9876543213",
    email: "sneha@example.com",
    category: "Sanitation",
    description: "Garbage collection delayed for a week",
    status: "In Progress",
    priority: "Medium",
    dateSubmitted: "2024-01-18",
    estimatedResolution: "2024-01-28",
    assignedOfficer: "Officer Kumar",
    location: "Sector 15",
    timeline: [
      { status: "Submitted", date: "2024-01-18", completed: true },
      { status: "Reviewing", date: "2024-01-19", completed: true },
      { status: "In Progress", date: "2024-01-20", completed: true },
      { status: "Resolved", date: null, completed: false }
    ],
    rating: null
  },
  {
    id: "CMP005",
    name: "Vikram Singh",
    phone: "9876543214",
    email: "vikram@example.com",
    category: "Traffic",
    description: "Traffic signal malfunction causing congestion",
    status: "Resolved",
    priority: "High",
    dateSubmitted: "2024-01-12",
    estimatedResolution: "2024-01-18",
    assignedOfficer: "Officer Verma",
    location: "Central Square",
    timeline: [
      { status: "Submitted", date: "2024-01-12", completed: true },
      { status: "Reviewing", date: "2024-01-13", completed: true },
      { status: "In Progress", date: "2024-01-14", completed: true },
      { status: "Resolved", date: "2024-01-17", completed: true }
    ],
    rating: 4
  }
];

export const complaintCategories = [
  { name: "Road Maintenance", keywords: ["road", "pothole", "street", "highway", "pavement"] },
  { name: "Water Supply", keywords: ["water", "pipeline", "leak", "supply", "tap"] },
  { name: "Electricity", keywords: ["power", "electricity", "light", "transformer", "outage"] },
  { name: "Sanitation", keywords: ["garbage", "waste", "cleaning", "sanitation", "trash"] },
  { name: "Traffic", keywords: ["traffic", "signal", "congestion", "parking", "vehicle"] },
  { name: "Drainage", keywords: ["drain", "sewage", "overflow", "blockage", "flooding"] },
  { name: "Public Transport", keywords: ["bus", "transport", "metro", "station", "route"] },
  { name: "Noise Pollution", keywords: ["noise", "sound", "loud", "pollution", "disturbance"] },
  { name: "Other", keywords: [] }
];

// Priority keywords for auto-tagging
export const priorityKeywords = {
  high: ["urgent", "emergency", "critical", "accident", "danger", "severe", "major"],
  medium: ["delayed", "issue", "problem", "concern", "multiple"],
  low: ["minor", "small", "request", "suggestion"]
};

// Analytics data
export const analyticsData = {
  totalComplaints: 1247,
  resolvedPercentage: 78,
  avgResolutionTime: "4.2 days",
  highPriorityCount: 45,
  categoryDistribution: [
    { category: "Road Maintenance", count: 320 },
    { category: "Water Supply", count: 280 },
    { category: "Electricity", count: 210 },
    { category: "Sanitation", count: 180 },
    { category: "Traffic", count: 150 },
    { category: "Other", count: 107 }
  ],
  statusDistribution: [
    { status: "Resolved", count: 972 },
    { status: "In Progress", count: 185 },
    { status: "Pending", count: 90 }
  ],
  resolutionTrend: [
    { month: "Aug", resolved: 145 },
    { month: "Sep", resolved: 168 },
    { month: "Oct", resolved: 192 },
    { month: "Nov", resolved: 210 },
    { month: "Dec", resolved: 198 },
    { month: "Jan", resolved: 220 }
  ]
};
