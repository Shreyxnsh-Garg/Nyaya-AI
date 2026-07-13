import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Complaint, UserProfile } from '../types/models';
import { StorageService, AppStateData } from '../services/StorageService';

interface AppStateContextProps {
  state: AppStateData;
  isLoading: boolean;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setActiveComplaint: (complaint: Complaint | null) => void;
  updateActiveComplaint: (updates: Partial<Complaint> | ((prev: Complaint) => Partial<Complaint>)) => void;
  saveDraft: (complaint: Complaint) => void;
  submitComplaint: (complaint: Complaint) => void;
}

const AppStateContext = createContext<AppStateContextProps | undefined>(undefined);

const initialState: AppStateData = {
  profile: null,
  activeComplaint: null,
  drafts: [],
  cases: [],
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppStateData>(initialState);
  const [isLoading, setIsLoading] = useState(true);

  // Load state on mount
  useEffect(() => {
    const loadData = async () => {
      const storedState = await StorageService.loadState();
      if (storedState) {
        setState(storedState);
      }
      setIsLoading(false);
    };
    loadData();
  }, []);

  // Save state on every change
  useEffect(() => {
    if (!isLoading) {
      StorageService.saveState(state);
    }
  }, [state, isLoading]);

  const setProfile = (profile: UserProfile) => {
    setState(prev => ({ ...prev, profile }));
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState(prev => {
      if (!prev.profile) return prev;
      return {
        ...prev,
        profile: { ...prev.profile, ...updates }
      };
    });
  };

  const setActiveComplaint = (complaint: Complaint | null) => {
    setState(prev => ({ ...prev, activeComplaint: complaint }));
  };

  const updateActiveComplaint = (updates: Partial<Complaint> | ((prev: Complaint) => Partial<Complaint>)) => {
    setState(prev => {
      if (!prev.activeComplaint) {
        const initialUpdates = typeof updates === 'function' ? updates({} as Complaint) : updates;
        return {
          ...prev,
          activeComplaint: {
            id: Date.now().toString(),
            title: 'New Legal Query',
            description: '',
            status: 'Draft',
            evidence: [],
            messages: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
            ...initialUpdates
          }
        };
      }
      const appliedUpdates = typeof updates === 'function' ? updates(prev.activeComplaint) : updates;
      return {
        ...prev,
        activeComplaint: { ...prev.activeComplaint, ...appliedUpdates, updatedAt: Date.now() }
      };
    });
  };

  const saveDraft = (complaint: Complaint) => {
    setState(prev => {
      const exists = prev.drafts.find(d => d.id === complaint.id);
      const drafts = exists
        ? prev.drafts.map(d => d.id === complaint.id ? complaint : d)
        : [...prev.drafts, complaint];
      return { ...prev, drafts };
    });
  };

  const submitComplaint = (complaint: Complaint) => {
    setState(prev => {
      const finalComplaint: Complaint = {
        ...complaint,
        id: complaint.id.startsWith('CASE-') ? complaint.id : `CASE-${Math.floor(Math.random() * 1000000)}`,
        status: 'Submitted',
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      
      return {
        ...prev,
        cases: [...prev.cases, finalComplaint],
        activeComplaint: null, // Clear active after submit
        drafts: prev.drafts.filter(d => d.id !== complaint.id) // Remove from drafts
      };
    });
  };

  return (
    <AppStateContext.Provider value={{ state, isLoading, setProfile, updateProfile, setActiveComplaint, updateActiveComplaint, saveDraft, submitComplaint }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
