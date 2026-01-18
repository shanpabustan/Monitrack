'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Wallet, TrendingUp, Shield, BarChart3, ChevronRight, Menu, X, Check, ArrowRight } from 'lucide-react';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

interface Deposit {
  name: string;
  amount: string;
  date: string;
  color: string;
}

const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const features: Feature[] = [
    {
      icon: Wallet,
      title: 'Easy Deposit Tracking',
      description: 'Log every deposit with just a few taps. Add amounts, dates, categories, and notes instantly.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: BarChart3,
      title: 'Visual Analytics',
      description: 'See your financial growth through beautiful charts and detailed insights over time.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your financial data is encrypted and protected with industry-standard security measures.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: TrendingUp,
      title: 'Growth Tracking',
      description: 'Monitor your fund growth over time with automatic calculations and trend analysis.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Menu,
      title: 'Smart Categories',
      description: 'Organize deposits by custom categories for better financial organization and insights.',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: ChevronRight,
      title: 'Quick Search',
      description: 'Find any deposit instantly with powerful search and filter capabilities.',
      gradient: 'from-pink-500 to-rose-500'
    }
  ];

  const deposits: Deposit[] = [
    { name: 'Salary Deposit', amount: '$5,000', date: 'Jan 15', color: 'bg-green-100 text-green-700' },
    { name: 'Freelance Project', amount: '$2,500', date: 'Jan 12', color: 'bg-blue-100 text-blue-700' },
    { name: 'Investment Return', amount: '$1,200', date: 'Jan 08', color: 'bg-purple-100 text-purple-700' }
  ];

  const benefits: string[] = [
    'Real-time balance updates with every deposit',
    'Mobile-friendly interface that works anywhere',
    'Automatic calculations and financial summaries',
    'Export your data anytime in multiple formats',
    'No hidden fees or surprise charges',
    '24/7 customer support when you need help'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                MoniTrack
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Features</a>
              <a href="#benefits" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Benefits</a>
              <a href="#pricing" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Pricing</a>
              <Link href="/login">
                <button className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/signup">
                <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col gap-4">
                <a href="#features" className="text-gray-600 hover:text-indigo-600 font-medium py-2">Features</a>
                <a href="#benefits" className="text-gray-600 hover:text-indigo-600 font-medium py-2">Benefits</a>
                <a href="#pricing" className="text-gray-600 hover:text-indigo-600 font-medium py-2">Pricing</a>
                <Link href="/login">
                  <button className="w-full text-left text-gray-600 hover:text-indigo-600 font-medium py-2">
                    Sign In
                  </button>
                </Link>
                <Link href="/signup">
                  <button className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors">
                    Get Started
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-indigo-100 rounded-full">
                <span className="text-indigo-700 font-semibold text-sm">Track Your Wealth Journey</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Take Control of Your{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Financial Future
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                Monitor every deposit, track your growth, and make informed financial decisions with our powerful yet simple fund tracking platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                    Start Tracking Free
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="/login">
                  <button className="px-8 py-4 border-2 border-gray-300 hover:border-indigo-600 text-gray-700 hover:text-indigo-600 font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
                    Sign In
                  </button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Free forever plan</span>
                </div>
              </div>
            </div>

            {/* Hero Image/Illustration */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 mb-4 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-indigo-100 text-sm">Total Balance</span>
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div className="text-4xl font-bold mb-1">$42,850.00</div>
                  <div className="text-indigo-100 text-sm">↑ 12.5% this month</div>
                </div>
                <div className="space-y-3">
                  {deposits.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.date}</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-bold ${item.color}`}>
                        {item.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need to Track Funds
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to make fund tracking effortless and insightful
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const IconComponent = feature.icon;
              return (
                <div key={i} className="group p-6 sm:p-8 bg-white rounded-2xl border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Monitrack?
              </h2>
              <div className="space-y-6">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-lg text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">10,000+</div>
                <div className="text-gray-600">Active Users Tracking Their Funds</div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-indigo-50 rounded-xl">
                  <div className="text-3xl font-bold text-indigo-600 mb-1">$2.5M+</div>
                  <div className="text-sm text-gray-600">Funds Tracked</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <div className="text-3xl font-bold text-purple-600 mb-1">500K+</div>
                  <div className="text-sm text-gray-600">Deposits Logged</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to Start Tracking Your Funds?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            Join thousands of users who have taken control of their financial journey
          </p>
          <Link href="/signup">
            <button className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-lg font-semibold rounded-xl transition-all transform hover:scale-105 shadow-2xl flex items-center gap-3 mx-auto">
              Get Started for Free
              <ArrowRight className="w-6 h-6" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Monitrack</span>
              </div>
              <p className="text-gray-400 text-sm">
                The simplest way to track your financial deposits and monitor your wealth growth.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <div>Features</div>
                <div>Pricing</div>
                <div>Security</div>
                <div>Updates</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <div>About</div>
                <div>Blog</div>
                <div>Careers</div>
                <div>Contact</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <div>Privacy</div>
                <div>Terms</div>
                <div>Security</div>
                <div>Cookies</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © 2026 Monitrack. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;