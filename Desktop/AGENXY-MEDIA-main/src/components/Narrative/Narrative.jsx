import { useEffect, useRef } from 'react'
import './Narrative.css'



function Narrative() {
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
            { threshold: 0.1, rootMargin: '-50px' }
        )

        const elements = sectionRef.current?.querySelectorAll('.reveal')
        elements?.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return (
<section id="hakkimizda" className="narrative" ref={sectionRef}>
    <div className="container">
        {/* Section header */}
        <div className="narrative-header reveal">
            <span className="section-label mono">Hakkımızda</span>
            <h2 className="narrative-title">
                BIT3TECH: Dijital Kimliğinizin Mimarı
            </h2>
        </div>

        {/* About Content */}
        <div className="about-content reveal reveal-delay-1">
            <p className="about-desc">
                Biz, dijital dünyada markaların sadece var olması değil, güçlü ve etkili bir şekilde konumlanması gerektiğine inanarak yola çıkan iki girişimciyiz. 
                BIT3TECH’i; küçük ve orta ölçekli işletmelerin dijitalde hak ettiği görünürlüğe ulaşması için kurduk.
            </p>
            <p className="about-desc">
                Bizim için bir web sitesi sadece tasarım değildir; markanızın dijital vitrini, güven inşa eden yüzü ve büyüme stratejisinin temel taşıdır. 
                Modern, hızlı ve tamamen mobil uyumlu web siteleri geliştirirken; aynı zamanda kullanıcı deneyimini, marka algısını ve dönüşüm odaklı yapıyı ön planda tutuyoruz.
            </p>
            <p className="about-desc">
                Her projeye bir iş değil, bir ortaklık olarak yaklaşıyoruz. Şeffaf iletişim, stratejik bakış açısı ve profesyonel dokunuşlarla markanızı dijital dünyada bir adım öne taşıyor; birlikte sürdürülebilir bir büyüme inşa ediyoruz.
            </p>
        </div>
    </div>
</section>


    )
}

export default Narrative
