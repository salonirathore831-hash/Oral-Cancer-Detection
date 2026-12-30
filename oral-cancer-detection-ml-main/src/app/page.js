
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

// Reusable Logo Component
function Logo({ size = 48 }) {
  return (
    <div
      className="flex items-center justify-center rounded-xl shadow-md"
      style={{
        width: size,
        height: size,
        backgroundColor: '#0F9D9A',
      }}
    >
      <svg
        width={size * 0.82}
        height={size * 0.82}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Scanning Corners */}
        <path
          d="M12 32V17C12 14 14 12 17 12H32
             M68 12H83C86 12 88 14 88 17V32
             M88 68V83C88 86 86 88 83 88H68
             M32 88H17C14 88 12 86 12 83V68"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Mouth */}
        <path
          d="M22 46 Q50 20 78 46 Q72 75 50 80 Q28 75 22 46Z"
          fill="white"
        />

        {/* Mouth Interior */}
        <path
          d="M23 48 Q50 60 77 48 Q70 74 50 77 Q30 74 23 48Z"
          fill="#082B5C"
        />

        {/* Tongue */}
        <path
          d="M39 62 Q50 56 61 62 Q60 74 50 76 Q40 74 39 62Z"
          fill="#69BDEB"
        />

        {/* Medical Cross */}
        <circle cx="76" cy="76" r="14" fill="#082B5C" />
        <path
          d="M76 68V84 M68 76H84"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  const router = useRouter();

  const handleDiagnosis = () => {
    router.push('/diagnosis');
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#082B5C] overflow-hidden">

      {/* NAVBAR */}
      <nav className="bg-[#082B5C] text-white px-6 md:px-12 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">

        <div className="flex items-center gap-3">
          <Logo size={48} />

          <div>
            <h1 className="font-bold text-lg md:text-xl tracking-tight">
              Oral Cancer Detection
            </h1>
            <p className="text-xs text-[#D9EFFA] tracking-wide">
              Early Screening & Awareness
            </p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 items-center text-sm font-medium">
          <a href="#home" className="hover:text-[#69BDEB] transition">
            Home
          </a>

          <a href="#features" className="hover:text-[#69BDEB] transition">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-[#69BDEB] transition">
            How It Works
          </a>

          <a href="#about" className="hover:text-[#69BDEB] transition">
            About
          </a>

          <button
            onClick={handleDiagnosis}
            className="bg-[#145DA0] hover:bg-[#159EAD] px-5 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#159EAD]/30"
          >
            Get Started →
          </button>
        </div>

        <button
          onClick={handleDiagnosis}
          className="md:hidden bg-[#145DA0] hover:bg-[#159EAD] px-4 py-2 rounded-lg text-sm font-semibold"
        >
          Start
        </button>
      </nav>


      {/* HERO SECTION */}
      <section
        id="home"
        className="relative px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto"
      >

        {/* Decorative Background */}
        <div className="absolute top-10 right-0 w-72 h-72 bg-[#69BDEB]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#159EAD]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">

          {/* LEFT CONTENT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-[#D9EFFA] text-[#145DA0] px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-[#69BDEB]/30">
              <span className="w-2 h-2 rounded-full bg-[#159EAD] animate-pulse" />
              Oral Health Screening Technology
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#082B5C]">
              Early Detection.
              <span className="block text-[#145DA0] mt-2">
                Better Awareness.
              </span>
            </h1>

            <p className="text-[#64748B] text-base md:text-lg leading-8 mt-6 max-w-xl">
              An image-based screening system designed to analyze
              oral images using machine learning and help raise
              awareness about potentially suspicious oral lesions.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <button
                onClick={handleDiagnosis}
                className="bg-[#145DA0] hover:bg-[#082B5C] text-white px-7 py-4 rounded-xl font-semibold shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1"
              >
                Start Screening
                <span className="ml-2">→</span>
              </button>

              <a
                href="#how-it-works"
                className="border border-[#69BDEB] bg-white hover:bg-[#D9EFFA] px-7 py-4 rounded-xl font-semibold transition-all duration-300"
              >
                Explore How It Works
              </a>

            </div>

            {/* TRUST POINTS */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-sm text-[#64748B]">

              <span className="flex items-center gap-2">
                <span className="text-[#159EAD] font-bold">✓</span>
                Simple Interface
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#159EAD] font-bold">✓</span>
                Image-Based Analysis
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#159EAD] font-bold">✓</span>
                Awareness Focused
              </span>

            </div>

          </div>


          {/* RIGHT VISUAL */}
          <div className="relative md:pl-6">

            <div className="absolute inset-0 bg-gradient-to-br from-[#69BDEB] via-[#D9EFFA] to-[#159EAD] rounded-[2rem] rotate-2 opacity-60" />

            <div className="relative bg-gradient-to-br from-[#D9EFFA] via-[#EAF7FC] to-[#BFE8F7] rounded-[2rem] p-5 md:p-8 shadow-xl">

              {/* Analysis Card */}
              <div className="bg-white rounded-2xl shadow-xl p-5 md:p-7 border border-white">

                {/* Card Heading */}
                <div className="flex justify-between items-center mb-6">

                  <div>
                    <p className="text-xs text-[#64748B] tracking-[0.15em] font-semibold">
                      SCREENING TOOL
                    </p>

                    <h3 className="text-xl font-bold text-[#082B5C] mt-1">
                      Oral Image Analysis
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-[#D9EFFA] flex items-center justify-center">
                    <svg
                      width="25"
                      height="25"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#145DA0"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 8V5a1 1 0 0 1 1-1h3" />
                      <path d="M16 4h3a1 1 0 0 1 1 1v3" />
                      <path d="M20 16v3a1 1 0 0 1-1 1h-3" />
                      <path d="M8 20H5a1 1 0 0 1-1-1v-3" />
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 8v8M8 12h8" />
                    </svg>
                  </div>

                </div>


                {/* Screening Illustration */}
                <div className="relative bg-[#F8FAFC] rounded-2xl border border-[#D9EFFA] p-5 overflow-hidden">

                  {/* Decorative circles */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#D9EFFA] rounded-full opacity-60" />
                  <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#69BDEB]/20 rounded-full" />

                  <div className="relative z-10 flex justify-center">

                    <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-white to-[#D9EFFA] border border-[#69BDEB]/40 flex items-center justify-center shadow-inner">

                      <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-2 border-[#69BDEB]/50 flex items-center justify-center relative">

                        {/* Scan Ring */}
                        <div className="absolute inset-2 rounded-full border border-dashed border-[#159EAD]/50 animate-[spin_20s_linear_infinite]" />

                        {/* Medical Image Symbol */}
                        <div className="w-24 h-24 rounded-2xl bg-[#145DA0] flex items-center justify-center shadow-lg shadow-blue-300/40">

                          <svg
                            width="54"
                            height="54"
                            viewBox="0 0 64 64"
                            fill="none"
                          >
                            <rect
                              x="9"
                              y="9"
                              width="46"
                              height="46"
                              rx="9"
                              stroke="white"
                              strokeWidth="2"
                            />

                            <path
                              d="M19 36C22 25 29 22 32 22C35 22 42 25 45 36"
                              stroke="#69BDEB"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />

                            <path
                              d="M20 38C24 43 28 45 32 45C36 45 40 43 44 38"
                              stroke="white"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />

                            <circle cx="25" cy="32" r="2" fill="white" />
                            <circle cx="39" cy="32" r="2" fill="white" />

                            <path
                              d="M32 15V20M32 44V49M15 32H20M44 32H49"
                              stroke="#69BDEB"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>

                        </div>

                      </div>

                    </div>

                  </div>


                  <div className="text-center relative z-10 mt-5">

                    <h3 className="font-bold text-[#082B5C] text-lg">
                      Oral Image Screening
                    </h3>

                    <p className="text-sm text-[#64748B] mt-2 max-w-xs mx-auto leading-6">
                      Image-based analysis for awareness
                      and preliminary screening.
                    </p>

                    <button
                      onClick={handleDiagnosis}
                      className="mt-5 bg-[#145DA0] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#082B5C] transition-all duration-300 hover:shadow-lg"
                    >
                      Upload Image →
                    </button>

                  </div>

                </div>


                {/* Bottom Info */}
                <div className="grid grid-cols-2 gap-3 mt-5">

                  <div className="bg-[#D9EFFA] p-4 rounded-xl border border-[#69BDEB]/20">
                    <p className="text-[#145DA0] text-xs font-semibold tracking-wider">
                      TECHNOLOGY
                    </p>

                    <p className="text-[#082B5C] font-bold mt-1">
                      Machine Learning
                    </p>
                  </div>

                  <div className="bg-[#E0F4F4] p-4 rounded-xl border border-[#159EAD]/20">
                    <p className="text-[#159EAD] text-xs font-semibold tracking-wider">
                      OBJECTIVE
                    </p>

                    <p className="text-[#082B5C] font-bold mt-1">
                      Early Awareness
                    </p>
                  </div>

                </div>

              </div>


              {/* Floating Information */}
              <div className="hidden md:flex absolute -bottom-5 -left-5 bg-[#082B5C] text-white p-4 rounded-xl shadow-xl items-center gap-3">

                <div className="w-10 h-10 rounded-lg bg-[#145DA0] flex items-center justify-center text-[#69BDEB] text-xl">
                  ✦
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Screening Assistance
                  </p>

                  <p className="text-xs text-[#D9EFFA] mt-1">
                    Technology for awareness
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* FEATURES SECTION */}
      <section
        id="features"
        className="px-6 md:px-12 py-20 bg-white relative"
      >

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#69BDEB] via-[#145DA0] to-[#159EAD]" />

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-[#145DA0] font-semibold text-sm tracking-[0.2em]">
              OUR FEATURES
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4 text-[#082B5C]">
              A Simple Screening Experience
            </h2>

            <p className="text-[#64748B] mt-4 max-w-2xl mx-auto leading-7">
              Designed to make image screening accessible,
              straightforward and informative.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-7">

            {/* Feature 1 */}
            <div className="group bg-[#F8FAFC] border border-[#D9EFFA] p-8 rounded-2xl hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-2 transition-all duration-300">

              <div className="w-16 h-16 rounded-2xl bg-[#D9EFFA] flex items-center justify-center mb-6 group-hover:bg-[#145DA0] transition-colors duration-300">

                <svg
                  className="group-hover:stroke-white transition-colors"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#145DA0"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>

              </div>

              <h3 className="font-bold text-xl text-[#082B5C]">
                Image Upload
              </h3>

              <p className="text-[#64748B] leading-7 mt-3">
                Upload an oral image through a simple interface
                to begin the screening process.
              </p>

              <div className="mt-5 text-[#145DA0] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                Easy to use <span>→</span>
              </div>

            </div>


            {/* Feature 2 */}
            <div className="group bg-[#F8FAFC] border border-[#D9EFFA] p-8 rounded-2xl hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-2 transition-all duration-300">

              <div className="w-16 h-16 rounded-2xl bg-[#D9EFFA] flex items-center justify-center mb-6 group-hover:bg-[#145DA0] transition-colors duration-300">

                <svg
                  className="group-hover:stroke-white transition-colors"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#145DA0"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v2" />
                  <path d="M12 19v2" />
                  <path d="M3 12h2" />
                  <path d="M19 12h2" />
                  <circle cx="12" cy="12" r="7" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 9v3l2 2" />
                </svg>

              </div>

              <h3 className="font-bold text-xl text-[#082B5C]">
                AI Image Analysis
              </h3>

              <p className="text-[#64748B] leading-7 mt-3">
                Machine learning analyzes the uploaded image
                and provides a model-generated prediction.
              </p>

              <div className="mt-5 text-[#145DA0] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                Smart technology <span>→</span>
              </div>

            </div>


            {/* Feature 3 */}
            <div className="group bg-[#F8FAFC] border border-[#D9EFFA] p-8 rounded-2xl hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-2 transition-all duration-300">

              <div className="w-16 h-16 rounded-2xl bg-[#E0F4F4] flex items-center justify-center mb-6 group-hover:bg-[#159EAD] transition-colors duration-300">

                <svg
                  className="group-hover:stroke-white transition-colors"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#159EAD"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3v18h18" />
                  <path d="M7 14l4-4 4 4 5-7" />
                  <circle cx="7" cy="14" r="1" />
                  <circle cx="11" cy="10" r="1" />
                  <circle cx="15" cy="14" r="1" />
                  <circle cx="20" cy="7" r="1" />
                </svg>

              </div>

              <h3 className="font-bold text-xl text-[#082B5C]">
                Results & Awareness
              </h3>

              <p className="text-[#64748B] leading-7 mt-3">
                Understand the screening output and learn
                why timely professional evaluation matters.
              </p>

              <div className="mt-5 text-[#159EAD] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                Informed awareness <span>→</span>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="px-6 md:px-12 py-20 bg-[#F8FAFC]"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-[#145DA0] font-semibold text-sm tracking-[0.2em]">
              PROCESS
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4 text-[#082B5C]">
              How It Works
            </h2>

            <p className="text-[#64748B] mt-4">
              Three simple steps to use the screening tool.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-8 relative">

            {/* Step 1 */}
            <div className="bg-white rounded-2xl border border-[#D9EFFA] p-8 text-center shadow-sm hover:shadow-lg transition">

              <div className="w-16 h-16 mx-auto bg-[#D9EFFA] text-[#145DA0] rounded-2xl flex items-center justify-center text-2xl font-bold">
                01
              </div>

              <h3 className="text-xl font-bold mt-5">
                Upload Image
              </h3>

              <p className="text-[#64748B] leading-7 mt-3">
                Select and upload the oral image you want
                to submit for screening.
              </p>

            </div>


            {/* Step 2 */}
            <div className="bg-white rounded-2xl border border-[#D9EFFA] p-8 text-center shadow-sm hover:shadow-lg transition">

              <div className="w-16 h-16 mx-auto bg-[#D9EFFA] text-[#145DA0] rounded-2xl flex items-center justify-center text-2xl font-bold">
                02
              </div>

              <h3 className="text-xl font-bold mt-5">
                Image Analysis
              </h3>

              <p className="text-[#64748B] leading-7 mt-3">
                The machine learning model processes the
                uploaded image to generate its prediction.
              </p>

            </div>


            {/* Step 3 */}
            <div className="bg-white rounded-2xl border border-[#D9EFFA] p-8 text-center shadow-sm hover:shadow-lg transition">

              <div className="w-16 h-16 mx-auto bg-[#E0F4F4] text-[#159EAD] rounded-2xl flex items-center justify-center text-2xl font-bold">
                03
              </div>

              <h3 className="text-xl font-bold mt-5">
                View Results
              </h3>

              <p className="text-[#64748B] leading-7 mt-3">
                Review the prediction and follow appropriate
                medical guidance when necessary.
              </p>

            </div>

          </div>


          <div className="text-center mt-10">
            <button
              onClick={handleDiagnosis}
              className="bg-[#145DA0] hover:bg-[#082B5C] text-white px-7 py-4 rounded-xl font-semibold shadow-md transition-all hover:-translate-y-1"
            >
              Try Screening Now →
            </button>
          </div>

        </div>
      </section>


      {/* ABOUT / AWARENESS SECTION */}
      <section
        id="about"
        className="px-6 md:px-12 py-16 md:py-20"
      >

        <div className="max-w-7xl mx-auto bg-[#082B5C] rounded-[2rem] p-8 md:p-14 text-white relative overflow-hidden">

          {/* Decorative elements */}
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-white/10" />

          <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">

            <div>

              <span className="text-[#69BDEB] text-sm font-semibold tracking-[0.2em]">
                ABOUT THE PROJECT
              </span>

              <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                Technology for
                <span className="text-[#69BDEB]"> Early Awareness</span>
              </h2>

              <p className="text-[#D9EFFA] leading-8 mt-5">
                Oral Cancer Detection is a machine learning-based
                project focused on oral image classification.
                It explores how technology can assist preliminary
                screening and promote awareness of oral cancer.
              </p>

              <button
                onClick={handleDiagnosis}
                className="mt-7 bg-[#145DA0] hover:bg-[#159EAD] px-6 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
              >
                Explore Screening Tool →
              </button>

            </div>


            {/* Awareness Card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 md:p-8">

              <div className="w-14 h-14 rounded-xl bg-[#145DA0] flex items-center justify-center mb-5">

                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#69BDEB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>

              </div>

              <h3 className="text-xl font-bold">
                Awareness Matters
              </h3>

              <p className="text-[#D9EFFA] leading-7 mt-3">
                Persistent unusual changes in the mouth should
                not be ignored. Early professional examination
                can be important for timely evaluation.
              </p>

              <div className="mt-6 bg-[#D9EFFA] text-[#082B5C] rounded-xl p-4 text-sm font-semibold leading-6">
                This tool provides screening assistance only.
                It cannot replace professional examination
                or a confirmed medical diagnosis.
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#082B5C] text-white px-6 md:px-12 py-8">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            <div className="flex items-center gap-3">

              <Logo size={40} />

              <div>
                <h3 className="font-bold">
                  Oral Cancer Detection
                </h3>

                <p className="text-[#D9EFFA] text-xs mt-1">
                  AI-Assisted Screening Project
                </p>
              </div>

            </div>


            <p className="text-[#D9EFFA] text-sm text-center max-w-md">
              Developed for educational, research and
              screening awareness purposes.
            </p>


            <button
              onClick={handleDiagnosis}
              className="text-[#69BDEB] hover:text-white transition text-sm font-semibold"
            >
              Start Screening →
            </button>

          </div>


          <div className="border-t border-white/10 mt-7 pt-5 text-center text-xs text-[#D9EFFA]/70">
            © {new Date().getFullYear()} Oral Cancer Detection Project.
            Educational use only.
          </div>

        </div>

      </footer>

    </main>
  );
}
