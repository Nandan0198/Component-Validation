import React, { useState } from 'react';
import Login from './components/Login';
import { Activity, Code, Network, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'demo' | 'easy' | 'medium' | 'hard'>('demo');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
            <Activity className="w-6 h-6" />
            Lab Experiment 2.2
          </h1>
          <nav className="flex space-x-1">
            {(['demo', 'easy', 'medium', 'hard'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                  activeTab === tab 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Component Validation, Profiling & API Inspection</h2>
          <p className="text-gray-600 text-lg">
            Validate React component behavior by simulating real user interactions and analyzing rendering performance and API behavior.
          </p>
        </div>

        {activeTab === 'demo' && (
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-500" />
                Live Component Demo
              </h3>
              <p className="text-gray-600 mb-6">
                Interact with this Login component to generate state updates and network requests for profiling.
                Try logging in with <strong>admin</strong> / <strong>password</strong>.
              </p>
              <Login />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold mb-4">Experiment Instructions</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold">1</div>
                  <div>
                    <strong className="block text-gray-900">Easy: Component Validation</strong>
                    <span className="text-gray-600 text-sm">View the "Easy" tab to see the Jest & React Testing Library code that simulates the button click.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center font-bold">2</div>
                  <div>
                    <strong className="block text-gray-900">Medium: Profiling</strong>
                    <span className="text-gray-600 text-sm">Open React DevTools (Profiler tab). Start recording, type in the inputs above, click Login, and stop recording to see render times.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">3</div>
                  <div>
                    <strong className="block text-gray-900">Hard: API Inspection</strong>
                    <span className="text-gray-600 text-sm">Open Chrome DevTools (Network tab). Click Login above and inspect the <code>/api/login</code> request to see the 200 OK status and load time.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'easy' && (
          <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg">
            <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center justify-between">
              <span className="text-gray-300 font-mono text-sm">Login.test.tsx</span>
              <span className="bg-green-900 text-green-300 text-xs px-2 py-1 rounded flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Easy Level
              </span>
            </div>
            <div className="p-4 overflow-x-auto">
              <pre className="text-gray-300 font-mono text-sm leading-relaxed">
{`import { render, fireEvent, screen } from "@testing-library/react";
import Login from "./Login";

test("login button click", () => {
  render(<Login />);
  
  // Find the button
  const button = screen.getByText("Login");
  
  // Simulate click
  fireEvent.click(button);
  
  console.log("Login button clicked successfully");
  console.log("Test Passed");
});`}
              </pre>
            </div>
            <div className="bg-black p-4 border-t border-gray-800">
              <div className="text-gray-500 text-xs mb-1">Terminal Output</div>
              <div className="text-green-400 font-mono text-sm">✓ login button click (42ms)</div>
              <div className="text-gray-300 font-mono text-sm mt-2">Login button clicked successfully<br/>Test Passed</div>
            </div>
          </div>
        )}

        {activeTab === 'medium' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <Activity className="w-5 h-5 text-yellow-500" />
                React DevTools Profiler
              </h3>
              <p className="text-gray-600 mb-4">
                To perform this level, you need the React Developer Tools browser extension installed.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-2">
                <li>Open your browser's Developer Tools (F12 or Ctrl+Shift+I).</li>
                <li>Navigate to the <strong>⚛️ Profiler</strong> tab.</li>
                <li>Click the blue <strong>Record</strong> button (circle icon).</li>
                <li>Go to the "Demo" tab in this app and type in the Login form.</li>
                <li>Click the red <strong>Stop</strong> button in the Profiler.</li>
                <li>Examine the flamegraph to see the <code>Login</code> component render time.</li>
              </ol>
            </div>
            
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg p-6 flex flex-col items-center justify-center text-center">
              <div className="w-full max-w-md bg-gray-800 rounded-lg p-4 border border-gray-700 mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-2">
                  <span>Component</span>
                  <span>Render Duration</span>
                </div>
                <div className="flex justify-between text-sm text-gray-200 bg-gray-700 p-2 rounded">
                  <span>Login</span>
                  <span className="text-yellow-400">3.2 ms</span>
                </div>
                <div className="flex justify-between text-sm text-gray-200 p-2">
                  <span className="pl-4">input (username)</span>
                  <span className="text-green-400">0.4 ms</span>
                </div>
                <div className="flex justify-between text-sm text-gray-200 p-2">
                  <span className="pl-4">input (password)</span>
                  <span className="text-green-400">0.3 ms</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Simulated Profiler Output</p>
            </div>
          </div>
        )}

        {activeTab === 'hard' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <Network className="w-5 h-5 text-red-500" />
                Chrome DevTools Network Tab
              </h3>
              <p className="text-gray-600 mb-4">
                Inspect the API calls made by the Login component.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-2">
                <li>Open your browser's Developer Tools (F12 or Ctrl+Shift+I).</li>
                <li>Navigate to the <strong>Network</strong> tab.</li>
                <li>Ensure the recording button is red and "Fetch/XHR" filter is selected.</li>
                <li>Go to the "Demo" tab and submit the Login form.</li>
                <li>Look for the <code>login</code> request in the network list.</li>
                <li>Click it to inspect Headers, Payload, and Response.</li>
              </ol>
            </div>

            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg">
              <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex text-xs text-gray-400 font-mono">
                <div className="w-1/4">Name</div>
                <div className="w-1/4">Status</div>
                <div className="w-1/4">Type</div>
                <div className="w-1/4 text-right">Time</div>
              </div>
              <div className="bg-gray-900 px-4 py-3 flex text-sm text-gray-300 font-mono hover:bg-gray-800 cursor-pointer border-b border-gray-800">
                <div className="w-1/4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  login
                </div>
                <div className="w-1/4 text-green-400">200 OK</div>
                <div className="w-1/4">fetch</div>
                <div className="w-1/4 text-right">180 ms</div>
              </div>
              <div className="p-4 bg-gray-800">
                <div className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Response Payload</div>
                <pre className="text-green-300 font-mono text-sm">
{`{
  "success": true,
  "message": "Login successful",
  "token": "fake-jwt-token"
}`}
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
