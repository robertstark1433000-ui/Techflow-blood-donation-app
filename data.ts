export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export const ROLES = ["Donor", "Hospital", "NGO", "Blood Bank"] as const;
export type Role = (typeof ROLES)[number];

export const URGENCIES = ["Critical", "Urgent", "Planned"] as const;
export type Urgency = (typeof URGENCIES)[number];

export const REQUEST_STATUSES = ["Pending", "Accepted", "Donor Contacted", "Fulfilled"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export type Screen =
  | "welcome"
  | "role"
  | "dashboard"
  | "new-request"
  | "matching"
  | "inventory"
  | "tracking"
  | "profile";

export interface RequestEvent {
  status: RequestStatus;
  label: string;
  time: string;
  note?: string;
}

export interface BloodRequest {
  id: string;
  group: BloodGroup;
  units: number;
  hospital: string;
  area: string;
  city: string;
  distance: string;
  urgency: Urgency;
  neededBy: string;
  postedAt: string;
  status: RequestStatus;
  patient: string;
  requester: string;
  contact: string;
  notes?: string;
  timeline: RequestEvent[];
}

export interface Donor {
  id: string;
  name: string;
  initials: string;
  group: BloodGroup;
  distance: string;
  distanceValue: number;
  area: string;
  availability: "Available now" | "Available today" | "Unavailable";
  lastDonated: string;
  donations: number;
  responseRate: number;
  phone: string;
  tint: string;
}

export interface Bank {
  id: string;
  name: string;
  area: string;
  distance: string;
  updated: string;
  phone: string;
  stock: Record<BloodGroup, number>;
  expiring: { group: BloodGroup; units: number; date: string }[];
}

export const DONOR_COMPATIBILITY: Record<BloodGroup, BloodGroup[]> = {
  "O-": ["O-"],
  "O+": ["O-", "O+"],
  "A-": ["A-", "O-"],
  "A+": ["A+", "A-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "AB-": ["AB-", "A-", "B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
};

export const sampleRequests: BloodRequest[] = [
  {
    id: "TF-2041",
    group: "B+",
    units: 3,
    hospital: "St. Mary's Hospital",
    area: "Koramangala 5th Block",
    city: "Bengaluru",
    distance: "1.2 km",
    urgency: "Critical",
    neededBy: "in 45 min",
    postedAt: "8 min ago",
    status: "Pending",
    patient: "Road accident · Trauma care",
    requester: "Dr. Ananya Shenoy",
    contact: "+91 98•• ••204",
    notes: "Patient is stable but requires an urgent transfusion. Please coordinate with the duty desk.",
    timeline: [
      {
        status: "Pending",
        label: "Request created",
        time: "9:12 AM",
        note: "Shared with compatible donors within 5 km.",
      },
    ],
  },
  {
    id: "TF-2038",
    group: "O-",
    units: 2,
    hospital: "Apollo Spectra",
    area: "Indiranagar",
    city: "Bengaluru",
    distance: "2.8 km",
    urgency: "Critical",
    neededBy: "in 1 hr 15 min",
    postedAt: "22 min ago",
    status: "Donor Contacted",
    patient: "Scheduled surgery · Pre-op",
    requester: "Dr. Nikhil Bansal",
    contact: "+91 99•• ••781",
    notes: "Two units reserved at the hospital blood bank if donors arrive before 11:30 AM.",
    timeline: [
      { status: "Pending", label: "Request created", time: "8:58 AM" },
      { status: "Accepted", label: "Accepted by St. Mary's ward", time: "9:02 AM" },
      {
        status: "Donor Contacted",
        label: "Donor contacted",
        time: "9:06 AM",
        note: "Sample donor confirmed they are on the way.",
      },
    ],
  },
  {
    id: "TF-2035",
    group: "A+",
    units: 1,
    hospital: "Manipal Hospital",
    area: "Old Airport Road",
    city: "Bengaluru",
    distance: "4.1 km",
    urgency: "Urgent",
    neededBy: "Today, 6:30 PM",
    postedAt: "1 hr ago",
    status: "Accepted",
    patient: "Post-operative care",
    requester: "Nurse Team 4",
    contact: "+91 98•• ••662",
    timeline: [
      { status: "Pending", label: "Request created", time: "8:20 AM" },
      {
        status: "Accepted",
        label: "Request accepted",
        time: "8:31 AM",
        note: "Awaiting donor confirmation.",
      },
    ],
  },
  {
    id: "TF-2031",
    group: "AB-",
    units: 2,
    hospital: "Red Cross Blood Bank",
    area: "Jayanagar",
    city: "Bengaluru",
    distance: "6.3 km",
    urgency: "Planned",
    neededBy: "Tomorrow, 10:00 AM",
    postedAt: "3 hrs ago",
    status: "Fulfilled",
    patient: "Oncology support",
    requester: "Dr. Ravi Menon",
    contact: "+91 97•• ••118",
    timeline: [
      { status: "Pending", label: "Request created", time: "6:10 AM" },
      { status: "Accepted", label: "Blood bank accepted", time: "6:22 AM" },
      { status: "Donor Contacted", label: "2 donors contacted", time: "6:41 AM" },
      {
        status: "Fulfilled",
        label: "Request fulfilled",
        time: "7:04 AM",
        note: "2 units arranged from partner stock.",
      },
    ],
  },
  {
    id: "TF-2029",
    group: "O+",
    units: 2,
    hospital: "Fortis Hospital",
    area: "Bannerghatta Road",
    city: "Bengaluru",
    distance: "7.8 km",
    urgency: "Urgent",
    neededBy: "Today, 8:00 PM",
    postedAt: "4 hrs ago",
    status: "Pending",
    patient: "Anaemia treatment",
    requester: "Dr. Kavya Iyer",
    contact: "+91 96•• ••307",
    timeline: [{ status: "Pending", label: "Request created", time: "5:03 AM" }],
  },
];

export const sampleDonors: Donor[] = [
  {
    id: "d1",
    name: "Ishita Rao",
    initials: "IR",
    group: "O+",
    distance: "0.8 km",
    distanceValue: 0.8,
    area: "Indiranagar",
    availability: "Available now",
    lastDonated: "5 months ago",
    donations: 12,
    responseRate: 94,
    phone: "+91 98•• ••410",
    tint: "rose",
  },
  {
    id: "d2",
    name: "Kabir Shah",
    initials: "KS",
    group: "O-",
    distance: "1.6 km",
    distanceValue: 1.6,
    area: "Koramangala",
    availability: "Available now",
    lastDonated: "7 months ago",
    donations: 9,
    responseRate: 88,
    phone: "+91 99•• ••238",
    tint: "slate",
  },
  {
    id: "d3",
    name: "Meera Nair",
    initials: "MN",
    group: "B+",
    distance: "2.1 km",
    distanceValue: 2.1,
    area: "HSR Layout",
    availability: "Available today",
    lastDonated: "4 months ago",
    donations: 6,
    responseRate: 91,
    phone: "+91 97•• ••561",
    tint: "amber",
  },
  {
    id: "d4",
    name: "Rohan Verma",
    initials: "RV",
    group: "B-",
    distance: "2.9 km",
    distanceValue: 2.9,
    area: "Domlur",
    availability: "Available today",
    lastDonated: "9 months ago",
    donations: 4,
    responseRate: 82,
    phone: "+91 96•• ••774",
    tint: "emerald",
  },
  {
    id: "d5",
    name: "Aditi Menon",
    initials: "AM",
    group: "O+",
    distance: "3.4 km",
    distanceValue: 3.4,
    area: "Indiranagar",
    availability: "Available now",
    lastDonated: "3 months ago",
    donations: 15,
    responseRate: 97,
    phone: "+91 98•• ••902",
    tint: "violet",
  },
  {
    id: "d6",
    name: "Dev Malhotra",
    initials: "DM",
    group: "B+",
    distance: "4.2 km",
    distanceValue: 4.2,
    area: "Bellandur",
    availability: "Unavailable",
    lastDonated: "1 month ago",
    donations: 3,
    responseRate: 76,
    phone: "+91 95•• ••146",
    tint: "sky",
  },
  {
    id: "d7",
    name: "Sara Khan",
    initials: "SK",
    group: "AB+",
    distance: "5.6 km",
    distanceValue: 5.6,
    area: "Whitefield",
    availability: "Available today",
    lastDonated: "8 months ago",
    donations: 7,
    responseRate: 89,
    phone: "+91 99•• ••623",
    tint: "orange",
  },
  {
    id: "d8",
    name: "Nikhil Joshi",
    initials: "NJ",
    group: "A-",
    distance: "6.1 km",
    distanceValue: 6.1,
    area: "Jayanagar",
    availability: "Unavailable",
    lastDonated: "2 months ago",
    donations: 11,
    responseRate: 85,
    phone: "+91 98•• ••335",
    tint: "teal",
  },
];

export const sampleBanks: Bank[] = [
  {
    id: "b1",
    name: "Red Cross Blood Bank",
    area: "Indiranagar, Bengaluru",
    distance: "2.4 km",
    updated: "Updated 2 min ago",
    phone: "+91 80•• ••120",
    stock: { "A+": 32, "A-": 8, "B+": 24, "B-": 5, "AB+": 11, "AB-": 3, "O+": 41, "O-": 2 },
    expiring: [
      { group: "O+", units: 4, date: "12 Jun" },
      { group: "A+", units: 3, date: "14 Jun" },
      { group: "AB-", units: 1, date: "16 Jun" },
    ],
  },
  {
    id: "b2",
    name: "Rotary TTK Blood Bank",
    area: "Vasanth Nagar, Bengaluru",
    distance: "5.1 km",
    updated: "Updated 14 min ago",
    phone: "+91 80•• ••804",
    stock: { "A+": 18, "A-": 6, "B+": 21, "B-": 9, "AB+": 7, "AB-": 4, "O+": 28, "O-": 6 },
    expiring: [
      { group: "B+", units: 5, date: "11 Jun" },
      { group: "O-", units: 2, date: "15 Jun" },
    ],
  },
  {
    id: "b3",
    name: "Sankalp Blood Centre",
    area: "Jayanagar, Bengaluru",
    distance: "7.3 km",
    updated: "Updated 31 min ago",
    phone: "+91 80•• ••457",
    stock: { "A+": 12, "A-": 2, "B+": 9, "B-": 1, "AB+": 4, "AB-": 0, "O+": 15, "O-": 1 },
    expiring: [{ group: "O+", units: 2, date: "10 Jun" }],
  },
];

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: "request" | "donation" | "drive" | "system";
  read: boolean;
}

export const sampleNotifications: Notification[] = [
  {
    id: "n1",
    title: "Critical O− request nearby",
    body: "Apollo Spectra needs 2 units within 75 minutes. Sample request.",
    time: "2 min ago",
    type: "request",
    read: false,
  },
  {
    id: "n2",
    title: "A request you follow was fulfilled",
    body: "2 units of AB− were arranged for request TF-2031.",
    time: "1 hr ago",
    type: "donation",
    read: false,
  },
  {
    id: "n3",
    title: "Community blood drive",
    body: "Rotary TTK Blood Bank · Saturday, 10 AM – 4 PM · 5.1 km away.",
    time: "Yesterday",
    type: "drive",
    read: true,
  },
  {
    id: "n4",
    title: "Prototype data refreshed",
    body: "Demo requests and donor availability are generated for this college project.",
    time: "Yesterday",
    type: "system",
    read: true,
  },
];

export interface UserProfile {
  name: string;
  initials: string;
  email: string;
  phone: string;
  bloodGroup: BloodGroup;
  city: string;
  area: string;
  memberSince: string;
  lastDonation: string;
  nextEligible: string;
  donations: number;
  livesImpacted: number;
}

export const sampleProfile: UserProfile = {
  name: "Aarav Mehta",
  initials: "AM",
  email: "aarav.mehta@example.com",
  phone: "+91 98765 43210",
  bloodGroup: "O+",
  city: "Bengaluru",
  area: "Koramangala, Bengaluru",
  memberSince: "March 2024",
  lastDonation: "28 Mar 2026",
  nextEligible: "In 16 days",
  donations: 8,
  livesImpacted: 24,
};

export function compatibleDonorsFor(group: BloodGroup): Donor[] {
  const compatible = DONOR_COMPATIBILITY[group];
  return sampleDonors.filter((donor) => compatible.includes(donor.group));
}

export function stockStatus(units: number): "Critical" | "Low" | "Healthy" {
  if (units <= 3) return "Critical";
  if (units <= 7) return "Low";
  return "Healthy";
}

export function statusStep(status: RequestStatus): number {
  const idx = REQUEST_STATUSES.indexOf(status);
  return idx < 0 ? 0 : idx;
}

export function nextStatus(status: RequestStatus): RequestStatus {
  const idx = Math.min(statusStep(status) + 1, REQUEST_STATUSES.length - 1);
  return REQUEST_STATUSES[idx];
}

export function urgencyRank(urgency: Urgency): number {
  return urgency === "Critical" ? 0 : urgency === "Urgent" ? 1 : 2;
}

export const DEMO_NOTE =
  "Sample data only. Requests, donors and inventory are illustrative and not verified.";

export interface ProfilePreferences {
  emergencyAlerts: boolean;
  nearbyUpdates: boolean;
  shareLocation: boolean;
  radius: number;
}

export const defaultPreferences: ProfilePreferences = {
  emergencyAlerts: true,
  nearbyUpdates: true,
  shareLocation: false,
  radius: 5,
};
