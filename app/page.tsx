import Image from "next/image";
import { Heart, Smartphone } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl text-gray-800 font-bold mb-6">
          beRides.com
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          At berides, we bring together everything a true car enthusiast could
          ever want in one powerful platform. Whether you’re looking to buy your
          dream performance car, sell your current ride, or simply explore and
          learn more about the world’s most exciting machines, our website is
          built for you. From high-horsepower supercars to precision-engineered
          sports vehicles, we showcase the best in performance, speed, and
          innovation.
        </p>
        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-3 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            check it out!
          </button>
          <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            Learn more
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-6 h-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m13 10V3L4 14h7v719-11h-7z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast</h3>
          <p className="italic text-gray-600">
            Built with mordern Teach for Optimal performance
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Heart className="text-green-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Simple</h3>
          <p className="italic text-gray-600">Clean and easy to understand</p>
        </div>
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Smartphone className="text-purple-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Responsive
          </h3>
          <p className="italic text-gray-600">
            Works perfectly on all devices and screen sizes
          </p>
        </div>
      </div>
    </div>
  );
}
