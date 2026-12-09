import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

const PROJECTS = [
  {
    id: '01',
    category: 'ADAS / 3D PERCEPTION · LTTS',
    icon: '◉',
    title: 'Real-Time 3D LiDAR-Based Object Detection',
    summary:
      'Independently implemented an SFA3D-based 3D object detection prototype on the KITTI dataset with Bird’s-Eye-View (BEV) mapping and RGB projection workflows during my LTTS internship.',
    tags: ['Python', 'SFA3D', 'KITTI', 'BEV Mapping', '3D LiDAR'],
    github: 'https://github.com/vivekanandnaikk/Real-Time-3D-LiDAR-Based-Object-Detection',
    details: {
      problem:
        'Unstructured 3D point clouds from automotive LiDAR sensors require efficient spatial encoding before deep neural networks can localize vehicles, cyclists, and pedestrians in real time.',
      architecture:
        'Implemented an end-to-end SFA3D (Super Fast and Accurate 3D Object Detection) prototype processing raw KITTI point clouds into discretized Bird’s-Eye-View (BEV) maps alongside calibrated RGB camera projections.',
      highlights: [
        'Developed during a 5-month ADAS internship at L&T Technology Services (LTTS) (Mar 2025 – May 2025).',
        'Built custom LiDAR point cloud preprocessing, BEV height/intensity encoding, and RGB projection pipelines.',
        'Evaluated multi-class 3D oriented bounding box predictions across automotive perception scenarios.'
      ]
    }
  },
  {
    id: '02',
    category: 'EMBEDDED ADAS · LTTS',
    icon: '⌖',
    title: 'Facial Recognition-Based Driver Identification',
    summary:
      'Real-time driver authentication system combining Raspberry Pi 5 computer vision with STM32 microcontroller control over UART for automotive access management.',
    tags: ['Python', 'Embedded C', 'Raspberry Pi 5', 'STM32', 'UART', 'OpenCV'],
    github: 'https://github.com/vivekanandnaikk/Facial-Recognition-Based-Driver-Identification',
    details: {
      problem:
        'Modern connected vehicles require low-latency biometric driver verification bridged directly to deterministic embedded body/ignition control units.',
      architecture:
        'Deployed a real-time face detection and recognition pipeline (Python, OpenCV, Dlib) on Raspberry Pi 5 interfaced via serial UART to an STM32 microcontroller running Embedded C firmware.',
      highlights: [
        'Built as part of ADAS internship training at L&T Technology Services (LTTS) (Jan 2025 – Mar 2025).',
        'Designed a deterministic UART communication protocol between the vision host (RPi 5) and MCU (STM32).',
        'Implemented real-time driver profile matching to trigger embedded access-control states.'
      ]
    }
  },
  {
    id: '03',
    category: 'COMPUTER VISION · INDUSTRY COLLAB',
    icon: '⊞',
    title: 'Traffic Sign Recognition System (ADAS)',
    summary:
      'College-industry collaborative ADAS project with LTTS implementing YOLOv5 traffic-sign detection on Raspberry Pi 4 with real-time HMI visualization.',
    tags: ['Python', 'YOLOv5', 'OpenCV', 'Raspberry Pi 4', 'HMI'],
    github: 'https://github.com/vivekanandnaikk/Traffic-Sign-Recognition-System',
    details: {
      problem:
        'Advanced Driver Assistance Systems must detect and classify road signs reliably on resource-constrained edge hardware while surfacing alerts clearly to the driver.',
      architecture:
        'Trained a YOLOv5 object detector integrated with OpenCV frame processing, deployed on a Raspberry Pi 4 edge target driving an interactive Human-Machine Interface (HMI) display.',
      highlights: [
        'Executed as a 7th-semester college-industry collaborative project with L&T Technology Services (LTTS).',
        'Optimized YOLOv5 and OpenCV inference pipelines for embedded execution on Raspberry Pi 4.',
        'Built an HMI-based visual alert dashboard displaying detected traffic signs in real time.'
      ]
    }
  },
  {
    id: '04',
    category: 'DIGITAL SIGNAL PROCESSING',
    icon: '∿',
    title: 'Engine Fault Diagnosis Using Audio',
    summary:
      'Acoustic fault-diagnosis pipeline analyzing healthy and anomalous engine audio recordings using FFT and MFCC feature extraction in Python and MATLAB.',
    tags: ['Python', 'MATLAB', 'FFT', 'MFCC', 'DSP'],
    github: 'https://github.com/vivekanandnaikk/Engine-Fault-Diagnosis-Using-Audio-Signal-Processing',
    details: {
      problem:
        'Early mechanical anomalies and combustion irregularities generate distinct acoustic signatures before triggering dashboard fault codes.',
      architecture:
        'Built a dual Python and MATLAB digital signal processing pipeline extracting frequency-domain and cepstral features from engine audio recordings.',
      highlights: [
        'Applied Fast Fourier Transform (FFT) and Mel-Frequency Cepstral Coefficients (MFCC) to isolate fault harmonics.',
        'Compared spectral energy distributions between normal and faulty engine operating states.',
        'Validated diagnostic acoustic markers across Python and MATLAB signal analysis workflows.'
      ]
    }
  }
];

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
  }, [selectedProject]);

  return (
    <div className="app-shell">
      {/* Navigation */}
      <header className="top-nav">
        <div className="container nav-inner">
          <a href="#" className="brand-mark">
            <span className="brand-badge">VN.</span>
            <span className="mono-label">VIVEKANAND V NAIK</span>
          </a>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <a
              href="https://github.com/vivekanandnaikk"
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="status-pill mono-label">
            <span className="status-dot" />
            SOFTWARE ENGINEER · ADAS & EMBEDDED SYSTEMS
          </div>

          <h1 className="hero-title">
            Building at the intersection of <span className="accent-text">software & reality.</span>
          </h1>

          <p className="hero-subtitle">
            I'm <strong>Vivekanand V Naik</strong> — a Software Engineer and Electronics &
            Communication graduate with hands-on experience in Python, C++, embedded systems, and
            automotive ADAS perception.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              Explore my work
            </a>
            <a href="#contact" className="btn-secondary">
              Get in touch
            </a>
          </div>

          <div className="hero-telemetry-bar mono-label">
            <span>BENGALURU, INDIA</span>
            <span>PYTHON · C++ · ADAS · EMBEDDED</span>
            <span>FIG. 01 / SYSTEMS ENGINEERING</span>
            <a href="#about" className="scroll-cue">
              SCROLL TO EXPLORE ↓
            </a>
          </div>
        </section>

        {/* 01 / ABOUT */}
        <section id="about" className="section-split">
          <div className="section-sticky-header">
            <div className="section-index">01 / ABOUT</div>
            <h2 className="section-title accent-text">
              Curiosity drives the engineering.
            </h2>
          </div>

          <div className="section-content">
            <div className="about-copy">
              <p>
                I’m an Electronics & Communication Engineering graduate from KLE Technological
                University, currently working as a Software Engineer at Oneness InfraTech,
                complemented by a 5-month ADAS internship at L&T Technology Services (LTTS).
              </p>
              <p>
                My background spans production software development in Python and C++, real-time 3D
                LiDAR perception, embedded microcontroller integration (STM32, ARM, Raspberry Pi),
                and digital signal processing.
              </p>
              <p className="muted-copy">
                I’m passionate about building reliable, efficient, and safety-oriented software
                solutions that bridge algorithms with physical hardware.
              </p>
            </div>

            <div className="pillars-grid">
              <div className="pillar-item mono-label">
                <span className="accent-text">⊞</span> EMBEDDED SYSTEMS
              </div>
              <div className="pillar-item mono-label">
                <span className="accent-text">◉</span> ADAS & 3D LIDAR
              </div>
              <div className="pillar-item mono-label">
                <span className="accent-text">⌖</span> COMPUTER VISION
              </div>
              <div className="pillar-item mono-label">
                <span className="accent-text">{'</>'}</span> SOFTWARE DEV
              </div>
            </div>
          </div>
        </section>

        {/* 02 / EXPERIENCE & EDUCATION */}
        <section id="experience" className="section-split">
          <div className="section-sticky-header">
            <div className="section-index">02 / EXPERIENCE</div>
            <h2 className="section-title">
              Where I've built & studied.
            </h2>
          </div>

          <div className="section-content timeline-stack">
            <article className="timeline-card">
              <div className="timeline-meta mono-label">
                <span className="accent-text">AUG 2025 — PRESENT</span>
                <span>BENGALURU, INDIA</span>
              </div>
              <h3>Software Engineer</h3>
              <p className="timeline-org">Oneness InfraTech</p>
              <p className="timeline-desc">
                Developing and maintaining software applications in Python and C++ across engineering
                and digital-mapping projects. Managing databases, debugging complex issues, and
                optimizing execution efficiency and query response times.
              </p>
              <div className="tag-row">
                <span className="tech-pill">Python</span>
                <span className="tech-pill">C++</span>
                <span className="tech-pill">Database Management</span>
                <span className="tech-pill">Performance Optimization</span>
              </div>
            </article>

            <article className="timeline-card">
              <div className="timeline-meta mono-label">
                <span className="accent-text">JAN 2025 — MAY 2025</span>
                <span>MYSURU, INDIA</span>
              </div>
              <h3>ADAS Intern</h3>
              <p className="timeline-org">L&T Technology Services (LTTS)</p>
              <p className="timeline-desc">
                Completed 5 months of hands-on automotive ADAS training focused on perception and
                embedded integration. Built a real-time 3D LiDAR object detection prototype using
                SFA3D on KITTI and developed an STM32 + Raspberry Pi 5 driver identification system.
              </p>
              <div className="tag-row">
                <span className="tech-pill">ADAS Perception</span>
                <span className="tech-pill">SFA3D / LiDAR</span>
                <span className="tech-pill">STM32 & RPi 5</span>
                <span className="tech-pill">Computer Vision</span>
              </div>
            </article>

            <article className="timeline-card">
              <div className="timeline-meta mono-label">
                <span>2021 — 2025</span>
                <span>HUBBALLI, KARNATAKA</span>
              </div>
              <h3>B.E. in Electronics & Communication Engineering</h3>
              <p className="timeline-org">KLE Technological University · CGPA: 8.06 / 10</p>
              <p className="timeline-desc">
                Served as Sports Secretary (2023–2025), coordinating inter-collegiate sports events
                and student team operations alongside core coursework in embedded systems, signal
                processing, and automotive electronics.
              </p>
              <div className="tag-row">
                <span className="tech-pill">CGPA 8.06 / 10</span>
                <span className="tech-pill">Sports Secretary (2023–2025)</span>
              </div>
            </article>

            <article className="timeline-card">
              <div className="timeline-meta mono-label">
                <span>2019 — 2021</span>
                <span>MANGALORE, KARNATAKA</span>
              </div>
              <h3>Pre-University Course (PUC) — Computer Science</h3>
              <p className="timeline-org">Mahesh PU College · Percentage: 93.00%</p>
              <p className="timeline-desc">
                Completed higher secondary education with a focus on Computer Science, Mathematics,
                and Physics, while serving as Cultural Secretary (2019–2021).
              </p>
              <div className="tag-row">
                <span className="tech-pill">93.00% Aggregate</span>
                <span className="tech-pill">Cultural Secretary (2019–2021)</span>
              </div>
            </article>
          </div>
        </section>

        {/* 03 / SELECTED WORK */}
        <section id="projects" className="section-split">
          <div className="section-sticky-header">
            <div className="section-index">03 / SELECTED WORK</div>
            <h2 className="section-title accent-text">
              Projects with purpose.
            </h2>
            <p className="section-lead">
              Industry-collaborative and academic engineering builds across 3D LiDAR perception,
              embedded ADAS authentication, edge vision, and acoustic DSP. Click any card to
              inspect architecture details.
            </p>
          </div>

          <div className="section-content">
            <div className="projects-bento">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div>
                    <div className="project-header mono-label">
                      <span>
                        / {project.id} <span className="accent-text">{project.icon}</span>{' '}
                        {project.category}
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                  </div>

                  <div className="project-footer">
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="project-link mono-label">
                      INSPECT ARCHITECTURE →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / TOOLKIT */}
        <section id="skills" className="section-split">
          <div className="section-sticky-header">
            <div className="section-index">04 / TOOLKIT</div>
            <h2 className="section-title">Tools of the trade.</h2>
            <p className="section-lead">
              Technical stack spanning systems programming, automotive protocols, embedded targets,
              and perception workflows.
            </p>
          </div>

          <div className="section-content">
            <div className="toolkit-grid">
              <div className="toolkit-group">
                <h4 className="mono-label accent-text">Languages & Core CS</h4>
                <div className="tag-row">
                  <span className="tech-pill">C</span>
                  <span className="tech-pill">C++</span>
                  <span className="tech-pill">Python</span>
                  <span className="tech-pill">MATLAB</span>
                  <span className="tech-pill">Data Structures</span>
                  <span className="tech-pill">OOP</span>
                </div>
              </div>

              <div className="toolkit-group">
                <h4 className="mono-label accent-text">Embedded & Automotive</h4>
                <div className="tag-row">
                  <span className="tech-pill">ARM / STM32</span>
                  <span className="tech-pill">RTOS Fundamentals</span>
                  <span className="tech-pill">Raspberry Pi</span>
                  <span className="tech-pill">CAN / LIN</span>
                  <span className="tech-pill">UART / SPI / I2C</span>
                </div>
              </div>

              <div className="toolkit-group">
                <h4 className="mono-label accent-text">Perception & DSP</h4>
                <div className="tag-row">
                  <span className="tech-pill">OpenCV</span>
                  <span className="tech-pill">YOLOv5</span>
                  <span className="tech-pill">SFA3D / LiDAR</span>
                  <span className="tech-pill">Dlib</span>
                  <span className="tech-pill">FFT / MFCC</span>
                </div>
              </div>

              <div className="toolkit-group">
                <h4 className="mono-label accent-text">Platforms & Tools</h4>
                <div className="tag-row">
                  <span className="tech-pill">Linux</span>
                  <span className="tech-pill">Git & GitHub</span>
                  <span className="tech-pill">Simulink</span>
                  <span className="tech-pill">Google Colab</span>
                </div>
              </div>
            </div>

            <div className="cert-banner">
              <span className="mono-label accent-text">✳ CERTIFICATIONS & CREDENTIALS</span>
              <p>
                Juniper Networks Certified Associate (JNCIA-Junos) · NPTEL Cybersecurity and
                Privacy · MathWorks MATLAB Onramp · MathWorks Simulink Onramp
              </p>
            </div>
          </div>
        </section>

        {/* 05 / CONTACT */}
        <section id="contact" className="contact-section">
          <div className="section-index">05 / CONTACT · OPEN TO AUTOMOTIVE & SOFTWARE ROLES</div>
          <h2 className="contact-title">Have a good problem to solve?</h2>
          <p className="hero-subtitle">
            Reach out at <strong>vivekanandnaikk@gmail.com</strong> or connect across GitHub,
            LinkedIn, and ORCID.
          </p>
          <div className="hero-actions">
            <a href="mailto:vivekanandnaikk@gmail.com" className="btn-primary">
              Email me ↗
            </a>
            <a
              href="https://linkedin.com/in/vivekanand-naik"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/vivekanandnaikk"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              GitHub ↗
            </a>
            <a
              href="https://orcid.org/0009-0004-3943-4655"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              ORCID ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="container site-footer mono-label">
        <span>VN. DESIGNED & BUILT BY VIVEKANAND V NAIK © 2026</span>
        <span className="accent-text">● ALL SYSTEMS NOMINAL</span>
      </footer>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-bar">
              <span className="mono-label accent-text">
                SPECIFICATION // {selectedProject.id} · {selectedProject.category}
              </span>
              <button
                type="button"
                className="modal-close mono-label"
                onClick={() => setSelectedProject(null)}
              >
                [ESC / CLOSE]
              </button>
            </div>

            <h2 id="modal-project-title" className="modal-title">
              {selectedProject.title}
            </h2>

            <div className="tag-row" style={{ marginBottom: '1.75rem' }}>
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tech-pill">
                  {tag}
                </span>
              ))}
            </div>

            <div className="modal-grid">
              <div className="modal-block">
                <h4 className="mono-label">01 // ENGINEERING CHALLENGE</h4>
                <p>{selectedProject.details.problem}</p>
              </div>

              <div className="modal-block">
                <h4 className="mono-label">02 // SYSTEM ARCHITECTURE</h4>
                <p>{selectedProject.details.architecture}</p>
              </div>

              <div className="modal-block">
                <h4 className="mono-label">03 // KEY IMPLEMENTATION HIGHLIGHTS</h4>
                <ul className="modal-list">
                  {selectedProject.details.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal-actions">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                View Project Repository ↗
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSelectedProject(null)}
              >
                Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PortfolioApp />
  </React.StrictMode>
);