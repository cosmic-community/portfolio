import { getAuthSettings } from '@/lib/auth'
import SignupForm from '@/components/SignupForm'
import Link from 'next/link'

export default async function SignupPage() {
  const authSettings = await getAuthSettings()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark via-dark-light to-dark p-4">
      <div className="w-full max-w-md">
        <div className="bg-dark-light rounded-2xl shadow-2xl p-8 border border-dark-lighter">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent mb-2">
              Create Account
            </h1>
            <p className="text-gray-400">
              Join us and start your journey
            </p>
          </div>

          <SignupForm 
            allowGoogleSignin={authSettings?.metadata.allow_google_signin || false}
            requireEmailVerification={authSettings?.metadata.require_email_verification || false}
            passwordRequirements={authSettings?.metadata.password_requirements}
          />

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Already have an account?{' '}
              <Link 
                href="/auth/login" 
                className="text-primary hover:text-primary-light transition-colors font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}