// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Auth Settings object type
interface AuthSettings extends CosmicObject {
  type: 'auth-settings';
  metadata: {
    welcome_message?: string;
    welcome_subtitle?: string;
    allow_google_signin?: boolean;
    require_email_verification?: boolean;
    password_requirements?: string;
  };
}

// User object type
interface User extends CosmicObject {
  type: 'users';
  metadata: {
    full_name: string;
    email: string;
    profile_picture?: {
      url: string;
      imgix_url: string;
    };
    bio?: string;
    account_status?: boolean;
  };
}

// API response types
interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

interface CosmicSingleResponse<T> {
  object: T;
}

// Type guards
function isAuthSettings(obj: CosmicObject): obj is AuthSettings {
  return obj.type === 'auth-settings';
}

function isUser(obj: CosmicObject): obj is User {
  return obj.type === 'users';
}

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export type {
  CosmicObject,
  AuthSettings,
  User,
  CosmicResponse,
  CosmicSingleResponse,
};

export {
  isAuthSettings,
  isUser,
  hasStatus,
};