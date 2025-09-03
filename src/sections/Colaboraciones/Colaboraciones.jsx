// src/sections/Colaboraciones/Colaboraciones.jsx
import React, { useEffect, useRef } from 'react';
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
  const row1Ref = useRef([]);
  const row2Ref = useRef([]);

  const colaboradores = {
    fila1: [
      { id: 'omoda', logo: logoOmoda, name: 'Omoda' },
      { id: 'oppo', logo: logoOppoNegro, name: 'Oppo' },
      { id: 'honor', logo: logoHonorNegro, name: 'Honor' },
      { id: 'boggi', logo: logoBoggiMilano, name: 'Boggi Milano' },
      { id: 'aerie', logo: logoAerieNegro, name: 'Aerié' },
      { id: 'porsche', logo: logoPorchelegoNegro, name: 'Porsche' }
    ],
    fila2: [
      { id: 'malayerba', logo: logoMalayerbaNegro, name: 'Malayerba' },
      { id: 'yvesrocher', logo: logoYvesRocher, name: 'Yves Rocher' },
      { id: 'astonmartin', logo: logoAstonMartin, name: 'Aston Martin' },
      { id: 'lamborghini', logo: logoLamborghiniNegro, name: 'Lamborghini' }
    ]
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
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
            start: 'top 80%',
          }
        }
      );

      // Animate first row
      gsap.fromTo(row1Ref.current,
        {
          opacity: 0,
          x: -30
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );

      // Animate second row
      gsap.fromTo(row2Ref.current,
        {
          opacity: 0,
          x: 30
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
          {/* Primera fila - 6 logos */}
          <div className="colaboraciones__row colaboraciones__row--full">
            {colaboradores.fila1.map((colaborador, index) => (
              <div 
                key={colaborador.id} 
                className="colaboraciones__logo-wrapper"
                ref={el => row1Ref.current[index] = el}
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

          {/* Segunda fila - 4 logos centrados */}
          <div className="colaboraciones__row colaboraciones__row--centered">
            {colaboradores.fila2.map((colaborador, index) => (
              <div 
                key={colaborador.id} 
                className="colaboraciones__logo-wrapper"
                ref={el => row2Ref.current[index] = el}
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