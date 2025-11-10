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
    <main className="min-h-screen bg-[#0a0f1e] relative overflow-hidden">
      {/* Subtle Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#21295c_1px,transparent_1px),linear-gradient(to_bottom,#21295c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none opacity-30"></div>

      {/* Subtle Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#1C7293]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="border-b border-[#1C7293]/20 backdrop-blur-xl bg-[#0a0f1e]/80 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-[#1C7293]" />
              <span className="text-lg sm:text-2xl font-semibold text-white">KlusterCortex</span>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-6">
              <a href="#features" className="hidden sm:inline text-[#9EB3C2] hover:text-white transition-colors text-sm">Features</a>
              <a href="#pricing" className="hidden sm:inline text-[#9EB3C2] hover:text-white transition-colors text-sm">Pricing</a>
              <a
                href="https://forms.gle/N15qZcndrpmkuAKA6"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1C7293] text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg hover:bg-[#065A82] transition-all text-sm font-medium shadow-lg shadow-[#1C7293]/50"
              >
                Join Waitlist
              </a>
            </div>
          </div>
        </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-32 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white mb-6 sm:mb-8 tracking-tight leading-[1.1]">
              Your support tickets already know what to build next
            </h1>
            <p className="text-lg sm:text-xl text-[#9EB3C2] mb-8 sm:mb-10 leading-relaxed">
              Stop manually searching through 1,000+ daily tickets. ML-powered semantic search instantly clusters issues, extracts key details from long threads, and delivers actionable insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://forms.gle/N15qZcndrpmkuAKA6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#1C7293] text-white px-6 py-3 rounded-lg hover:bg-[#065A82] transition-all font-medium group shadow-lg shadow-[#1C7293]/50 hover:shadow-[#1C7293]/70"
              >
                Join Waitlist
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="inline-flex items-center justify-center border-2 border-[#1C7293]/30 text-white px-6 py-3 rounded-lg hover:border-[#1C7293] hover:bg-[#1C7293]/10 transition-all font-medium group">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Hero Visual - Dashboard Preview */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-[#1C7293]/30 to-[#065A82]/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition duration-300"></div>
            <div className="relative bg-[#21295C]/40 backdrop-blur-sm rounded-2xl border-2 border-[#1C7293]/30 p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-medium text-[#9EB3C2] uppercase tracking-wide">Live Insights</span>
                <span className="flex items-center text-xs text-[#9EB3C2]">
                  <span className="h-1.5 w-1.5 bg-[#1C7293] rounded-full mr-2 animate-pulse shadow-[0_0_8px_rgba(28,114,147,0.8)]"></span>
                  Active
                </span>
              </div>

              {/* Predictive Alert */}
              <div className="bg-[#1C7293]/10 border-2 border-[#1C7293]/30 rounded-lg p-4 mb-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-[#1C7293] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Predicted Volume Spike
                    </p>
                    <p className="text-xs text-[#9EB3C2] mt-1">
                      VPN connection issues expected to increase 45% in 3 days
                    </p>
                  </div>
                </div>
              </div>

              {/* Cluster Visualization */}
              <div className="space-y-3">
                <div className="bg-[#21295C]/60 rounded-lg p-3 border border-[#1C7293]/20 hover:border-[#1C7293]/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">API Timeout Errors</span>
                    <TrendingUp className="h-4 w-4 text-[#1C7293]" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-[#065A82]/20 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#1C7293] h-1.5 rounded-full shadow-[0_0_8px_rgba(28,114,147,0.6)]" style={{ width: '78%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-[#9EB3C2] tabular-nums">234</span>
                  </div>
                </div>

                <div className="bg-[#21295C]/60 rounded-lg p-3 border border-[#1C7293]/20 hover:border-[#1C7293]/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">Login Flow Issues</span>
                    <TrendingUp className="h-4 w-4 text-[#1C7293]" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-[#065A82]/20 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#1C7293]/70 h-1.5 rounded-full" style={{ width: '52%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-[#9EB3C2] tabular-nums">156</span>
                  </div>
                </div>

                <div className="bg-[#21295C]/60 rounded-lg p-3 border border-[#1C7293]/20 hover:border-[#1C7293]/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">Dashboard Loading</span>
                    <TrendingUp className="h-4 w-4 text-[#1C7293] rotate-180" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-[#065A82]/20 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#1C7293]/50 h-1.5 rounded-full" style={{ width: '28%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-[#9EB3C2] tabular-nums">89</span>
                  </div>
                </div>
              </div>

              {/* Impact Score */}
              <div className="mt-4 pt-4 border-t border-[#1C7293]/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9EB3C2]">Roadmap Impact Score</span>
                  <span className="text-sm font-semibold text-[#1C7293] tabular-nums">8.7/10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-16 sm:py-24 lg:py-32 relative border-t border-[#1C7293]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4 tracking-tight">
              Built for scale
            </h2>
            <p className="text-lg sm:text-xl text-[#9EB3C2] max-w-3xl mx-auto">
              Purpose-built for networking, cybersecurity, and cloud infrastructure teams handling 1,000+ tickets daily
            </p>
          </div>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
            {/* ML + Semantic Search */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1C7293] to-[#065A82] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-[#21295C]/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/60 transition-all">
                <Brain className="h-8 w-8 text-[#1C7293] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  ML-Powered Semantic Search
                </h3>
                <p className="text-[#9EB3C2] leading-relaxed">
                  Machine learning models understand context, not just keywords. Clusters tickets by actual root cause, even when described differently across hundreds of conversations.
                </p>
              </div>
            </div>

            {/* Thread Parsing */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1C7293] to-[#065A82] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-[#21295C]/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/60 transition-all">
                <GitBranch className="h-8 w-8 text-[#1C7293] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Auto-Extract Key Points
                </h3>
                <p className="text-[#9EB3C2] leading-relaxed">
                  Stop manually reading 50+ message threads. Automatically parse conversations and extract critical technical details, error codes, and resolution steps in seconds.
                </p>
              </div>
            </div>

            {/* Universal Integration */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1C7293] to-[#065A82] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-[#21295C]/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/60 transition-all">
                <Zap className="h-8 w-8 text-[#1C7293] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Universal Integration
                </h3>
                <p className="text-[#9EB3C2] leading-relaxed">
                  Native integrations with Salesforce, Zendesk, Jira Service Management, ServiceNow. Fits into your existing workflow seamlessly.
                </p>
              </div>
            </div>

            {/* High Volume + Complex Root Causes */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1C7293] to-[#065A82] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-[#21295C]/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/60 transition-all">
                <TrendingUp className="h-8 w-8 text-[#1C7293] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Enterprise Scale
                </h3>
                <p className="text-[#9EB3C2] leading-relaxed">
                  Handle 1,000+ tickets per day. AI identifies multiple root causes and tracks complex issue patterns across networking, security, and cloud infrastructure.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-semibold text-[#1C7293] mb-2 tabular-nums">1,000+</div>
              <div className="text-sm text-[#9EB3C2]">Tickets/day handled</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-semibold text-[#1C7293] mb-2 tabular-nums">95%</div>
              <div className="text-sm text-[#9EB3C2]">Auto-clustering accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-semibold text-[#1C7293] mb-2 tabular-nums">7 days</div>
              <div className="text-sm text-[#9EB3C2]">Early issue prediction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-semibold text-[#1C7293] mb-2 tabular-nums">0</div>
              <div className="text-sm text-[#9EB3C2]">Manual searches needed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-12 sm:py-16 lg:py-20 border-t border-[#1C7293]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Value Prop 1 */}
            <div className="bg-[#21295C]/40 backdrop-blur-sm rounded-xl p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/50 transition-all">
              <div className="bg-[#1C7293]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-[#1C7293]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Predict Issues Before They Spike
              </h3>
              <p className="text-[#9EB3C2] mb-4">
                ML models detect patterns 7 days before volume increases
              </p>
              <div className="bg-[#065A82]/20 rounded-lg p-4 border-l-4 border-[#1C7293]">
                <p className="text-sm italic text-white">
                  "We predicted the iOS 18.2 VPN issue 5 days early"
                </p>
              </div>
            </div>

            {/* Value Prop 2 */}
            <div className="bg-[#21295C]/40 backdrop-blur-sm rounded-xl p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/50 transition-all">
              <div className="bg-[#1C7293]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-[#1C7293]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Automatic Ticket Clustering
              </h3>
              <p className="text-[#9EB3C2] mb-4">
                No manual tagging required. Groups similar issues by root cause, not just keywords
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-[#9EB3C2]">
                  <CheckCircle2 className="h-4 w-4 text-[#1C7293] mr-2" />
                  AI-powered semantic analysis
                </li>
                <li className="flex items-center text-sm text-[#9EB3C2]">
                  <CheckCircle2 className="h-4 w-4 text-[#1C7293] mr-2" />
                  Auto-detects root causes
                </li>
              </ul>
            </div>

            {/* Value Prop 3 */}
            <div className="bg-[#21295C]/40 backdrop-blur-sm rounded-xl p-8 border-2 border-[#1C7293]/30 hover:border-[#1C7293]/50 transition-all">
              <div className="bg-[#1C7293]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-[#1C7293]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Sprint-Ready Engineering Handoffs
              </h3>
              <p className="text-[#9EB3C2] mb-4">
                Direct export to Linear, Jira, GitHub Issues. Complete with root cause analysis and customer impact
              </p>
              <div className="flex items-center space-x-2 mt-4">
                <GitBranch className="h-5 w-5 text-[#1C7293]" />
                <BarChart3 className="h-5 w-5 text-[#1C7293]" />
                <CheckCircle2 className="h-5 w-5 text-[#1C7293]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 sm:py-16 border-b border-[#1C7293]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs sm:text-sm text-[#9EB3C2] mb-6 sm:mb-8 uppercase tracking-wide">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-12 opacity-50">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#9EB3C2]">Juniper</div>
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#9EB3C2]">Palo Alto Networks</div>
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#9EB3C2]">Cloudflare</div>
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#9EB3C2]">Datadog</div>
          </div>

          <div className="mt-8 sm:mt-12 max-w-3xl mx-auto bg-[#21295C]/40 backdrop-blur-sm rounded-xl p-6 sm:p-8 border-2 border-[#1C7293]/30">
            <p className="text-lg sm:text-xl italic text-white mb-3 sm:mb-4">
              "KlusterCortex found a $2M ARR blocker we didn't know existed"
            </p>
            <p className="text-sm sm:text-base text-[#9EB3C2]">
              — VP Product, Enterprise Security Company
            </p>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section id="features" className="py-12 sm:py-16 lg:py-20 border-t border-[#1C7293]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-center text-white mb-3 sm:mb-4 tracking-tight">
            Built for Product and Engineering Teams
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-center text-[#9EB3C2] mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            Extract intelligence from your support data with role-specific insights
          </p>

          {/* Tabs */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 max-w-2xl mx-auto">
            <button
              onClick={() => setActiveTab('pm')}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all ${
                activeTab === 'pm'
                  ? 'bg-[#1C7293] text-white shadow-lg shadow-[#1C7293]/50'
                  : 'bg-[#21295C]/40 text-[#9EB3C2] border-2 border-[#1C7293]/20 hover:border-[#1C7293]/50 hover:text-white'
              }`}
            >
              For Product Managers
            </button>
            <button
              onClick={() => setActiveTab('em')}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all ${
                activeTab === 'em'
                  ? 'bg-[#1C7293] text-white shadow-lg shadow-[#1C7293]/50'
                  : 'bg-[#21295C]/40 text-[#9EB3C2] border-2 border-[#1C7293]/20 hover:border-[#1C7293]/50 hover:text-white'
              }`}
            >
              For Engineering Managers
            </button>
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition-all ${
                activeTab === 'industry'
                  ? 'bg-[#1C7293] text-white shadow-lg shadow-[#1C7293]/50'
                  : 'bg-[#21295C]/40 text-[#9EB3C2] border-2 border-[#1C7293]/20 hover:border-[#1C7293]/50 hover:text-white'
              }`}
            >
              Industry-Specific
            </button>
          </div>

          {/* Tab Content */}
          <div className="bg-[#21295C]/40 backdrop-blur-sm rounded-xl p-5 sm:p-6 lg:p-8 border-2 border-[#1C7293]/30">
            {activeTab === 'pm' && (
              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <BarChart3 className="h-8 w-8 text-[#1C7293] mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">
                    Roadmap Prioritization
                  </h3>
                  <p className="text-[#9EB3C2]">
                    Prioritize features based on real customer pain, not just volume
                  </p>
                </div>
                <div>
                  <CheckCircle2 className="h-8 w-8 text-[#1C7293] mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">
                    Feature Request Validation
                  </h3>
                  <p className="text-[#9EB3C2]">
                    Validate requests with pipeline data and revenue impact
                  </p>
                </div>
                <div>
                  <AlertTriangle className="h-8 w-8 text-[#1C7293] mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">
                    Churn Risk Signals
                  </h3>
                  <p className="text-[#9EB3C2]">
                    Early warning system for at-risk accounts based on support patterns
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'em' && (
              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <Brain className="h-8 w-8 text-[#1C7293] mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">
                    Technical Root Cause Clustering
                  </h3>
                  <p className="text-[#9EB3C2]">
                    Automatically group tickets by underlying technical issues
                  </p>
                </div>
                <div>
                  <Network className="h-8 w-8 text-[#1C7293] mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">
                    Deployment Correlation
                  </h3>
                  <p className="text-[#9EB3C2]">
                    Correlate issues with firmware versions and deployment events
                  </p>
                </div>
                <div>
                  <TrendingUp className="h-8 w-8 text-[#1C7293] mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">
                    Production Incident Prediction
                  </h3>
                  <p className="text-[#9EB3C2]">
                    Predict incidents before they escalate to P0
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'industry' && (
              <div>
                <p className="text-sm sm:text-base text-[#9EB3C2] mb-6">
                  Industry-specific clustering and analysis for technical domains
                </p>
                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-[#065A82]/20 backdrop-blur-sm rounded-lg p-6 border border-[#1C7293]/20">
                    <Network className="h-8 w-8 text-[#1C7293] mb-3" />
                    <h3 className="text-lg font-bold text-white mb-2">
                      Networking
                    </h3>
                    <ul className="text-sm text-[#9EB3C2] space-y-1">
                      <li>• BGP routing issues</li>
                      <li>• VPN connection patterns</li>
                      <li>• Firewall rule conflicts</li>
                    </ul>
                  </div>
                  <div className="bg-[#065A82]/20 backdrop-blur-sm rounded-lg p-6 border border-[#1C7293]/20">
                    <Shield className="h-8 w-8 text-[#1C7293] mb-3" />
                    <h3 className="text-lg font-bold text-white mb-2">
                      Cybersecurity
                    </h3>
                    <ul className="text-sm text-[#9EB3C2] space-y-1">
                      <li>• Zero-day vulnerability tracking</li>
                      <li>• False positive patterns</li>
                      <li>• Threat detection gaps</li>
                    </ul>
                  </div>
                  <div className="bg-[#065A82]/20 backdrop-blur-sm rounded-lg p-6 border border-[#1C7293]/20">
                    <Cloud className="h-8 w-8 text-[#1C7293] mb-3" />
                    <h3 className="text-lg font-bold text-white mb-2">
                      Cloud Infrastructure
                    </h3>
                    <ul className="text-sm text-[#9EB3C2] space-y-1">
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
      <section id="pricing" className="py-12 sm:py-16 lg:py-20 border-t border-[#1C7293]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3 sm:mb-4 tracking-tight">
            Early Access Program
          </h2>
          <p className="text-lg sm:text-xl text-[#9EB3C2] mb-6 sm:mb-8">
            Free for first 90 days. No credit card required.
          </p>
          <a
            href="https://forms.gle/N15qZcndrpmkuAKA6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[#1C7293] text-white px-8 py-4 rounded-lg hover:bg-[#065A82] transition-all text-lg font-medium shadow-lg shadow-[#1C7293]/50 hover:shadow-[#1C7293]/70 group"
          >
            Join Waitlist
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1C7293]/20 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-[#1C7293]" />
                <span className="text-base sm:text-lg font-semibold text-white">KlusterCortex</span>
              </div>
              <p className="text-xs sm:text-sm text-[#9EB3C2]">
                Built by engineers who got hired to do this manually at Juniper
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2 sm:mb-3 text-sm sm:text-base">Product</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#9EB3C2]">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="https://forms.gle/N15qZcndrpmkuAKA6" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Join Waitlist</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2 sm:mb-3 text-sm sm:text-base">Resources</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#9EB3C2]">
                <li><a href="/docs" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="/security" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div id="waitlist">
              <h4 className="font-semibold text-white mb-2 sm:mb-3 text-sm sm:text-base">Join Waitlist</h4>
              <a
                href="https://forms.gle/N15qZcndrpmkuAKA6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#1C7293] text-white px-6 py-2.5 rounded-lg hover:bg-[#065A82] transition-all text-sm font-medium shadow-lg shadow-[#1C7293]/30 hover:shadow-[#1C7293]/50"
              >
                Join Waitlist
              </a>
              <p className="text-xs text-[#9EB3C2]/70 mt-2">
                Get early access updates and exclusive pilot program invites
              </p>
            </div>
          </div>
          <div className="pt-6 sm:pt-8 border-t border-[#1C7293]/20 text-center text-xs sm:text-sm text-[#9EB3C2]">
            © 2025 KlusterCortex. All rights reserved.
          </div>
        </div>
      </footer>
      </div>
    </main>
  );
}
