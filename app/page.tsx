import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, Lock, UserCheck, KeyRound } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-white">SecureAuth</span>
          </div>
          <Button asChild variant="outline" className="border-slate-700 text-white hover:bg-slate-800 bg-transparent">
            <Link href="/auth/login">Sign In</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm">TASK - 01</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight text-balance">
              Secure Authentication & Access Control System
            </h1>

            <div className="space-y-4">
              <p className="text-lg text-slate-300 leading-relaxed">
                Implement a user authentication system with secure login and registration functionality. Users should be
                able to sign up for an account, log in securely, and access protected routes only after successful
                authentication.
              </p>

              <p className="text-sm text-slate-400 italic border-l-2 border-blue-500/30 pl-4">
                Designed for reuse in real-world applications such as SaaS dashboards and admin panels.
              </p>

              <div className="pt-4">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-blue-400" />
                  Security Features:
                </h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Standard password hashing mechanisms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Secure session management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Role-based access control</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Link href="/auth/sign-up">Get Started</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-slate-700 text-white hover:bg-slate-800 bg-transparent"
              >
                <Link href="/auth/login">Sign In</Link>
              </Button>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-4">
            <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <UserCheck className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">User Registration</h3>
                  <p className="text-slate-400 text-sm">
                    Create secure accounts with email verification and password validation
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Lock className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Secure Login</h3>
                  <p className="text-slate-400 text-sm">Protected authentication with encrypted password storage</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Shield className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Protected Routes</h3>
                  <p className="text-slate-400 text-sm">
                    Access control ensures only authenticated users can view protected content
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-20 border-t border-slate-800">
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Built With</span>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                Next.js / React
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                Supabase
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                JWT Authentication
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                Tailwind CSS
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
