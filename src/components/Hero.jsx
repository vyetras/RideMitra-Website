import { motion } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'

export default function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="hero-bg-image">
                <img src="/hero-bg.png" alt="KSRTC bus winding through the misty mountains of Wayanad, Kerala" />
                <div className="hero-bg-overlay"></div>
            </div>

            <div className="container hero-inner">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <div className="hero-badge">
                        <span className="dot"></span>
                        Built for Kerala
                    </div>

                    <h1 className="hero-title">
                        Navigate Kerala<br />
                        <span className="highlight">Like a Local Pro.</span>
                    </h1>

                    <p className="hero-subtitle">
                        Real-time tracking for every Private and KSRTC bus in Kerala.
                        Know exactly where your bus is, when it arrives, and even
                        which side to sit on to avoid the sun.
                    </p>

                    <div className="hero-actions">
                        <a href="#cta" className="btn-primary">
                            <MapPin size={18} />
                            Launching Soon
                        </a>
                        <a href="#features" className="btn-secondary">
                            Explore Features
                            <ArrowRight size={16} />
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <div className="hero-stat-value">1000+</div>
                            <div className="hero-stat-label">Bus Routes Covered</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-value">Real-time</div>
                            <div className="hero-stat-label">Live GPS Tracking</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-value">24/7</div>
                            <div className="hero-stat-label">Emergency Helplines</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
