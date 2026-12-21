export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type Role = "donor" | "volunteer" | "admin";
export type UserStatus = "active" | "blocked";
export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  status?: UserStatus;
  bloodGroup?: BloodGroup;
  district?: string;
  upazila?: string;
  createdAt?: string;
}

export interface Donation {
  id: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: DonationStatus;
  donorName: string | null;
  donorEmail: string | null;
  createdAt: string;
  updatedAt: string;
}

export type PublicDonation = Pick<
  Donation,
  | "id"
  | "recipientName"
  | "recipientDistrict"
  | "recipientUpazila"
  | "bloodGroup"
  | "donationDate"
  | "donationTime"
  | "status"
  | "createdAt"
>;

export interface Fund {
  id: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: string;
  transactionId: string;
  gateway?: "stripe" | "sslcommerz";
  paymentStatus: "paid";
  paidAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  totalAmount?: number;
}

export interface MonthPoint {
  month: string;
  value: number;
}

export interface DashboardStats {
  welcomeName: string;
  role: Role;
  totalUsers: number;
  totalDonors: number;
  totalFunding: number;
  totalRequests: number;
  statusBreakdown: Record<DonationStatus, number>;
  recent: Donation[];
  monthlyRequests: MonthPoint[];
  monthlyFunding: MonthPoint[];
}

export interface ApiPayload<T, M = unknown> {
  success: boolean;
  data: T;
  meta?: M;
  message?: string;
}

export interface DonorResult {
  id: string;
  name: string;
  avatar: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
}
