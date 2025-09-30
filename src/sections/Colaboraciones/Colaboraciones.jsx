// src/sections/Colaboraciones/Colaboraciones.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  logoMalayerbaNegro,
  logoYvesRocher,
  logoAstonMartin,
  logoLamborghiniNegro,
  logoOmoda,
  logoOppoNegro,
  logoHonorNegro,
  logoBoggiMilano,
  logoAerieNegro,
  logoPorchelegoNegro
} from '../../assets/images/logo';
import './Colaboraciones.scss';

gsap.registerPlugin(ScrollTrigger);

const Colaboraciones = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);
  const logosRef = useRef([]);
  const [hoveredLogo, setHoveredLogo] = useState(null);

  const colaboradores = [
    { id: 'honor', logo: logoHonorNegro, name: 'Honor' },
    { id: 'lamborghini', logo: logoLamborghiniNegro, name: 'Lamborghini' },
    { id: 'malayerba', logo: logoMalayerbaNegro, name: 'Malayerba' },
    { id: 'yvesrocher', logo: logoYvesRocher, name: 'Yves Rocher' },
    { id: 'omoda', logo: logoOmoda, name: 'Omoda' },
    { id: 'astonmartin', logo: logoAstonMartin, name: 'Aston Martin' },
    { id: 'oppo', logo: logoOppoNegro, name: 'Oppo' },
    { id: 'boggi', logo: logoBoggiMilano, name: 'Boggi Milano' },
    { id: 'aerie', logo: logoAerieNegro, name: 'Aerié' },
    { id: 'porsche', logo: logoPorchelegoNegro, name: 'Porsche' }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(titleRef.current,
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
            trigger: titleRef.current,
            start: 'top 80%',
          }
        }
      );

      // Animate line
      gsap.fromTo('.proyectos__line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.proyectos__line',
            start: 'top 80%',
          }
        }
      );

      // Animate logos with stagger from center
      ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(logosRef.current,
            {
              opacity: 0,
              scale: 0.9,
              y: 20
            },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.6,
              stagger: {
                amount: 0.8,
                grid: 'auto',
                from: 'center'
              },
              ease: 'power3.out'
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleLogoHover = (index) => {
    setHoveredLogo(index);
    
    // Efecto en el logo hover
    gsap.to(logosRef.current[index], {
      scale: 1.1,
      duration: 0.3,
      ease: 'power2.out'
    });

    // Efecto en los demás logos
    logosRef.current.forEach((logo, i) => {
      if (i !== index && logo) {
        gsap.to(logo, {
          opacity: 0.4,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  };

  const handleLogoLeave = () => {
    setHoveredLogo(null);
    
    // Reset todos los logos
    logosRef.current.forEach((logo) => {
      if (logo) {
        gsap.to(logo, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  };

  return (
    <section className="colaboraciones" id="colaboraciones" ref={sectionRef}>
      <div className="container">
        <div className="colaboraciones__header">
          <h2 className="colaboraciones__title" ref={titleRef}>
            COLABORACIONES
          </h2>
          <div className="proyectos__line"></div>
        </div>

        <div className="colaboraciones__content">
          <div className="colaboraciones__grid" ref={gridRef}>
            {colaboradores.map((colaborador, index) => (
              <div 
                key={colaborador.id} 
                className="colaboraciones__item"
                ref={el => logosRef.current[index] = el}
                onMouseEnter={() => handleLogoHover(index)}
                onMouseLeave={handleLogoLeave}
              >
                <img 
                  src={colaborador.logo} 
                  alt={colaborador.name}
                  className="colaboraciones__logo"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Colaboraciones;