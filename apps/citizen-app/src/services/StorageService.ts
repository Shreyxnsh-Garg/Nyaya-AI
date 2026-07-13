import AsyncStorage from '@react-native-async-storage/async-storage';
import { Complaint, UserProfile } from '../types/models';

export interface AppStateData {
  profile: UserProfile | null;
  activeComplaint: Complaint | null;
  drafts: Complaint[];
  cases: Complaint[];
}

const STORAGE_KEY = '@nyaya_app_state_v1';
const LANG_KEY = '@nyaya_language';

export class StorageService {
  /**
   * Save the entire application state
   */
  static async saveState(state: AppStateData): Promise<void> {
    try {
      const jsonValue = JSON.stringify(state);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
      console.error('Error saving state:', e);
    }
  }

  /**
   * Load the application state
   */
  static async loadState(): Promise<AppStateData | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error('Error loading state:', e);
      return null;
    }
  }
  
  /**
   * Clear state (e.g. for logout)
   */
  static async clearState(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Error clearing state:', e);
    }
  }

  /**
   * Save Language Pref
   */
  static async saveLanguage(lang: string): Promise<void> {
    try {
      await AsyncStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      console.error('Error saving language:', e);
    }
  }
  
  /**
   * Load Language Pref
   */
  static async loadLanguage(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(LANG_KEY);
    } catch (e) {
      return null;
    }
  }
}
