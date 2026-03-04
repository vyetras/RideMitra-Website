import { motion } from 'framer-motion'
import { Phone, ShieldAlert, Car } from 'lucide-react'

const helplines = [
    {
        icon: <Phone size={24} />,
        title: "Women's Helpline",
        description: 'Dedicated safety line for women commuters — always reachable.',
    },
    {
        icon: <ShieldAlert size={24} />,
        title: 'Child Helpline',
        description: 'Immediate support for child safety concerns during travel.',
    },
    {
        icon: <Car size={24} />,
        title: 'MVD Helpline',
        description: 'Direct access to Motor Vehicle Department for road emergencies.',
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
}

export default function Emergency() {
    return (
        <section className="emergency section" id="safety">
            <div className="container">
                <motion.div
                    className="emergency-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Safety First</span>
                    <h2>Help is always one tap away</h2>
                    <p style={{ marginTop: '12px' }}>
                        Because your safety matters more than reaching on time.
                        In-app emergency contacts, always accessible.
                    </p>
                </motion.div>

                <motion.div
                    className="emergency-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {helplines.map((h, i) => (
                        <motion.div key={i} className="emergency-card" variants={cardVariants}>
                            <div className="emergency-icon">{h.icon}</div>
                            <h3>{h.title}</h3>
                            <p>{h.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
