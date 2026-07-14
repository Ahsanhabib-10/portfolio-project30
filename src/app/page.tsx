"use client";

import React, { useState } from 'react';

// Interfaces for typed scientific state data
interface LabMetric {
  id: string;
  name: string;
  focus: string;
  purity: string;
  efficiency: string;
  status: string;
}

interface TimelineCheckpoint {
  phase: string;
  title: string;
  milestone: string;
  nodeId: string;
}

export default function NanoCorePremium() {
  const [activeLab, setActiveLab] = useState<string>('LAB_01');
  const [activeSegment, setActiveSegment] = useState<string>('delivery');

  const labMetrics: Record<string, LabMetric> = {
    LAB_01: {
      id: "LAB_01",
      name: "Molecular Assembler Suite",
      focus: "Atomic lattice structuring and synthetic organic framework synthesis.",
      purity: "99.9997% Pure",
      efficiency: "1.4ms Latency",
      status: "STABLE_EXECUTION"
    },
    LAB_02: {
      id: "LAB_02",
      name: "Biocompatible Propulsion Node",
      focus: "Enzyme-powered flagellar motor mechanics at microvascular level.",
      purity: "Class 10 ISO",
      efficiency: "94.2% Kinetic Yield",
      status: "OPTIMIZING"
    },
    LAB_03: {
      id: "LAB_03",
      name: "Autonomous Swarm Intelligence",
      focus: "Neural trajectory computations under fluid vascular friction states.",
      purity: "128 PFLOPS Compute",
      efficiency: "0.02% Deviation",
      status: "NEURAL_SYNC_ONLINE"
    }
  };

  const deliverySegments = {
    delivery: {
      title: "Vascular Drone Targeting",
      efficiency: "99.84% Targeted Bio-Accuracy",
      scope: "Sub-cellular delivery targeting specific oncological mutations.",
      dataNode: "MATRIX_V_4.2",
      action: "System automatically routes through arterial networks avoiding white cell defense blocks."
    },
    molecular_repair: {
      title: "Myelin Sheath Reconstruction",
      efficiency: "91.20% Path Regeneration",
      scope: "Physical repair of structural neural damage inside brain tissue.",
      dataNode: "AXON_REPAIR_G7",
      action: "Swarms bind polymer strands directly across damaged myelin pathways using magnetic guidance."
    }
  };

  const timelineCheckpoints: TimelineCheckpoint[] = [
    { phase: "PHASE_01", title: "Atomic Synthesis", milestone: "Kinetic microvascular propulsion verified in-vitro.", nodeId: "NANO_SYN_21" },
    { phase: "PHASE_02", title: "Targeted In-Vivo Delivery", milestone: "Autonomous payload extraction with zero secondary cell toxicity.", nodeId: "FDA_NODE_04" },
    { phase: "PHASE_03", title: "Clinical Autonomy", milestone: "Self-healing biological meshes deployed inside deep vascular pathways.", nodeId: "WHO_NANO_26" }
  ];

  return (
    <div className="min-h-screen bg-[#0B0A14] text-[#ECF2F7] font-sans antialiased selection:bg-[#00F2FE]/20 selection:text-[#00F2FE] overflow-x-hidden">
      
      {/* GLOWING HIGH-END VECTOR DECORATIVE ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        {/* Soft, deep ambient neon gradients */}
        <div className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full filter blur-[150px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#00F2FE]/5 rounded-full filter blur-[150px]"></div>
        <div className="absolute top-[50%] left-[40%] w-[400px] h-[400px] bg-emerald-500/[0.03] rounded-full filter blur-[120px]"></div>
      </div>

      {/* LUXURY TRANSPARENT NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.03] bg-[#0B0A14]/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-5 h-5 border border-[#00F2FE]/40 rounded-sm flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-ping"></span>
              <span className="absolute w-2 h-2 bg-[#00F2FE] rounded-full scale-50"></span>
            </div>
            <span className="font-mono text-xs tracking-[0.35em] font-extrabold text-white uppercase">
              NANO<span className="text-[#00F2FE]">CORE</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-[10px] tracking-[0.25em] uppercase font-bold text-slate-400">
            <a href="#labs" className="hover:text-white transition-colors">Labs</a>
            <a href="#tech" className="hover:text-white transition-colors">Technology</a>
            <a href="#applications" className="hover:text-white transition-colors">Applications</a>
            <a href="#timeline" className="hover:text-white transition-colors">Timeline</a>
            <a href="#dashboard" className="hover:text-white transition-colors">Telemetry</a>
          </div>

          <div>
            <a 
              href="#intake" 
              className="px-6 py-3 text-[9px] tracking-[0.2em] uppercase font-bold bg-gradient-to-r from-blue-600 to-[#00F2FE] text-white hover:brightness-110 transition-all duration-300 rounded-full shadow-lg shadow-blue-500/10"
            >
              Secure Link
            </a>
          </div>
        </div>
      </nav>

      {/* ULTRA-PREMIUM HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=2000&q=90" 
            alt="Advanced laboratory testing arrays scanning molecular systems with glowing blue neon laser reflections" 
            className="absolute inset-0 w-full h-full object-cover opacity-15 filter grayscale contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A14] via-[#0B0A14]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A14] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-12">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-8 text-left space-y-8">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 border border-[#00F2FE]/20 bg-[#00F2FE]/5 rounded-full">
                <span className="w-1.5 h-1.5 bg-[#00F2FE] rounded-full animate-pulse"></span>
                <span className="text-[8px] tracking-[0.3em] uppercase font-mono font-bold text-[#00F2FE]">
                  SYSTEM_SECURED // EXPERIMENTAL STAGES COMPLETED
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold text-white tracking-tight leading-[0.95]">
                Reprogramming<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-[#00F2FE] to-[#10B981]">
                  Biology From Within
                </span>
              </h1>

              <p className="max-w-xl text-base text-slate-300 font-light leading-relaxed tracking-wide">
                NanoCore develops programmable molecular nanorobots that navigate arterial systems directly. Guided by advanced deep AI nodes to locate and fix genetic structures in real-time.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a 
                  href="#labs" 
                  className="px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-bold bg-[#00F2FE] text-[#0B0A14] hover:bg-white hover:scale-[1.02] transition-all duration-300 rounded-full text-center shadow-lg shadow-[#00F2FE]/10"
                >
                  Enter Labs Hub
                </a>
                <a 
                  href="#publications" 
                  className="px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-bold border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all duration-300 rounded-full text-center"
                >
                  Verify Publications
                </a>
              </div>
            </div>

            {/* Micro-scale Holographic Diagnostics Console */}
            <div className="lg:col-span-4 relative">
              <div className="border border-white/[0.05] bg-[#110F24]/90 p-6 rounded-2xl shadow-2xl relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-600 via-[#00F2FE] to-[#10B981]"></div>
                
                <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#00F2FE] font-mono">NANOSWARM TELEMETRY</span>
                  <span className="px-2.5 py-0.5 text-[8px] font-bold bg-[#10B981]/15 text-[#10B981] rounded-sm font-mono">LINK_SYNCED</span>
                </div>

                <div className="space-y-4 font-mono text-[10px]">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-400">HEPATIC VESSEL VELOCITY</span>
                    <span className="text-white">14.2 mm/s</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-400">ACTIVE CELL LOAD</span>
                    <span className="text-[#10B981]">4,200 UNITS (ONLINE)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">AI SYNAPSE DRIFT</span>
                    <span className="text-[#00F2FE]">&lt;0.0001% (PERFECT)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE MULTI-TAB RESEARCH LABS */}
      <section id="labs" className="py-32 relative bg-[#110F24]/60 border-y border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#00F2FE] font-bold block mb-4 font-mono">01 // RESEARCH CENTERS</span>
          <h2 className="font-serif font-extrabold text-4xl md:text-5xl text-white tracking-tight max-w-2xl mb-16">
            Autonomous scientific suites specialized by scale.
          </h2>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Custom Glowing Tabs */}
            <div className="lg:col-span-4 space-y-4">
              {Object.keys(labMetrics).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveLab(key)}
                  className={`w-full p-6 text-left border rounded-2xl transition-all duration-300 flex items-center justify-between relative overflow-hidden ${
                    activeLab === key 
                      ? "border-[#00F2FE]/50 bg-[#0B0A14] shadow-xl shadow-blue-500/[0.02]" 
                      : "border-white/[0.03] bg-[#0B0A14]/20 hover:border-white/10"
                  }`}
                >
                  {activeLab === key && (
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-blue-600 to-[#00F2FE]"></div>
                  )}
                  <div>
                    <span className="block text-[8px] font-mono font-bold text-slate-500 mb-1">{labMetrics[key].id}</span>
                    <h4 className="font-bold text-white text-xs tracking-wider uppercase">{labMetrics[key].name}</h4>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${activeLab === key ? "bg-[#00F2FE]" : "bg-white/10"}`}></span>
                </button>
              ))}
            </div>

            {/* Glowing Panel Visualizer */}
            <div className="lg:col-span-8">
              <div className="border border-white/[0.05] bg-[#0B0A14] p-8 lg:p-10 rounded-3xl relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00F2FE]/50 to-transparent"></div>
                
                <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/[0.05]">
                  <span className="text-[9px] uppercase tracking-widest text-[#00F2FE] font-mono font-bold">LAB TELEMETRY SPECS</span>
                  <div className="flex gap-6 text-right font-mono">
                    <div>
                      <span className="block text-[8px] text-slate-500 uppercase">SYNAPSE PURITY</span>
                      <span className="text-xs font-bold text-white">{labMetrics[activeLab].purity}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-500 uppercase">SYSTEM DRIFT</span>
                      <span className="text-xs font-bold text-[#10B981]">{labMetrics[activeLab].efficiency}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="font-serif text-3xl text-white leading-tight font-extrabold">
                    {labMetrics[activeLab].name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    {labMetrics[activeLab].focus}
                  </p>
                  
                  <div className="pt-6 border-t border-white/[0.05] flex items-center justify-between font-mono">
                    <div>
                      <span className="text-[8px] text-slate-500 uppercase block">NODE INSTANCE SECURITY</span>
                      <span className="text-xs text-[#00F2FE] font-bold">{labMetrics[activeLab].status}</span>
                    </div>
                    <span className="px-3.5 py-1 text-[8px] font-bold bg-[#10B981]/15 text-[#10B981] rounded-full uppercase tracking-wider">
                      LAB_STABLE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH VISUALIZATION GRID */}
      <section id="tech" className="py-32 bg-[#0B0A14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/[0.05] bg-[#110F24]/80 p-2">
              <img 
                src="https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=1500&q=80" 
                alt="Detailed clinical lab environment focused on sterile chemical engineering systems" 
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A14]/80 via-transparent to-transparent"></div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#10B981] font-bold block font-mono">02 // ACTIVE DESIGN SCHEMES</span>
              <h2 className="font-serif font-extrabold text-4xl lg:text-5xl text-white tracking-tight">
                Self-directed molecular propulsion engines.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                Utilizing biocatalytic motors, our nano-engines process raw biological glucose to generate thrust. Swarms navigate through shear-force heavy blood paths automatically using deep algorithmic vector calculations.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/[0.05] text-left font-mono">
                <div>
                  <h4 className="font-bold text-white text-xs uppercase mb-1">Intracellular Seeding</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">Direct target docking models built on biochemical receptor parameters.</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#00F2FE] text-xs uppercase mb-1">Shear Drift Calculations</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">Adaptive path shifts updating in 2.4 millisecond latency matrices.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CLINICAL LAB APPLICATIONS */}
      <section id="applications" className="py-32 relative bg-[#110F24]/60 border-t border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-8">
              <span className="text-[10px] tracking-[0.3em] uppercase text-blue-500 font-bold block font-mono">03 // MEDICAL INTEGRATION</span>
              <h2 className="font-serif font-extrabold text-4xl lg:text-5xl text-white tracking-tight">
                Pinpoint vascular clinical accuracy.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                Transitioning surgical operations into micro-scale, non-invasive molecular interventions. Synthetic elements work seamlessly with neural tissues to clear arteries or reconstruct damaged myelin structures directly.
              </p>

              <div className="grid grid-cols-3 gap-6 border-t border-white/[0.05] pt-8 font-mono">
                <div>
                  <div className="font-serif font-extrabold text-3xl text-white mb-1">99.8%</div>
                  <div className="text-[8px] tracking-widest uppercase font-bold text-slate-500">Path Accuracy</div>
                </div>
                <div>
                  <div className="font-serif font-extrabold text-3xl text-[#00F2FE] mb-1">0%</div>
                  <div className="text-[8px] tracking-widest uppercase font-bold text-slate-500">Cytotoxicity</div>
                </div>
                <div>
                  <div className="font-serif font-extrabold text-3xl text-[#10B981] mb-1">&lt;24h</div>
                  <div className="text-[8px] tracking-widest uppercase font-bold text-slate-500">Excretion System</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/[0.05] bg-[#0B0A14] p-2">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1500&q=80" 
                alt="Detailed biochemical analysis interface on high-tech clinical diagnostic monitors" 
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-95 rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A14]/80 via-transparent to-transparent"></div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE TIMELINE STAGES */}
      <section id="timeline" className="py-32 bg-[#0B0A14] border-t border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[10px] tracking-[0.3em] uppercase text-blue-500 font-bold block mb-4 font-mono">04 // VALIDATION STEPS</span>
            <h2 className="font-serif font-extrabold text-4xl md:text-5xl text-white tracking-tight">
              Clinical evolutionary sequence.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {timelineCheckpoints.map((step, idx) => (
              <div key={idx} className="border border-white/[0.04] bg-[#110F24]/80 p-8 rounded-2xl relative hover:border-[#00F2FE]/40 transition-all duration-300 group">
                <span className="font-mono text-[9px] font-bold text-[#00F2FE] tracking-widest uppercase block mb-3">{step.phase}</span>
                <h3 className="font-bold text-white text-base uppercase mb-2">{step.title}</h3>
                <p className="text-[12px] text-slate-400 leading-relaxed font-light mb-6">{step.milestone}</p>
                <span className="font-mono text-[8px] text-slate-500 block uppercase border-t border-white/[0.05] pt-4">VERIFICATION: {step.nodeId}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL NARRATIVES AND CASE STUDIES */}
      <section id="dashboard" className="py-32 bg-[#110F24]/60 border-t border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#10B981] font-bold block font-mono">05 // SCIENTIFIC RECONSTRUCTION</span>
              <h2 className="font-serif font-extrabold text-4xl text-white tracking-tight font-serif">
                Validated therapeutic operations.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Verify documented testing logs across key clinical areas including molecular oncology and nerve sheath repair.
              </p>

              <div className="flex flex-col gap-3 pt-4">
                {Object.keys(deliverySegments).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveSegment(key)}
                    className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between ${
                      activeSegment === key 
                        ? "border-[#00F2FE]/40 bg-[#0B0A14] shadow-xl" 
                        : "border-white/[0.03] bg-[#0B0A14]/20 hover:border-white/10"
                    }`}
                  >
                    <span className="font-bold text-white text-xs uppercase tracking-wider">{deliverySegments[key as keyof typeof deliverySegments].title}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${activeSegment === key ? "bg-[#00F2FE]" : "bg-white/10"}`}></span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-white/[0.05] bg-[#0B0A14] p-8 lg:p-10 rounded-3xl shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-600 via-[#00F2FE] to-[#10B981]"></div>
                
                <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/[0.05]">
                  <span className="text-[9px] uppercase tracking-widest text-[#00F2FE] font-mono font-bold">SWARM TARGET CONFIG</span>
                  <span className="px-3 py-1 text-[8px] font-mono font-bold bg-[#10B981]/15 text-[#10B981] rounded-sm">{deliverySegments[activeSegment as keyof typeof deliverySegments].dataNode}</span>
                </div>

                <div className="space-y-6 font-mono text-[11px]">
                  <div className="flex justify-between border-b border-white/[0.05] pb-3">
                    <span className="text-slate-400">TREATMENT EFFICIENCY</span>
                    <span className="text-[#00F2FE] font-bold">{deliverySegments[activeSegment as keyof typeof deliverySegments].efficiency}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.05] pb-3">
                    <span className="text-slate-400">TARGET MOLECULAR SCOPE</span>
                    <span className="text-white">{deliverySegments[activeSegment as keyof typeof deliverySegments].scope}</span>
                  </div>

                  <p className="text-sm font-sans text-slate-300 leading-relaxed font-light pt-4">
                    {deliverySegments[activeSegment as keyof typeof deliverySegments].action}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* RESEARCH PAPERS DIRECTORY */}
      <section id="publications" className="py-32 bg-[#0B0A14] border-t border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#00F2FE] font-bold block mb-4 font-mono">06 // SCIENTIFIC LITERATURE</span>
              <h2 className="font-serif font-extrabold text-4xl text-white tracking-tight">Active Peer Publications</h2>
            </div>
            <a href="#" className="text-xs font-bold text-[#00F2FE] hover:text-white transition-colors uppercase tracking-widest font-mono">
              Research Archive &rarr;
            </a>
          </div>

          <div className="divide-y divide-white/[0.05] border-t border-b border-white/[0.05]">
            {[
              { id: "PUB-2026-08", title: "Intravascular Propulsion Systems Under Viscous Blood Shear", journal: "Nature Nanotechnology" },
              { id: "PUB-2025-11", title: "Myelin Sheath Repair via High-Fidelity Synthetic Scaffolding Networks", journal: "Science Translational" },
              { id: "PUB-2025-02", title: "Dynamic Path Optimization of Swarm Assets inside Cerebral Arteries", journal: "Journal of Micro-Bio Robotics" }
            ].map((pub, index) => (
              <div key={index} className="py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-white/[0.01] px-4 transition-colors">
                <div className="space-y-1 text-left">
                  <span className="font-mono text-[9px] text-slate-500">{pub.id}</span>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wider">{pub.title}</h4>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-xs text-slate-400 italic font-mono">{pub.journal}</span>
                  <span className="text-xs font-bold text-[#00F2FE] cursor-pointer font-mono hover:text-white transition-colors">DOWNLOAD_PDF &darr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL INTAKE GATEWAY */}
      <section id="intake" className="py-32 bg-[#0B0A14] border-t border-white/[0.03] relative">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#00F2FE] font-bold block mb-4 font-mono">07 // SECURE COMMUNICATION</span>
          <h2 className="font-serif font-extrabold text-4xl text-white tracking-tight mb-6">Connect Laboratory Node</h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-12 font-light leading-relaxed">
            Apply to integrate localized diagnostics sensory hardware networks or coordinate collaborative testing sweeps.
          </p>

          <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-2 font-mono">REGULATING AGENCY</label>
                <input type="text" className="w-full bg-[#110F24]/60 border border-white/10 px-5 py-4 text-xs text-white focus:outline-none focus:border-[#00F2FE] transition-colors rounded-xl shadow-inner" placeholder="e.g. Max Planck Laboratory Node" />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-2 font-mono">ISO PURITY RATING</label>
                <input type="text" className="w-full bg-[#110F24]/60 border border-white/10 px-5 py-4 text-xs text-white focus:outline-none focus:border-[#00F2FE] transition-colors rounded-xl shadow-inner" placeholder="e.g. ISO-Class-5 Node" />
              </div>
            </div>
            <div>
              <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-2 font-mono">ENCRYPTED INSTANCE E-MAIL</label>
              <input type="email" className="w-full bg-[#110F24]/60 border border-white/10 px-5 py-4 text-xs text-white focus:outline-none focus:border-[#00F2FE] transition-colors rounded-xl shadow-inner" placeholder="agency-ops@university.edu" />
            </div>
            <div>
              <label className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-2 font-mono">PROPOSED NANOMODULE TARGET ARRAYS</label>
              <textarea rows={4} className="w-full bg-[#110F24]/60 border border-white/10 px-5 py-4 text-xs text-white focus:outline-none focus:border-[#00F2FE] transition-colors resize-none rounded-xl shadow-inner" placeholder="Describe the therapeutic scope, biological conditions, and target pathways..."></textarea>
            </div>
            <button type="submit" className="w-full py-4.5 bg-gradient-to-r from-blue-600 to-[#00F2FE] text-white text-[10px] font-bold tracking-widest uppercase hover:brightness-110 transition-all duration-300 rounded-full font-mono shadow-lg shadow-blue-500/20">
              TRANSMIT COLLABORATIVE APPLICATION SEQUENCE
            </button>
          </form>
        </div>
      </section>

      {/* LUXURY EDITORIAL FOOTER */}
      <footer className="bg-[#030308] text-slate-500 text-[11px] py-20 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#00F2FE] rounded-sm"></div>
              <span className="font-mono text-xs tracking-widest uppercase font-extrabold text-white">
                NANO<span className="text-[#00F2FE]">CORE</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed font-light">
              Synthesizing autonomous micro-robotic structures to optimize cellular recovery profiles globally.
            </p>
          </div>
          <div>
            <h5 className="text-[9px] tracking-widest uppercase text-white font-bold mb-4 font-mono">Specialized Assets</h5>
            <ul className="space-y-2 text-[10px]">
              <li><a href="#" className="hover:text-white transition-colors">Propulsion Algorithms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">On-Board AI Syncing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Polyester Structural Webs</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[9px] tracking-widest uppercase text-white font-bold mb-4 font-mono">Scientific Standards</h5>
            <ul className="space-y-2 text-[10px]">
              <li><a href="#" className="hover:text-white transition-colors">ISO Class 10 Compliant</a></li>
              <li><a href="#" className="hover:text-white transition-colors">W.H.O Synthetic Rules</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clinical Mesh Protocols</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[9px] tracking-widest uppercase text-white font-bold mb-4 font-mono">Regulatory Access</h5>
            <ul className="space-y-2 text-[10px]">
              <li><a href="#" className="hover:text-white transition-colors">Nature Nanotech Archive</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FDA Phase-I Logs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">System Nodal Status</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-wider text-slate-500">
          <p>© 2026 NanoCore Research Laboratory. All biological structures simulated mathematically under secure nodes.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">System Data Regulations</a>
            <a href="#" className="hover:text-white transition-colors">Cellular Security Policy</a>
          </div>
        </div>
      </footer>

    </div>
  );
}