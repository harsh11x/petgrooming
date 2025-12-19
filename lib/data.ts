// Mock data layer for the pet grooming platform
// This can be replaced with Supabase queries when database is connected

export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: "client" | "admin" | "groomer" | "receptionist"
  avatar?: string
  createdAt: Date
}

export interface Pet {
  id: string
  ownerId: string
  name: string
  species: "dog" | "cat" | "rabbit" | "other"
  breed: string
  age: number
  weight: number
  gender: "male" | "female"
  color: string
  photo?: string
  notes?: string
  vaccinations: Vaccination[]
  allergies: string[]
  behaviorNotes?: string
}

export interface Vaccination {
  name: string
  date: Date
  expiresAt: Date
}

export interface Service {
  id: string
  name: string
  description: string
  category: "bathing" | "styling" | "specialty" | "addon"
  duration: number // in minutes
  prices: {
    small: number
    medium: number
    large: number
    extraLarge: number
  }
  image?: string
  includes: string[]
  petTypes: ("dog" | "cat" | "rabbit" | "other")[]
}

export interface Groomer {
  id: string
  name: string
  avatar: string
  bio: string
  experience: number // years
  rating: number
  reviewCount: number
  specialties: string[]
  certifications: string[]
  availability: DayAvailability[]
}

export interface DayAvailability {
  day: number // 0-6 (Sunday-Saturday)
  startTime: string // "09:00"
  endTime: string // "17:00"
}

export interface TimeSlot {
  time: string
  available: boolean
  groomerId?: string
}

export interface Appointment {
  id: string
  userId: string
  petId: string
  groomerId: string
  serviceIds: string[]
  date: Date
  startTime: string
  endTime: string
  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled" | "no-show"
  notes?: string
  totalPrice: number
  deposit?: number
  paymentStatus: "pending" | "partial" | "paid" | "refunded"
}

export interface Review {
  id: string
  appointmentId: string
  visibleId: string
  petId: string
  groomerId: string
  rating: number
  comment: string
  createdAt: Date
  photos?: string[]
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-1",
    email: "sarah@example.com",
    name: "Sarah Johnson",
    phone: "(555) 123-4567",
    role: "client",
    avatar: "/smiling-brown-haired-woman.png",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "admin-1",
    email: "admin@pawperfect.com",
    name: "Mike Chen",
    phone: "(555) 987-6543",
    role: "admin",
    avatar: "/professional-man-in-polo-shirt.jpg",
    createdAt: new Date("2023-06-01"),
  },
]

// Mock Pets
export const mockPets: Pet[] = [
  {
    id: "pet-1",
    ownerId: "user-1",
    name: "Max",
    species: "dog",
    breed: "Golden Retriever",
    age: 3,
    weight: 65,
    gender: "male",
    color: "Golden",
    photo: "/golden-retriever-dog-happy.jpg",
    notes: "Loves belly rubs, nervous around loud noises",
    vaccinations: [
      { name: "Rabies", date: new Date("2024-03-01"), expiresAt: new Date("2025-03-01") },
      { name: "DHPP", date: new Date("2024-03-01"), expiresAt: new Date("2025-03-01") },
    ],
    allergies: ["Chicken"],
    behaviorNotes: "Very friendly, good with other dogs",
  },
  {
    id: "pet-2",
    ownerId: "user-1",
    name: "Luna",
    species: "cat",
    breed: "Persian",
    age: 2,
    weight: 10,
    gender: "female",
    color: "White",
    photo: "/white-persian-cat-fluffy.jpg",
    notes: "Sensitive skin, prefers quiet environment",
    vaccinations: [
      { name: "Rabies", date: new Date("2024-02-15"), expiresAt: new Date("2025-02-15") },
      { name: "FVRCP", date: new Date("2024-02-15"), expiresAt: new Date("2025-02-15") },
    ],
    allergies: [],
    behaviorNotes: "Can be skittish, warm up slowly",
  },
  {
    id: "pet-3",
    ownerId: "user-1",
    name: "Buddy",
    species: "dog",
    breed: "Labrador",
    age: 5,
    weight: 75,
    gender: "male",
    color: "Black",
    photo: "/black-labrador.png",
    vaccinations: [{ name: "Rabies", date: new Date("2024-01-10"), expiresAt: new Date("2025-01-10") }],
    allergies: [],
    behaviorNotes: "Very energetic, loves water",
  },
]

