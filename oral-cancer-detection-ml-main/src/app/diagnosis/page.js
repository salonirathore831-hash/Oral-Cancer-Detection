
'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// OPTION 2 LOGO: TEAL + WHITE + NAVY
function Logo({ size = 48 }) {
  return (
    <div
      className="flex items-center justify-center rounded-xl shadow-md shrink-0"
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
        <path
          d="M12 32V17C12 14 14 12 17 12H32 M68 12H83C86 12 88 14 88 17V32 M88 68V83C88 86 86 88 83 88H68 M32 88H17C14 88 12 86 12 83V68"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M22 46 Q50 20 78 46 Q72 75 50 80 Q28 75 22 46Z"
          fill="white"
        />

        <path
          d="M23 48 Q50 60 77 48 Q70 74 50 77 Q30 74 23 48Z"
          fill="#082B5C"
        />

        <path
          d="M39 62 Q50 56 61 62 Q60 74 50 76 Q40 74 39 62Z"
          fill="#69BDEB"
        />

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

export default function Diagnosis() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [preview, setPreview] = useState(null);

  // Image preview
  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  // Handle image selection
  const handleImageUpload = (event) => {
    const selectedImage = event.target.files?.[0];

    if (!selectedImage) return;

    if (!selectedImage.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file.');
      return;
    }

    setImage(selectedImage);
    setResult(null);
    setErrorMessage('');
  };

  // Handle prediction
  const handleSubmit = async () => {
    if (!image) {
      setErrorMessage('Please upload an image first.');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await axios.post(
        'http://127.0.0.1:5000/predict',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error('Error uploading image:', error);
      setErrorMessage(
        'Unable to process the image. Please check the server connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset screening
  const handleReset = () => {
    setImage(null);
    setResult(null);
    setErrorMessage('');
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#082B5C]">

      {/* NAVBAR */}
      <nav className="bg-[#082B5C] text-white px-5 md:px-12 py-4 flex justify-between items-center shadow-lg">

        <a href="/" className="flex items-center gap-3">

          <Logo size={44} />

          <div>
            <h1 className="font-bold text-lg">
              Oral Cancer Detection
            </h1>

            <p className="text-xs text-[#D9EFFA]">
              Screening & Awareness
            </p>
          </div>

        </a>

        <a
          href="/"
          className="text-sm font-semibold text-[#D9EFFA] hover:text-white transition flex items-center gap-2"
        >
          <span>←</span>
          <span className="hidden sm:inline">Back to Home</span>
          <span className="sm:hidden">Home</span>
        </a>

      </nav>


      {/* PAGE HEADER */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-10 pb-6">

        <div className="inline-flex items-center gap-2 bg-[#D9EFFA] text-[#145DA0] px-4 py-2 rounded-full text-sm font-semibold border border-[#69BDEB]/30">

          <span className="w-2 h-2 rounded-full bg-[#159EAD]" />

          Image-Based Screening

        </div>

        <h1 className="text-3xl md:text-4xl font-bold mt-5 text-[#082B5C]">
          Oral Image Screening
        </h1>

        <p className="text-[#64748B] mt-3 leading-7 max-w-2xl">
          Upload an oral image for machine-learning-based analysis.
          Review the generated prediction for screening awareness.
        </p>

      </section>


      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-16">

        <div className="grid lg:grid-cols-3 gap-7 items-start">


          {/* UPLOAD PANEL */}
          <div className="lg:col-span-2 bg-white border border-[#D9EFFA] rounded-3xl shadow-sm p-5 md:p-8">

            {/* Panel Heading */}
            <div className="flex items-center gap-3 mb-6">

              <div className="w-12 h-12 rounded-xl bg-[#D9EFFA] flex items-center justify-center">

                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#145DA0"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="M17 8l-5-5-5 5" />
                  <path d="M12 3v12" />
                </svg>

              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Upload Your Image
                </h2>

                <p className="text-sm text-[#64748B] mt-1">
                  Select an image from your device
                </p>
              </div>

            </div>


            {/* Upload Area */}
            <label
              htmlFor="imageUpload"
              className={`relative flex flex-col items-center justify-center min-h-[280px] md:min-h-[340px] rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 overflow-hidden
              ${
                preview
                  ? 'border-[#69BDEB] bg-[#F8FAFC]'
                  : 'border-[#69BDEB] bg-[#F8FAFC] hover:bg-[#D9EFFA]/40 hover:border-[#145DA0]'
              }`}
            >

              <input
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />


              {/* Preview */}
              {preview ? (

                <div className="w-full p-4">

                  <div className="relative rounded-xl overflow-hidden bg-white flex items-center justify-center max-h-[380px]">

                    <img
                      src={preview}
                      alt="Selected oral image preview"
                      className="max-h-[360px] max-w-full object-contain rounded-xl"
                    />

                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 text-[#145DA0] font-semibold text-sm">

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>

                    Image selected — Click to change

                  </div>

                </div>

              ) : (

                <div className="text-center p-6">

                  <div className="w-20 h-20 rounded-2xl bg-[#D9EFFA] mx-auto flex items-center justify-center mb-5">

                    <svg
                      width="38"
                      height="38"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#145DA0"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="M21 15l-5-5L5 21" />
                    </svg>

                  </div>

                  <h3 className="text-lg font-bold text-[#082B5C]">
                    Choose an Image
                  </h3>

                  <p className="text-[#64748B] mt-2 text-sm">
                    Click below to browse images from your device
                  </p>

                  <div className="inline-flex mt-5 bg-[#145DA0] text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-md">
                    Browse Images
                  </div>

                  <p className="text-xs text-[#94A3B8] mt-5">
                    Supported format: JPG, PNG and other image files
                  </p>

                </div>

              )}

            </label>


            {/* Selected File Info */}
            {image && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-[#D9EFFA]/60 border border-[#69BDEB]/30 p-4 rounded-xl">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#145DA0]">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" />
                    </svg>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate max-w-[220px]">
                      {image.name}
                    </p>

                    <p className="text-xs text-[#64748B] mt-1">
                      {(image.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>

                </div>

                <button
                  onClick={handleReset}
                  className="text-sm text-[#145DA0] hover:text-red-500 font-semibold transition"
                >
                  Remove Image
                </button>

              </div>
            )}


            {/* Error Message */}
            {errorMessage && (
              <div className="mt-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
                {errorMessage}
              </div>
            )}


            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-6">

              <button
                onClick={handleSubmit}
                disabled={loading || !image}
                className={`flex-1 min-w-[180px] py-4 rounded-xl font-semibold text-white transition-all duration-300
                ${
                  loading || !image
                    ? 'bg-[#94A3B8] cursor-not-allowed'
                    : 'bg-[#145DA0] hover:bg-[#082B5C] hover:-translate-y-1 shadow-lg shadow-blue-200'
                }`}
              >

                {loading ? (
                  <span className="flex items-center justify-center gap-3">

                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                    Analyzing Image...

                  </span>
                ) : (
                  <>Analyze Image →</>
                )}

              </button>


              {image && (
                <button
                  onClick={handleReset}
                  disabled={loading}
                  className="px-6 py-4 rounded-xl border border-[#69BDEB] text-[#145DA0] font-semibold hover:bg-[#D9EFFA] transition disabled:opacity-50"
                >
                  Reset
                </button>
              )}

            </div>


            {/* Result Panel */}
            {result && (

              <div className="mt-8 border border-[#69BDEB]/40 rounded-2xl overflow-hidden shadow-sm">

                <div className="bg-[#082B5C] text-white px-5 py-4 flex items-center gap-3">

                  <div className="w-10 h-10 bg-[#145DA0] rounded-xl flex items-center justify-center">

                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#69BDEB"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>

                  </div>

                  <div>
                    <h2 className="font-bold text-lg">
                      Analysis Result
                    </h2>

                    <p className="text-xs text-[#D9EFFA]">
                      Model-generated prediction
                    </p>
                  </div>

                </div>


                <div className="p-5 md:p-6 bg-white">

                  <div className="grid sm:grid-cols-2 gap-4">

                    {/* Diagnosis */}
                    <div className="bg-[#D9EFFA]/60 border border-[#69BDEB]/30 rounded-xl p-5">

                      <p className="text-xs font-semibold text-[#145DA0] tracking-wider uppercase">
                        Prediction
                      </p>

                      <p className="text-xl font-bold text-[#082B5C] mt-2 break-words">
                        {result.diagnosis ?? 'Not available'}
                      </p>

                    </div>


                    {/* Confidence */}
                    <div className="bg-[#E0F4F4]/60 border border-[#159EAD]/30 rounded-xl p-5">

                      <p className="text-xs font-semibold text-[#159EAD] tracking-wider uppercase">
                        Confidence
                      </p>

                      <p className="text-xl font-bold text-[#082B5C] mt-2 break-words">
                        {result.confidence ?? 'Not available'}
                      </p>

                    </div>

                  </div>


                  {/* Disclaimer */}
                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4">

                    <p className="text-sm font-bold text-amber-800">
                      Medical Disclaimer
                    </p>

                    <p className="text-sm text-amber-700 leading-6 mt-1">
                      This result is generated by a machine learning
                      model for educational and preliminary screening
                      purposes. It is not a confirmed diagnosis.
                      Please consult a qualified healthcare professional
                      for medical evaluation.
                    </p>

                  </div>

                </div>

              </div>

            )}

          </div>


          {/* RIGHT INFORMATION PANEL */}
          <div className="space-y-6">


            {/* How to use */}
            <div className="bg-white border border-[#D9EFFA] rounded-3xl shadow-sm p-6">

              <h2 className="text-lg font-bold text-[#082B5C] flex items-center gap-2">

                <span className="w-9 h-9 rounded-lg bg-[#D9EFFA] flex items-center justify-center text-[#145DA0]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </span>

                How to Use

              </h2>


              <div className="space-y-5 mt-6">

                <div className="flex gap-3">

                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#D9EFFA] text-[#145DA0] flex items-center justify-center font-bold text-sm">
                    1
                  </div>

                  <div>
                    <p className="font-semibold text-sm">
                      Select an Image
                    </p>

                    <p className="text-[#64748B] text-sm leading-6 mt-1">
                      Choose an oral image from your device.
                    </p>
                  </div>

                </div>


                <div className="flex gap-3">

                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#D9EFFA] text-[#145DA0] flex items-center justify-center font-bold text-sm">
                    2
                  </div>

                  <div>
                    <p className="font-semibold text-sm">
                      Start Analysis
                    </p>

                    <p className="text-[#64748B] text-sm leading-6 mt-1">
                      Click Analyze Image to process the selected image.
                    </p>
                  </div>

                </div>


                <div className="flex gap-3">

                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#E0F4F4] text-[#159EAD] flex items-center justify-center font-bold text-sm">
                    3
                  </div>

                  <div>
                    <p className="font-semibold text-sm">
                      Review the Result
                    </p>

                    <p className="text-[#64748B] text-sm leading-6 mt-1">
                      Review the prediction and confidence returned by the model.
                    </p>
                  </div>

                </div>

              </div>

            </div>


            {/* Privacy card */}
            <div className="bg-gradient-to-br from-[#D9EFFA] to-[#E0F4F4] rounded-3xl p-6 border border-[#69BDEB]/30">

              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4">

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
                  <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>

              </div>

              <h3 className="font-bold text-[#082B5C]">
                Screening Awareness
              </h3>

              <p className="text-sm text-[#145DA0] leading-6 mt-2">
                This project is designed for educational purposes
                and awareness. The prediction should not be used
                as a substitute for professional medical advice.
              </p>

            </div>


            {/* Supported upload */}
            <div className="bg-white border border-[#D9EFFA] rounded-3xl p-6 shadow-sm">

              <h3 className="font-bold text-[#082B5C]">
                Image Requirements
              </h3>

              <div className="mt-4 space-y-3 text-sm text-[#64748B]">

                <div className="flex items-center gap-2">
                  <span className="text-[#159EAD]">✓</span>
                  Image file format
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[#159EAD]">✓</span>
                  Clear and well-lit image
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[#159EAD]">✓</span>
                  Image should be selected before analysis
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="bg-[#082B5C] text-white px-6 py-6">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          <div className="flex items-center gap-3">

            <Logo size={40} />

            <div>
              <p className="font-semibold">
                Oral Cancer Detection
              </p>

              <p className="text-xs text-[#D9EFFA] mt-1">
                AI-Assisted Image Screening
              </p>
            </div>

          </div>

          <p className="text-xs text-[#D9EFFA] text-center max-w-md">
            Educational screening tool only. Always seek professional medical evaluation.
          </p>

          <a
            href="/"
            className="text-[#69BDEB] hover:text-white text-sm font-semibold transition"
          >
            ← Back to Home
          </a>

        </div>

      </footer>

    </main>
  );
}
