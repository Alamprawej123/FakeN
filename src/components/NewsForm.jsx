import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { CheckCircle, AlertCircle, Send, ThumbsUp, ThumbsDown, Info, Shield, BarChart3, RefreshCw } from 'lucide-react';

export default function NewsForm() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [userVote, setUserVote] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [analysisHistory, setAnalysisHistory] = useState([]);
  const BACKEND_URL = 'http://localhost:5000';
  const checkBackendHealth = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/health`);
      if (response.ok) {
        setBackendStatus('connected');
        return true;
      }
    } catch (error) {
      console.log('Backend not available');
      setBackendStatus('disconnected');
    }
    return false;
  };
  useEffect(() => {
    checkBackendHealth();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setShowFeedback(false);
    setUserVote(null);
    if (!text.trim()) {
      setError('❌ Please paste some news text first.');
      return;
    }

    if (text.length < 20) {
      setError('❌ Please enter at least 20 characters for analysis.');
      return;
    }

    setLoading(true);

    try {
      // Try to use backend first
      const backendAvailable = await checkBackendHealth();
      
      if (backendAvailable) {
        // Call backend API
        const response = await fetch(`${BACKEND_URL}/api/detect`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text })
        });

        const data = await response.json();
        
        if (data.success) {
          setResult(data.result);
          
          // Save to history
          const newHistory = [...analysisHistory, {
            text: text.substring(0, 100) + '...',
            result: data.result.label,
            time: new Date().toLocaleTimeString()
          }].slice(-5); // Keep last 5 items
          setAnalysisHistory(newHistory);
          
          return;
        }
      }
      
      // If backend fails, use frontend fallback
      useFrontendDetection();
      
    } catch (error) {
      console.error('Error:', error);
      useFrontendDetection();
    } finally {
      setLoading(false);
    }
  };

  // Frontend fallback detection
  const useFrontendDetection = () => {
    setTimeout(() => {
      const lower = text.toLowerCase();
      
      // Simple keyword detection
      const isFake = 
        lower.includes('free money') ||
        lower.includes('hoax') ||
        lower.includes('win a lottery') ||
        lower.includes('click this link') ||
        lower.includes('fake') ||
        lower.includes('scam') ||
        lower.includes('urgent') ||
        lower.includes('act now') ||
        lower.includes('breaking!') ||
        lower.includes('miracle cure');

      const fakeProbability = isFake ? 0.86 : 0.18;
      const realProbability = isFake ? 0.14 : 0.82;
      const label = isFake ? 'FAKE' : 'REAL';

      setResult({
        label,
        isFake,
        realPercentage: (realProbability * 100).toFixed(2),
        confidence: (fakeProbability * 100).toFixed(1),
        note: 'Using basic keyword detection'
      });
      
      setLoading(false);
    }, 800);
  };

  // ========== FEEDBACK FUNCTIONS ==========
  const handleSubmitFeedback = async () => {
    if (!feedback.trim()) {
      alert('Please enter your feedback');
      return;
    }
    
    try {
      // Send feedback to backend
      await fetch(`${BACKEND_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          prediction: result,
          userVote,
          feedback
        })
      });
      alert('✅ Thank you for your feedback!');
    } catch (error) {
      console.log('Feedback saved locally');
      alert('✅ Thank you for your feedback!');
    }
    
    setFeedback('');
    setShowFeedback(false);
    setUserVote(null);
  };

  const handleVote = (vote) => {
    setUserVote(vote);
    setShowFeedback(true);
  };

  const clearAll = () => {
    setText('');
    setResult(null);
    setFeedback('');
    setShowFeedback(false);
    setUserVote(null);
    setError('');
  };

  const retryBackend = () => {
    checkBackendHealth();
  };

  // ========== UI RENDER ==========
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* HEADER */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-30">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-center">
              <Shield size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-white">Fake News Detector</h1>
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-2 h-2 rounded-full ${backendStatus === 'connected' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span className="text-xs text-slate-300">
                  {backendStatus === 'connected' ? 'Backend Connected' : 'Using Local Detection'}
                </span>
                {backendStatus === 'disconnected' && (
                  <button onClick={retryBackend} className="text-xs text-blue-400 hover:text-blue-300">
                    <RefreshCw size={12} />
                  </button>
                )}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-6">
             <Link to="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/detect" className="text-slate-300 hover:text-white transition-colors">
              Detect
            </Link>
            <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
              About
            </Link>
            <Link to="/login" className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 transition-all text-sm font-medium text-white">
              login
            </Link>
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* HERO SECTION */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Detect Fake News Instantly
          </h1>
          <p className="text-lg text-slate-300">
            Paste any news article and get AI-powered analysis in seconds
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/40 mb-8">
          {/* INPUT SECTION */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-white">
                <BarChart3 className="inline mr-3" size={24} />
                Enter News Text
              </h2>
              <span className="text-sm text-slate-400">
                {text.length}/5000 characters
              </span>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <textarea
                  className="w-full min-h-[200px] rounded-2xl border border-slate-600 bg-slate-950/80 px-5 py-4 text-slate-200 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                  placeholder="Paste the news article or statement here for analysis...
Example: 'Breaking News! Free money giveaway from government! Click this link to claim...'
Or: 'According to a recent study published in Nature, researchers found that...'"
                  value={text}
                  onChange={(e) => {
                    if (e.target.value.length <= 5000) {
                      setText(e.target.value);
                    }
                  }}
                  rows="8"
                />
                {error && (
                  <div className="flex items-center gap-2 mt-3 p-3 bg-red-900/20 border border-red-800/50 rounded-xl">
                    <AlertCircle size={18} className="text-red-400" />
                    <span className="text-red-300">{error}</span>
                  </div>
                )}
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-blue-600 disabled:from-slate-700 disabled:to-slate-700 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={22} />
                      Analyze News
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-8 py-4 border border-slate-600 text-slate-300 font-medium rounded-xl hover:bg-slate-800/50 hover:border-slate-500 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </form>

            {/* TIPS */}
            <div className="mt-6 p-5 bg-blue-900/20 rounded-xl border border-blue-800/30">
              <div className="flex items-center gap-2 mb-3">
                <Info size={20} className="text-blue-400" />
                <h3 className="font-medium text-blue-300 text-lg">Tips for Accurate Analysis</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div className="flex items-center gap-2 p-2 bg-blue-900/10 rounded-lg">
                  <span className="text-blue-400">📝</span>
                  <span>Longer articles give better results</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-blue-900/10 rounded-lg">
                  <span className="text-blue-400">🔍</span>
                  <span>Include sources if mentioned</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-blue-900/10 rounded-lg">
                  <span className="text-blue-400">⚡</span>
                  <span>Avoid very short snippets</span>
                </div>
              </div>
            </div>
          </div>

          {/* ========== RESULTS SECTION ========== */}
          {result && !loading && (
            <div className="border-t border-slate-700 pt-10 space-y-10 animate-fadeIn">
              {/* RESULT CARD */}
              <div className="bg-slate-950/50 rounded-2xl p-8 border border-slate-600">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                  <Shield size={28} />
                  Analysis Result
                </h3>
                
                <div className="space-y-8">
                  {/* MAIN RESULT */}
                  <div className={`p-8 rounded-2xl text-center border-3 ${result.isFake ? 'bg-red-950/30 border-red-700' : 'bg-green-950/30 border-green-700'}`}>
                    <div className="text-5xl font-bold mb-4 tracking-tight">
                      <span className={result.isFake ? 'text-red-400' : 'text-green-400'}>
                        {result.label}
                      </span>
                    </div>
                    <p className="text-xl text-slate-300">
                      This news is <span className="font-bold text-white">{result.realPercentage}%</span> likely to be real
                    </p>
                    {result.note && (
                      <p className="text-sm text-yellow-400 mt-4">{result.note}</p>
                    )}
                  </div>

                  {/* CONFIDENCE METER */}
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-slate-400">
                      <span>Fake News Indicators</span>
                      <span>Real News Indicators</span>
                    </div>
                    <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${result.isFake ? 'bg-gradient-to-r from-red-500 to-red-400' : 'bg-gradient-to-r from-green-500 to-green-400'} transition-all duration-1000`}
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                    <div className="text-center">
                      <span className="text-lg font-medium text-slate-300">
                        Confidence: <span className="text-white">{result.confidence}%</span>
                      </span>
                    </div>
                  </div>

                  {/* FEEDBACK SECTION */}
                  <div className="pt-8 border-t border-slate-700">
                    <p className="text-slate-300 mb-8 text-center text-lg">
                      Was this analysis accurate? Help us improve!
                    </p>
                    
                    <div className="flex justify-center gap-6 mb-8">
                      <button
                        onClick={() => handleVote('accurate')}
                        className={`flex items-center gap-3 px-8 py-4 rounded-xl transition-all ${userVote === 'accurate' ? 'bg-green-900/40 border-3 border-green-500 text-green-300' : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-slate-500'}`}
                      >
                        <ThumbsUp size={22} />
                        <span className="font-medium">Accurate</span>
                      </button>
                      <button
                        onClick={() => handleVote('inaccurate')}
                        className={`flex items-center gap-3 px-8 py-4 rounded-xl transition-all ${userVote === 'inaccurate' ? 'bg-red-900/40 border-3 border-red-500 text-red-300' : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-slate-500'}`}
                      >
                        <ThumbsDown size={22} />
                        <span className="font-medium">Inaccurate</span>
                      </button>
                    </div>

                    {showFeedback && (
                      <div className="space-y-6 animate-fadeIn">
                        <textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Tell us why you think this analysis is accurate or inaccurate...
Example: 'This article cites official sources, so it should be REAL'
Or: 'This uses too many sensational words like URGENT and FREE MONEY'"
                          className="w-full p-5 border border-slate-600 bg-slate-950/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none text-slate-200 placeholder:text-slate-400 text-lg"
                          rows="4"
                        />
                        <button
                          onClick={handleSubmitFeedback}
                          className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
                        >
                          <Send size={22} />
                          Submit Feedback
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* HOW IT WORKS */}
              <div className="bg-slate-950/50 rounded-2xl p-8 border border-slate-600">
                <h3 className="text-2xl font-bold text-white mb-6">How Our Detection Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-xl">
                    <div className="bg-blue-900/30 text-blue-400 rounded-lg p-3">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Keyword Analysis</h4>
                      <p className="text-slate-300">Checks for suspicious phrases like "free money", "urgent", "click this link"</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-xl">
                    <div className="bg-green-900/30 text-green-400 rounded-lg p-3">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Source Verification</h4>
                      <p className="text-slate-300">Looks for credible indicators like "according to study", "experts say"</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-xl">
                    <div className="bg-purple-900/30 text-purple-400 rounded-lg p-3">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Pattern Recognition</h4>
                      <p className="text-slate-300">Identifies common fake news patterns and emotional manipulation</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-xl">
                    <div className="bg-yellow-900/30 text-yellow-400 rounded-lg p-3">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Confidence Scoring</h4>
                      <p className="text-slate-300">Provides clear confidence percentages for transparency</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LOADING STATE */}
          {loading && (
            <div className="border-t border-slate-700 pt-10">
              <div className="bg-slate-950/50 rounded-2xl p-10 border border-slate-600 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-6"></div>
                <p className="text-2xl text-slate-300 mb-2">Analyzing Your News...</p>
                <p className="text-slate-400">
                  Checking for fake news patterns and credibility indicators
                  <span className="dot-pulse ml-2"></span>
                </p>
              </div>
            </div>
          )}

          {/* INITIAL STATE */}
          {!result && !loading && (
            <div className="border-t border-slate-700 pt-10">
              <div className="bg-slate-950/50 rounded-2xl p-10 border border-slate-600 text-center">
                <div className="text-slate-600 mb-6">
                  <Shield size={64} className="mx-auto" />
                </div>
                <p className="text-2xl text-slate-300 mb-3">Ready to Analyze</p>
                <p className="text-slate-400 text-lg">
                  Paste any news article above and click "Analyze News" to check credibility
                </p>
                
                {/* ANALYSIS HISTORY */}
                {analysisHistory.length > 0 && (
                  <div className="mt-8 p-4 bg-slate-900/30 rounded-xl">
                    <h4 className="text-slate-300 mb-3">Recent Analysis</h4>
                    <div className="space-y-2">
                      {analysisHistory.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm p-2 bg-slate-800/20 rounded">
                          <span className="text-slate-400 truncate">{item.text}</span>
                          <span className={`font-medium ${item.result === 'FAKE' ? 'text-red-400' : 'text-green-400'}`}>
                            {item.result}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <footer className="mt-12 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-400 text-lg mb-2">
            ⚠️ Disclaimer: This tool provides AI-based predictions for reference only
          </p>
          <p className="text-slate-500">
            Always verify important information through multiple reliable sources
          </p>
          <div className="mt-6 text-sm text-slate-600">
            <span className="mx-4">Made with ❤️ for Truth Verification</span>
            <span className="mx-4">•</span>
            <span className="mx-4">Backend Status: {
              backendStatus === 'connected' ? '🟢 Connected' : '🟠 Local Mode'
            }</span>
          </div>
        </footer>
      </main>

      {/* INLINE STYLES */}
      <style jsx>{`
        .dot-pulse {
          position: relative;
          left: -9999px;
          width: 10px;
          height: 10px;
          border-radius: 5px;
          background-color: #3b82f6;
          color: #3b82f6;
          box-shadow: 9999px 0 0 -5px;
          animation: dot-pulse 1.5s infinite linear;
          animation-delay: 0.25s;
        }
        
        .dot-pulse::before,
        .dot-pulse::after {
          content: '';
          display: inline-block;
          position: absolute;
          top: 0;
          width: 10px;
          height: 10px;
          border-radius: 5px;
          background-color: #3b82f6;
          color: #3b82f6;
        }
        
        .dot-pulse::before {
          box-shadow: 9984px 0 0 -5px;
          animation: dot-pulse-before 1.5s infinite linear;
          animation-delay: 0s;
        }
        
        .dot-pulse::after {
          box-shadow: 10014px 0 0 -5px;
          animation: dot-pulse-after 1.5s infinite linear;
          animation-delay: 0.5s;
        }
        
        @keyframes dot-pulse-before {
          0% { box-shadow: 9984px 0 0 -5px; }
          30% { box-shadow: 9984px 0 0 2px; }
          60%, 100% { box-shadow: 9984px 0 0 -5px; }
        }
        
        @keyframes dot-pulse {
          0% { box-shadow: 9999px 0 0 -5px; }
          30% { box-shadow: 9999px 0 0 2px; }
          60%, 100% { box-shadow: 9999px 0 0 -5px; }
        }
        
        @keyframes dot-pulse-after {
          0% { box-shadow: 10014px 0 0 -5px; }
          30% { box-shadow: 10014px 0 0 2px; }
          60%, 100% { box-shadow: 10014px 0 0 -5px; }
        }
      `}</style>
    </div>
  );
}