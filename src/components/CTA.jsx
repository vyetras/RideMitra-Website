import { motion } from 'framer-motion'
import { Rocket, Smartphone, Monitor } from 'lucide-react'

export default function CTA() {
    return (
        <section className="cta-section section" id="cta">
            <div className="container">
                <motion.div
                    className="cta-inner"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="section-label" style={{ color: '#90A959' }}>
                        Almost There
                    </span>
                    <h2>Ready to ride smarter?</h2>
                    <p>
                        Ride Mitra is launching soon across Kerala. Be among the first
                        to experience a commute that actually works for you.
                    </p>

                    <div className="cta-coming-soon">
                        <Rocket size={20} />
                        Coming Soon
                    </div>

                    <div className="cta-platforms">
                        <div className="cta-platform">
                            <Smartphone size={16} />
                            Android
                        </div>
                        <div className="cta-platform">
                            <Smartphone size={16} />
                            iOS
                        </div>
                        <div className="cta-platform">
                            <Monitor size={16} />
                            Web
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
