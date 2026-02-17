import { useEffect, useRef } from 'react'
import './Capabilities.css'
import CurvedLoop from '../CurvedLoop'

const capabilities = [
    {
        icon: 'ri-building-line',
        title: 'Kurumsal Web Sitesi',
        description: 'Markanızın dijital yüzünü modern ve profesyonel bir tasarımla oluşturuyoruz.'
    },
    {
        icon: 'ri-edit-line',
        title: 'Özel Tasarım Web Sitesi',
        description: 'İşletmenize özel, özgün ve etkileyici tasarımlarla rakiplerinizden ayrışın.'
    },
    {
        icon: 'ri-pages-line',
        title: 'Landing Page',
        description: 'Kampanyalarınız ve özel teklifleriniz için dönüşüm odaklı açılış sayfaları geliştiriyoruz.'
    },
    {
        icon: 'ri-search-line',
        title: 'SEO Uyumlu Altyapı',
        description: 'Arama motorlarında üst sıralarda yer almanız için optimize edilmiş teknik altyapı sağlıyoruz.'
    },
    {
        icon: 'ri-speed-line',
        title: 'Performans Optimizasyonu',
        description: 'Hızlı yükleme süreleri ve akıcı kullanıcı deneyimi ile sitenizin performansını artırıyoruz.'
    },
    {
        icon: 'ri-lifebuoy-line',
        title: 'Teknik Destek',
        description: 'Sitenizin sorunsuz çalışması için sürekli teknik destek ve danışmanlık hizmeti sunuyoruz.'
    }
]

const tools = ['HTML', 'REACT', 'JAVASCRIPT', 'CSS', ]

function Capabilities() {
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
        <section id="capabilities" className="capabilities" ref={sectionRef}>
            <div className="container">
                <div className="capabilities-header reveal">
                    <span className="section-label mono">Hizmetlerimiz</span>
                    <h2 className="capabilities-title">
                        İşletmenizi<br />
                        <span className="accent">Dijitalde Yükseltin</span>
                    </h2>
                </div>

                <div className="cap-grid">
                    {capabilities.map((cap, index) => (
                        <div
                            className={`cap-card ${cap.featured ? 'featured' : ''} reveal reveal-delay-${(index % 3) + 1}`}
                            key={index}
                        >
                            <div className="cap-icon">
                                <i className={cap.icon}></i>
                            </div>
                            <h3 className="cap-title">{cap.title}</h3>
                            <p className="cap-desc">{cap.description}</p>
                        </div>
                    ))}
                </div>

                {/* Tool curved loop */}
                <div className="reveal">
                    <CurvedLoop
                        marqueeText={tools.join(' ✦ ') + ' ✦ '}
                        speed={2}
                        curveAmount={80}
                        direction="left"
                        interactive
                        className="capabilities-loop-text"
                    />
                </div>
            </div>
        </section>
    )
}

export default Capabilities
