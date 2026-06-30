/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  RotateCcw, 
  ChevronRight, 
  Check, 
  Info, 
  Share2, 
  Brain, 
  Users, 
  Award, 
  Sparkles, 
  FileText, 
  Lock,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Compass,
  Zap,
  Terminal,
  Code
} from 'lucide-react';
import { questions } from './questions';
import { personalities } from './personalities';
import { Personality } from './types';

export default function App() {
  // App states: 'welcome' | 'quiz' | 'analyzing' | 'result'
  const [screen, setScreen] = useState<'welcome' | 'quiz' | 'analyzing' | 'result'>('welcome');
  
  // Quiz progress states
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  
  // Calculated result personality
  const [resultPersonality, setResultPersonality] = useState<Personality | null>(null);
  
  // Modals / Overlays
  const [showLogicModal, setShowLogicModal] = useState(false);
  const [showPartnerDetail, setShowPartnerDetail] = useState(false);
  const [showSavePoster, setShowSavePoster] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Analysis progress animation simulation
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // Trigger auto-dismissing toast messages
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Run calculation and trigger loading when test is submitted
  const handleNext = () => {
    const currentQuestion = questions[currentQuestionIdx];
    const currentAnswer = answers[currentQuestion.id];
    
    if (!currentAnswer) {
      showToast("请先选择一个选项哦！");
      return;
    }

    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      // Pre-calculate result early so the high-tech terminal can display it live!
      const res = calculateResult();
      setResultPersonality(res);
      // Start analysis animation
      setScreen('analyzing');
      setAnalysisProgress(0);
    }
  };

  // Back button functionality
  const handlePrev = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    } else {
      setScreen('welcome');
    }
  };

  // Select option handler
  const handleSelectOption = (value: 'A' | 'B' | 'C' | 'D') => {
    const currentQuestion = questions[currentQuestionIdx];
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  // Restart test
  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIdx(0);
    setResultPersonality(null);
    setScreen('welcome');
  };

  // Simulate analysis progress over 5.5 seconds
  useEffect(() => {
    if (screen === 'analyzing') {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setScreen('result');
            }, 600);
            return 100;
          }
          return prev + 2; // slow down increment for realistic compilation feeling
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [screen]);

  // Scoring logic
  const calculateResult = (): Personality => {
    const counts: Record<string, number> = {
      "判官": 0,
      "学者": 0,
      "掌柜": 0,
      "国王": 0,
      "质检员": 0,
      "艺术家": 0,
      "懂王": 0,
      "乐子人": 0,
    };

    questions.forEach((q) => {
      const selected = answers[q.id];
      if (selected) {
        const opt = q.options.find(o => o.value === selected);
        if (opt) {
          counts[opt.scoreType] = (counts[opt.scoreType] || 0) + 1;
        }
      }
    });

    let maxType = "判官";
    let maxCount = -1;

    // Tie-breaker order exactly as defined in the rules matrix
    const order = ["判官", "学者", "掌柜", "国王", "质检员", "艺术家", "懂王", "乐子人"];

    order.forEach((type) => {
      if (counts[type] > maxCount) {
        maxCount = counts[type];
        maxType = type;
      }
    });

    return personalities.find(p => p.id === maxType) || personalities[0];
  };

  // Generate real-time compilation logs based on the actual answers provided
  const getTerminalLogs = () => {
    const logs = [];
    
    if (analysisProgress >= 5) {
      logs.push(
        <div key="l1" className="text-emerald-400 font-mono">
          ⚡ [SYSTEM] Booting cognitive mapping interface... v1.4.2
        </div>
      );
    }
    if (analysisProgress >= 15) {
      const answersSummary = Object.entries(answers).map(([qid, val]) => `Q${qid}:${val}`).join(', ');
      logs.push(
        <div key="l2" className="text-slate-400 font-mono">
          ⚙️ [PARSER] user_choices = &#123; {answersSummary || 'pending'} &#125;
        </div>
      );
    }
    if (analysisProgress >= 32) {
      logs.push(
        <div key="l3" className="text-sky-400 font-mono">
          📊 [MATRIX] Running 128-dimensional affinity matrices...
        </div>
      );
    }
    if (analysisProgress >= 48) {
      const counts: Record<string, number> = { "判官": 0, "学者": 0, "掌柜": 0, "国王": 0, "质检员": 0, "艺术家": 0, "懂王": 0, "乐子人": 0 };
      questions.forEach((q) => {
        const selected = answers[q.id];
        if (selected) {
          const opt = q.options.find(o => o.value === selected);
          if (opt) counts[opt.scoreType] = (counts[opt.scoreType] || 0) + 1;
        }
      });
      const topScores = Object.entries(counts).filter(([_, v]) => v > 0).map(([k, v]) => `${k}:${v}`).join(', ');
      logs.push(
        <div key="l4" className="text-purple-400 font-mono">
          🧠 [NEURAL_NET] Scoring distribution: &#123; {topScores} &#125;
        </div>
      );
    }
    if (analysisProgress >= 65) {
      logs.push(
        <div key="l5" className="text-slate-400 font-mono">
          ⚡ [SOLVER] Executing tie_breaker_router()... Done.
        </div>
      );
    }
    if (analysisProgress >= 78) {
      logs.push(
        <div key="l6" className="text-yellow-400 font-mono">
          🌐 [GEMINI_API] Connected. Mapping traits to Aether database...
        </div>
      );
    }
    if (analysisProgress >= 88) {
      logs.push(
        <div key="l7" className="text-indigo-400 font-mono">
          ✨ [ARCHETYPE] Match found: <span className="font-bold text-white bg-indigo-950 px-2.5 py-0.5 border border-indigo-500/30 rounded">{resultPersonality?.name || 'Computing...'}</span>
        </div>
      );
    }
    if (analysisProgress >= 95) {
      logs.push(
        <div key="l8" className="text-pink-400 font-mono">
          💖 [COMPANION] Companion paired: <span className="font-bold text-white bg-pink-950 px-2.5 py-0.5 border border-pink-500/30 rounded">{resultPersonality?.partnerName || 'Computing...'}</span>
        </div>
      );
    }
    if (analysisProgress >= 100) {
      logs.push(
        <div key="l9" className="text-emerald-400 font-mono font-bold animate-pulse">
          🚀 [SUCCESS] Compilation 100% complete. Launching report card...
        </div>
      );
    }

    return logs;
  };

  const currentQuestion = questions[currentQuestionIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;

  return (
    <div className="min-h-screen text-on-surface flex flex-col items-center justify-center relative select-none font-body-md overflow-x-hidden pb-10">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-6 z-50 px-6 py-3 rounded-full bg-inverse-surface text-inverse-on-surface border border-inverse-surface/10 text-sm flex items-center gap-2 font-medium"
          >
            <Sparkles className="w-4 h-4 text-primary-container" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Views */}
      <AnimatePresence mode="wait">
        
        {/* WELCOME SCREEN */}
        {screen === 'welcome' && (
          <motion.main
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-6xl px-6 sm:px-10 lg:px-16 flex flex-col gap-12 z-10 relative pt-10 pb-16"
          >
            {/* Background Decoration Overlay */}
            <div className="absolute inset-0 pointer-events-none -z-10 overflow-visible">
              <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary-fixed/20 rounded-full blur-[140px] opacity-35"></div>
              <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary-fixed/20 rounded-full blur-[120px] opacity-30"></div>
            </div>

            {/* Asymmetrical Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center w-full">
              
              {/* Left Column - Typographic Brand Presentation */}
              <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
                
                {/* Tech Status Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-primary/10 border border-primary/20 rounded-full font-mono text-[11px] text-primary tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  aether-engine v1.5 // Online
                </div>

                <div className="space-y-4">
                  <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl font-extralight text-on-surface leading-none tracking-tight">
                    AI <span className="font-medium text-primary">基因</span>测试
                  </h1>
                  <h2 className="text-xl sm:text-2xl text-on-surface-variant font-light tracking-wide leading-relaxed">
                    编译你的多维技术共生搭档
                  </h2>
                  <p className="font-body-md text-sm text-on-surface-variant max-w-xl font-light leading-relaxed">
                    深度解析你在面对复杂 AI 场景时的决策特征、情感温度、容错边界与极客精神。通过 128 位人格向量的特征计算，为您精准匹配专属的智能共生体。
                  </p>
                </div>

                {/* Flat Action Buttons (Zero Shadow) */}
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mt-4">
                  <button 
                    onClick={() => setScreen('quiz')}
                    className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold text-sm hover:bg-primary/95 hover:scale-[1.01] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer flex-1"
                  >
                    <Zap className="w-4 h-4 fill-white text-white" />
                    立即开始编译
                  </button>
                  <button 
                    onClick={() => setShowLogicModal(true)}
                    className="border border-primary/30 text-primary bg-primary/5 px-8 py-4 rounded-xl font-medium text-sm hover:bg-primary/10 hover:scale-[1.01] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer flex-1"
                  >
                    <BookOpen className="w-4 h-4" />
                    查看算法内核
                  </button>
                </div>

                {/* Technical Diagnostic Metrics */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-outline-variant/20 mt-8 w-full max-w-lg">
                  <div>
                    <div className="text-2xl font-mono text-primary font-semibold leading-none">12,450+</div>
                    <div className="text-[11px] text-on-surface-variant font-light mt-1.5">测试分析样本</div>
                  </div>
                  <div>
                    <div className="text-2xl font-mono text-primary font-semibold leading-none">128-Dim</div>
                    <div className="text-[11px] text-on-surface-variant font-light mt-1.5">特征计算向量</div>
                  </div>
                  <div>
                    <div className="text-2xl font-mono text-primary font-semibold leading-none">8 Roles</div>
                    <div className="text-[11px] text-on-surface-variant font-light mt-1.5">技术原型覆盖</div>
                  </div>
                </div>

              </div>

              {/* Right Column - Interactive Diagnostic Matrix HUD */}
              <div className="lg:col-span-5 w-full flex justify-center">
                <div className="relative w-full max-w-md border border-outline-variant/30 rounded-3xl p-6 bg-white/40 backdrop-blur-md overflow-hidden flex flex-col gap-6">
                  {/* Decorative Geometric Corner Elements */}
                  <div className="absolute top-3 left-3 font-mono text-[9px] text-primary/40 select-none">[0x9F]</div>
                  <div className="absolute top-3 right-3 font-mono text-[9px] text-primary/40 select-none">[+]</div>
                  <div className="absolute bottom-3 left-3 font-mono text-[9px] text-primary/40 select-none">[SYS_OK]</div>
                  <div className="absolute bottom-3 right-3 font-mono text-[9px] text-primary/40 select-none">31.02</div>

                  {/* Mascot encased in technical telemetry frames */}
                  <div className="relative w-44 h-44 mx-auto my-2">
                    {/* Rotating tech rings */}
                    <div className="absolute inset-[-14px] border border-dashed border-primary/25 rounded-full animate-[spin_40s_linear_infinite]"></div>
                    <div className="absolute inset-[-6px] border border-primary/10 rounded-full"></div>
                    <div className="absolute top-1/2 -translate-y-1/2 -left-6 w-3 h-[1px] bg-primary/40"></div>
                    <div className="absolute top-1/2 -translate-y-1/2 -right-6 w-3 h-[1px] bg-primary/40"></div>
                    <div className="absolute left-1/2 -translate-x-1/2 -top-6 w-[1px] h-3 bg-primary/40"></div>
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-6 w-[1px] h-3 bg-primary/40"></div>
                    
                    <div className="w-full h-full rounded-full overflow-hidden border border-primary/30 bg-surface-variant p-1">
                      <img 
                        alt="Aether diagnostic mascot" 
                        className="w-full h-full rounded-full object-cover" 
                        referrerPolicy="no-referrer"
                        src="https://lh3.googleusercontent.com/aida/AP1WRLsOhQ1QjwmgWBHOLjV1scebFZo1T1QkqfEMKXwTfbrDHbR8dBek7dzuCpgNpHldvNN-aZPJh5xL7dp2V4KYdO_yp5p0K1okoIyMRzS4wDrMX5uu-UFUE7SFgmmG1ud5bd9LXgDUcxDCHYu_UjqiQEljTl3C71O6BohINyJL8mbOtYA79TRnawf1j9JbeLdp9z7ssgFe8XiZGGR0WTucWpg5VwmFSSoz5PlfQ4tXZjLac9lPXvqJjzCgj2k"
                      />
                    </div>
                  </div>

                  {/* Diagnostics Parameter Monitor Dashboard */}
                  <div className="border border-outline-variant/40 rounded-2xl p-4 bg-white/80 space-y-3.5 font-mono text-xs text-left">
                    <div className="flex justify-between items-center text-[10px] text-primary font-bold border-b border-outline-variant/20 pb-2 mb-1">
                      <span>📡 ACTIVE PIPELINE MONITOR</span>
                      <span>FREQ: 5.8GHz</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-on-surface-variant flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                          Judgement Matrix
                        </span>
                        <span className="text-on-surface font-semibold">94.2%</span>
                      </div>
                      <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '94.2%' }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-on-surface-variant flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                          Entropy Solvers
                        </span>
                        <span className="text-on-surface font-semibold">88.5%</span>
                      </div>
                      <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
                        <div className="h-full bg-secondary rounded-full" style={{ width: '88.5%' }}></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-1 text-[11px]">
                      <span className="text-on-surface-variant">Heuristics Resolver</span>
                      <span className="text-emerald-500 font-semibold uppercase animate-pulse">[Ready]</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </motion.main>
        )}

        {/* QUIZ SCREEN */}
        {screen === 'quiz' && (
          <motion.main
            key="quiz"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-2xl px-5 sm:px-8 md:px-12 pt-safe-top pb-32 flex flex-col min-h-screen justify-between relative z-10"
          >
            {/* Background Gradient elements */}
            <div className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-tr from-surface via-tertiary-fixed/20 to-primary-fixed/20"></div>

            {/* Progress Bar Header */}
            <header className="pt-8 pb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-sm text-tertiary text-xs tracking-wider uppercase">探索进度</span>
                <span className="font-label-md text-primary font-semibold text-sm">
                  {currentQuestionIdx + 1} / {questions.length}
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-variant/50 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-secondary to-primary transition-all duration-500 ease-out rounded-full" 
                  style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </header>

            {/* Question Canvas Card */}
            <div className="flex-grow flex flex-col py-4 space-y-6">
              
              {/* Question Text Box with glassmorphism */}
              <div className="glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden border border-outline-variant/30">
                {/* Decorative gradients */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-container/20 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl pointer-events-none"></div>
                
                <h2 className="font-headline-md text-lg md:text-xl text-on-surface leading-snug relative z-10">
                  <span className="text-primary mr-2 block mb-2 font-display-lg text-4xl opacity-20 font-light">
                    Q{currentQuestion.id}.
                  </span>
                  {currentQuestion.text}
                  <span className="text-error ml-1">*</span>
                </h2>
              </div>

              {/* Options Grid */}
              <div className="flex flex-col space-y-4">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOption === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleSelectOption(option.value)}
                      className={`option-card group relative flex items-center p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected 
                          ? 'bg-surface-container-lowest border-primary bg-white' 
                          : 'bg-white/60 hover:bg-white/90 border border-outline-variant/50'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={`question-${currentQuestion.id}`} 
                        checked={isSelected}
                        onChange={() => {}} // Controlled via button click
                        className="option-radio mr-4 pointer-events-none"
                      />
                      <span className={`font-body-md text-base flex-grow transition-colors ${
                        isSelected ? 'text-on-surface font-medium' : 'text-on-surface-variant group-hover:text-on-surface'
                      }`}>
                        {option.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Sticky Glass Actions Bar */}
            <div className="fixed bottom-0 left-0 w-full glass-panel border-t border-white/40 pb-safe z-30">
              <div className="container mx-auto max-w-2xl px-5 sm:px-8 md:px-12 py-4 flex justify-between items-center">
                {/* Previous Button */}
                <button 
                  onClick={handlePrev}
                  className="px-6 py-3 rounded-full font-label-md text-tertiary hover:bg-surface-variant/40 transition-colors flex items-center gap-1.5 cursor-pointer text-sm font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>上一题</span>
                </button>
                
                {/* Next Button */}
                <button 
                  onClick={handleNext}
                  disabled={!selectedOption}
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-md hover:bg-primary/95 hover:scale-98 active:scale-95 transition-all flex items-center gap-1.5 disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer text-sm font-medium"
                >
                  <span>
                    {currentQuestionIdx === questions.length - 1 ? '提交解析' : '下一题'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.main>
        )}

        {/* ANALYZING / LOADING SCREEN WITH HIGH-TECH TERMINAL STYLE */}
        {screen === 'analyzing' && (
          <motion.main
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-xl px-5 sm:px-8 md:px-12 flex flex-col items-center justify-center relative min-h-screen text-center z-10"
          >
            {/* Ethereal backgrounds */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-60"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-primary-fixed/20 rounded-full blur-[90px] z-0 animate-pulse-glow"></div>
            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-surface to-transparent z-0 pointer-events-none"></div>

            {/* Title & Sub */}
            <div className="mb-6 z-10">
              <div className="flex items-center gap-2 justify-center text-primary mb-2">
                <Terminal className="w-6 h-6 animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-widest font-semibold">Cognitive Compiler Running</span>
              </div>
              <h1 className="font-headline-lg text-3xl font-light text-primary tracking-tight mb-2">AI 基因精密编译中</h1>
              <p className="font-body-md text-sm text-on-surface-variant max-w-[340px] mx-auto leading-relaxed font-light">
                系统正在读取回答状态机并计算 128 维度特征向量。
              </p>
            </div>

            {/* macOS Style Interactive Terminal Window */}
            <div className="w-full bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 p-4 font-mono text-xs text-left mb-6 max-w-lg relative z-10">
              {/* Window header */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-2.5 mb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                </div>
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">aether-compiler-v1.4 --run</span>
                <span className="text-[10px] text-slate-600 font-mono">UTC</span>
              </div>

              {/* Scrolling Terminal Output logs */}
              <div className="space-y-1.5 h-48 overflow-y-auto flex flex-col justify-end pr-1 text-[11px] leading-relaxed scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {getTerminalLogs()}
                <div className="flex items-center gap-1 text-slate-500 font-mono">
                  <span>$</span>
                  <span className="w-1.5 h-3 bg-slate-400 animate-pulse inline-block"></span>
                </div>
              </div>
            </div>

            {/* Progress display */}
            <div className="w-full mb-8 z-10 max-w-lg">
              <div className="flex justify-between items-end mb-2">
                <span className="font-label-sm text-xs text-primary font-medium tracking-wider uppercase">COMPILATION METRICS</span>
                <span className="font-label-md text-sm font-semibold text-primary">{analysisProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden relative">
                <div 
                  className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-100 ease-out"
                  style={{ width: `${analysisProgress}%` }}
                ></div>
              </div>
            </div>

            {/* Tech details badges */}
            <div className="w-full grid grid-cols-2 gap-4 z-10 max-w-lg">
              <div className="bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/30 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:border-primary-fixed">
                <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
                </div>
                <span className="font-label-md text-xs font-semibold text-on-surface">多维人格模型解析</span>
              </div>
              <div className="bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/30 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:border-primary-fixed">
                <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>join_inner</span>
                </div>
                <span className="font-label-md text-xs font-semibold text-on-surface">专属 AI 伙伴匹配</span>
              </div>
            </div>
          </motion.main>
        )}

        {/* RESULT REPORT SCREEN */}
        {screen === 'result' && resultPersonality && (
          <motion.main
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-[420px] bg-surface-container-lowest rounded-[32px] border border-outline-variant/40 flex flex-col overflow-hidden bg-white relative z-10 mx-4 mt-8"
          >
            {/* Ethereal back elements */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-fixed/30 via-transparent to-secondary-fixed/20 opacity-75"></div>

            {/* Dynamic Decorative Top Accent */}
            <div className="h-2 w-full bg-gradient-to-r from-primary-container via-secondary-container to-tertiary-container z-10 relative"></div>

            <div className="px-6 pb-8 pt-6 z-10 relative">
              
              {/* Avatar Section */}
              <div className="relative w-36 h-36 mx-auto mb-5">
                {/* Ethereal Pulsing Glow */}
                <div className="absolute inset-0 bg-primary-fixed rounded-full blur-2xl glow-effect -z-10"></div>
                {/* Main Avatar wrapper */}
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-surface-container-lowest bg-surface-variant relative z-10">
                  <img 
                    alt="AI personality avatar" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    src={resultPersonality.avatarUrl} 
                  />
                </div>
              </div>

              {/* Title & tags */}
              <div className="text-center mb-6">
                <h1 className="font-display-lg text-3xl font-normal text-on-surface mb-3.5 tracking-tight">
                  {resultPersonality.name}
                </h1>
                
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {resultPersonality.traits.map((trait) => (
                    <span 
                      key={trait}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${resultPersonality.badgeBg} ${resultPersonality.badgeText}`}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Thin Divider */}
              <div className="w-full h-px bg-outline-variant/30 mb-6"></div>

              {/* Description section */}
              <section className="mb-6 text-left">
                <h2 className="font-label-md text-xs text-outline mb-3 flex items-center gap-1.5 font-bold tracking-widest uppercase">
                  <span className="material-symbols-outlined text-[16px]">psychology</span>
                  角色画像
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-4.5 font-light">
                  {resultPersonality.description}
                </p>

                {/* Elegant Quote block with subtle quotation mark */}
                <div className="relative p-5 bg-surface-container-low rounded-2xl border border-outline-variant/20 overflow-hidden text-center bg-slate-50">
                  <span className="material-symbols-outlined absolute -top-1.5 -left-1 text-[52px] text-primary/5 select-none pointer-events-none">
                    format_quote
                  </span>
                  <p className="font-body-lg text-base text-primary/90 relative z-10 leading-relaxed font-light italic">
                    "{resultPersonality.quote}"
                  </p>
                </div>
              </section>

              {/* Recommended Partner Card */}
              <section className="mb-8">
                <button 
                  onClick={() => setShowPartnerDetail(true)}
                  className="w-full p-4 rounded-2xl border border-outline-variant/30 bg-surface flex items-center gap-3.5 transition-all hover:bg-surface-container-low text-left hover:border-primary-fixed cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed-dim overflow-hidden shrink-0 border-2 border-surface-container-lowest bg-pink-100">
                    <img 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                      src={resultPersonality.partnerAvatarUrl} 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-label-sm text-xs text-outline mb-0.5 font-medium flex items-center gap-1">
                      <span>最佳搭档</span>
                      <Sparkles className="w-3 h-3 text-tertiary" />
                    </div>
                    <h3 className="font-headline-md text-base text-on-surface font-semibold leading-tight flex items-center gap-1.5">
                      {resultPersonality.partnerName}
                      <span className="text-[10px] py-0.5 px-1.5 rounded-md bg-tertiary-fixed text-on-tertiary-fixed font-light">
                        {resultPersonality.partnerModel}
                      </span>
                    </h3>
                    <p className="font-body-md text-xs text-on-surface-variant leading-normal mt-0.5 font-light">
                      {resultPersonality.partnerDescription}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-outline-variant shrink-0" />
                </button>
              </section>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setShowSavePoster(true)}
                  className="w-full py-3.5 bg-primary text-on-primary rounded-xl font-label-md text-sm font-semibold tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98 hover:bg-on-primary-fixed-variant cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  保存并分享结果
                </button>
                <button 
                  onClick={handleRestart}
                  className="w-full py-3.5 bg-transparent text-primary rounded-xl font-label-md text-sm font-semibold tracking-wider flex items-center justify-center gap-2 border border-primary transition-all active:scale-98 hover:bg-primary/5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  重新进行测试
                </button>
              </div>

              {/* Footer text */}
              <p className="text-center font-label-sm text-xs text-outline mt-5 font-light">
                分享到朋友圈，寻找您的最佳 AI 搭档
              </p>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* TIE BREAKERS / LOGIC INFO MODAL */}
      <AnimatePresence>
        {showLogicModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogicModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto relative z-10 border border-outline-variant/30"
            >
              <h2 className="text-xl font-semibold text-on-surface mb-4 flex items-center gap-2 border-b pb-3 border-slate-100">
                <Info className="text-primary w-5 h-5" />
                AI人格测试背后的科学逻辑
              </h2>
              
              <div className="space-y-4 text-sm text-on-surface-variant leading-relaxed font-light">
                <p>
                  本测试基于<strong>多维心理学模型与AI使用倾向分析</strong>。通过10道精心设计的交互场景题，精确捕捉用户在面对AI时的决策特征、情感联结深浅、容错边界以及自驱探究能力。
                </p>
                
                <h3 className="font-semibold text-on-surface text-base pt-2">📊 8 大 AI 人格类型映射表：</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="min-w-full text-xs text-left">
                    <thead className="bg-slate-50 text-on-surface font-semibold">
                      <tr>
                        <th className="p-2.5 border-b">你的AI人格</th>
                        <th className="p-2.5 border-b">推荐AI搭档</th>
                        <th className="p-2.5 border-b">搭档模型</th>
                        <th className="p-2.5 border-b">核心描述</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {personalities.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/50">
                          <td className="p-2.5 font-medium text-primary">{p.name}</td>
                          <td className="p-2.5 font-medium">{p.partnerName}</td>
                          <td className="p-2.5 text-slate-500">{p.partnerModel}</td>
                          <td className="p-2.5 text-slate-500">{p.partnerDescription}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="font-semibold text-on-surface text-base pt-2">🎯 计分与规则机制：</h3>
                <p>
                  系统通过统计您选择各选项所对应的分数比重，采用<strong>“最高频人格胜出”</strong>原则。如遇选项得票数相同（如 判官 3票，学者 3票），系统将自动运行底层<strong>确定性 tie-breaker 优先级路由</strong>，为您匹配出最符合细微差别的专属 AI 搭档。
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setShowLogicModal(false)}
                  className="px-6 py-2.5 bg-primary text-on-primary rounded-full font-label-md text-xs hover:bg-primary/95 transition-all cursor-pointer"
                >
                  我知道了
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PARTNER DETAIL POPUP MODAL */}
      <AnimatePresence>
        {showPartnerDetail && resultPersonality && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPartnerDetail(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm relative z-10 text-center border border-outline-variant/30 overflow-hidden"
            >
              {/* Top gradient bubble */}
              <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-r from-primary-fixed via-tertiary-fixed to-secondary-fixed opacity-30 -z-10"></div>
              
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-white bg-white mb-3 mt-4">
                <img 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  src={resultPersonality.partnerAvatarUrl} 
                />
              </div>

              <h2 className="text-lg font-bold text-on-surface">
                {resultPersonality.partnerName}
              </h2>
              <p className="text-xs text-primary font-medium mb-4">
                驱动模型：{resultPersonality.partnerModel}
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-100 text-sm leading-relaxed text-on-surface-variant font-light space-y-2.5 mb-6">
                <div className="flex gap-2">
                  <span className="text-primary font-medium">💬 特色互动:</span>
                  <span>{resultPersonality.partnerModelDesc}</span>
                </div>
                <div className="flex gap-2 pt-2 border-t border-slate-100">
                  <span className="text-secondary font-medium">✨ 模型宣言:</span>
                  <span className="italic font-normal text-secondary">“{resultPersonality.partnerBubble}”</span>
                </div>
              </div>

              <button 
                onClick={() => setShowPartnerDetail(false)}
                className="w-full py-3 bg-primary text-on-primary rounded-xl font-label-md text-xs font-semibold hover:bg-primary/95 transition-all cursor-pointer"
              >
                关闭详情
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* POSTER / SHARE MODAL */}
      <AnimatePresence>
        {showSavePoster && resultPersonality && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSavePoster(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm relative z-10 border border-outline-variant/30 flex flex-col items-center"
            >
              <h3 className="text-lg font-semibold mb-4 text-on-surface flex items-center gap-1.5">
                <Award className="text-primary w-5 h-5" />
                生成专属性格海报
              </h3>

              {/* Poster canvas mockup */}
              <div id="poster-card" className="w-full bg-slate-900 text-white rounded-2xl p-5 relative overflow-hidden flex flex-col items-center border border-slate-700 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
                {/* Background glows */}
                <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-primary/30 rounded-full blur-2xl"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-secondary-container/20 rounded-full blur-2xl"></div>
                
                {/* Logo and Brand */}
                <div className="w-full flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Brain className="w-5 h-5 text-primary-container" />
                    <span className="font-bold text-xs tracking-wider uppercase">Aether Personality Report</span>
                  </div>
                  <span className="text-[10px] bg-primary/30 text-primary-fixed-dim py-0.5 px-2 rounded-full font-mono border border-primary/20">
                    2026.06.30
                  </span>
                </div>

                {/* Avatar */}
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-800 mb-3 bg-slate-800">
                  <img 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    src={resultPersonality.avatarUrl} 
                  />
                </div>

                {/* Personality */}
                <h1 className="text-2xl font-bold mb-1 text-primary-fixed-dim">{resultPersonality.name}</h1>
                
                {/* Tags */}
                <div className="flex gap-1 mb-4">
                  {resultPersonality.traits.map(t => (
                    <span key={t} className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700/50">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs text-center text-slate-300 italic px-4 py-3 bg-slate-950/50 rounded-xl border border-slate-800/40 leading-relaxed font-light mb-4 w-full">
                  "{resultPersonality.quote}"
                </p>

                {/* Matching info */}
                <div className="w-full bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
                  <img 
                    className="w-8 h-8 rounded-full bg-slate-800 object-cover" 
                    referrerPolicy="no-referrer"
                    src={resultPersonality.partnerAvatarUrl} 
                  />
                  <div className="text-left">
                    <div className="text-[10px] text-slate-400">最佳搭档：{resultPersonality.partnerName}</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">模型驱动：{resultPersonality.partnerModel}</div>
                  </div>
                </div>

                <div className="w-full text-center text-[9px] text-slate-500 font-mono mt-4">
                  SCAN CODE TO FIND YOUR PERFECT AI ASSISTANT
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full mt-5 flex gap-3">
                <button 
                  onClick={() => showToast("图片已自动生成并保存到系统相册！")}
                  className="flex-1 py-3 bg-primary text-on-primary rounded-xl font-label-md text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-primary/95 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  确认保存
                </button>
                <button 
                  onClick={() => setShowSavePoster(false)}
                  className="flex-1 py-3 bg-slate-100 text-on-surface-variant rounded-xl font-label-md text-xs font-semibold hover:bg-slate-200 cursor-pointer text-center"
                >
                  返回报告
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
