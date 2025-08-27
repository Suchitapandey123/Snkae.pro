"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, User, Cookie, Settings, Mail, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      

      <main>
        {/* Hero Section */}
        <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6 font-mono">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground mb-6">
                  At snkae.pro, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains what data we collect, how we use it, and your rights regarding that data.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Information We Collect */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-primary mb-4">Information We Collect</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-blue-500/20 text-blue-500">
                      <User className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Account Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">If you choose to create an account, we may collect your username and email.</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-green-500/20 text-green-500">
                      <Settings className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Gameplay Data</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">We track scores, gameplay sessions, and statistics to enhance your experience.</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-amber-500/20 text-amber-500">
                      <AlertCircle className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Device Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Basic technical data such as browser type, IP address, and operating system.</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-purple-500/20 text-purple-500">
                      <Cookie className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Cookies</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Used to improve site performance and personalize gameplay.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How We Use Your Information */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-primary mb-4">How We Use Your Information</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 rounded-lg bg-muted/20 border border-muted/30">
                <div className="flex-shrink-0 mt-1">
                  <div className="p-2 rounded-full bg-primary/20 text-primary">
                    <Settings className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">To improve gameplay features and user experience.</h3>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 rounded-lg bg-muted/20 border border-muted/30">
                <div className="flex-shrink-0 mt-1">
                  <div className="p-2 rounded-full bg-primary/20 text-primary">
                    <Shield className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">To ensure fair play and prevent cheating.</h3>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 rounded-lg bg-muted/20 border border-muted/30">
                <div className="flex-shrink-0 mt-1">
                  <div className="p-2 rounded-full bg-primary/20 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">To communicate important updates and announcements.</h3>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 rounded-lg bg-muted/20 border border-muted/30">
                <div className="flex-shrink-0 mt-1">
                  <div className="p-2 rounded-full bg-primary/20 text-primary">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">To comply with legal obligations.</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Data Protection */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-primary mb-4">Data Protection</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 rounded-lg bg-green-500/20 text-green-500">
                    <Lock className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">We take your privacy seriously</h3>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground">
                  We use industry standard security measures to safeguard your data. Your information will never be sold or shared with third parties for profit.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Your Rights */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-primary mb-4">Your Rights</h2>
              <p className="text-muted-foreground">You have the right to:</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card border-primary/20 text-center">
                <CardContent className="p-6">
                  <div className="p-3 rounded-full bg-blue-500/20 text-blue-500 mx-auto mb-4">
                    <User className="h-6 w-6 mx-auto" />
                  </div>
                  <h3 className="font-semibold mb-2">Request access to your data</h3>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20 text-center">
                <CardContent className="p-6">
                  <div className="p-3 rounded-full bg-green-500/20 text-green-500 mx-auto mb-4">
                    <Settings className="h-6 w-6 mx-auto" />
                  </div>
                  <h3 className="font-semibold mb-2">Request corrections or deletions</h3>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20 text-center">
                <CardContent className="p-6">
                  <div className="p-3 rounded-full bg-amber-500/20 text-amber-500 mx-auto mb-4">
                    <Cookie className="h-6 w-6 mx-auto" />
                  </div>
                  <h3 className="font-semibold mb-2">Opt out of cookies through browser settings</h3>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Agreement Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
              <AlertCircle className="h-8 w-8 text-primary" />
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              By playing on snkae.pro, you agree to this Privacy Policy. We may update this policy periodically, and changes will be posted here.
            </p>
            <p className="text-sm text-muted-foreground">
              For any questions about this Privacy Policy, please contact us.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
     
    </div>
  )
}