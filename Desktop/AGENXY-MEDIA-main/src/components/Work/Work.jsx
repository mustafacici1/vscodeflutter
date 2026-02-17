import { useEffect, useRef } from 'react'
import './Work.css'
import Button from '../Button/Button'

const workItems = [
    {
        index: '01',
        title: 'AIRMAX ISI POMPASI',
        category: 'WEBSITE',
        metric: '1M+ Erişim',
        href: 'https://airmaxtr.com',
        description: 'Eskişehir merkezli ısı pompası satışı yapan şirket için geliştirmiş olduğumuz profosyonel site'
    },
    {
        index: '02',
        title: 'SIMIT TEKNESİ',
        category: 'WEBSITE',
        metric: 'GÖRÜNÜRLÜK',
        href: 'https://www.simitteknesinazilli.com',
        description: 'Aydın, Nazilli  ilçesinde bulunan Simit Teknesi için yapmış olduğumuz site.'
    },
    {
        index: '03',
        title: 'Zeytuni',
        category: 'Menu',
        metric: 'Admin Panel/ Menu',
        href: 'https://zeytuni.site',
        description: 'İzmir Foça ilçesinde buluan restorant için admin paneli olan menü sitemiz.'
    },
    {
        index: '04',
        title: 'SAHADAYIZ',
        category: 'Mobil Uygulama',
        metric: 'OTOMASYON SİSTEMİ',
        href: 'https://sahadayiz-3bdfb.web.app',
        description: 'Halısahalar için geliştirdiğimiz mobil uygulamamız'
    }
]

function Work() {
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
        <section id="work" className="work" ref={sectionRef}>
            <div className="container">
                <div className="work-header reveal">
                    <div className="work-header-left">
                        <span className="section-label mono">Seçilmiş Çalışmalar</span>
                        <h2 className="work-title">
                            Transformations<br />
                            <span className="text-muted">Performans gösteren dönüşümler</span>
                        </h2>
                    </div>
                    <Button
                        href="https://drive.google.com/drive/folders/1RJ9J3ZQAHWlyDXyg43mF1DDZFYRB2HfD"
                        target="_blank"
                    >
                        Tüm Portföy <i className="ri-external-link-line"></i>
                    </Button>
                </div>

                <div className="work-grid">
                    {workItems.map((item, idx) => (
                        <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`work-item reveal reveal-delay-${idx + 1}`}
                            key={item.index}
                        >
                            <div className="work-item-header">
                                <span className="work-index mono">{item.index}</span>
                                <div className="work-meta">
                                    <span className="work-category">{item.category}</span>
                                    <span className="work-metric mono">{item.metric}</span>
                                </div>
                            </div>
                            <h3 className="work-item-title">{item.title}</h3>
                            <p className="work-item-desc">{item.description}</p>
                            <div className="work-item-arrow">
                                <i className="ri-arrow-right-up-line"></i>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Work
