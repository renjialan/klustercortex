"use client";

import { useState } from 'react';
import {
  TrendingUp,
  Brain,
  Zap,
  ArrowRight,
  Play,
  CheckCircle2,
  BarChart3,
  AlertTriangle,
  GitBranch,
  Shield,
  Network,
  Cloud
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'pm' | 'em' | 'industry'>('pm');

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold text-slate-900 dark:text-white">KlusterCortex</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#features" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#pricing" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">Pricing</a>
            <a
              href="#waitlist"
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-6 text-balance">
              Your support tickets already know what to build next
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              KlusterCortex analyzes customer support data to give Product and Engineering teams actionable insights—before issues become crises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors text-lg font-semibold"
              >
                Join Waitlist
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <button className="inline-flex items-center justify-center border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white px-8 py-4 rounded-lg hover:border-primary-600 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-lg font-semibold">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Hero Visual - Dashboard Preview */}
          <div className="relative animate-fade-in">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300">Live Insights</h3>
                <span className="flex items-center text-xs text-green-600 dark:text-green-400">
                  <span className="h-2 w-2 bg-green-600 rounded-full mr-2 animate-pulse"></span>
                  Active
                </span>
              </div>

              {/* Predictive Alert */}
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mb-4 animate-pulse-slow">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
                      Predicted Volume Spike
                    </p>
                    <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                      VPN connection issues expected to increase 45% in 3 days
                    </p>
                  </div>
                </div>
              </div>

              {/* Cluster Visualization */}
              <div className="space-y-3">
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">API Timeout Errors</span>
                    <TrendingUp className="h-4 w-4 text-red-500" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">234</span>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">Login Flow Issues</span>
                    <TrendingUp className="h-4 w-4 text-amber-500" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: '52%' }}></div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">156</span>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">Dashboard Loading</span>
                    <TrendingUp className="h-4 w-4 text-green-500 rotate-180" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '28%' }}></div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">89</span>
                  </div>
                </div>
              </div>

              {/* Impact Score */}
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-400">Roadmap Impact Score</span>
                  <span className="font-bold text-primary-600 dark:text-primary-400">8.7/10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-slate-100 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Value Prop 1 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="bg-primary-100 dark:bg-primary-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Predict Issues Before They Spike
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                ML models detect patterns 7 days before volume increases
              </p>
              <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4 border-l-4 border-primary-600">
                <p className="text-sm italic text-slate-700 dark:text-slate-300">
                  "We predicted the iOS 18.2 VPN issue 5 days early"
                </p>
              </div>
            </div>

            {/* Value Prop 2 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="bg-primary-100 dark:bg-primary-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Automatic Ticket Clustering
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                No manual tagging required. Groups similar issues by root cause, not just keywords
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                  AI-powered semantic analysis
                </li>
                <li className="flex items-center text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                  Auto-detects root causes
                </li>
              </ul>
            </div>

            {/* Value Prop 3 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="bg-primary-100 dark:bg-primary-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Sprint-Ready Engineering Handoffs
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Direct export to Linear, Jira, GitHub Issues. Complete with root cause analysis and customer impact
              </p>
              <div className="flex items-center space-x-2 mt-4">
                <GitBranch className="h-5 w-5 text-slate-400" />
                <BarChart3 className="h-5 w-5 text-slate-400" />
                <CheckCircle2 className="h-5 w-5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-600 dark:text-slate-400 mb-8">
            TRUSTED BY INDUSTRY LEADERS
          </p>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            <div className="text-2xl font-bold text-slate-400">Juniper</div>
            <div className="text-2xl font-bold text-slate-400">Palo Alto Networks</div>
            <div className="text-2xl font-bold text-slate-400">Cloudflare</div>
            <div className="text-2xl font-bold text-slate-400">Datadog</div>
          </div>

          <div className="mt-12 max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
            <p className="text-xl italic text-slate-900 dark:text-white mb-4">
              "KlusterCortex found a $2M ARR blocker we didn't know existed"
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              — VP Product, Enterprise Security Company
            </p>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">
            Built for Product and Engineering Teams
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            Extract intelligence from your support data with role-specific insights
          </p>

          {/* Tabs */}
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={() => setActiveTab('pm')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === 'pm'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            >
              For Product Managers
            </button>
            <button
              onClick={() => setActiveTab('em')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === 'em'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            >
              For Engineering Managers
            </button>
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === 'industry'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            >
              Industry-Specific
            </button>
          </div>

          {/* Tab Content */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
            {activeTab === 'pm' && (
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <BarChart3 className="h-8 w-8 text-primary-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Roadmap Prioritization
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Prioritize features based on real customer pain, not just volume
                  </p>
                </div>
                <div>
                  <CheckCircle2 className="h-8 w-8 text-primary-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Feature Request Validation
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Validate requests with pipeline data and revenue impact
                  </p>
                </div>
                <div>
                  <AlertTriangle className="h-8 w-8 text-primary-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Churn Risk Signals
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Early warning system for at-risk accounts based on support patterns
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'em' && (
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <Brain className="h-8 w-8 text-primary-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Technical Root Cause Clustering
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Automatically group tickets by underlying technical issues
                  </p>
                </div>
                <div>
                  <Network className="h-8 w-8 text-primary-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Deployment Correlation
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Correlate issues with firmware versions and deployment events
                  </p>
                </div>
                <div>
                  <TrendingUp className="h-8 w-8 text-primary-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Production Incident Prediction
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Predict incidents before they escalate to P0
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'industry' && (
              <div>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  Industry-specific clustering and analysis for technical domains
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-6">
                    <Network className="h-8 w-8 text-primary-600 mb-3" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      Networking
                    </h3>
                    <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                      <li>• BGP routing issues</li>
                      <li>• VPN connection patterns</li>
                      <li>• Firewall rule conflicts</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-6">
                    <Shield className="h-8 w-8 text-primary-600 mb-3" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      Cybersecurity
                    </h3>
                    <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                      <li>• Zero-day vulnerability tracking</li>
                      <li>• False positive patterns</li>
                      <li>• Threat detection gaps</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-6">
                    <Cloud className="h-8 w-8 text-primary-600 mb-3" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      Cloud Infrastructure
                    </h3>
                    <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                      <li>• API rate limit issues</li>
                      <li>• Scaling bottlenecks</li>
                      <li>• Region-specific errors</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="py-20 bg-slate-100 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Early Access Program
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            Free for first 90 days. No credit card required.
          </p>
          <a
            href="#waitlist"
            className="inline-flex items-center bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors text-lg font-semibold"
          >
            Join Waitlist
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-primary-600" />
                <span className="text-lg font-bold text-slate-900 dark:text-white">KlusterCortex</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Built by engineers who got hired to do this manually at Juniper
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#waitlist">Join Waitlist</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="/docs">Documentation</a></li>
                <li><a href="/security">Security</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
              </ul>
            </div>
            <div id="waitlist">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Join Waitlist</h4>
              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="flex space-x-2"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                />
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Join
                </button>
              </form>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                Get early access updates and exclusive pilot program invites
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-600 dark:text-slate-400">
            © 2025 KlusterCortex. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
