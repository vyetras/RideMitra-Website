import { motion } from 'framer-motion'
import { Heart, Zap, Users } from 'lucide-react'

const values = [
    {
        icon: <Heart size={20} />,
        title: 'Made in Kerala, for Kerala',
        description: "We're not a Silicon Valley clone. We understand monsoon delays, tea garden routes, and the rhythm of Kerala's roads.",
    },
    {
        icon: <Zap size={20} />,
        title: 'Technology That Cares',
        description: 'From our Sit in Shade feature to real-time SOS, every innovation is driven by genuine concern for commuter well-being.',
    },
    {
        icon: <Users size={20} />,
        title: 'Community First',
        description: 'Built by a team that rides these buses. We listen to commuters, students, workers — the people who move Kerala.',
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
}

const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    },
}

export default function About() {
    return (
        <section className="about section" id="about">
            <div className="container about-grid">
                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="section-label">Our Story</span>
                    <h2>Your Mitra on every road in Kerala</h2>
                    <p>
                        Ride Mitra was born out of a simple frustration — standing at a bus stop in Kerala
                        with no clue when the next bus would arrive. We knew there had to be a better way.
                    </p>
                    <p>
                        So we built it. A companion — a <em>Mitra</em> — that knows every route, every stop,
                        and every bus. Whether you're a student catching the morning KSRTC, a professional
                        navigating rush hour, or a traveler exploring Kerala's backroads, Ride Mitra is
                        always by your side.
                    </p>
                </motion.div>

                <motion.div
                    className="about-values"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {values.map((value, i) => (
                        <motion.div key={i} className="about-value-item" variants={itemVariants}>
                            <div className="about-value-icon">{value.icon}</div>
                            <div>
                                <h4>{value.title}</h4>
                                <p>{value.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
