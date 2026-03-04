import { motion } from 'framer-motion'
import { MapPinned, Bell, IndianRupee, Sun, ShieldCheck } from 'lucide-react'

const features = [
    {
        icon: <MapPinned size={24} />,
        title: 'Live Map & Search',
        description: 'Search by stops to find every Private and KSRTC bus around you. Watch them move in real-time on our live map — no more guessing.',
        highlighted: false,
    },
    {
        icon: <Bell size={24} />,
        title: 'Dual Alert System',
        description: 'Get notified before you reach your boarding stop and again before your destination. Never miss your stop, even if you doze off.',
        highlighted: false,
    },
    {
        icon: <IndianRupee size={24} />,
        title: 'Accurate Fare Info',
        description: 'Know exactly how much your journey costs before you board. No surprises, no arguments — just transparent pricing.',
        highlighted: false,
    },
    {
        icon: <Sun size={24} />,
        title: "'Sit in Shade'",
        description: "Our signature feature. Ride Mitra tells you which side of the bus to sit on to avoid Kerala's fierce afternoon sun. Travel smart, travel cool.",
        highlighted: true,
        badge: '✨ Only on Ride Mitra',
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
}

export default function Features() {
    return (
        <section className="features section" id="features">
            <div className="container">
                <motion.div
                    className="features-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Features</span>
                    <h2>Everything you need for a smoother commute</h2>
                    <p style={{ marginTop: '12px' }}>
                        From live tracking to local wisdom — we built the tools Kerala commuters actually need.
                    </p>
                </motion.div>

                <motion.div
                    className="features-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            className={`feature-card ${feature.highlighted ? 'highlighted' : ''}`}
                            variants={cardVariants}
                        >
                            {feature.badge && <div className="feature-badge">{feature.badge}</div>}
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
