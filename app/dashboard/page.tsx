import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Shield, User, Lock, CheckCircle } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-blue-500" />
              <span className="text-xl font-bold text-white">SecureAuth</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-400">{data.user.email}</span>
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span className="text-sm text-green-400 font-medium">Authenticated</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">Welcome to Your Dashboard</h1>
            <p className="text-lg text-slate-400">You have successfully logged in to the protected area.</p>
          </div>

          {/* User Info Card */}
          <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <User className="h-6 w-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-2">User Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Email:</span>
                    <span className="text-sm text-white font-mono">{data.user.email}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">User ID:</span>
                    <span className="text-sm text-white font-mono">{data.user.id}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Created:</span>
                    <span className="text-sm text-white">{new Date(data.user.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Security Features Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Lock className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Secure Session</h3>
                  <p className="text-slate-400 text-sm">
                    Your session is encrypted and protected with industry-standard security
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Shield className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Protected Access</h3>
                  <p className="text-slate-400 text-sm">This page is only accessible to authenticated users</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button asChild variant="outline" className="border-slate-700 text-white hover:bg-slate-800 bg-transparent">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
