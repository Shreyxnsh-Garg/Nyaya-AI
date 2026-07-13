export type CasePriority = 'Low' | 'Medium' | 'High' | 'Emergency';
export type CaseStatus = 'Draft' | 'Submitted' | 'Assigned' | 'Reviewing' | 'Resolved' | 'Closed';
export type CaseCategory = 'Theft' | 'Fraud' | 'Harassment' | 'Property' | 'Other';

export interface Evidence {
  id: string;
  type: 'photo' | 'document' | 'audio' | 'video';
  uri: string;
  notes?: string;
  extractedText?: string;
  aiSummary?: string;
  confidenceScore?: number;
  createdAt: number;
}

export interface Message {
  id: string;
  text: string;
  sender: 'citizen' | 'ai' | 'officer';
  timestamp: number;
  suggestions?: string[];
}

export interface Complaint {
  id: string;
  title: string;
  category?: CaseCategory | string;
  priority?: CasePriority | string;
  department?: string;
  location?: string;
  incidentDate?: string;
  incidentTime?: string;
  description: string;
  evidence: Evidence[];
  messages: Message[];
  status: CaseStatus;
  aiSummary?: string;
  missingInformation?: string[];
  confidenceScore?: number;
  estimatedTimeline?: string;
  isComplete?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface TimelineEvent {
  id: string;
  status: CaseStatus;
  title: string;
  description: string;
  timestamp: number;
}

export interface Officer {
  id: string;
  name: string;
  department: string;
  contactNumber?: string;
}

export interface CaseDetails extends Complaint {
  timeline: TimelineEvent[];
  assignedOfficer?: Officer;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  alternatePhone?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: 'citizen' | 'officer';
  language: string;
  phone: string;
  email?: string;
  address?: string;
  accessibilitySettings: {
    largeText: boolean;
    highContrast: boolean;
    voiceOutput: boolean;
  };
  emergencyContacts: EmergencyContact[];
}
