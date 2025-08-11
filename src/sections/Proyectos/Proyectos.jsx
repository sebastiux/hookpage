// src/sections/Proyectos/Proyectos.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectModal from '../../components/ProjectModal';
import {
  logoHonorNegro,
  logoLamborghiniNegro,
  logoNespressoNegro,
  logoSheinNegro
} from '../../assets/images/logo';
import {
  projectHonorPortada,
  projectHonorHook1,
  projectHonorHook2,
  projectHonorHook3,
  projectHonorHook4,
  projectHonorHook5,
  projectLamborghiniPortada,
  projectLamborghiniHook1,
  projectLamborghiniHook2,
  projectLamborghiniHook3,
  projectLamborghiniHook4,
  projectLamborghiniHook5,
  projectLamborghiniHook6,
  projectNespressoPortada,
  projectNespressoHook1,
  projectNespressoHook2,
  projectNespressoHook3,
  projectNespressoHook4,
  projectNespressoHook5,
  projectNespressoHook6,
  projectSheinPortadaHero,
  projectSheinHero,
  projectSheinHero1,
  projectSheinHero2,
  projectSheinHero3,
  projectSheinHero4
} from '../../assets/images/projects';
import './Proyectos.scss';

gsap.registerPlugin(ScrollTrigger);

const Proyectos = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStory, setCurrentStory] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const projects = [
    {
      id: 'honor',
      name: 'Honor',
      logo: logoHonorNegro,
      image: projectHonorPortada,
      galleryImages: [
        projectHonorHook1,
        projectHonorHook2,
        projectHonorHook3,
        projectHonorHook4,
        projectHonorHook5
      ],
      description: 'Experiencia exclusiva de lanzamiento de producto.',
      brandColor: '#4169E1'
    },
    {
      id: 'lamborghini',
      name: 'Lamborghini',
      logo: logoLamborghiniNegro,
      image: projectLamborghiniPortada,
      galleryImages: [
        projectLamborghiniHook1,
        projectLamborghiniHook2,
        projectLamborghiniHook3,
        projectLamborghiniHook4,
        projectLamborghiniHook5,
        projectLamborghiniHook6
      ],
      description: 'Evento de presentación con experiencia inmersiva.',
      brandColor: '#000000'
    },
    {
      id: 'nespresso',
      name: 'Nespresso',
      logo: logoNespressoNegro,
      image: projectNespressoPortada,
      galleryImages: [
        projectNespressoHook1,
        projectNespressoHook2,
        projectNespressoHook3,
        projectNespressoHook4,
        projectNespressoHook5,
        projectNespressoHook6
      ],
      description: 'Experiencia inmersiva de café premium.',
      brandColor: '#876B3C'
    },
    {
      id: 'shein',
      name: 'Shein',
      logo: logoSheinNegro,
      image: projectSheinPortadaHero,
      galleryImages: [
        projectSheinHero,
        projectSheinHero1,
        projectSheinHero2,
        projectSheinHero3,
        projectSheinHero4
      ],
      description: 'Pop-up store y evento de moda.',
      brandColor: '#000000'
    }
  ];

  useEffect(() => {
    // Detectar si es móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Animaciones solo para desktop
    if (!isMobile) {
      const ctx = gsap.context(() => {
        gsap.fromTo(titleRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 80%',
            }
          }
        );

        gsap.fromTo('.proyectos__line',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: '.proyectos__line',
              start: 'top 80%'
            }
          }
        );

        gsap.fromTo('.proyectos__carousel',
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.5,
            scrollTrigger: {
              trigger: '.proyectos__carousel',
              start: 'top 80%'
            }
          }
        );

        gsap.fromTo('.proyectos__brand',
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.8,
            scrollTrigger: {
              trigger: '.proyectos__brands',
              start: 'top 80%'
            }
          }
        );
      }, sectionRef);

      return () => {
        ctx.revert();
        window.removeEventListener('resize', checkMobile);
      };
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  const handleProjectClick = (project) => {
    if (!isMobile) {
      setSelectedProject(project);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % projects.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToStory = (index) => {
    setCurrentStory(index);
  };

  // Vista móvil - Historias estilo Instagram
  if (isMobile) {
    return (
      <section className="proyectos proyectos--mobile" id="proyectos">
        <div className="proyectos__stories">
          {/* Progress bars */}
          <div className="proyectos__stories-progress">
            {projects.map((_, index) => (
              <div 
                key={index} 
                className={`proyectos__stories-bar ${index === currentStory ? 'active' : ''} ${index < currentStory ? 'completed' : ''}`}
                onClick={() => goToStory(index)}
              />
            ))}
          </div>

          {/* Story content */}
          <div className="proyectos__stories-content">
            <div 
              className="proyectos__stories-touch proyectos__stories-touch--left"
              onClick={prevStory}
            />
            <div 
              className="proyectos__stories-touch proyectos__stories-touch--right"
              onClick={nextStory}
            />

            <div 
              className="proyectos__story"
              style={{ backgroundImage: `url(${projects[currentStory].image})` }}
            >
              <div className="proyectos__story-overlay" />
              <div className="proyectos__story-content">
                <img 
                  src={projects[currentStory].logo} 
                  alt={projects[currentStory].name}
                  className="proyectos__story-logo"
                />
                <p className="proyectos__story-description">
                  {projects[currentStory].description}
                </p>
              </div>
            </div>
          </div>

          {/* Dots navigation */}
          <div className="proyectos__stories-dots">
            {projects.map((_, index) => (
              <div 
                key={index}
                className={`proyectos__stories-dot ${index === currentStory ? 'active' : ''}`}
                onClick={() => goToStory(index)}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Vista desktop - Carrusel
  return (
    <section className="proyectos" id="proyectos" ref={sectionRef}>
      <div className="container">
        <div className="proyectos__header">
          <h2 className="proyectos__title" ref={titleRef}>PROYECTOS</h2>
          <div className="proyectos__line"></div>
        </div>

        <div className="proyectos__carousel">
          <div className="proyectos__brands">
            {projects.map((project) => (
              <div
                key={project.id}
                className="proyectos__brand"
                onClick={() => handleProjectClick(project)}
              >
                <div className="proyectos__brand-container">
                  <div 
                    className="proyectos__brand-bg" 
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="proyectos__brand-overlay" />
                  <div className="proyectos__brand-content">
                    <img 
                      src={project.logo} 
                      alt={project.name}
                      className="proyectos__brand-logo"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          isSimple={true}
        />
      )}
    </section>
  );
};

export default Proyectos;