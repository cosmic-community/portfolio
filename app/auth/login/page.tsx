import { getAuthSettings } from '@/lib/auth'
import LoginForm from '@/components/LoginForm'
import Link from 'next/link'

export default async function LoginPage() {
  const authSettings = await getAuthSettings()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark via-dark-light to-dark p-4">
      <div className="w-full max-w-md">
        <div className="bg-dark-light rounded-2xl shadow-2xl p-8 border border-dark-lighter">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent mb-2">
              {authSettings?.metadata.welcome_message || 'Welcome Back'}
            </h1>
            <p className="text-gray-400">
              {authSettings?.metadata.welcome_subtitle || 'Sign in to continue'}
            </p>
          </div>

          <LoginForm 
            allowGoogleSignin={authSettings?.metadata.allow_google_signin || false}
            passwordRequirements={authSettings?.metadata.password_requirements}
          />

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link 
                href="/auth/signup" 
                className="text-primary hover:text-primary-light transition-colors font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-6 text-center">
            <Link 
              href="/dashboard" 
              className="text-gray-500 hover:text-gray-400 text-sm transition-colors"
            >
              View User Dashboard →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}