// Mock Services
export const mockServices: Service[] = [
  {
    id: "service-1",
    name: "Full Grooming Package",
    description:
      "Complete grooming experience including bath, haircut, nail trim, ear cleaning, and finishing touches.",
    category: "styling",
    duration: 90,
    prices: { small: 65, medium: 85, large: 105, extraLarge: 125 },
    image: "/dog-being-groomed-professionally.jpg",
    includes: [
      "Bath with premium shampoo",
      "Breed-specific haircut",
      "Nail trim & filing",
      "Ear cleaning",
      "Teeth brushing",
      "Cologne & bandana",
    ],
    petTypes: ["dog"],
  },
  {
    id: "service-2",
    name: "Bath & Brush",
    description:
      "Refreshing bath with high-quality shampoo and conditioner, followed by thorough brushing and blow-dry.",
    category: "bathing",
    duration: 45,
    prices: { small: 35, medium: 45, large: 55, extraLarge: 65 },
    image: "/dog-in-bubble-bath-grooming.jpg",
    includes: ["Premium shampoo & conditioner", "Thorough brushing", "Professional blow-dry", "Light cologne"],
    petTypes: ["dog", "cat"],
  },
  {
    id: "service-3",
    name: "Nail Trim & Paw Care",
    description: "Expert nail trimming with paw pad moisturizing treatment.",
    category: "addon",
    duration: 20,
    prices: { small: 15, medium: 18, large: 22, extraLarge: 25 },
    image: "/dog-nail-trimming-grooming.jpg",
    includes: ["Nail clipping", "Nail filing", "Paw pad moisturizer"],
    petTypes: ["dog", "cat", "rabbit"],
  },
  {
    id: "service-4",
    name: "De-shedding Treatment",
    description: "Specialized treatment to reduce shedding by up to 80%. Perfect for heavy shedders.",
    category: "specialty",
    duration: 60,
    prices: { small: 55, medium: 70, large: 85, extraLarge: 100 },
    image: "/fluffy-dog-being-brushed-deshedding.jpg",
    includes: ["De-shedding shampoo", "Undercoat removal", "Conditioning treatment", "Blow-out"],
    petTypes: ["dog", "cat"],
  },
  {
    id: "service-5",
    name: "Puppy First Groom",
    description: "Gentle introduction to grooming for puppies. Designed to create a positive experience.",
    category: "specialty",
    duration: 45,
    prices: { small: 40, medium: 50, large: 60, extraLarge: 70 },
    image: "/cute-puppy-first-grooming-gentle.jpg",
    includes: ["Gentle bath", "Light trim", "Nail clip", "Positive reinforcement"],
    petTypes: ["dog"],
  },
  {
    id: "service-6",
    name: "Cat Grooming Spa",
    description: "Specialized grooming designed specifically for feline friends with gentle handling techniques.",
    category: "styling",
    duration: 60,
    prices: { small: 55, medium: 65, large: 75, extraLarge: 85 },
    image: "/cat-being-groomed-spa-treatment.jpg",
    includes: ["Gentle bath", "Mat removal", "Nail trim", "Ear cleaning", "Sanitary trim"],
    petTypes: ["cat"],
  },
  {
    id: "service-7",
    name: "Teeth Brushing",
    description: "Professional dental cleaning to maintain oral health and fresh breath.",
    category: "addon",
    duration: 15,
    prices: { small: 10, medium: 12, large: 15, extraLarge: 18 },
    image: "/dog-teeth-brushing-dental-care.jpg",
    includes: ["Enzymatic toothpaste", "Gentle brushing", "Breath freshener"],
    petTypes: ["dog", "cat"],
  },
  {
    id: "service-8",
    name: "Creative Styling",
    description: "Express your pets personality with safe, temporary color and creative cuts.",
    category: "specialty",
    duration: 120,
    prices: { small: 95, medium: 115, large: 135, extraLarge: 155 },
    image: "/dog-creative-colorful-grooming-styling.jpg",
    includes: ["Full groom", "Pet-safe color", "Creative cut design", "Photo session"],
    petTypes: ["dog"],
  },
]

// Mock Groomers
export const mockGroomers: Groomer[] = [
  {
    id: "groomer-1",
    name: "Emily Rodriguez",
    avatar: "/professional-female-dog-groomer-smiling.jpg",
    bio: "Certified master groomer with 8 years of experience. Specializes in breed-specific cuts and anxious pets.",
    experience: 8,
    rating: 4.9,
    reviewCount: 234,
    specialties: ["Large breeds", "Show cuts", "Anxious pets"],
    certifications: ["Certified Master Groomer", "Pet First Aid"],
    availability: [
      { day: 1, startTime: "09:00", endTime: "17:00" },
      { day: 2, startTime: "09:00", endTime: "17:00" },
      { day: 3, startTime: "09:00", endTime: "17:00" },
      { day: 4, startTime: "09:00", endTime: "17:00" },
      { day: 5, startTime: "09:00", endTime: "17:00" },
    ],
  },
  {
    id: "groomer-2",
    name: "James Wilson",
    avatar: "/professional-male-dog-groomer-friendly.jpg",
    bio: "Creative stylist who loves making pets look their best. Expert in poodles and doodle breeds.",
    experience: 5,
    rating: 4.8,
    reviewCount: 156,
    specialties: ["Poodles", "Doodles", "Creative styling"],
    certifications: ["Professional Pet Groomer", "Color Specialist"],
    availability: [
      { day: 1, startTime: "10:00", endTime: "18:00" },
      { day: 2, startTime: "10:00", endTime: "18:00" },
      { day: 4, startTime: "10:00", endTime: "18:00" },
      { day: 5, startTime: "10:00", endTime: "18:00" },
      { day: 6, startTime: "09:00", endTime: "15:00" },
    ],
  },
  {
    id: "groomer-3",
    name: "Lisa Chen",
    avatar: "/asian-female-pet-groomer-professional.jpg",
    bio: "Cat grooming specialist with gentle handling techniques. Also experienced with small dogs and rabbits.",
    experience: 6,
    rating: 4.9,
    reviewCount: 189,
    specialties: ["Cats", "Small dogs", "Sensitive pets"],
    certifications: ["Feline Master Groomer", "Fear Free Certified"],
    availability: [
      { day: 2, startTime: "09:00", endTime: "17:00" },
      { day: 3, startTime: "09:00", endTime: "17:00" },
      { day: 4, startTime: "09:00", endTime: "17:00" },
      { day: 5, startTime: "09:00", endTime: "17:00" },
      { day: 6, startTime: "10:00", endTime: "14:00" },
    ],
  },
]

