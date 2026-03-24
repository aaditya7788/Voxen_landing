import { Github, Twitter, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/logoicon.png" alt="VOXEN" className="h-8 w-8" />
              <span className="text-2xl font-bold text-white">VOXEN</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Decentralized governance platform enabling transparent, on-chain voting for DAOs. Built on Base blockchain with gas-optimized smart contracts.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://github.com/aaditya7788/VOXEN" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="https://github.com/aaditya7788/VOXEN#readme" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  Getting Started
                </a>
              </li>
              <li>
                <a href="https://github.com/aaditya7788/VOXEN/issues" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Technology</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Next.js</li>
              <li className="text-gray-400">Base Blockchain</li>
              <li className="text-gray-400">Supabase</li>
              <li className="text-gray-400">Solidity</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            MIT License • Open Source Project
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/aaditya7788/VOXEN"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 text-gray-400" />
            </a>
            <a
              href="https://base.org"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
              aria-label="Base Network"
            >
              <Globe className="h-5 w-5 text-gray-400" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
