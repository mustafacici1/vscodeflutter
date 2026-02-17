import { useEffect, useRef } from 'react'
import './Testimonial.css'

function Testimonial() {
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
        <section id="neden-bit3tech" className="testimonial" ref={sectionRef}>
            <div className="container">
                <div className="testimonial-content">
                    <span className="section-label mono reveal">Neden BIT3TECH?</span>
                    <h2 className="testimonial-quote reveal reveal-delay-1">
                        Sizin İçin Ne Fark Yaratıyoruz?
                    </h2>

                    <div className="metrics-bar why-bit3tech reveal reveal-delay-2">
                        <div className="metric-item">
                            <i className="ri-speed-line metric-icon"></i>
                            <span className="metric-label mono">Hızlı Teslim</span>
                        </div>
                        <div className="metric-divider"></div>
                        <div className="metric-item">
                            <i className="ri-quill-pen-line metric-icon"></i>
                            <span className="metric-label mono">Modern Tasarım</span>
                        </div>
                        <div className="metric-divider"></div>
                        <div className="metric-item">
                            <i className="ri-smartphone-line metric-icon"></i>
                            <span className="metric-label mono">Mobil Uyumlu</span>
                        </div>
                        <div className="metric-divider"></div>
                        <div className="metric-item">
                            <i className="ri-chat-1-line metric-icon"></i>
                            <span className="metric-label mono">Doğrudan İletişim</span>
                        </div>
                        <div className="metric-divider"></div>
                        <div className="metric-item">
                            <i className="ri-money-dollar-circle-line metric-icon"></i>
                            <span className="metric-label mono">Uygun Fiyatlı Çözümler</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonial
