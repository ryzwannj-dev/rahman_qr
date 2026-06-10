import React, { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('signin');

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col overflow-x-hidden">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky flex items-center justify-between px-container-padding h-16 w-full bg-surface dark:bg-surface z-50">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary-fixed">bolt</span>
          <h1 className="font-headline-md text-headline-md font-bold text-primary-fixed dark:text-primary-fixed tracking-tighter">
            AUTHENTICATE
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity cursor-pointer">
            help_outline
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col px-container-padding pt-stack-lg pb-32">
        {/* Brand / Identity Section */}
        <div className="mb-stack-lg">
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile mb-base text-primary">
            Accelerate your workflow.
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Secure entry into the industrial intelligence platform.
          </p>
        </div>

        {/* Auth Tabs */}
        <div className="flex mb-stack-md bg-surface-container-low rounded-xl p-1">
          <button
            className={`flex-1 py-3 font-label-lg text-label-lg rounded-lg transition-all-custom ${
              activeTab === 'signin'
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:text-primary'
            }`}
            onClick={() => setActiveTab('signin')}
          >
            Sign In
          </button>
          <button
            className={`flex-1 py-3 font-label-lg text-label-lg rounded-lg transition-all-custom ${
              activeTab === 'signup'
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:text-primary'
            }`}
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>

        {/* Login Form */}
        <form className="space-y-stack-md" id="auth-form">
          <div className="relative">
            <input
              className="peer w-full bg-[#1A1A1A] border border-[#454545] rounded-lg px-4 pt-6 pb-2 text-white font-body-md focus:outline-none focus:border-2 focus:border-primary-fixed transition-all-custom"
              id="email"
              placeholder=" "
              type="email"
            />
            <label
              className="absolute left-4 top-4 text-on-surface-variant font-label-md transition-all-custom pointer-events-none"
              htmlFor="email"
            >
              Email Address
            </label>
          </div>
          <div className="relative">
            <input
              className="peer w-full bg-[#1A1A1A] border border-[#454545] rounded-lg px-4 pt-6 pb-2 text-white font-body-md focus:outline-none focus:border-2 focus:border-primary-fixed transition-all-custom"
              id="password"
              placeholder=" "
              type="password"
            />
            <label
              className="absolute left-4 top-4 text-on-surface-variant font-label-md transition-all-custom pointer-events-none"
              htmlFor="password"
            >
              Password
            </label>
          </div>
          <div className="flex justify-end">
            <a
              className="font-label-md text-label-md text-primary-fixed hover:opacity-80 transition-opacity"
              href="#"
            >
              Forgot Password?
            </a>
          </div>
          <button
            className="w-full bg-primary-fixed text-on-primary h-14 rounded-lg font-headline-md text-headline-md font-bold active:scale-95 transition-transform shadow-lg shadow-primary-fixed/10"
            type="submit"
          >
            {activeTab === 'signin' ? 'LOGIN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-stack-lg gap-gutter">
          <div className="flex-grow h-px bg-outline-variant"></div>
          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
            Or connect with
          </span>
          <div className="flex-grow h-px bg-outline-variant"></div>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center bg-surface px-gutter py-base pb-8 border-t border-outline-variant dark:border-outline-variant">
        <button className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 active:scale-90 transition-transform">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            lock
          </span>
          <span className="font-label-md text-label-md">Secure</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary-fixed transition-colors active:scale-90 transition-transform">
          <span className="material-symbols-outlined">fingerprint</span>
          <span className="font-label-md text-label-md">Access</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary-fixed transition-colors active:scale-90 transition-transform">
          <span className="material-symbols-outlined">help_outline</span>
          <span className="font-label-md text-label-md">Help</span>
        </button>
      </nav>
    </div>
  );
}

export default App;