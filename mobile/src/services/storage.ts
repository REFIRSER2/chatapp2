import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_PREFIX } from '@env';

const PREFIX = STORAGE_PREFIX || 'chatapp_';

class StorageService {
  private getKey(key: string): string {
    return `${PREFIX}${key}`;
  }

  async setItem(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(this.getKey(key), jsonValue);
    } catch (error) {
      console.error('Error saving to storage:', error);
      throw error;
    }
  }

  async getItem<T = any>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(this.getKey(key));
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.getKey(key));
    } catch (error) {
      console.error('Error removing from storage:', error);
      throw error;
    }
  }

  async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const appKeys = keys.filter((key) => key.startsWith(PREFIX));
      await AsyncStorage.multiRemove(appKeys);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  // Token management
  async setAccessToken(token: string): Promise<void> {
    await this.setItem('access_token', token);
  }

  async getAccessToken(): Promise<string | null> {
    return await this.getItem<string>('access_token');
  }

  async setRefreshToken(token: string): Promise<void> {
    await this.setItem('refresh_token', token);
  }

  async getRefreshToken(): Promise<string | null> {
    return await this.getItem<string>('refresh_token');
  }

  async clearTokens(): Promise<void> {
    await this.removeItem('access_token');
    await this.removeItem('refresh_token');
  }

  // User preferences
  async setTheme(theme: 'light' | 'dark' | 'auto'): Promise<void> {
    await this.setItem('theme', theme);
  }

  async getTheme(): Promise<'light' | 'dark' | 'auto'> {
    const theme = await this.getItem<string>('theme');
    return (theme as 'light' | 'dark' | 'auto') || 'auto';
  }

  // Chat draft messages
  async saveDraft(chatId: string, message: string): Promise<void> {
    await this.setItem(`draft_${chatId}`, message);
  }

  async getDraft(chatId: string): Promise<string | null> {
    return await this.getItem<string>(`draft_${chatId}`);
  }

  async removeDraft(chatId: string): Promise<void> {
    await this.removeItem(`draft_${chatId}`);
  }
}

export const storage = new StorageService();
export default storage;
