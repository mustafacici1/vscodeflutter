import { useEffect, useRef } from 'react'
import './Hero.css'
import Button from '../Button/Button'

function Hero() {
    const heroRef = useRef(null)

    useEffect(() => {
        const hero = heroRef.current
        if (!hero) return

        const handleMouseMove = (e) => {
            const rect = hero.getBoundingClientRect()
            const x = ((e.clientX - rect.left) / rect.width) * 100
            const y = ((e.clientY - rect.top) / rect.height) * 100
            hero.style.setProperty('--mouse-x', `${x}%`)
            hero.style.setProperty('--mouse-y', `${y}%`)
        }

        hero.addEventListener('mousemove', handleMouseMove)
        return () => hero.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <section className="hero" ref={heroRef}>
            <div className="hero-spotlight"></div>

            <div className="container">
                <div className="hero-content">
                    {/* Eyebrow */}
                    <div className="hero-eyebrow">
                        <span className="eyebrow-line"></span>
                        <span className="mono">Dijital Dünyada Varlığınızı Güçlendirin</span>
                    </div>

                    {/* Main title */}
                    <h1 className="hero-title">
                        Web Tasarım ve Yazılım Çözümleri
                    </h1>

                    {/* Subtitle */}
                    <p className="hero-subtitle">
                        Küçük ve orta ölçekli işletmeler için modern, hızlı ve mobil uyumlu web siteleri geliştiriyoruz.
                        <span className="highlight"> Dijital hedeflerinize ulaşmanıza yardımcı oluyoruz.</span>
                    </p>

                    {/* CTA Group */}
                    <div className="hero-cta">
                        <Button href="#work" variant="primary" magnetic>
                            Teklif Al <i className="ri-arrow-right-line"></i>
                        </Button>
                        <Button href="#contact" variant="ghost">
                            İletişime Geç
                        </Button>
                    </div>


                </div>


            </div>

            {/* Scroll indicator */}
            <div className="hero-scroll">
                <span className="mono">Kaydır</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    )
}

export default Hero
