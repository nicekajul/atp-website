import React from 'react'
import { Service } from '@/data/services'
import Container from '@/components/layout/Container'
import PricingTable from '@/components/pricing/PricingTable'
import BlackFridayNotice from '@/components/pricing/BlackFridayNotice'
import CustomServiceContent from '@/components/services/CustomServiceContent'
import InlineLeadForm from '@/components/forms/InlineLeadForm'
import DecisionFriction from '@/components/ui/DecisionFriction'
import ServiceProof from '@/components/services/ServiceProof'
import PaymentNote from '@/components/services/PaymentNote'
import JuniorIllustrationShowcase from '@/components/services/JuniorIllustrationShowcase'
import Badge from '@/components/ui/Badge'
import { BLACK_FRIDAY } from '@/data/promos'
import styles from './ServiceDetail.module.css'

interface ServiceDetailProps {
  service: Service
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const t = service.title.toLowerCase()
  const decisionHeadline =
    t.includes('design')    ? 'Find the right design package in 30 seconds'       :
    t.includes('marketing') ? 'Find the right marketing plan in 30 seconds'       :
    t.includes('publishing')? 'Find the perfect publishing package in 30 seconds' :
    t.includes('edit')      ? 'Find the right editing package in 30 seconds'      :
    t.includes('billboard') ? 'Choose your Times Square campaign in 30 seconds'   :
    undefined

  const showBlackFriday = service.slug === BLACK_FRIDAY.serviceSlug

  return (
    <article className={styles.serviceDetail}>
      <header className={styles.hero}>
        <Container>
          <div className={styles.heroInner}>
            <div className={styles.badgeWrapper}>
              <Badge variant="navy">{service.category}</Badge>
            </div>
            <h1 className={styles.title}>{service.title}</h1>
            <p className={styles.tagline}>{service.tagline}</p>
          </div>
        </Container>
      </header>

      <section className={styles.contentSection}>
        <Container>
          <div className={styles.mainContent}>
            <div className={styles.description}>
              <p className={styles.longDesc}>{service.longDescription}</p>
              
              <div className={styles.metaInfo}>
                {service.turnaround && (
                  <div className={styles.metaCard}>
                    <p className={styles.metaCardLabel}>⏱ Turnaround Time</p>
                    <p className={styles.metaCardValue}>{service.turnaround}</p>
                  </div>
                )}
                {service.deliverables && service.deliverables.length > 0 && (
                  <div className={styles.metaCard}>
                    <p className={styles.metaCardLabel}>✦ Deliverables</p>
                    <ul className={styles.metaCardList}>
                      {service.deliverables.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {service.slug === 'authors-tranquility-junior' && <JuniorIllustrationShowcase />}

      {service.packages && service.packages.length > 1 ? (
        <section id="pricing" className={styles.pricingSection}>
          <Container>
            <DecisionFriction customHeadline={decisionHeadline} />
            {showBlackFriday && <BlackFridayNotice />}
            <h2 className={styles.sectionHeading}>Pricing & Packages</h2>
            <PricingTable packages={service.packages} showBlackFriday={showBlackFriday} />
            <PaymentNote inline />

            <div className={styles.leadFormWrapper}>
              <InlineLeadForm submitLabel="Get My Package Quote" showBlackFriday={showBlackFriday} />
            </div>
          </Container>
        </section>
      ) : (
        <section className={styles.customSection}>
          <Container>
            <CustomServiceContent service={service} />
            <PaymentNote inline />
          </Container>
        </section>
      )}

      <ServiceProof serviceType={service.title} />

      {service.faqs && service.faqs.length > 0 && (
        <section className={styles.faqSection}>
          <Container className={styles.faqContainer}>
            <h2 className={styles.sectionHeading}>Frequently Asked Questions</h2>
            <div className={styles.faqs}>
              {service.faqs.map((faq, idx) => (
                <details key={idx} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>{faq.question}</summary>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  )
}
