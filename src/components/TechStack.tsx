import { Code2, Database, Link, Layers } from 'lucide-react';

const techCategories = [
  {
    icon: Layers,
    title: 'Frontend',
    description: 'Modern, responsive interface',
    technologies: ['Next.js', 'Tailwind CSS', 'OnchainKit', 'React Hooks']
  },
  {
    icon: Database,
    title: 'Backend',
    description: 'Robust data management',
    technologies: ['Node.js', 'Express', 'Supabase', 'JWT Auth']
  },
  {
    icon: Link,
    title: 'Blockchain',
    description: 'Decentralized infrastructure',
    technologies: ['Base Network', 'Solidity', 'Foundry', 'Smart Contracts']
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'Professional tooling',
    technologies: ['TypeScript', 'Git', 'Testnet/Mainnet', 'MIT License']
  }
];

export default function TechStack() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Built with Modern Technology
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A hybrid architecture that balances speed, security, and user experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-blue-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {category.description}
                </p>

                <div className="space-y-2">
                  {category.technologies.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="text-sm text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200 font-medium"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Open Source & Community-Driven
              </h3>
              <p className="text-gray-600">
                VOXEN is MIT licensed and available on GitHub. Contribute, fork, or deploy your own instance.
              </p>
            </div>
            <a
              href="https://github.com/aaditya7788/VOXEN"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 text-lg font-semibold whitespace-nowrap shadow-lg"
            >
              View Source Code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
