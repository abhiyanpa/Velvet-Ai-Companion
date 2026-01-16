
export type Role = 'user' | 'model';

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: number;
}

export interface PersonaConfig {
  name: string;
  traits: string[];
  teasingLevel: number; // 1-10
  affectionLevel: number; // 1-10
}

export interface UserProfile {
  name: string;
  isLoggedIn: boolean;
}
