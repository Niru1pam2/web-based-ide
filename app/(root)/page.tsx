"use client";

import { useState, useEffect } from "react";
import { Code2, Sparkles, Zap, Brain, Terminal, Rocket } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Completion",
      description: "Intelligent code suggestions as you type",
    },
    {
      icon: Sparkles,
      title: "Smart Refactoring",
      description: "Automatically improve code quality",
    },
    {
      icon: Zap,
      title: "Instant Analysis",
      description: "Real-time error detection and fixes",
    },
  ];

  return (
    <div className="relative -mx-4 md:-mx-6 lg:-mx-8">
      {/* Full-width background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 -z-10"></div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="text-white px-4 md:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div
          className={`flex flex-col justify-center items-center my-16 space-y-8 max-w-5xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Icon Animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <Code2 className="w-24 h-24 text-white" strokeWidth={1.5} />
            </div>
          </div>

          {/* Main Heading */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-purple-400 text-sm font-semibold tracking-wider uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Next-Gen Development</span>
              <Sparkles className="w-4 h-4" />
            </div>
            <h1 className="font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent p-4">
              Code with Intelligence
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto px-4">
              Transform your development workflow with AI-powered coding
              assistance that understands your intent
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Link href={"/dashboard"}>Start Coding </Link>
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl font-semibold text-lg hover:bg-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              View Docs
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div
          className={`grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-400">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Code Preview Section */}
        <div
          className={`mt-24 max-w-4xl w-full mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-6 py-4 bg-slate-800/50 border-b border-slate-700">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex items-center gap-2 ml-4 text-slate-400">
                <Terminal className="w-4 h-4" />
                <span className="text-sm">main.tsx</span>
              </div>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="space-y-2">
                <div>
                  <span className="text-purple-400">function</span>{" "}
                  <span className="text-blue-400">generateCode</span>() {"{"}
                </div>
                <div className="pl-4"></div>
                <div className="pl-4 flex items-center gap-2">
                  <span className="text-slate-300">return</span>{" "}
                  <span className="text-green-400">
                    &quot;Intelligent code&quot;
                  </span>
                  ;
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                </div>
                <div>{"}"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
