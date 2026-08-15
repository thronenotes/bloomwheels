export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: "CLIENT" | "PRO" | "ADMIN";
  status: "ACTIVE" | "PENDING" | "SUSPENDED" | "BANNED";
  kycStatus: "PENDING" | "VERIFIED" | "REJECTED" | "NOT_SUBMITTED";
  kycDocuments: string[];
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  id: string;
  proId: string;
  category: string;
  subType: string;
  name: string;
  make: string;
  model: string;
  year: number;
  color?: string;
  description?: string;
  images: string[];
  seats?: number;
  cabins?: number;
  berths?: number;
  length?: number;
  beam?: number;
  draft?: number;
  maxSpeed?: number;
  cruisingSpeed?: number;
  range?: number;
  altitude?: number;
  doors?: number;
  transmission: string;
  fuelType: string;
  fuelCapacity?: number;
  horsepower?: number;
  engineCount: number;
  features: string[];
  basePrice: number;
  weekendPrice?: number;
  hourlyPrice?: number;
  weeklyDiscount: number;
  monthlyDiscount: number;
  securityDeposit: number;
  mileageLimit?: number;
  excessMileageFee?: number;
  minRentalHours: number;
  maxRentalDays: number;
  driverAvailable: boolean;
  driverPrice?: number;
  captainAvailable: boolean;
  captainPrice?: number;
  pilotAvailable: boolean;
  pilotPrice?: number;
  crewAvailable: boolean;
  crewPrice?: number;
  pickupLocation: any;
  dropoffLocation?: any;
  isAvailable: boolean;
  isApproved: boolean;
  isFeatured: boolean;
  customTerms?: string;
  iotDeviceId?: string;
  iotEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  bookingNumber: string;
  clientId: string;
  proId: string;
  vehicleId: string;
  serviceType: string;
  status: string;
  startDate: string;
  endDate: string;
  originalEndDate?: string;
  extendedAt?: string;
  extensionDays: number;
  extensionFee?: number;
  basePrice: number;
  driverFee?: number;
  captainFee?: number;
  pilotFee?: number;
  crewFee?: number;
  discount: number;
  subtotal: number;
  securityDeposit: number;
  platformFee: number;
  totalAmount: number;
  lateFee?: number;
  damageFee?: number;
  refundAmount?: number;
  paymentStatus: string;
  pickupNotes?: string;
  returnNotes?: string;
  returnPhotos: string[];
  termsAccepted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  frozen: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  walletId: string;
  type: string;
  amount: number;
  balanceAfter: number;
  bookingId?: string;
  description: string;
  status: string;
  stripePaymentId?: string;
  metadata?: any;
  createdAt: string;
}

export interface Rating {
  id: string;
  bookingId: string;
  raterId: string;
  ratedId: string;
  vehicleId: string;
  cleanliness: number;
  communication: number;
  punctuality: number;
  condition: number;
  value: number;
  overall: number;
  review?: string;
  isPublic: boolean;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  clientId: string;
  proId?: string;
  bookingId?: string;
  type: string;
  subject: string;
  description: string;
  status: string;
  priority: string;
  evidence: string[];
  resolution?: string;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
}

export interface IoTControl {
  id: string;
  vehicleId: string;
  bookingId?: string;
  executedBy: string;
  action: string;
  status: string;
  scheduledAt?: string;
  executedAt?: string;
  countdownMinutes?: number;
  reason?: string;
  deviceResponse?: any;
  createdAt: string;
}

export interface Earning {
  id: string;
  proId: string;
  bookingId: string;
  amount: number;
  platformFee: number;
  netAmount: number;
  status: string;
  createdAt: string;
  paidAt?: string;
}

export interface Payout {
  id: string;
  proId: string;
  amount: number;
  method: string;
  accountInfo: any;
  status: string;
  processedAt?: string;
  createdAt: string;
}

export interface Dispute {
  id: string;
  bookingId: string;
  raisedBy: string;
  reason: string;
  description: string;
  evidence: string[];
  resolution?: string;
  refundAmount?: number;
  status: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  entity: string;
  entityId?: string;
  oldData?: any;
  newData?: any;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}