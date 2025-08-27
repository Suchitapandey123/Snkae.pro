"use client"

import { useState } from "react"
import { Mail, MessageSquare, Users, Clock, Send, HelpCircle, ChevronDown, ChevronUp } from "lucide-react"

// Custom Components
const Input = ({ id, name, type = "text", placeholder, ...props }) => (
  <input
    id={id}
    name={name}
    type={type}
    placeholder={placeholder}
    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-white placeholder-gray-500"
    {...props}
  />
)

const Textarea = ({ id, name, placeholder, rows = 4, ...props }) => (
  <textarea
    id={id}
    name={name}
    placeholder={placeholder}
    rows={rows}
    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-white placeholder-gray-500"
    {...props}
  />
)

const Button = ({ children, className = "", ...props }) => (
  <button
    className={`px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg ${className}`}
    {...props}
  >
    {children}
  </button>
)

const Card = ({ children, className = "" }) => (
  <div className={`bg-gray-900 rounded-xl border border-gray-800 shadow-lg ${className}`}>
    {children}
  </div>
)

const CardHeader = ({ children, className = "" }) => (
  <div className={`p-6 border-b border-gray-800 ${className}`}>
    {children}
  </div>
)

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold text-white ${className}`}>
    {children}
  </h3>
)

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
)

// FAQ Item Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <div className="border-b border-gray-800 last:border-b-0">
      <button
        className="flex justify-between items-center w-full py-4 text-left font-medium text-white hover:text-blue-400 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="h-5 w-5 text-blue-400" /> : <ChevronDown className="h-5 w-5 text-blue-400" />}
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-300">
          {answer}
        </div>
      )}
    </div>
  )
}

export default function ContactPage() {
  const faqs = [
    {
      question: "What is snkae.pro?",
      answer: "snkae.pro is a multiplayer online snake inspired game where you slither, grow, and compete to survive as long as possible."
    },
    {
      question: "Do I need to download anything?",
      answer: "No, the game runs entirely in your browser. Just visit snkae.pro and start playing instantly."
    },
    {
      question: "Is snkae.pro free to play?",
      answer: "Yes, snkae.pro is completely free."
    },
    {
      question: "Can I play with my friends?",
      answer: "Absolutely! You can invite friends to join your match and challenge them in real time."
    },
    {
      question: "What devices are supported?",
      answer: "snkae.pro works on desktops, laptops, and mobile browsers."
    },
    {
      question: "How do I grow my worm?",
      answer: "Collect glowing pellets around the arena and eliminate rivals to gain mass."
    },
    {
      question: "Is there a leaderboard?",
      answer: "Yes, top players are displayed on the leaderboard for each match."
    },
    {
      question: "How do I report cheating or inappropriate behavior?",
      answer: "You can use our contact form to report any issues, and our team will investigate."
    },
    {
      question: "Do I need an account to play?",
      answer: "No, you can play as a guest. However, creating an account allows you to save progress and stats."
    },
    {
      question: "Will new features be added?",
      answer: "Yes, we are always improving the game with updates, events, and new features based on community feedback."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-gray-900 rounded-full shadow-lg mb-6">
            <MessageSquare className="h-8 w-8 text-blue-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Get in Touch</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions, feedback, or need support? We're here to help!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Contact Methods</h2>
            
            <div className="space-y-6">
              <Card className="hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-900/30 rounded-lg">
                      <Mail className="h-6 w-6 text-blue-400" />
                    </div>
                    <CardTitle>Email Support</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">Send us an email and we'll respond as soon as possible</p>
                  <a href="mailto:support@snkae.pro" className="text-blue-400 font-semibold hover:text-blue-300 transition-colors">
                    support@snkae.pro
                  </a>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-green-900/30 rounded-lg">
                      <Users className="h-6 w-6 text-green-400" />
                    </div>
                    <CardTitle>Community Support</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">Join our community to get help from other players and share strategies</p>
                  <button className="px-4 py-2 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-colors">
                    Join Community
                  </button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-amber-900/30 rounded-lg">
                      <Clock className="h-6 w-6 text-amber-400" />
                    </div>
                    <CardTitle>Response Time</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">We typically respond to all inquiries within 24-48 hours</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            
            <Card className="hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-300">Email Address</label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="What is this regarding?"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Type your message here..."
                      rows={5}
                    />
                  </div>
                  
                  <Button type="button" className="w-full">
                    <Send className="mr-2 h-4 w-4 inline" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-4 bg-gray-900 rounded-full shadow-lg mb-6">
              <HelpCircle className="h-8 w-8 text-blue-500" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-400">Find quick answers to common questions about snkae.pro</p>
          </div>

          <Card className="p-6">
            <div className="divide-y divide-gray-800">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}