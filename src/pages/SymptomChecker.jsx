import React, { useState } from 'react';
import { symptomsData } from '../data/remedies';
import { ArrowLeft, CheckCircle, Activity, Leaf } from 'lucide-react';

const SymptomChecker = ({ userDosha, onBack }) => {
  const [selectedSymptom, setSelectedSymptom] = useState(null);
  const [step, setStep] = useState(0); // 0: Select, 1: Questions, 2: Remedy

  const handleSymptomSelect = (symptom) => {
    setSelectedSymptom(symptom);
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-white p-6 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-xl flex items-center justify-between mb-12">
        <button onClick={onBack} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all border border-white/5">
          <ArrowLeft size={20} className="text-slate-400" />
        </button>
        <div className="text-right">
          <h2 className="font-cinzel tracking-[0.3em] text-sm text-slate-200 uppercase">Symptom Engine</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">AI Diagnostic Mode</p>
        </div>
      </header>

      <div className="w-full max-w-xl">
        {/* STEP 0: SELECTION */}
        {step === 0 && (
          <div className="space-y-6 animate-pop">
            <div className="text-center mb-10">
              <Activity className="mx-auto text-blue-500/50 mb-4" size={32} />
              <h3 className="font-cinzel text-xl text-slate-200">What are you feeling?</h3>
              <p className="font-crimson italic text-slate-500 text-sm mt-2">Select a primary symptom for analysis</p>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {Object.keys(symptomsData).map((symptom) => (
                <button 
                  key={symptom}
                  onClick={() => handleSymptomSelect(symptom)}
                  className="group w-full p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-white/20 hover:bg-white/[0.07] transition-all flex justify-between items-center"
                >
                  <span className="font-cinzel tracking-widest text-sm text-slate-300">{symptom}</span>
                  <span className="text-slate-600 group-hover:text-slate-200 transition-colors">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: QUESTIONS */}
        {step === 1 && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl animate-pop">
             <div className="flex items-center gap-3 mb-6">
               <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_blue]" />
               <p className="text-slate-400 font-cinzel text-[10px] uppercase tracking-widest">Detailing Symptom</p>
             </div>
             <h3 className="text-2xl font-crimson italic text-slate-200 mb-8 leading-relaxed">
               "Describe the specific nature of your {selectedSymptom.toLowerCase()}..."
             </h3>
             <div className="space-y-3">
               {symptomsData[selectedSymptom].questions.map((q, i) => (
                 <button 
                   key={i} 
                   onClick={() => setStep(2)}
                   className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/30 text-left text-sm text-slate-400 hover:text-white transition-all"
                 >
                   {q}
                 </button>
               ))}
             </div>
          </div>
        )}

        {/* STEP 2: REMEDY */}
        {step === 2 && (
          <div className="text-center animate-pop">
            <div className="mb-8">
              <CheckCircle size={60} className="mx-auto text-green-500/80 mb-6 drop-shadow-[0_0_15px_rgba(34,197,94,0.4)]" />
              <h3 className="font-cinzel text-2xl tracking-widest text-white">REMEDY PRESCRIBED</h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] mt-2">Based on your {userDosha} profile</p>
            </div>
            
            <div className="p-10 bg-green-500/5 border border-green-500/20 rounded-[2.5rem] relative overflow-hidden group">
              <Leaf className="absolute -right-4 -bottom-4 text-green-500/10 rotate-12 group-hover:scale-110 transition-transform duration-700" size={120} />
              <p className="font-crimson text-xl italic text-green-100/90 leading-loose relative z-10">
                "{symptomsData[selectedSymptom].remedies[userDosha]}"
              </p>
            </div>

            <button 
              onClick={() => setStep(0)} 
              className="mt-12 font-cinzel text-[10px] tracking-[0.4em] text-slate-500 hover:text-white border-b border-transparent hover:border-white/20 pb-1 transition-all uppercase"
            >
              Analyze another symptom
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomChecker;