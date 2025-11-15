import React, { useState, useEffect } from 'react';
import { Target, Play, RotateCcw, AlertCircle, Plus, Music, Wind, Heart, Calculator, Sparkles, Brain, Compass } from 'lucide-react';

export default function TripBot3000() {
  const [step, setStep] = useState('setup');
  const [substance, setSubstance] = useState('');
  const [intention, setIntention] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [customSubstance, setCustomSubstance] = useState({
    name: '',
    onset: 20,
    peak: 90,
    total: 360
  });
  const [showCalculator, setShowCalculator] = useState(false);
  const [userWeight, setUserWeight] = useState('70');
  const [desiredIntensity, setDesiredIntensity] = useState('moderate');
  const [mushroomType, setMushroomType] = useState('cubensis');
  const [breathingRate, setBreathingRate] = useState(4);

  const substances = {
    psilocybin: {
      name: 'Psilocybin Mushrooms',
      onset: 20,
      peak: 90,
      total: 360,
      icon: '🍄',
      colors: {
        onset: 'from-indigo-600 to-purple-600',
        coming: 'from-purple-600 to-pink-600',
        peak: 'from-pink-600 to-rose-600',
        down: 'from-rose-600 to-orange-500',
        after: 'from-orange-500 to-amber-400'
      }
    },
    lemontek: {
      name: 'Lemon Tek Mushrooms',
      onset: 10,
      peak: 60,
      total: 240,
      icon: '🍋',
      warning: 'Consider halving your normal dose! Lemon tek increases potency. If using APEs, your dose may be 4x stronger than normal cubensis.',
      colors: {
        onset: 'from-yellow-600 to-amber-600',
        coming: 'from-amber-600 to-orange-600',
        peak: 'from-orange-600 to-red-600',
        down: 'from-red-600 to-pink-500',
        after: 'from-pink-500 to-purple-400'
      }
    },
    lsd: {
      name: 'LSD',
      onset: 30,
      peak: 180,
      total: 720,
      icon: '🌈',
      colors: {
        onset: 'from-blue-600 to-indigo-600',
        coming: 'from-indigo-600 to-purple-600',
        peak: 'from-purple-600 to-fuchsia-600',
        down: 'from-fuchsia-600 to-pink-500',
        after: 'from-pink-500 to-rose-400'
      }
    },
    dmt: {
      name: 'DMT',
      onset: 1,
      peak: 2,
      total: 15,
      icon: '✨',
      colors: {
        onset: 'from-yellow-500 to-orange-500',
        coming: 'from-orange-500 to-red-500',
        peak: 'from-red-500 to-pink-600',
        down: 'from-pink-600 to-purple-500',
        after: 'from-purple-500 to-indigo-400'
      }
    },
    toad: {
      name: '5-MeO-DMT (Toad)',
      onset: 1,
      peak: 5,
      total: 30,
      icon: '🐸',
      colors: {
        onset: 'from-emerald-600 to-teal-600',
        coming: 'from-teal-600 to-cyan-600',
        peak: 'from-cyan-600 to-sky-600',
        down: 'from-sky-600 to-blue-500',
        after: 'from-blue-500 to-violet-400'
      }
    },
    mescaline: {
      name: 'Mescaline',
      onset: 60,
      peak: 240,
      total: 720,
      icon: '🌵',
      colors: {
        onset: 'from-green-600 to-emerald-600',
        coming: 'from-emerald-600 to-teal-600',
        peak: 'from-teal-600 to-cyan-600',
        down: 'from-cyan-600 to-blue-500',
        after: 'from-blue-500 to-indigo-400'
      }
    },
    mdma: {
      name: 'MDMA',
      onset: 30,
      peak: 90,
      total: 300,
      icon: '💖',
      colors: {
        onset: 'from-pink-600 to-rose-600',
        coming: 'from-rose-600 to-red-600',
        peak: 'from-red-600 to-orange-600',
        down: 'from-orange-600 to-amber-500',
        after: 'from-amber-500 to-yellow-400'
      }
    },
    ayahuasca: {
      name: 'Ayahuasca',
      onset: 30,
      peak: 120,
      total: 360,
      icon: '🌿',
      colors: {
        onset: 'from-green-700 to-lime-600',
        coming: 'from-lime-600 to-yellow-600',
        peak: 'from-yellow-600 to-amber-600',
        down: 'from-amber-600 to-orange-500',
        after: 'from-orange-500 to-red-400'
      }
    },
    custom: {
      name: customSubstance.name || 'Custom',
      onset: customSubstance.onset,
      peak: customSubstance.peak,
      total: customSubstance.total,
      icon: '⚗️',
      colors: {
        onset: 'from-violet-600 to-purple-600',
        coming: 'from-purple-600 to-fuchsia-600',
        peak: 'from-fuchsia-600 to-pink-600',
        down: 'from-pink-600 to-rose-500',
        after: 'from-rose-500 to-orange-400'
      }
    }
  };

  const phaseAdvice = {
    onset: [
      'Find a comfortable position',
      'Begin deep breathing exercises',
      'Set up your space with water nearby',
      'Put on calming music if desired'
    ],
    coming: [
      'Surrender to the experience',
      'Notice the changes without judgment',
      'Keep breathing slowly and deeply',
      'Trust the process'
    ],
    peak: [
      'You are safe and supported',
      'Let go of control',
      'Explore inner landscapes',
      'Breathe through intense moments',
      'Return to your intention if needed'
    ],
    down: [
      'Journal your insights',
      'Reflect on what you experienced',
      'Drink water and eat light snacks',
      'Share with your trip sitter'
    ],
    after: [
      'Rest and integrate',
      'Write down key realizations',
      'Be gentle with yourself',
      'Plan integration practices'
    ]
  };

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    const breathingInterval = setInterval(() => {
      setBreathingRate(prev => (prev % 8) + 1);
    }, 1000);
    return () => clearInterval(breathingInterval);
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentPhase = () => {
    if (!substance) return null;
    const sub = substances[substance];
    const mins = elapsedSeconds / 60;

    const peakDuration = sub.total < 60 ? Math.min(sub.total - sub.peak, 5) : 60;

    if (mins < sub.onset) {
      return {
        phase: 'Onset',
        description: 'Initial effects beginning',
        progress: (mins / sub.onset) * 100,
        gradient: sub.colors.onset,
        advice: phaseAdvice.onset,
        emoji: '🌱'
      };
    } else if (mins < sub.peak) {
      return {
        phase: 'Coming Up',
        description: 'Effects intensifying',
        progress: ((mins - sub.onset) / (sub.peak - sub.onset)) * 100,
        gradient: sub.colors.coming,
        advice: phaseAdvice.coming,
        emoji: '🌊'
      };
    } else if (mins < sub.peak + peakDuration) {
      return {
        phase: 'Peak',
        description: 'Maximum intensity',
        progress: ((mins - sub.peak) / peakDuration) * 100,
        gradient: sub.colors.peak,
        advice: phaseAdvice.peak,
        emoji: '⭐'
      };
    } else if (mins < sub.total) {
      return {
        phase: 'Coming Down',
        description: 'Effects gradually diminishing',
        progress: ((mins - sub.peak - peakDuration) / (sub.total - sub.peak - peakDuration)) * 100,
        gradient: sub.colors.down,
        advice: phaseAdvice.down,
        emoji: '🌅'
      };
    } else {
      return {
        phase: 'Afterglow',
        description: 'Experience complete',
        progress: 100,
        gradient: sub.colors.after,
        advice: phaseAdvice.after,
        emoji: '🌙'
      };
    }
  };

  const handleStart = () => {
    if (intention.trim()) {
      setStep('tracking');
      setIsActive(true);
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setElapsedSeconds(0);
    setStep('setup');
    setSubstance('');
    setIntention('');
  };

  const getIntensityCurve = () => {
    if (!substance) return [];
    const sub = substances[substance];
    const points = [];
    const totalMins = sub.total;
    const step = Math.max(0.5, Math.floor(totalMins / 80));

    const peakDuration = sub.total < 60 ? Math.min(sub.total - sub.peak, 5) : 60;

    for (let min = 0; min <= totalMins; min += step) {
      let intensity = 0;
      if (min < sub.onset) {
        intensity = (min / sub.onset) * 25;
      } else if (min < sub.peak) {
        const progress = (min - sub.onset) / (sub.peak - sub.onset);
        intensity = 25 + progress * 55;
      } else if (min < sub.peak + peakDuration) {
        const progress = (min - sub.peak) / peakDuration;
        intensity = 80 + progress * 20;
      } else if (min < sub.total) {
        const progress = (min - sub.peak - peakDuration) / (sub.total - sub.peak - peakDuration);
        intensity = 100 * (1 - progress);
      }
      points.push({ time: min, intensity });
    }
    return points;
  };

  const renderGraph = () => {
    const points = getIntensityCurve();
    if (points.length === 0) return null;

    const width = 340;
    const height = 180;
    const padding = 30;

    const maxTime = points[points.length - 1].time;
    const xScale = (width - padding * 2) / maxTime;
    const yScale = (height - padding * 2) / 100;

    const pathData = points.map((p, i) => {
      const x = padding + p.time * xScale;
      const y = height - padding - p.intensity * yScale;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    const currentMin = elapsedSeconds / 60;
    const currentX = padding + Math.min(currentMin, maxTime) * xScale;

    let currentIntensity = 0;
    if (currentMin <= maxTime) {
      const idx = points.findIndex(p => p.time >= currentMin);
      if (idx > 0) {
        const p1 = points[idx - 1];
        const p2 = points[idx];
        const t = (currentMin - p1.time) / (p2.time - p1.time);
        currentIntensity = p1.intensity + t * (p2.intensity - p1.intensity);
      }
    }
    const currentY = height - padding - currentIntensity * yScale;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        <defs>
          <linearGradient id="graphGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0.08" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <path
          d={`${pathData} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`}
          fill="url(#graphGradient)"
          stroke="white"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {isActive && currentMin <= maxTime && (
          <>
            <line
              x1={currentX}
              y1={padding}
              x2={currentX}
              y2={height - padding}
              stroke="white"
              strokeWidth="2.5"
              strokeDasharray="6,4"
              opacity="0.7"
            />
            <circle
              cx={currentX}
              cy={currentY}
              r="6"
              fill="white"
              filter="url(#glow)"
            />
            <circle
              cx={currentX}
              cy={currentY}
              r="3"
              fill="white"
              opacity="0.9"
            />
          </>
        )}

        <text x={padding} y={height - 8} fill="white" opacity="0.6" fontSize="11" fontWeight="500">0</text>
        <text x={width - padding} y={height - 8} fill="white" opacity="0.6" fontSize="11" fontWeight="500" textAnchor="end">{maxTime}min</text>
        <text x={padding - 8} y={padding + 5} fill="white" opacity="0.6" fontSize="11" fontWeight="500" textAnchor="end">100%</text>
      </svg>
    );
  };

  const calculateDose = () => {
    const weight = parseFloat(userWeight);
    if (!weight || weight <= 0) return null;

    const intensityMultipliers = {
      microdose: 0.1,
      threshold: 0.25,
      light: 1,
      moderate: 2,
      strong: 3.5,
      heroic: 5
    };

    const strainMultipliers = {
      cubensis: 1,
      apes: 2,
      enigma: 2.5
    };

    const baselineDose = 0.2;
    const weightFactor = Math.pow(weight / 70, 0.75);

    const rawDose = baselineDose * weightFactor * intensityMultipliers[desiredIntensity] * strainMultipliers[mushroomType];

    return {
      dose: rawDose.toFixed(2),
      equivalentCubensis: (rawDose / strainMultipliers[mushroomType]).toFixed(2)
    };
  };

  const phase = getCurrentPhase();
  const doseInfo = calculateDose();

  const getBreathingScale = () => {
    if (breathingRate <= 4) {
      return 1 + (breathingRate / 4) * 0.3;
    } else {
      return 1.3 - ((breathingRate - 4) / 4) * 0.3;
    }
  };

  if (showCalculator) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto pt-8 pb-8">
          <button
            onClick={() => setShowCalculator(false)}
            className="text-white/80 hover:text-white mb-6 flex items-center gap-2 transition-colors"
          >
            ← Back
          </button>

          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-white/10 rounded-full mb-4 backdrop-blur-sm">
              <Calculator className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Dosage Calculator</h1>
            <p className="text-white/80 text-lg">Based on psilocybin pharmacokinetics</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20 mb-4">
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-red-100">
                  <p className="font-semibold mb-1">Educational Use Only</p>
                  <p>This calculator provides estimates based on average pharmacokinetics. Individual responses vary greatly. Always start low and go slow.</p>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-white font-semibold mb-2 text-sm">
                  Body Weight (kg)
                </label>
                <input
                  type="number"
                  value={userWeight}
                  onChange={(e) => setUserWeight(e.target.value)}
                  className="w-full bg-white/20 text-white rounded-xl p-3 border-2 border-white/20 focus:border-white/50 focus:outline-none transition-colors text-lg"
                  min="30"
                  max="200"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-3 text-sm">
                  Mushroom Type
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'cubensis', label: 'Cubensis (Standard)', multiplier: '1x', desc: 'P. cubensis, Golden Teacher' },
                    { value: 'apes', label: 'APEs (Albino Penis Envy)', multiplier: '2x', desc: 'Double potency' },
                    { value: 'enigma', label: 'Enigma', multiplier: '2.5x', desc: 'Very high potency' }
                  ].map(type => (
                    <button
                      key={type.value}
                      onClick={() => setMushroomType(type.value)}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        mushroomType === type.value
                          ? 'bg-white/30 border-2 border-white/60 shadow-lg'
                          : 'bg-white/10 border-2 border-white/20 hover:bg-white/15'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="text-white font-semibold">{type.label}</div>
                          <div className="text-white/70 text-sm mt-1">{type.desc}</div>
                        </div>
                        <span className="text-white/90 font-bold text-sm bg-white/20 px-2 py-1 rounded">{type.multiplier}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-3 text-sm">
                  Desired Intensity
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'microdose', label: 'Microdose', desc: 'Sub-perceptual', color: 'from-green-500/20 to-emerald-500/20' },
                    { value: 'threshold', label: 'Threshold', desc: 'Barely noticeable', color: 'from-blue-500/20 to-cyan-500/20' },
                    { value: 'light', label: 'Light', desc: 'Subtle effects', color: 'from-purple-500/20 to-pink-500/20' },
                    { value: 'moderate', label: 'Moderate', desc: 'Clear psychedelic', color: 'from-orange-500/20 to-amber-500/20' },
                    { value: 'strong', label: 'Strong', desc: 'Intense', color: 'from-red-500/20 to-rose-500/20' },
                    { value: 'heroic', label: 'Heroic', desc: 'Ego dissolution', color: 'from-fuchsia-500/20 to-violet-500/20' }
                  ].map(intensity => (
                    <button
                      key={intensity.value}
                      onClick={() => setDesiredIntensity(intensity.value)}
                      className={`p-3 rounded-xl text-left transition-all bg-gradient-to-br ${intensity.color} ${
                        desiredIntensity === intensity.value
                          ? 'border-2 border-white/60 shadow-lg scale-105'
                          : 'border-2 border-white/20 hover:border-white/40'
                      }`}
                    >
                      <div className="text-white font-semibold text-sm">{intensity.label}</div>
                      <div className="text-white/70 text-xs mt-1">{intensity.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {doseInfo && (
            <div className="bg-gradient-to-br from-white/25 to-white/15 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border-2 border-white/40">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-white" />
                <h3 className="text-white font-bold text-xl">Recommended Dose</h3>
              </div>
              <div className="bg-white/25 rounded-2xl p-6 mb-3 border border-white/30">
                <div className="text-white/80 text-sm mb-2 font-medium">Your {mushroomType === 'cubensis' ? 'Cubensis' : mushroomType === 'apes' ? 'APEs' : 'Enigma'} dose:</div>
                <div className="text-white text-5xl font-bold mb-1">{doseInfo.dose}g</div>
                <div className="text-white/70 text-sm">dried weight</div>
              </div>
              {mushroomType !== 'cubensis' && (
                <div className="bg-white/15 rounded-2xl p-4 border border-white/20">
                  <div className="text-white/70 text-sm mb-1">Equivalent Cubensis dose:</div>
                  <div className="text-white text-3xl font-bold">{doseInfo.equivalentCubensis}g</div>
                </div>
              )}
              <div className="mt-4 text-white/60 text-xs leading-relaxed">
                Calculated for {userWeight}kg body weight using allometric scaling (power law 0.75). Start with 70-80% of this dose if you're inexperienced or trying a new batch.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (step === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto pt-8 pb-8">
          <div className="text-center mb-8">
            <div className="inline-block p-5 bg-gradient-to-br from-white/20 to-white/10 rounded-3xl mb-4 backdrop-blur-sm border-2 border-white/30 shadow-2xl">
              <Brain className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">TripBot3000</h1>
            <p className="text-white/90 text-lg font-medium">Your mindful journey companion</p>
          </div>

          <button
            onClick={() => setShowCalculator(true)}
            className="w-full mb-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-5 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl active:scale-[0.98] border-2 border-white/20"
          >
            <Calculator className="w-6 h-6" />
            <span className="text-lg">Mushroom Dosage Calculator</span>
          </button>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 mb-6 shadow-2xl border-2 border-white/20">
            <div className="bg-yellow-500/20 border-2 border-yellow-500/60 rounded-2xl p-4 mb-6 shadow-lg">
              <div className="flex gap-3">
                <AlertCircle className="w-6 h-6 text-yellow-200 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-50">
                  <p className="font-bold mb-1 text-base">Harm Reduction</p>
                  <p>Ensure you're in a safe setting with a trusted trip sitter. Know your source and dosage. Test your substances.</p>
                </div>
              </div>
            </div>

            <label className="block text-white font-bold mb-4 text-xl">
              Select Substance
            </label>
            <div className="space-y-3">
              {Object.entries(substances).filter(([key]) => key !== 'custom').map(([key, sub]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSubstance(key);
                    setStep('intention');
                  }}
                  className="w-full p-5 rounded-2xl text-left transition-all bg-gradient-to-r from-white/20 to-white/15 text-white hover:from-white/30 hover:to-white/25 hover:scale-[1.02] active:scale-[0.98] border-2 border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{sub.icon}</span>
                    <div className="flex-1">
                      <div className="font-bold text-lg mb-1">{sub.name}</div>
                      <div className="text-sm opacity-90 font-medium">
                        Onset: {sub.onset}min • Peak: {sub.peak}min • Duration: {sub.total}min
                      </div>
                    </div>
                  </div>
                </button>
              ))}

              <button
                onClick={() => setStep('custom')}
                className="w-full p-5 rounded-2xl text-left transition-all bg-white/10 text-white hover:bg-white/20 border-2 border-white/30 border-dashed hover:border-white/50 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <Plus className="w-8 h-8" />
                  <div className="flex-1">
                    <div className="font-bold text-lg mb-1">Create Custom Substance</div>
                    <div className="text-sm opacity-90">
                      Set your own timeline
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'custom') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto pt-8 pb-8">
          <button
            onClick={() => setStep('setup')}
            className="text-white/80 hover:text-white mb-6 flex items-center gap-2 transition-colors font-medium"
          >
            ← Back
          </button>

          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-white/10 rounded-full mb-4 backdrop-blur-sm">
              <Plus className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Custom Substance</h1>
            <p className="text-white/80 text-lg">Define your own timeline</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
            <div className="space-y-5">
              <div>
                <label className="block text-white font-semibold mb-2 text-sm">
                  Substance Name
                </label>
                <input
                  type="text"
                  value={customSubstance.name}
                  onChange={(e) => setCustomSubstance({...customSubstance, name: e.target.value})}
                  placeholder="e.g., 2C-B, 4-AcO-DMT, Ketamine"
                  className="w-full bg-white/20 text-white placeholder-white/50 rounded-xl p-4 border-2 border-white/20 focus:border-white/50 focus:outline-none transition-colors text-lg"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm">
                  Onset Time (minutes)
                </label>
                <input
                  type="number"
                  value={customSubstance.onset}
                  onChange={(e) => setCustomSubstance({...customSubstance, onset: parseInt(e.target.value) || 0})}
                  className="w-full bg-white/20 text-white rounded-xl p-4 border-2 border-white/20 focus:border-white/50 focus:outline-none transition-colors text-lg"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm">
                  Peak Time (minutes from start)
                </label>
                <input
                  type="number"
                  value={customSubstance.peak}
                  onChange={(e) => setCustomSubstance({...customSubstance, peak: parseInt(e.target.value) || 0})}
                  className="w-full bg-white/20 text-white rounded-xl p-4 border-2 border-white/20 focus:border-white/50 focus:outline-none transition-colors text-lg"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm">
                  Total Duration (minutes)
                </label>
                <input
                  type="number"
                  value={customSubstance.total}
                  onChange={(e) => setCustomSubstance({...customSubstance, total: parseInt(e.target.value) || 0})}
                  className="w-full bg-white/20 text-white rounded-xl p-4 border-2 border-white/20 focus:border-white/50 focus:outline-none transition-colors text-lg"
                  min="1"
                />
              </div>
            </div>

            <button
              onClick={() => {
                if (customSubstance.name.trim() && customSubstance.onset > 0 && customSubstance.peak > 0 && customSubstance.total > 0) {
                  setSubstance('custom');
                  setStep('intention');
                }
              }}
              disabled={!customSubstance.name.trim() || customSubstance.onset <= 0 || customSubstance.peak <= 0 || customSubstance.total <= 0}
              className="w-full bg-white text-purple-900 font-bold py-4 rounded-xl hover:bg-white/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6 shadow-lg hover:shadow-xl active:scale-[0.98] text-lg"
            >
              Continue to Intention
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'intention') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 overflow-y-auto">
        <div className="max-w-md mx-auto pt-8 pb-8">
          <button
            onClick={() => setStep('setup')}
            className="text-white/80 hover:text-white mb-6 flex items-center gap-2 transition-colors font-medium"
          >
            ← Back
          </button>

          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-white/10 rounded-full mb-4 backdrop-blur-sm">
              <Compass className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Set Your Intention</h1>
            <p className="text-white/80 text-lg">What do you hope to explore or discover?</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
            <div className="mb-4 flex items-center gap-3 bg-white/10 p-3 rounded-xl">
              <span className="text-3xl">{substances[substance].icon}</span>
              <p className="text-white font-semibold text-lg">{substances[substance].name}</p>
            </div>

            {substances[substance].warning && (
              <div className="bg-orange-500/20 border-2 border-orange-500/60 rounded-xl p-4 mb-4 shadow-lg">
                <div className="flex gap-3">
                  <AlertCircle className="w-6 h-6 text-orange-200 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-orange-50">
                    <p className="font-bold mb-1 text-base">Important Dosage Warning</p>
                    <p>{substances[substance].warning}</p>
                  </div>
                </div>
              </div>
            )}

            <textarea
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              placeholder="E.g., 'To heal past trauma,' 'To explore creativity,' 'To connect with nature,' 'To find inner peace,' 'To understand myself better'..."
              className="w-full h-48 bg-white/20 text-white placeholder-white/50 rounded-2xl p-4 border-2 border-white/20 focus:border-white/50 focus:outline-none resize-none transition-colors text-base leading-relaxed"
            />

            <div className="mt-6">
              <button
                onClick={handleStart}
                disabled={!intention.trim()}
                className="w-full bg-gradient-to-r from-white to-white/90 text-purple-900 font-bold py-5 rounded-xl hover:from-white/90 hover:to-white/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-[0.98] text-lg"
              >
                <Play className="w-6 h-6" />
                Begin Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${phase?.gradient} transition-all duration-[4000ms] p-4 overflow-y-auto`}>
      <div className="max-w-md mx-auto pt-6 pb-8">
        <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 mb-4 shadow-2xl border-2 border-white/30">
          <div className="text-center mb-6">
            <div className="text-8xl font-bold text-white mb-4 font-mono tracking-tight drop-shadow-lg">
              {formatTime(elapsedSeconds)}
            </div>
            <div className="inline-flex items-center gap-3 bg-white/25 rounded-full px-5 py-3 mb-3 shadow-lg border border-white/30">
              <span className="text-3xl">{phase?.emoji}</span>
              <div className="text-2xl font-bold text-white">
                {phase?.phase}
              </div>
            </div>
            <div className="text-white text-lg font-medium">
              {phase?.description}
            </div>
          </div>

          <div className="bg-white/20 rounded-full h-5 mb-6 overflow-hidden shadow-inner border border-white/30">
            <div
              className="bg-gradient-to-r from-white to-white/90 h-full transition-all duration-1000 rounded-full shadow-lg"
              style={{ width: `${phase?.progress || 0}%` }}
            />
          </div>

          <div className="bg-gradient-to-br from-white/25 to-white/15 rounded-2xl p-5 mb-4 border-2 border-white/40 shadow-lg">
            <div className="flex items-start gap-2 mb-3">
              <Heart className="w-5 h-5 text-white mt-1 flex-shrink-0" />
              <div className="text-white/80 text-sm font-bold uppercase tracking-wide">Your Intention</div>
            </div>
            <div className="text-white text-base leading-relaxed font-medium">{intention}</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-2xl p-5 border-2 border-white/40 shadow-lg">
            <div className="flex items-start gap-2 mb-3">
              <Wind className="w-5 h-5 text-white mt-1 flex-shrink-0" />
              <div className="text-white/80 text-sm font-bold uppercase tracking-wide">Guidance</div>
            </div>
            <ul className="space-y-2">
              {phase?.advice.map((tip, idx) => (
                <li key={idx} className="text-white text-base flex items-start gap-2">
                  <span className="text-white/60 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 mb-4 shadow-2xl border-2 border-white/30">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-3 h-3 rounded-full bg-white shadow-lg transition-transform duration-1000"
              style={{ transform: `scale(${getBreathingScale()})` }}
            />
            <h3 className="text-white font-bold text-lg">Breathing Guide</h3>
          </div>
          <div className="text-white/80 text-sm mb-4">
            {breathingRate <= 4 ? 'Breathe in...' : 'Breathe out...'}
          </div>
          <div className="bg-white/10 rounded-2xl p-4 mb-4">
            <div
              className="w-full h-24 bg-gradient-to-r from-white/40 to-white/20 rounded-xl transition-all duration-1000 shadow-inner flex items-center justify-center"
              style={{ transform: `scaleX(${getBreathingScale()})` }}
            >
              <div className="text-white/60 text-sm font-medium">Follow the rhythm</div>
            </div>
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 mb-4 shadow-2xl border-2 border-white/30">
          <div className="flex items-center gap-3 mb-4">
            <Music className="w-6 h-6 text-white" />
            <h3 className="text-white font-bold text-xl">Intensity Timeline</h3>
          </div>
          <div className="bg-white/15 rounded-2xl p-4 border border-white/20">
            {renderGraph()}
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border-2 border-white/30 mb-4">
          <h3 className="text-white font-bold mb-4 text-xl">Phase Timeline</h3>
          <div className="space-y-2">
            {[
              { label: 'Onset Begins', time: 0 },
              { label: 'Coming Up', time: substances[substance].onset },
              { label: 'Peak Begins', time: substances[substance].peak },
              { label: 'Peak Ends', time: substances[substance].peak + (substances[substance].total < 60 ? Math.min(substances[substance].total - substances[substance].peak, 5) : 60) },
              { label: 'Journey Complete', time: substances[substance].total }
            ].map((item, idx) => {
              const mins = elapsedSeconds / 60;
              const isPast = mins >= item.time;
              const peakDuration = substances[substance].total < 60 ? Math.min(substances[substance].total - substances[substance].peak, 5) : 60;
              const isCurrent = idx > 0 && mins >= item.time && mins < ([
                substances[substance].onset,
                substances[substance].peak,
                substances[substance].peak + peakDuration,
                substances[substance].total,
                Infinity
              ][idx]);

              return (
                <div key={idx} className={`flex justify-between items-center p-4 rounded-xl transition-all ${
                  isCurrent ? 'bg-white/40 scale-105 shadow-lg border-2 border-white/50' : isPast ? 'bg-white/15 border border-white/30' : 'bg-white/5 border border-white/20'
                }`}>
                  <span className={`font-semibold ${isPast ? 'text-white' : 'text-white/60'}`}>
                    {item.label}
                  </span>
                  <span className={`font-bold text-lg ${isPast ? 'text-white' : 'text-white/60'}`}>
                    {item.time}min
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleReset}
          className="w-full bg-white/25 hover:bg-white/35 text-white font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-3 border-2 border-white/40 hover:border-white/60 active:scale-[0.98] shadow-lg text-lg"
        >
          <RotateCcw className="w-6 h-6" />
          End Journey & Reset
        </button>
      </div>
    </div>
  );
}
