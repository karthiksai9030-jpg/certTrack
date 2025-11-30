export enum CertStatus {
  ACTIVE = 'active',
  EXPIRING_SOON = 'expiring_soon',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
  PENDING_REVIEW = 'pending_review'
}

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  department?: string;
  jobTitle?: string;
}

export interface Certification {
  id: string;
  userId?: string; // To track owner
  userName?: string; // For display
  name: string;
  issuer: string;
  issueDate: string; // ISO Date string
  expiryDate?: string; // ISO Date string
  credentialId?: string;
  credentialUrl?: string;
  notes?: string;
  tags: string[];
  status: CertStatus;
  fileUrl?: string; // Placeholder for S3 url
  thumbnailUrl?: string; // Placeholder for preview
}

export interface CertStats {
  total: number;
  active: number;
  expiringSoon: number;
  expired: number;
  pendingReview: number;
  complianceRate: number;
  monthlyExpirations?: { month: string; count: number }[];
}

export type ViewState = 'dashboard' | 'list' | 'add' | 'details' | 'verify' | 'users' | 'reports';

// Helper for UI logic
export const URGENCY_THRESHOLD_DAYS = 30;
export const WARNING_THRESHOLD_DAYS = 90;