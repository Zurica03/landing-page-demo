import React from 'react';
import { Zap, Shield, TrendingUp, Users, Check } from 'lucide-react';

const featuresData = [
  {
    icon: Zap,
    color: 'purple',
    title: 'Lightning Fast',
    description: 'Experience instant load times and real-time updates. Our infrastructure is built for speed, handling millions of operations per second.',
    features: [
      'Sub-100ms response times',
      'Real-time collaboration',
      'Offline-first architecture'
    ]
  },
  {
    icon: Shield,
    color: 'blue',
    title: 'Enterprise Security',
    description: 'Bank-level encryption, SOC 2 Type II certified, and GDPR compliant. Your data is protected by the same security used by Fortune 500 companies.',
    features: [
      'AES-256 encryption',
      'SSO & 2FA support',
      'Role-based access control'
    ]
  },
  {
    icon: TrendingUp,
    color: 'green',
    title: 'AI-Powered Insights',
    description: 'Let AI handle the busywork. Get intelligent suggestions, automated workflows, and predictive analytics that help you stay ahead.',
    features: [
      'Smart task prioritization',
      'Automated reporting',
      'Predictive analytics'
    ]
  },
  {
    icon: Users,
    color: 'orange',
    title: 'Team Collaboration',
    description: 'Built for teams of all sizes. Share, comment, and collaborate in real-time with an interface everyone will love.',
    features: [
      'Unlimited team members',
      'Video calls & screen sharing',
      'Shared workspaces'
    ]
  }
];

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Everything you need to move faster</h2>
          <p className="section-subtitle">
            Built for modern teams who refuse to compromise on speed or quality
          </p>
        </div>

        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, color, title, description, features }) {
  return (
    <div className="feature-card">
      <div className={`feature-icon ${color}`}>
        <Icon size={24} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      <ul className="feature-list">
        {features.map((feature, index) => (
          <li key={index}>
            <Check size={16} /> {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}