// src/sections/Servicios/Servicios.jsx
import React, { useEffect, useRef } from 'react';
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
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const servicesRef = useRef([]);

  const servicios = [
    {
      id: 'concepto',
      name: 'Concepto',
      icon: iconConcepto
    },
    {
      id: 'mobiliario',
      name: 'Mobiliario',
      icon: iconMobiliario
    },
    {
      id: 'ambientacion',
      name: 'Ambientación',
      icon: iconAmbientacion
    },
    {
      id: 'catering',
      name: 'Catering',
      icon: iconCatering
    },
    {
      id: 'giftings',
      name: 'Giftings',
      icon: iconGiftings
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate description
      gsap.fromTo(descriptionRef.current,
        { 
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: descriptionRef.current,
            start: 'top 80%',
          }
        }
      );

      // Animate title
      gsap.fromTo(titleRef.current,
        { 
          scaleX: 0,
          opacity: 0
        },
        {
          scaleX: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 75%',
          }
        }
      );

      // Animate services with stagger
      gsap.fromTo(servicesRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="servicios" id="servicios" ref={sectionRef}>
      <div className="container">
        <div className="servicios__header">
          <p className="servicios__description" ref={descriptionRef}>
            Nos dedicamos a la conceptualización, producción,<br />
            ejecución de eventos y experiencias.
          </p>
          
          <h2 className="servicios__title" ref={titleRef}>
            SERVICIOS
          </h2>
          <div className="proyectos__line"></div>
        </div>

        <div className="servicios__grid">
          {servicios.map((servicio, index) => (
            <div 
              key={servicio.id} 
              className="servicios__item"
              ref={el => servicesRef.current[index] = el}
            >
              <div className="servicios__icon-wrapper">
                <img 
                  src={servicio.icon} 
                  alt={servicio.name}
                  className="servicios__icon"
                />
              </div>
              <h3 className="servicios__name">{servicio.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;