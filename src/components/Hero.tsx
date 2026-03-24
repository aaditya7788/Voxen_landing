import { Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <nav className="relative z-10 px-6 py-6 lg:px-8">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <img src="/logoicon.png" alt="VOXEN" className="h-8 w-8" />
            <span className="text-2xl font-bold text-white">VOXEN</span>
          </div>
          <a
            href="https://github.com/aaditya7788/VOXEN"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20 font-medium"
          >
            View on GitHub
          </a>
        </div>
      </nav>

      <div className="relative z-10 px-6 py-24 lg:py-32 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="px-4 py-1.5 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold border border-blue-400/30">
                Built on Base Blockchain
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Decentralized Governance,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Simplified
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Empower your community with transparent, on-chain voting. Create proposals, cast votes, and govern your DAO with minimal gas costs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <a
                href="#features"
                className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 text-lg font-semibold text-center shadow-lg shadow-blue-500/50"
              >
                Explore Features
              </a>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20 text-lg font-semibold text-center"
              >
                How It Works
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 text-white">
                <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-400/30">
                  <Shield className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <div className="font-semibold">Transparent</div>
                  <div className="text-sm text-gray-400">Immutable records</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-white">
                <div className="p-2 bg-cyan-500/20 rounded-lg border border-cyan-400/30">
                  <Zap className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <div className="font-semibold">Gas-Optimized</div>
                  <div className="text-sm text-gray-400">Low-cost voting</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-white">
                <div className="p-2 bg-green-500/20 rounded-lg border border-green-400/30">
                  <img src="/logoicon.png" alt="Real-Time" className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">Real-Time</div>
                  <div className="text-sm text-gray-400">Instant updates</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
