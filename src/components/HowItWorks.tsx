import { UserPlus, PenTool, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Connect Your Wallet',
    description: 'Link your Web3 wallet to the platform using OnchainKit. Your wallet serves as your identity and voting power.'
  },
  {
    icon: PenTool,
    title: 'Create or View Proposals',
    description: 'Submit new governance proposals or browse existing ones. Add detailed descriptions and voting options.'
  },
  {
    icon: null,
    isImage: true,
    title: 'Cast Your Vote On-Chain',
    description: 'Vote on proposals that matter to you. Each vote is recorded on the Base blockchain with minimal gas costs.'
  },
  {
    icon: CheckCircle,
    title: 'Track Results in Real-Time',
    description: 'Monitor voting progress and final outcomes. All results are transparent and permanently stored on-chain.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How VOXEN Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Four simple steps to transparent, decentralized governance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                      {step.isImage ? (
                        <img src="/logoicon.png" alt={step.title} className="h-10 w-10" />
                      ) : (
                        Icon && <Icon className="h-10 w-10 text-white" />
                      )}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-300 to-transparent"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
