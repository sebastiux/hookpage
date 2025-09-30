// src/sections/Servicios/Servicios.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  iconConcepto,
  iconMobiliario,
  iconAmbientacion,
  iconCatering,
  iconGiftings
} from '../../assets/images/icons';
import './Servicios.scss';

gsap.registerPlugin(ScrollTrigger);

const Servicios = () => {
  const sectionRef = useRef(null);
  const [activePhase, setActivePhase] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState(0);

  const phases = [
    {
      id: 'concepto',
      number: '01',
      title: 'CONCEPTO',
      icon: iconConcepto,
      tagline: 'La chispa inicial',
      description: 'Transformamos tu visión en una experiencia única',
      services: [
        'Brief creativo',
        'Investigación de marca',
        'Desarrollo conceptual',
        'Storytelling del evento'
      ]
    },
    {
      id: 'estrategia',
      number: '02',
      title: 'ESTRATEGIA',
      icon: iconMobiliario,
      tagline: 'El mapa del éxito',
      description: 'Diseñamos cada detalle para garantizar la perfección',
      services: [
        'Selección de venue',
        'Timeline del evento',
        'Gestión de presupuesto',
        'Coordinación de proveedores'
      ]
    },
    {
      id: 'diseno',
      number: '03',
      title: 'DISEÑO',
      icon: iconAmbientacion,
      tagline: 'Arte visual',
      description: 'Creamos atmósferas que cautivan los sentidos',
      services: [
        'Diseño espacial',
        'Escenografía',
        'Iluminación ambiental',
        'Experiencia sensorial'
      ]
    },
    {
      id: 'produccion',
      number: '04',
      title: 'PRODUCCIÓN',
      icon: iconCatering,
      tagline: 'Haciendo realidad',
      description: 'Materializamos cada elemento con precisión',
      services: [
        'Construcción y montaje',
        'Instalación técnica',
        'Decoración detallada',
        'Pruebas finales'
      ]
    },
    {
      id: 'ejecucion',
      number: '05',
      title: 'EJECUCIÓN',
      icon: iconConcepto,
      tagline: 'El gran momento',
      description: 'Orquestamos cada instante para crear magia',
      services: [
        'Coordinación integral',
        'Gestión de staff',
        'Experiencia VIP',
        'Documentación'
      ]
    }
  ];

  useEffect(() => {
    // Detectar móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const ctx = gsap.context(() => {
      // Animaciones de entrada
      gsap.fromTo('.servicios__header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );

      gsap.fromTo('.servicios__line',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: 'power2.inOut', delay: 0.3 }
      );

      gsap.fromTo('.servicios__content',
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 0.8 }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const navigateToPhase = (index) => {
    if (index === activePhase || index < 0 || index >= phases.length) return;
    
    const direction = index > activePhase ? 1 : -1;
    
    // Animación de salida
    gsap.to('.servicios__phase-content', {
      opacity: 0,
      x: direction * -30,
      duration: 0.2,
      onComplete: () => {
        setActivePhase(index);
        
        // Animación de entrada
        gsap.fromTo('.servicios__phase-content',
          { opacity: 0, x: direction * 30 },
          { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out' }
        );
        
        // Animar servicios
        gsap.fromTo('.servicios__service',
          { opacity: 0, y: 20 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.3, 
            stagger: 0.1, 
            delay: 0.2,
            ease: 'power2.out' 
          }
        );
      }
    });
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0 && activePhase < phases.length - 1) {
        navigateToPhase(activePhase + 1);
      } else if (diff < 0 && activePhase > 0) {
        navigateToPhase(activePhase - 1);
      }
    }
  };

  const currentPhase = phases[activePhase];

  return (
    <section 
      className="servicios" 
      id="servicios" 
      ref={sectionRef}
      onTouchStart={isMobile ? handleTouchStart : undefined}
      onTouchEnd={isMobile ? handleTouchEnd : undefined}
    >
      <div className="container">
        {/* Header */}
        <div className="servicios__header">
          <p className="servicios__description">
            Nos dedicamos a la conceptualización, producción,<br />
            ejecución de eventos y experiencias.
          </p>
          <h2 className="servicios__title">METODOLOGÍA</h2>
          <div className="servicios__line"></div>
        </div>

        {/* Timeline Navigation - Desktop */}
        {!isMobile && (
          <div className="servicios__timeline">
            <div className="servicios__timeline-track">
              <div 
                className="servicios__timeline-progress"
                style={{ height: `${(activePhase / (phases.length - 1)) * 100}%` }}
              ></div>
            </div>
            <div className="servicios__phases">
              {phases.map((phase, index) => (
                <div
                  key={phase.id}
                  className={`servicios__phase-nav ${activePhase === index ? 'active' : ''}`}
                  onClick={() => navigateToPhase(index)}
                >
                  <div className="servicios__phase-dot">
                    <span>{phase.number}</span>
                  </div>
                  <span className="servicios__phase-label">{phase.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="servicios__content">
          {/* Mobile Navigation Dots */}
          {isMobile && (
            <div className="servicios__mobile-nav">
              {phases.map((_, index) => (
                <button
                  key={index}
                  className={`servicios__mobile-dot ${activePhase === index ? 'active' : ''}`}
                  onClick={() => navigateToPhase(index)}
                  aria-label={`Ir a fase ${index + 1}`}
                />
              ))}
            </div>
          )}

          <div className="servicios__phase-content">
            {/* Icon and Number */}
            <div className="servicios__phase-header">
              <div className="servicios__icon-box">
                <img src={currentPhase.icon} alt={currentPhase.title} />
              </div>
              <div className="servicios__phase-number-large">
                {currentPhase.number}
              </div>
            </div>

            {/* Phase Info */}
            <div className="servicios__phase-info">
              <h3 className="servicios__phase-title">{currentPhase.title}</h3>
              <p className="servicios__phase-tagline">{currentPhase.tagline}</p>
              <p className="servicios__phase-description">{currentPhase.description}</p>
            </div>

            {/* Services */}
            <div className="servicios__services-grid">
              {currentPhase.services.map((service, idx) => (
                <div key={idx} className="servicios__service">
                  <span className="servicios__service-bullet">→</span>
                  <span className="servicios__service-text">{service}</span>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="servicios__arrows">
              <button
                className="servicios__arrow servicios__arrow--prev"
                onClick={() => navigateToPhase(activePhase - 1)}
                disabled={activePhase === 0}
              >
                ←
              </button>
              <span className="servicios__counter">
                {activePhase + 1} / {phases.length}
              </span>
              <button
                className="servicios__arrow servicios__arrow--next"
                onClick={() => navigateToPhase(activePhase + 1)}
                disabled={activePhase === phases.length - 1}
              >
                →
              </button>
            </div>
          </div>

          {/* Mobile Swipe Hint */}
          {isMobile && (
            <div className="servicios__swipe-hint">
              ← Desliza para navegar →
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="servicios__cta">
          <p>"Cada evento cuenta una historia única"</p>
          <button 
            onClick={() => {
              document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            CREAR MI EVENTO
          </button>
        </div>
      </div>
    </section>
  );
};

export default Servicios;