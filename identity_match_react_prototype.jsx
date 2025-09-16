// IdentityMatch.jsx
// Single-file React component prototype for "IdentityMatch"
// - Implements client-side webcam capture and image upload
// - Mock consent flow and mock AI analysis (no PII, no network calls)
// - Tailwind CSS utility classes assumed available
// - Dependencies: react, react-dom, react-webcam
//
// How to run:
// 1. Create a new React app (Vite or Create React App). Example with Vite:
//    npm create vite@latest identitymatch -- --template react
// 2. Install dependencies:
//    npm install react-webcam
// 3. Add Tailwind CSS per Tailwind docs (or remove Tailwind classes)
// 4. Save this file as src/IdentityMatch.jsx and import in App.jsx
// 5. Start dev server: npm run dev or npm start

import React, { useRef, useState, useCallback } from "react";
import Webcam from "react-webcam";

export default function IdentityMatch() {
  const webcamRef = useRef(null);
  const [mode, setMode] = useState("home"); // home,capture,review,results
  const [imageData, setImageData] = useState(null);
  const [consentGiven, setConsentGiven] = useState(false);
  const [mockAnalysis, setMockAnalysis] = useState(null);
  const [showConsentModal, setShowConsentModal] = useState(false);

  const videoConstraints = { width: 640, height: 480, facingMode: "user" };

  const capturePhoto = useCallback(() => {
    if (!webcamRef.current) return;
    const imgSrc = webcamRef.current.getScreenshot();
    setImageData(imgSrc);
    setMode("review");
  }, [webcamRef]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageData(reader.result);
      setMode("review");
    };
    reader.readAsDataURL(file);
  };

  const resetAll = () => {
    setImageData(null);
    setMockAnalysis(null);
    setConsentGiven(false);
    setMode("home");
  };

  // Mock AI analysis (ethically limited)
  const runMockAnalysis = () => {
    // Ensure consent
    if (!consentGiven) {
      setShowConsentModal(true);
      return;
    }

    // Simulate face detection success/failure randomly for demo
    const faceDetected = true; // always true for controlled demo
    if (!faceDetected) {
      setMockAnalysis({ error: "No face detected" });
      setMode("results");
      return;
    }

    // Simulated outputs — intentionally minimal and non-identifying
    const simulated = {
      Simulated_Gender: "Estimated Female",
      Simulated_Age_Range: "25-34",
      Simulated_Emotion: "Neutral",
      Note:
        "DEMO ONLY: No identity or PII is returned. This is simulated data for educational purposes.",
    };
    setMockAnalysis(simulated);
    setMode("results");
  };

  // Simulate "Find Profiles" — no real lookup performed
  const showMockProfiles = () => {
    if (!consentGiven) {
      setShowConsentModal(true);
      return;
    }

    const demoProfiles = {
      name: "Jane A. Doe",
      profession: "Software Engineer at TechCorp",
      social: {
        twitter: "https://example.com/twitter-placeholder",
        linkedin: "https://example.com/linkedin-placeholder",
        instagram: "https://example.com/instagram-placeholder",
      },
      disclaimer:
        "Demo Result: In a full implementation with explicit consent and lawful access, results from platforms might appear here. This demo displays fictional placeholders only.",
    };

    setMockAnalysis((prev) => ({ ...prev, demoProfiles }));
    setMode("results");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-6">
        {/* Header / Disclaimer */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold">IdentityMatch — Prototype (Demo Only)</h1>
          <p className="mt-2 text-sm text-gray-600">
            <strong>Important:</strong> This is an educational prototype. It does not perform
            real identity lookups. Image processing occurs client-side, only after explicit
            consent. No images or personal data are stored or sent to third parties.
          </p>
        </header>

        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column: capture / upload */}
          <section className="col-span-1 md:col-span-2">
            {!imageData && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-4">
                  <h2 className="font-semibold">Capture from Webcam</h2>
                  <div className="mt-3">
                    <Webcam
                      audio={false}
                      ref={webcamRef}
                      screenshotFormat="image/jpeg"
                      videoConstraints={videoConstraints}
                      className="rounded bg-black"
                    />
                    <div className="mt-3 flex gap-2">
                      <button
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        onClick={capturePhoto}
                      >
                        Capture Photo
                      </button>
                      <button
                        className="px-4 py-2 bg-gray-100 rounded"
                        onClick={() => setMode("home")}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border rounded p-4">
                  <h3 className="font-semibold">Or upload an image</h3>
                  <p className="text-sm text-gray-500">Drag & drop or choose a file (client-side only).</p>
                  <input type="file" accept="image/*" onChange={handleUpload} className="mt-2" />
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  <strong>Consent:</strong> You must have explicit, documented consent from any
                  person pictured before using this demo. Use the "Consent" toggle below to
                  confirm. (This demo does not verify consent legally.)
                </div>

                <div className="mt-2 flex items-center gap-3">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="form-checkbox h-5 w-5 text-blue-600"
                    />
                    <span className="ml-2 text-sm">I confirm I have explicit consent.</span>
                  </label>

                  <button
                    className="ml-4 text-sm text-blue-600 underline"
                    onClick={() => setShowConsentModal(true)}
                  >
                    View consent mockup
                  </button>
                </div>
              </div>
            )}

            {/* Review captured/uploaded image */}
            {imageData && mode === "review" && (
              <div className="space-y-4">
                <h2 className="font-semibold">Review Image</h2>
                <div className="flex gap-4 items-start">
                  <img src={imageData} alt="Captured" className="w-48 rounded shadow" />
                  <div>
                    <p className="text-sm text-gray-600">Make sure you have consent before proceeding.</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        className="px-4 py-2 bg-green-600 text-white rounded"
                        onClick={runMockAnalysis}
                      >
                        Analyze (Simulated)
                      </button>
                      <button className="px-4 py-2 bg-gray-100 rounded" onClick={resetAll}>
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Results */}
            {mode === "results" && mockAnalysis && (
              <div className="mt-4">
                <h2 className="font-semibold">Analysis Results (Simulated)</h2>
                <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded">
                    <h3 className="font-medium">Detected Attributes</h3>
                    {mockAnalysis.error ? (
                      <p className="text-sm text-red-500 mt-2">{mockAnalysis.error}</p>
                    ) : (
                      <ul className="mt-2 text-sm space-y-1">
                        <li><strong>Gender:</strong> {mockAnalysis.Simulated_Gender}</li>
                        <li><strong>Age Range:</strong> {mockAnalysis.Simulated_Age_Range}</li>
                        <li><strong>Emotion:</strong> {mockAnalysis.Simulated_Emotion}</li>
                      </ul>
                    )}
                  </div>

                  <div className="p-4 border rounded">
                    <h3 className="font-medium">Profile Lookup (Simulated)</h3>
                    <p className="text-sm text-gray-500">No live searches are performed.</p>

                    {!mockAnalysis.demoProfiles ? (
                      <div className="mt-3">
                        <button
                          className="px-3 py-2 bg-indigo-600 text-white rounded"
                          onClick={showMockProfiles}
                        >
                          Find Profiles (Simulated)
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3">
                        <div className="p-3 bg-gray-50 rounded">
                          <strong>{mockAnalysis.demoProfiles.name}</strong>
                          <div className="text-sm text-gray-600">{mockAnalysis.demoProfiles.profession}</div>
                          <div className="mt-2 text-xs text-gray-500">{mockAnalysis.demoProfiles.disclaimer}</div>

                          <div className="mt-3 grid grid-cols-1 gap-2">
                            <a className="px-3 py-2 border rounded text-sm text-gray-500 cursor-not-allowed">
                              Twitter (placeholder)
                            </a>
                            <a className="px-3 py-2 border rounded text-sm text-gray-500 cursor-not-allowed">
                              LinkedIn (placeholder)
                            </a>
                            <a className="px-3 py-2 border rounded text-sm text-gray-500 cursor-not-allowed">
                              Instagram (placeholder)
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <button className="px-4 py-2 bg-gray-100 rounded" onClick={resetAll}>
                    Start Over
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Right column: session / small print */}
          <aside className="col-span-1">
            <div className="p-4 border rounded space-y-3 sticky top-6">
              <h4 className="font-semibold">Session Controls</h4>
              <p className="text-sm text-gray-600">No images are uploaded to a server. All data lives in your browser memory and can be cleared by starting over.</p>

              <div className="mt-2">
                <button
                  className="w-full px-3 py-2 bg-yellow-500 text-black rounded"
                  onClick={() => window.print()}
                >
                  Print / Save (client-only)
                </button>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                <strong>Ethical safeguards</strong>
                <ul className="list-disc ml-4 mt-1">
                  <li>Prominent disclaimer on homepage.</li>
                  <li>Mock consent verification step.</li>
                  <li>No storage or live scraping — simulated results only.</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Consent modal (mock) */}
        {showConsentModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40">
            <div className="bg-white p-6 rounded max-w-lg w-full">
              <h3 className="font-semibold">Consent Verification (Mock)</h3>
              <p className="text-sm text-gray-600 mt-2">This is a prototype. In a real application you'd collect documented consent (signed form, timestamp, and identifier). For the demo, check the box below to simulate documented consent.</p>

              <div className="mt-4">
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="form-checkbox h-5 w-5"
                  />
                  <span className="ml-2 text-sm">Simulate documented consent</span>
                </label>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  className="px-3 py-2 rounded bg-gray-100"
                  onClick={() => setShowConsentModal(false)}
                >
                  Close
                </button>
                <button
                  className="px-3 py-2 rounded bg-blue-600 text-white"
                  onClick={() => setShowConsentModal(false)}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-6 text-xs text-gray-500">
          <div>
            Prototype built for educational demonstration only. Do not use this for real investigations
            or to identify people without lawful authorization and explicit consent.
          </div>
        </footer>
      </div>
    </div>
  );
}
