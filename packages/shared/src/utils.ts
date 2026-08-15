export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function calculateBookingTotal(
  basePrice: number,
  days: number,
  options: {
    weeklyDiscount?: number;
    monthlyDiscount?: number;
    driverPrice?: number;
    captainPrice?: number;
    pilotPrice?: number;
    crewPrice?: number;
    serviceType?: string;
    securityDeposit?: number;
  } = {}
): { subtotal: number; discount: number; serviceFee: number; platformFee: number; securityDeposit: number; total: number } {
  let baseTotal = basePrice * days;
  let discount = 0;

  if (days >= 30 && options.monthlyDiscount) {
    discount = baseTotal * (options.monthlyDiscount / 100);
  } else if (days >= 7 && options.weeklyDiscount) {
    discount = baseTotal * (options.weeklyDiscount / 100);
  }

  let serviceFee = 0;
  if (options.serviceType === "CHAUFFEUR" && options.driverPrice) {
    serviceFee = options.driverPrice * days;
  } else if (options.serviceType === "CAPTAIN" && options.captainPrice) {
    serviceFee = options.captainPrice * days;
  } else if (options.serviceType === "PILOT" && options.pilotPrice) {
    serviceFee = options.pilotPrice * days;
  } else if (options.serviceType === "CREWED" && options.crewPrice) {
    serviceFee = options.crewPrice * days;
  }

  const subtotal = baseTotal - discount + serviceFee;
  const platformFee = subtotal * 0.15;
  const securityDeposit = options.securityDeposit || 0;
  const total = subtotal + platformFee + securityDeposit;

  return { subtotal, discount, serviceFee, platformFee, securityDeposit, total };
}

export function calculateRefund(bookingTotal: number, hoursUntilStart: number): number {
  if (hoursUntilStart >= 48) return bookingTotal;
  if (hoursUntilStart >= 24) return bookingTotal * 0.75;
  if (hoursUntilStart >= 12) return bookingTotal * 0.5;
  return 0;
}

export function generateBookingNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `BW-${year}-${random}`;
}

export function generateTicketNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, "0");
  return `TKT-${year}-${random}`;
}

export function timeRemaining(endDate: string | Date): { days: number; hours: number; minutes: number } {
  const now = new Date();
  const end = new Date(endDate);
  const diff = end.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0 };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { days, hours, minutes };
}

export function calculatePlatformFee(amount: number): number {
  return amount * 0.15;
}

export function calculateNetEarnings(amount: number): number {
  return amount * 0.85;
}

export function isOverdue(endDate: string | Date): boolean {
  return new Date(endDate).getTime() < new Date().getTime();
}

export function hoursUntil(date: string | Date): number {
  const diff = new Date(date).getTime() - new Date().getTime();
  return Math.floor(diff / (1000 * 60 * 60));
}