import { FileText, Users, Lock, Sparkles, TrendingUp, Wallet } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Proposal Creation',
    description: 'Create detailed proposals with rich descriptions. Community members can submit ideas and initiatives for collective decision-making.',
    color: 'blue'
  },
  {
    icon: Users,
    title: 'On-Chain Voting',
    description: 'Cast your vote directly on the blockchain. Every vote is transparent, verifiable, and permanently recorded.',
    color: 'cyan'
  },
  {
    icon: Lock,
    title: 'Secure & Immutable',
    description: 'Leverage blockchain security for tamper-proof governance. Once recorded, votes cannot be altered or deleted.',
    color: 'green'
  },
  {
    icon: Sparkles,
    title: 'Modern Interface',
    description: 'Intuitive UI built with Next.js and Tailwind CSS. Enjoy a seamless experience across all devices.',
    color: 'orange'
  },
  {
    icon: TrendingUp,
    title: 'Real-Time Updates',
    description: 'Track proposal status instantly with Supabase integration. Stay informed as votes are cast and tallied.',
    color: 'pink'
  },
  {
    icon: Wallet,
    title: 'Multi-Wallet Support',
    description: 'Connect with your preferred wallet via OnchainKit. Supports all major Web3 wallets for maximum accessibility.',
    color: 'violet'
  }
];

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    border: 'border-blue-200'
  },
  cyan: {
    bg: 'bg-cyan-50',
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
    border: 'border-cyan-200'
  },
  green: {
    bg: 'bg-green-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    border: 'border-green-200'
  },
  orange: {
    bg: 'bg-orange-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    border: 'border-orange-200'
  },
  pink: {
    bg: 'bg-pink-50',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    border: 'border-pink-200'
  },
  violet: {
    bg: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    border: 'border-violet-200'
  }
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything you need for DAO governance
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A complete toolkit for transparent, efficient, and secure community decision-making
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colors = colorClasses[feature.color as keyof typeof colorClasses];

            return (
              <div
                key={index}
                className={`${colors.bg} border ${colors.border} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`${colors.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`h-7 w-7 ${colors.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
