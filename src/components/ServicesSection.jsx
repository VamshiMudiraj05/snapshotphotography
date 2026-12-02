import { useState } from 'react';
import { servicesList } from '../data/services';
import { useReveal } from '../hooks/useReveal';

export function ServicesSection({ onEnquireService }) {
  const [headerRef, headerVisible] = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesList[activeIndex];

  return (
    <section
      id="services"
      className="services-section"
      aria-labelledby="services-heading"
    >
      <div
        ref={headerRef}
        className={`reveal-block${headerVisible ? ' is-visible' : ''}`}
      >
        <span className="label-sm">06 / Photography &amp; Film Services</span>
        <h2 id="services-heading" className="h2" style={{ marginTop: '8px' }}>
          What We Shoot
        </h2>
      </div>

      <div className="services-layout">
        <ul className="services-list">
          {servicesList.map((service, idx) => (
            <li
              key={service.id}
              className={`service-row${activeIndex === idx ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <span className="service-num">{service.index}</span>
              <div className="service-body">
                <span className="service-tag">{service.shortTag}</span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
              <button
                type="button"
                className="editorial-btn"
                onClick={() => onEnquireService(service.name)}
              >
                Enquire
              </button>
            </li>
          ))}
        </ul>

        <div className="services-preview-sticky" aria-hidden="true">
          <div className="services-preview-frame">
            <img
              key={activeService.image}
              src={activeService.image}
              alt={activeService.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <span className="label-sm">{activeService.name}</span>
            <span className="label-sm">{activeService.index} / 07</span>
          </div>
        </div>
      </div>
    </section>
  );
}
