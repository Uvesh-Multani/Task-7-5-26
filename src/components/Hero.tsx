import React from 'react';

export const Hero = () => {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8 bg-white">
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Design Demand Prediction Engine
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Harness the power of AI to predict the market demand for your next creative masterpiece. 
            Upload your design and get real-time sales forecasts based on historical data.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#upload"
              className="rounded-md bg-black px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Start Predicting
            </a>
            <a href="#about" className="text-sm font-semibold leading-6 text-gray-900">
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
