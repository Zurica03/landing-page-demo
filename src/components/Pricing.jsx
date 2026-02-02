import React from 'react';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for small teams getting started',
    price: 19,
    features: [
      'Up to 10 team members',
      '100 GB storage',
      'Basic analytics',
      'Email support',
      'Mobile apps'
    ],
    buttonText: 'Get Started',
    featured: false
  },
  {
    name: 'Professional',
    description: 'For growing teams that need more power',
    price: 49,
    features: [
      'Up to 50 team members',
      '1 TB storage',
      'Advanced analytics & AI',
      'Priority support',
      'Custom integrations',
      'Advanced security'
    ],
    buttonText: 'Start Free Trial',
    featured: true
  },
  {
    name: 'Enterprise',
    description: 'Advanced features for large organizations',
    price: null,
    features: [
      'Unlimited team members',
      'Unlimited storage',
      'White-label solution',
      '24/7 dedicated support',
      'Custom contracts & SLA',
      'On-premise deployment'
    ],
    buttonText: 'Contact Sales',
    featured: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Simple, transparent pricing</h2>
          <p className="section-subtitle">
            Choose the plan that fits your team. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({ name, description, price, features, buttonText, featured }) {
  return (
    <div className={`pricing-card ${featured ? 'featured' : ''}`}>
      {featured && <div className="pricing-badge">Most Popular</div>}
      
      <div className="pricing-header">
        <h3 className="pricing-plan">{name}</h3>
        <p className="pricing-description">{description}</p>
      </div>
      
      <div className="pricing-price">
        {price ? (
          <>
            <span className="price-currency">$</span>
            <span className="price-amount">{price}</span>
            <span className="price-period">/month</span>
          </>
        ) : (
          <span className="price-custom">Custom</span>
        )}
      </div>
      
      <ul className="pricing-features">
        {features.map((feature, index) => (
          <li key={index}>
            <Check size={18} /> {feature}
          </li>
        ))}
      </ul>
      
      <button className={`btn-pricing ${featured ? 'primary' : ''}`}>
        {buttonText}
      </button>
    </div>
  );
}