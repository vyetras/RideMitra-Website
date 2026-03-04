export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-logo">
                    <img src="/logo.png" alt="Ride Mitra" />
                    <span>RideMitra</span>
                </div>

                <p className="footer-tagline">Ride Easy... Mitra Has Got You!</p>

                <ul className="footer-links">
                    <li><a href="#features">Features</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#safety">Safety</a></li>
                </ul>
            </div>
        </footer>
    )
}
