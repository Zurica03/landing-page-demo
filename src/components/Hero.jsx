import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-badge fade-in-up" style={{ animationDelay: '0.1s' }}>
          <Star size={14} />
          <span>Trusted by 50,000+ teams worldwide</span>
        </div>
        
        <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.2s' }}>
          Ship products <span className="gradient-text">10x faster</span> with intelligent automation
        </h1>
        
        <p className="hero-subtitle fade-in-up" style={{ animationDelay: '0.3s' }}>
          Velocity combines powerful project management, real-time collaboration, and AI-driven insights to help your team deliver exceptional results without the chaos.
        </p>
        
        <div className="hero-cta fade-in-up" style={{ animationDelay: '0.4s' }}>
          <button className="btn-hero">
            Start Free Trial
            <ArrowRight size={20} />
          </button>
          <button className="btn-hero-secondary">
            Watch Demo
          </button>
        </div>
        
        <div className="hero-stats fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="stat">
            <div className="stat-value">10M+</div>
            <div className="stat-label">Tasks Completed</div>
          </div>
          <div className="stat">
            <div className="stat-value">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat">
            <div className="stat-value">4.9/5</div>
            <div className="stat-label">User Rating</div>
          </div>
        </div>

        <div className="hero-image fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="dashboard-mockup">
            <div className="mockup-header">
              <div className="mockup-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="mockup-content">
              <div className="mockup-sidebar">
                <div className="mockup-item active"></div>
                <div className="mockup-item"></div>
                <div className="mockup-item"></div>
                <div className="mockup-item"></div>
              </div>
              <div className="mockup-main">
                <div className="mockup-cards">
                  <div className="mockup-card"></div>
                  <div className="mockup-card"></div>
                  <div className="mockup-card"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}