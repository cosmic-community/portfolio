'use client'

import { useState } from 'react'
import type { User } from '@/types'
import { Mail, User as UserIcon } from 'lucide-react'

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const [isActive, setIsActive] = useState(user.metadata.account_status || false)

  const handleToggleStatus = async () => {
    // In a real app, you would call an API route to update the user status
    setIsActive(!isActive)
    console.log('Toggle user status:', user.id, !isActive)
  }

  return (
    <div className="bg-dark-light rounded-xl border border-dark-lighter p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <div className="flex items-start gap-4 mb-4">
        {user.metadata.profile_picture?.imgix_url ? (
          <img
            src={`${user.metadata.profile_picture.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
            alt={user.metadata.full_name}
            width="80"
            height="80"
            className="rounded-full object-cover"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <UserIcon className="w-10 h-10 text-white" />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-semibold text-white mb-1 truncate">
            {user.metadata.full_name}
          </h3>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Mail className="w-4 h-4" />
            <span className="truncate">{user.metadata.email}</span>
          </div>
        </div>
      </div>

      {user.metadata.bio && (
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {user.metadata.bio}
        </p>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-dark-lighter">
        <span className="text-sm text-gray-400">Account Status</span>
        <button
          onClick={handleToggleStatus}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            isActive ? 'bg-primary' : 'bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isActive ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}