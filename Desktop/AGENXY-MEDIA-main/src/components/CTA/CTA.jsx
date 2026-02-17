import { useEffect, useRef } from 'react'
import './CTA.css'
import Button from '../Button/Button'

function CTA() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.2 }
        )

        const elements = sectionRef.current?.querySelectorAll('.reveal')
        elements?.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
        <section id="contact" className="cta" ref={sectionRef}>
            <div className="cta-grid-bg"></div>
            <div className="container">
                <div className="cta-content reveal">
                    <span className="section-label mono">İletişim</span>
                    <h2 className="cta-title">
                        Hayalinizdeki Web Sitesi Sadece Bir Tık Uzağınızda.
                    </h2>
                    <p className="cta-description">
                        İşletmenizi dijitalde büyütmek ve potansiyel müşterilerinize ulaşmak için ilk adımı atın. Hemen iletişime geçin, size özel çözümlerle dijitaldeki yerinizi sağlamlaştıralım.
                    </p>
                </div>

                <div className="cta-form reveal reveal-delay-1">
                    <div className="form-actions">
                        <Button href="https://docs.google.com/forms/d/e/1FAIpQLScjC-VOJv4SNjeogBygn-7835rm7e_IgZZO4vGr6khEcfh4Zw/viewform?usp=dialog" target="_blank" rel="noopener noreferrer" variant="primary">
                            Hemen Teklif Al <i className="ri-arrow-right-line"></i>
                        </Button>
                        <span className="form-note mono">
                            veya doğrudan e-posta gönderin: <a href="mailto:mustafa.cici12@hotmail.com">mustafa.cici12@hotmail.com</a>
                        </span>
                    </div>
                </div>

                {/* Quick links */}
                <div className="cta-links reveal reveal-delay-2">
                    <a href="https://www.instagram.com/bit3.tech/" target="_blank" rel="noopener noreferrer" className="cta-link">
                        <i className="ri-instagram-line"></i>
                        <span>Instagram</span>
                    </a>

                </div>
            </div>
        </section>
    )
}

export default CTA
