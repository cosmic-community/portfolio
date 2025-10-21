import { getUsers } from '@/lib/auth'
import UserCard from '@/components/UserCard'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function DashboardPage() {
  const users = await getUsers()

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-dark-light to-dark p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link 
            href="/auth/login"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent mb-2">
            User Dashboard
          </h1>
          <p className="text-gray-400">
            Manage user accounts and view profiles
          </p>
        </div>

        {users.length === 0 ? (
          <div className="bg-dark-light rounded-xl border border-dark-lighter p-12 text-center">
            <p className="text-gray-400 text-lg">No users found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}