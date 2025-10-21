import { cosmic } from './cosmic'
import type { AuthSettings, User } from '@/types'
import { hasStatus } from '@/types'

export async function getAuthSettings(): Promise<AuthSettings | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'auth-settings',
        slug: 'authentication-settings'
      })
      .props(['id', 'title', 'slug', 'metadata'])
    
    return response.object as AuthSettings
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch authentication settings')
  }
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'users' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as User[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch users')
  }
}

export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'users',
        'metadata.email': email
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    const users = response.objects as User[]
    return users[0] || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch user')
  }
}

export async function createUser(data: {
  full_name: string;
  email: string;
  bio?: string;
}): Promise<User> {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'users',
      title: data.full_name,
      slug: (data.email.split('@')[0] ?? 'user').toLowerCase(),
      metadata: {
        full_name: data.full_name,
        email: data.email,
        bio: data.bio || '',
        account_status: true
      }
    })
    
    return response.object as User
  } catch (error) {
    console.error('Error creating user:', error)
    throw new Error('Failed to create user')
  }
}

export async function updateUserStatus(userId: string, status: boolean): Promise<User> {
  try {
    const response = await cosmic.objects.updateOne(userId, {
      metadata: {
        account_status: status
      }
    })
    
    return response.object as User
  } catch (error) {
    console.error('Error updating user status:', error)
    throw new Error('Failed to update user status')
  }
}

export function validatePassword(password: string, requirements?: string): boolean {
  // Default requirements: at least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const minLength = 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  
  return (
    password.length >= minLength &&
    hasUppercase &&
    hasLowercase &&
    hasNumber
  )
}