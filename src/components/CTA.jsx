import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta-content">
        <div className="cta-bg-glow"></div>
        <h2 className="cta-title">Ready to accelerate your team?</h2>
        <p className="cta-subtitle">
          Join thousands of teams shipping faster with Velocity. Start your free 14-day trial today — no credit card required.
        </p>
        <div className="cta-actions">
          <button className="btn-cta-primary">
            Start Free Trial
            <ArrowRight size={20} />
          </button>
          <button className="btn-cta-secondary">Talk to Sales</button>
        </div>
        <p className="cta-note">✓ 14-day free trial · ✓ No credit card required · ✓ Cancel anytime</p>
      </div>
    </section>
  );
}