// Mock Appointments
export const mockAppointments: Appointment[] = [
  {
    id: "apt-1",
    userId: "user-1",
    petId: "pet-1",
    groomerId: "groomer-1",
    serviceIds: ["service-1"],
    date: new Date("2025-01-15"),
    startTime: "10:00",
    endTime: "11:30",
    status: "confirmed",
    totalPrice: 105,
    paymentStatus: "paid",
  },
  {
    id: "apt-2",
    userId: "user-1",
    petId: "pet-2",
    groomerId: "groomer-3",
    serviceIds: ["service-6"],
    date: new Date("2025-01-18"),
    startTime: "14:00",
    endTime: "15:00",
    status: "pending",
    totalPrice: 65,
    deposit: 20,
    paymentStatus: "partial",
  },
  {
    id: "apt-3",
    userId: "user-1",
    petId: "pet-1",
    groomerId: "groomer-2",
    serviceIds: ["service-2", "service-3"],
    date: new Date("2024-12-20"),
    startTime: "11:00",
    endTime: "12:15",
    status: "completed",
    totalPrice: 73,
    paymentStatus: "paid",
  },
]

// Mock Reviews
export const mockReviews: Review[] = [
  {
    id: "review-1",
    appointmentId: "apt-3",
    visibleId: "user-1",
    petId: "pet-1",
    groomerId: "groomer-2",
    rating: 5,
    comment: "James did an amazing job with Max! He looks so handsome and was so calm throughout the session.",
    createdAt: new Date("2024-12-20"),
  },
]

// Analytics data for admin dashboard
export interface DashboardStats {
  todayAppointments: number
  weeklyRevenue: number
  monthlyRevenue: number
  totalCustomers: number
  averageRating: number
  completionRate: number
  popularServices: { name: string; count: number }[]
  revenueByDay: { day: string; revenue: number }[]
  appointmentsByStatus: { status: string; count: number }[]
}

export const mockDashboardStats: DashboardStats = {
  todayAppointments: 12,
  weeklyRevenue: 4250,
  monthlyRevenue: 18500,
  totalCustomers: 342,
  averageRating: 4.8,
  completionRate: 94.5,
  popularServices: [
    { name: "Full Grooming Package", count: 156 },
    { name: "Bath & Brush", count: 98 },
    { name: "De-shedding Treatment", count: 67 },
    { name: "Nail Trim & Paw Care", count: 234 },
  ],
  revenueByDay: [
    { day: "Mon", revenue: 850 },
    { day: "Tue", revenue: 720 },
    { day: "Wed", revenue: 930 },
    { day: "Thu", revenue: 680 },
    { day: "Fri", revenue: 1100 },
    { day: "Sat", revenue: 890 },
    { day: "Sun", revenue: 0 },
  ],
  appointmentsByStatus: [
    { status: "Completed", count: 245 },
    { status: "Confirmed", count: 18 },
    { status: "Pending", count: 8 },
    { status: "Cancelled", count: 12 },
  ],
}

// Utility functions
export function getServiceById(id: string): Service | undefined {
  return mockServices.find((s) => s.id === id)
}

export function getGroomerById(id: string): Groomer | undefined {
  return mockGroomers.find((g) => g.id === id)
}

export function getPetById(id: string): Pet | undefined {
  return mockPets.find((p) => p.id === id)
}

export function getUserPets(userId: string): Pet[] {
  return mockPets.filter((p) => p.ownerId === userId)
}

export function getUserAppointments(userId: string): Appointment[] {
  return mockAppointments.filter((a) => a.userId === userId)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price)
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours} hr`
  return `${hours} hr ${mins} min`
}
