import { Github, Rocket, BookOpen } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your DAO?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join the decentralized governance revolution. Get started with VOXEN today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <a
            href="https://github.com/aaditya7788/VOXEN"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-4 p-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-200 group"
          >
            <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <Github className="h-7 w-7 text-blue-400" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-1">View on GitHub</h3>
              <p className="text-sm text-gray-400">Explore the source code</p>
            </div>
          </a>

          <a
            href="https://github.com/aaditya7788/VOXEN#readme"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-4 p-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-200 group"
          >
            <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <BookOpen className="h-7 w-7 text-cyan-400" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-1">Documentation</h3>
              <p className="text-sm text-gray-400">Learn how to deploy</p>
            </div>
          </a>

          <a
            href="https://github.com/aaditya7788/VOXEN#getting-started"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-4 p-8 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-200 group border border-blue-400/30"
          >
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <Rocket className="h-7 w-7 text-white" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-1">Get Started</h3>
              <p className="text-sm text-blue-100">Deploy your instance</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
