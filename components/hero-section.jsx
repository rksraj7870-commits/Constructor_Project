"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Play } from "lucide-react"
import { useState } from "react"

export default function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-construction-site.png"
          alt="Modern construction site showcasing BuildCraft's expertise"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-overlay"></div>
      </div>

      {/* Animated Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent font-semibold rounded-full text-sm uppercase tracking-wide backdrop-blur-sm">
              25+ Years of Excellence
            </span>
          </div>

          <h1 className="font-sans font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            Building Excellence.
            <br />
            <span className="text-transparent bg-gradient-to-r from-accent to-purple-400 bg-clip-text">
              Shaping Skylines.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Precision in every detail. Commitment in every build. From groundbreaking to final finish, our work stands
            the test of time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg bg-transparent backdrop-blur-sm hover:scale-105 transition-all duration-300"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Our Story
            </Button>
          </div>

          {/* Enhanced Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-2 text-white bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all duration-300">
              <CheckCircle className="h-8 w-8 text-accent mb-2" />
              <span className="font-semibold text-lg">Licensed & Insured</span>
              <span className="text-sm text-gray-300">Fully certified professionals</span>
            </div>
            <div className="flex flex-col items-center space-y-2 text-white bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all duration-300">
              <CheckCircle className="h-8 w-8 text-accent mb-2" />
              <span className="font-semibold text-lg">25+ Years Experience</span>
              <span className="text-sm text-gray-300">Industry-leading expertise</span>
            </div>
            <div className="flex flex-col items-center space-y-2 text-white bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all duration-300">
              <CheckCircle className="h-8 w-8 text-accent mb-2" />
              <span className="font-semibold text-lg">500+ Projects</span>
              <span className="text-sm text-gray-300">Successfully completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}
