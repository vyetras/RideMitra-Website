import { motion } from 'framer-motion'
import { Search, MapPin, BellRing } from 'lucide-react'

const steps = [
    {
        number: '01',
        icon: <Search size={28} />,
        title: 'Search Your Stop',
        description: 'Type in your bus stop and instantly see all available Private and KSRTC buses heading your way.',
    },
    {
        number: '02',
        icon: <MapPin size={28} />,
        title: 'Track in Real-Time',
        description: 'Watch your bus on a live map. Know exactly where it is and when it will reach you — down to the minute.',
    },
    {
        number: '03',
        icon: <BellRing size={28} />,
        title: 'Ride with Confidence',
        description: 'Board your bus, relax, and let Ride Mitra alert you before your stops. We handle the navigation.',
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15 },
    },
}

const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
}

export default function HowItWorks() {
    return (
        <section className="how-it-works section" id="how-it-works">
            <div className="container">
                <motion.div
                    className="how-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">How It Works</span>
                    <h2>Three steps to a better commute</h2>
                    <p style={{ marginTop: '12px' }}>
                        Simple enough for your grandmother, smart enough for a tech enthusiast.
                    </p>
                </motion.div>

                <motion.div
                    className="steps-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {steps.map((step, i) => (
                        <motion.div key={i} className="step-card" variants={stepVariants}>
                            <div className="step-number">{step.number}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
