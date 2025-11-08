import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Left Side - Name and DIGITAL */}
          <div className="lg:col-span-1 space-y-4">
            <p className="text-white/60 text-base font-medium tracking-wider uppercase">
              Rayhan Putra Ferlian
            </p>
            <h1 className="text-6xl lg:text-8xl font-bold text-white leading-tight">
              Fullstack
            </h1>
          </div>

          {/* Center - Profile Image */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-64 h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl bg-purple-900/30">
              <Image
                src="/pixelMy.jpg"
                alt="Profile"
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>

          {/* Right Side - DESIGNER and Description */}
          <div className="lg:col-span-1 space-y-4">
            <h1 className="text-6xl lg:text-8xl font-bold text-white leading-tight">
              Developer
            </h1>
            <p className="text-white/70 text-base lg:text-lg max-w-md">
              I&apos;m a Fullstack Developer passionate about creating amazing web experiences
            </p>
            
            {/* CTA Button - Hand Icon */}
            <button className="mt-8 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 transition-all flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg 
                className="w-8 h-8 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 103 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11m6-3v-1a1.5 1.5 0 10-3 0v1m0 0V11m0 3v-1.5a1.5 1.5 0 10-3 0V14" 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
