import React, { useState, useEffect } from 'react';
import { FileText, RefreshCw, CheckCircle, ArrowRight, Sparkles, Zap, BookOpen, X } from 'lucide-react';
import UniversalNavbar from './components/UniversalNavbar';

const CMCPortalHub = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showUserGuide, setShowUserGuide] = useState(false);

  const portals = [
  {
    id: 'generation',
    title: 'Document Generation/Conversion',
    description:
      'Create new CMC documents from scratch with AI-powered assistance and compliance checks',
    icon: FileText,
    gradient: 'from-indigo-600 to-purple-600',
    url: 'http://localhost:5173/',
    stats: { label: 'Smart AI', value: 'Enabled' },
    features: ['Creation', 'Conversion', 'Dashboard']
  },
  {
    id: 'updation',
    title: 'Document Updation',
    description:
      'Update and modify existing CMC documents with version control and change tracking',
    icon: RefreshCw,
    gradient: 'from-purple-600 to-pink-600',
    url: 'http://localhost:3002/',
    stats: { label: 'Version Control', value: 'Active' },
    features: ['Impact Change', 'Guideline Validator', 'Dashboard']
  },
  {
    id: 'review',
    title: "Reviewer's Correction",
    description:
      'Review, annotate, and approve CMC documents with collaborative correction tools',
    icon: CheckCircle,
    gradient: 'from-green-600 to-teal-600',
    url: 'http://localhost:3001/',
    stats: { label: 'Collaboration', value: 'Ready' },
    features: ['Review Change', 'Guideline Validator', 'Download']
  }
];


  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.3) 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Universal Navbar */}
      <UniversalNavbar currentPage="Portal Hub" activeModule="home" />

      {/* User Guide - Top Right */}
      <div className="fixed top-24 right-6 z-40">
        {/* User Guide Button */}
        <button
          onClick={() => setShowUserGuide(true)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <BookOpen className="w-5 h-5" />
          <span>User Guide</span>
        </button>
      </div>

      {/* Main Content */}
      <main className="relative flex-1 overflow-hidden">
        <div className="max-w-6xl mx-auto px-3 py-1">
        {/* Hero Section */}
        <div className="mb-2 text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 mb-1.5">
            <Zap className="w-3 h-3 text-yellow-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-300">Powered by AI Intelligence</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black mb-1.5 tracking-tight text-white">
            Common Technical Document
          </h2>
          <p className="text-sm text-slate-400">
            Streamline your CMC workflow with intelligent automation and collaboration tools
          </p>
        </div>

        {/* Document Lifecycle Process - Horizontal Pipeline */}
        <div className="mb-2 backdrop-blur-xl rounded-lg border p-3 shadow-2xl bg-slate-800/40 border-slate-700/50">
          <h2 className="text-lg font-bold mb-2 text-center flex items-center justify-center gap-2 text-white">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            Intelligent Workflow Pipeline
          </h2>
          
          {/* Horizontal Pipeline */}
          <div className="flex items-center justify-between">
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-center">
              <div className={`relative w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-500 ${
                activeStep === 0
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-600 shadow-2xl shadow-indigo-500/50 scale-110'
                  : 'bg-gradient-to-br from-indigo-500/30 to-purple-500/30 opacity-50 border border-indigo-500/30'
              }`}>
                {activeStep === 0 && (
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 animate-pulse opacity-50" />
                )}
                <span className="relative text-2xl font-black text-white">1</span>
              </div>
              <h4 className={`text-xs font-bold mt-2 transition-all duration-300 ${
                activeStep === 0 ? 'text-indigo-400 scale-110' : 'text-slate-500'
              }`}>
                Create Document
              </h4>
              <p className={`text-[10px] text-center mt-0.5 transition-all duration-300 ${
                activeStep === 0 ? 'text-slate-300 opacity-100' : 'text-slate-600 opacity-50'
              }`}>
                AI-powered generation
              </p>
            </div>

            {/* Arrow 1 */}
            <div className={`flex-shrink-0 mx-2 transition-all duration-500 ${
              activeStep === 0 ? 'opacity-100 scale-125' : activeStep === 1 ? 'opacity-100' : 'opacity-30'
            }`}>
              <ArrowRight className={`w-8 h-8 ${activeStep === 0 ? 'text-indigo-400' : activeStep === 1 ? 'text-purple-400' : 'text-slate-600'}`} strokeWidth={3} />
            </div>

            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-center">
              <div className={`relative w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-500 ${
                activeStep === 1
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl shadow-purple-500/50 scale-110'
                  : 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 opacity-50 border border-purple-500/30'
              }`}>
                {activeStep === 1 && (
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 animate-pulse opacity-50" />
                )}
                <span className="relative text-2xl font-black text-white">2</span>
              </div>
              <h4 className={`text-xs font-bold mt-2 transition-all duration-300 ${
                activeStep === 1 ? 'text-purple-400 scale-110' : 'text-slate-500'
              }`}>
                Update & Refine
              </h4>
              <p className={`text-[10px] text-center mt-0.5 transition-all duration-300 ${
                activeStep === 1 ? 'text-slate-300 opacity-100' : 'text-slate-600 opacity-50'
              }`}>
                Version control system
              </p>
            </div>

            {/* Arrow 2 */}
            <div className={`flex-shrink-0 mx-2 transition-all duration-500 ${
              activeStep === 1 ? 'opacity-100 scale-125' : activeStep === 2 ? 'opacity-100' : 'opacity-30'
            }`}>
              <ArrowRight className={`w-8 h-8 ${activeStep === 1 ? 'text-purple-400' : activeStep === 2 ? 'text-green-400' : 'text-slate-600'}`} strokeWidth={3} />
            </div>

            {/* Step 3 */}
            <div className="flex-1 flex flex-col items-center">
              <div className={`relative w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-500 ${
                activeStep === 2
                  ? 'bg-gradient-to-br from-green-600 to-teal-600 shadow-2xl shadow-green-500/50 scale-110'
                  : 'bg-gradient-to-br from-green-500/30 to-teal-500/30 opacity-50 border border-green-500/30'
              }`}>
                {activeStep === 2 && (
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-green-600 to-teal-600 animate-pulse opacity-50" />
                )}
                <span className="relative text-2xl font-black text-white">3</span>
              </div>
              <h4 className={`text-xs font-bold mt-2 transition-all duration-300 ${
                activeStep === 2 ? 'text-green-400 scale-110' : 'text-slate-500'
              }`}>
                Review & Approve
              </h4>
              <p className={`text-[10px] text-center mt-0.5 transition-all duration-300 ${
                activeStep === 2 ? 'text-slate-300 opacity-100' : 'text-slate-600 opacity-50'
              }`}>
                Collaborative workflow
              </p>
            </div>
          </div>
        </div>

        

        {/* Portal Selection - Premium Interactive Cards */}
        <div className="backdrop-blur-xl rounded-lg border p-3 shadow-2xl bg-slate-800/40 border-slate-700/50">
          <h2 className="text-lg font-bold mb-3 text-center text-white">Choose Your Portal</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {portals.map((portal, index) => {
              const Icon = portal.icon;
              const isActive = activeStep === index;
              const isHovered = hoveredCard === index;
              
              return (
                <div
                  key={portal.id}
                  onMouseEnter={() => {
                    setActiveStep(index);
                    setHoveredCard(index);
                  }}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => window.location.href = portal.url}
                  className={`relative cursor-pointer transition-all duration-500 ease-out ${
                    isActive ? 'scale-105 z-10' : 'scale-100'
                  } ${isHovered ? '-translate-y-3' : 'translate-y-0'}`}
                  style={{ perspective: '1000px' }}
                >
                  {/* Outer Glow Effect */}
                  {isActive && (
                    <div 
                      className={`absolute inset-0 rounded-3xl blur-3xl opacity-60 -z-10 bg-gradient-to-r ${portal.gradient}`}
                      style={{ animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
                    />
                  )}
                  
                  <div 
                    className={`relative rounded-xl border-2 p-4 transition-all duration-500 overflow-hidden backdrop-blur-xl ${
                      isActive 
                        ? `border-${index === 0 ? 'indigo' : index === 1 ? 'purple' : 'green'}-400/50 shadow-2xl bg-gradient-to-br ${
                            index === 0 ? 'from-indigo-500/10 via-slate-800/90 to-purple-500/10' :
                            index === 1 ? 'from-purple-500/10 via-slate-800/90 to-pink-500/10' :
                            'from-green-500/10 via-slate-800/90 to-teal-500/10'
                          }`
                        : 'border-slate-700/50 bg-slate-800/50 hover:border-slate-600/50'
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isHovered ? 'rotateX(5deg) rotateY(-5deg)' : 'rotateX(0deg) rotateY(0deg)'
                    }}
                  >
                    {/* Sparkle Effect */}
                    {isHovered && (
                      <div className="absolute top-6 right-6 animate-bounce">
                        <Sparkles className={`w-6 h-6 ${
                          index === 0 ? 'text-indigo-400' : index === 1 ? 'text-purple-400' : 'text-green-400'
                        }`} />
                      </div>
                    )}
                    
                    {/* Number Badge */}
                    <div className={`absolute top-3 left-3 w-8 h-8 rounded-lg flex items-center justify-center font-black text-base transition-all duration-300 shadow-lg ${
                      isActive
                        ? `bg-gradient-to-br ${portal.gradient} text-white`
                        : 'bg-slate-700/50 text-slate-400 border border-slate-600/50'
                    }`}>
                      {index + 1}
                    </div>
                    
                    {/* Status Indicator */}
                    <div className="absolute top-3 right-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${isActive ? 'bg-green-400 animate-pulse' : 'bg-slate-600'}`} />
                    </div>
                    
                    <div className="flex flex-col items-center text-center pt-6">
                      {/* Icon with Animation */}
                      <div className={`relative w-12 h-12 rounded-lg flex items-center justify-center mb-1.5 transition-all duration-500 ${
                        isActive
                          ? `bg-gradient-to-br ${portal.gradient} shadow-2xl shadow-${index === 0 ? 'indigo' : index === 1 ? 'purple' : 'green'}-500/50`
                          : `bg-gradient-to-br ${portal.gradient} opacity-40`
                      } ${isHovered ? 'rotate-12 scale-110' : 'rotate-0 scale-100'}`}>
                        <Icon className={`w-6 h-6 text-white transition-transform duration-300 ${
                          isHovered ? 'scale-110 rotate-12' : 'scale-100'
                        }`} strokeWidth={2.5} />
                        
                        {/* Pulse Ring */}
                        {isActive && (
                          <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${portal.gradient} animate-ping opacity-30`} />
                        )}
                      </div>
                      
                      {/* Title */}
                      <h3 className={`text-sm font-black mb-1 transition-all duration-300 ${
                        isActive 
                          ? index === 0 ? 'text-indigo-300' : index === 1 ? 'text-purple-300' : 'text-green-300'
                          : 'text-slate-300'
                      } ${isHovered ? 'scale-105' : 'scale-100'}`}>
                        {portal.title}
                      </h3>
                      
                      {/* Stats Badge */}
                      <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md mb-1 border transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-r ${portal.gradient} border-transparent`
                          : 'bg-slate-700/30 border-slate-600/50'
                      }`}>
                        <Zap className={`w-3 h-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                        <span className={`text-[10px] font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>
                          {portal.stats.label}: {portal.stats.value}
                        </span>
                      </div>
                      
                      {/* Description */}
                      <p className={`text-[10px] leading-relaxed mb-1.5 transition-colors duration-300 ${
                        isActive ? 'text-slate-300' : 'text-slate-400'
                      }`}>
                        {portal.description}
                      </p>
                      
                      {/* Features List */}
                      <div className="flex flex-wrap gap-0.5 mb-1.5 justify-center">
                        {portal.features.map((feature, idx) => (
                          <span 
                            key={idx}
                            className={`text-[10px] px-1.5 py-0.5 rounded-full border transition-all duration-300 ${
                              isActive 
                                ? 'bg-white/10 border-white/20 text-white'
                                : 'bg-slate-700/30 border-slate-600/30 text-slate-400'
                            }`}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                      
                      {/* Launch Button with Advanced Effects */}
                      <button 
                        className={`relative overflow-hidden group w-full px-4 py-2 rounded-lg text-sm font-black transition-all duration-300 ${
                          isActive
                            ? `bg-gradient-to-r ${portal.gradient} text-white shadow-2xl hover:shadow-3xl transform hover:scale-105`
                            : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-slate-600/50'
                        }`}
                      >
                        <span className="relative z-10 flex items-center justify-center gap-1.5">
                          <span>Launch Portal</span>
                          <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${
                            isHovered ? 'translate-x-2' : 'translate-x-0'
                          }`} strokeWidth={3} />
                        </span>
                        
                        {/* Button Shine Effect */}
                        {isActive && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transition-all duration-500 transform -translate-x-full group-hover:translate-x-full" />
                        )}
                      </button>
                    </div>
                    
                    {/* Bottom Accent Line with Animation */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1.5 transition-all duration-500 ${
                      isActive 
                        ? `bg-gradient-to-r ${portal.gradient} opacity-100`
                        : 'bg-slate-700 opacity-30'
                    }`}>
                      {isActive && (
                        <div className={`h-full w-1/3 bg-white/50 animate-pulse`} style={{
                          animation: 'shimmer 2s infinite'
                        }} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        
      </div>
      </main>

      {/* User Guide Modal */}
      {showUserGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setShowUserGuide(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-200"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">Intelli CMC Nexus User Guide</h2>
                  <p className="text-sm text-blue-100">Complete workflow documentation</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* Overview */}
              <section>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  Overview
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  Intelli CMC Nexus is an enterprise document management platform designed for pharmaceutical regulatory documentation. 
                  The platform provides three integrated portals for creating, updating, and reviewing Common Technical Documents (CTD) with AI-powered assistance.
                </p>
              </section>

              {/* Workflow Steps */}
              <section>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-cyan-400" />
                  Complete Workflow
                </h3>
                
                <div className="space-y-6">
                  {/* Step 1 - Create*/}
                  <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-lg">
                        1
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-indigo-300 mb-2 flex items-center gap-2">
                          <FileText className="w-5 h-5" />
                          Document Generation / Conversion (Create Portal)
                        </h4>
                        <p className="text-slate-300 mb-3">
                         The Create Portal allows users to generate new CTD documents or convert existing regulatory documents into a target regulatory format using AI.
                        </p>
                        <div className="space-y-2 text-sm text-slate-400">
                          <p><strong className="text-indigo-300">→</strong> Select the target regulatory authority (e.g., FDA, EMA, Health Canada).</p>
                          <div className="ml-6 space-y-1">
                            <p><span className="text-slate-300 mb-3">• Example: If converting a Health Canada submission to an FDA-compliant CTD, select FDA as the target authority.</span></p>
                          </div>
                          <p><strong className="text-indigo-300">→</strong> Upload a base regulatory document, such as :</p>
                          <div className="ml-6 space-y-1">
                            <p><span className="text-slate-300 mb-3">• A CTD document from another regulatory body, or.</span></p>
                            <p><span className="text-slate-300 mb-3">• A Product Information document .</span></p>
                          </div>
                          <p><strong className="text-indigo-300">→</strong> The AI engine analyzes the uploaded content and generates a CTD document aligned with the selected regulatory guidelines.</p>
                          <p><strong className="text-indigo-300">→</strong> Download the AI-generated CTD document in PDF format.</p>
                          <p><strong className="text-indigo-300">→</strong> Review individual CTD sections within the dashboard and apply customized edits as required.</p>
                          <p><strong className="text-indigo-300">→</strong> Download the finalized CTD document and associated reports directly from the dashboard.
                          </p>
                        </div>
                        
                      </div>
                    </div>
                  </div>

                  {/* Step 2 - Update */}
                  <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-black text-lg">
                        2
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-purple-300 mb-2 flex items-center gap-2">
                          <RefreshCw className="w-5 h-5" />
                          Document Updation (Update Portal)
                        </h4>
                        <p className="text-slate-300 mb-3">
                          The Update Portal enables users to modify existing CTD documents using AI-powered impact analysis.
                        </p>
                        <div className="space-y-2 text-sm text-slate-400">
                          <p><strong className="text-purple-300">→</strong> Upload the CTD document that requires updates.</p>
                          <p><strong className="text-purple-300">→</strong> Submit impact change requests through the interactive comment panel chat interface.</p>
                          <p><strong className="text-purple-300">→</strong> The AI identifies and ranks the most relevant impacted CTD sections, displaying percentage-based similarity scores for user selection.</p>
                          <p><strong className="text-purple-300">→</strong> Review the updated CTD content using a red-green difference (diff) interface to validate changes.</p>
                          <p><strong className="text-purple-300">→</strong> If satisfied, approve the updates and download the revised CTD document.</p>
                          <p><strong className="text-purple-300">→</strong> Validate the updated sections against applicable regulatory guidelines and generate a validation report.</p>
                          <p><strong className="text-purple-300">→</strong> Access the complete report via the dashboard, which includes:</p>
                          <div className="ml-6 space-y-1">
                            <p><span className="text-amber-400">• Validation Review:</span> Updated CTD sections, guideline context, detected violations (if any), and AI reasoning.</p>
                            <p><span className="text-emerald-400">• AI Analysis Complete:</span> Original text, AI-suggested revisions, and detailed reasoning.</p>
                          </div>
                          <p><strong className="text-purple-300">→</strong> Process multiple comments in batch mode</p>
                          <p><strong className="text-purple-300">→</strong> Download the updated CTD document and report summary from the dashboard.</p>
                        </div>
                        
                      </div>
                    </div>
                  </div>

                  {/* Step 3 - Review */}
                  <div className="bg-gradient-to-r from-green-500/10 to-teal-500/10 border border-green-500/30 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center text-white font-black text-lg">
                        3
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-green-300 mb-2 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Reviewer's Correction (Review Portal)
                        </h4>
                        <p className="text-slate-300 mb-3">
                          The Review Portal supports incorporation of reviewer feedback into CTD documents through AI-assisted analysis and validation.
                        </p>
                        <div className="space-y-2 text-sm text-slate-400">
                          <p><strong className="text-green-300">→</strong> Upload the CTD document requiring reviewer-based corrections.</p>
                          <p><strong className="text-green-300">→</strong> View CMC document with comment panel</p>
                          <p><strong className="text-green-300">→</strong> Enter reviewer comments into the comment panel.
                          </p>
                          <p><strong className="text-green-300">→</strong> The AI retrieves and ranks the most relevant impacted CTD sections with percentage-based matching scores.</p>
                          <p><strong className="text-green-300">→</strong> Execute impact analysis and highlight the affected CTD sections.</p>
                          <p><strong className="text-green-300">→</strong> Review the updated content using the red-green difference interface.</p>
                          <p><strong className="text-green-300">→</strong> Validate the revised sections using the guideline validation engine.</p>
                          <p><strong className="text-green-300">→</strong> Once the system confirms zero guideline violations, approve the changes.</p>
                          <p><strong className="text-green-300">→</strong> Download the finalized CTD document..</p>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-slate-800/90 backdrop-blur-sm border-t border-slate-700/50 p-4 rounded-b-2xl">
              <button
                onClick={() => setShowUserGuide(false)}
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Got it! Let's Start
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};

export default CMCPortalHub;