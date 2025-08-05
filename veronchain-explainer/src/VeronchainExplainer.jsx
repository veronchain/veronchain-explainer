
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function VeronchainExplainer() {
  const [step, setStep] = useState(0);
  const sections = [
    {
      title: 'What Is Veronchain?',
      content:
        'Veronchain is the first fully AI-powered, crypto-native carbon protocol. It automates carbon credit verification using satellite data, machine learning, and blockchain — issuing credits on-chain in real time. No delays. No gatekeepers. Just verified climate impact at Web3 speed.',
    },
    {
      title: 'The Problem',
      content:
        'The carbon market is broken. Projects face 1–3 year delays. Verification is manual, expensive, and opaque. Buyers can’t trust what they’re buying. Veronchain fixes it.',
    },
    {
      title: 'The Veronchain Solution',
      content:
        'AI monitors forests with satellite data. Smart rules verify impact. Credits are issued automatically via smart contracts — with every step logged on-chain and traceable.',
    },
    {
      title: 'Token Model',
      content:
        '$VERO is the fuel that powers the system. It covers fees, supports staking, governance, and has deflationary burn mechanics. vCredits are the verified carbon tokens issued on-chain.',
    },
    {
      title: 'Tech Stack',
      content:
        'Built with AI/ML (PyTorch, Transformers), geospatial tools (Sentinel-2, PlanetScope), smart contracts (Polygon), and modern web tech (React, Tailwind, IPFS).',
    },
    {
      title: 'Why It Matters',
      content:
        'This is Stripe meets Chainlink for carbon. We’re not wrapping legacy credits. We’re building the Layer 0 for climate finance — programmable, verifiable, unstoppable.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prevStep) => (prevStep + 1) % sections.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [sections.length]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl text-center"
      >
        <h2 className="text-3xl font-bold mb-4 text-orange-500">{sections[step].title}</h2>
        <p className="text-lg leading-relaxed">{sections[step].content}</p>
      </motion.div>
      <div className="flex mt-10 space-x-2">
        {sections.map((_, idx) => (
          <span
            key={idx}
            className={\`h-2 w-2 rounded-full \${idx === step ? 'bg-orange-500' : 'bg-gray-600'}\`}
          />
        ))}
      </div>
    </div>
  );
}
