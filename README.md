# Vivekanand Naik — Software Engineering Portfolio

**Software engineering, embedded systems and automotive perception**

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Live portfolio](https://img.shields.io/badge/Live%20portfolio-Visit-a3e635?logo=vercel&logoColor=111111)](https://vivekanandnaik-portfolio.vercel.app/)

[Open the live portfolio](https://vivekanandnaik-portfolio.vercel.app/) · [GitHub](https://github.com/vivekanandnaikk) · [LinkedIn](https://www.linkedin.com/in/vivekanand-naik)

## Overview

A React single-page portfolio for **Vivekanand Naik**, an Electronics and Communication Engineering graduate (2021–2025) and Software Engineer at Oneness InfraTech in Bangalore, India. It presents professional experience, education, technical skills, selected projects and contact links in a responsive, dark, engineering-inspired interface.

## Preview

There is no verified screenshot in the repository yet. To add a genuine preview, run the site locally or open the live portfolio, capture the page in a browser at a representative desktop viewport, and save the unaltered capture as `docs/portfolio-preview.png`. Then replace this note with:

```markdown
![Portfolio homepage](docs/portfolio-preview.png)
```

Do not use a mockup or an unrelated image as a screenshot.

## Features

- Responsive, dark-themed single-page layout with in-page navigation
- About, experience and education, selected projects, skills, and contact sections
- Project detail dialogs with keyboard activation and Escape-to-close support
- Direct links to project repositories and social profiles
- Vite production build and Vercel-compatible static output

## Technology

- **UI:** React 19
- **Build and local server:** Vite 8
- **Styles:** CSS
- **Deployment:** Vercel

The project currently uses plain CSS and does not import an icon library in its application code.

## Portfolio sections

| Section | Contents |
| --- | --- |
| About | Background and engineering interests |
| Experience | Oneness InfraTech, LTTS internship, and education |
| Selected Work | Project cards and project detail dialogs |
| Toolkit | Programming, embedded, automotive, perception, and DSP skills |
| Contact | Email, LinkedIn, GitHub, and ORCID |

## Project showcase

The website currently displays these four projects. The linked project repositories are the source for additional status and implementation detail; where a repository is documentation-only, the website description should be understood as the reported project scope rather than proof of a runnable implementation.

| Project | Portfolio description | Repository |
| --- | --- | --- |
| Real-Time 3D LiDAR-Based Object Detection (ADAS) | Internship project scope describes KITTI point-cloud processing, SFA3D, Bird’s-Eye-View mapping, and camera-image visualization. Its public repository currently documents the project but does not contain the implementation or model artifacts. | [Repository](https://github.com/vivekanandnaikk/Real-Time-3D-LiDAR-Based-Object-Detection) |
| Facial Recognition-Based Driver Identification | Driver-identification project using Raspberry Pi 5, OpenCV/Dlib, and an STM32/UART interface, as described by its repository. | [Repository](https://github.com/vivekanandnaikk/Facial-Recognition-Based-Driver-Identification) |
| Traffic Sign Recognition System | Academic project report describes YOLOv5-based traffic-sign recognition, OpenCV, Raspberry Pi 4, and an HMI. The repository currently provides documentation rather than runnable source or model files. | [Repository](https://github.com/vivekanandnaikk/Traffic-Sign-Recognition-System) |
| Engine Fault Diagnosis Using Audio | Python and MATLAB DSP workflow for comparing engine audio using signal features including FFT and MFCC; it is an educational analysis, not a certified diagnostic system. | [Repository](https://github.com/vivekanandnaikk/Engine-Fault-Diagnosis-Using-Audio-Signal-Processing) |

The following additional project repositories are not currently represented by cards on the website:

- [Vehicle Accident Alert System](https://github.com/vivekanandnaikk/Vehicle-Accident-Alert-System) — repository documentation describes an Arduino/host-computer safety prototype involving vibration, GPS, alcohol-sensor readings, and notifications. It is not a certified safety system.
- [Pioneering Secure Radar Data Systems](https://github.com/vivekanandnaikk/Pioneering-Secure-Radar-Data-Systems) — academic project documentation describes an AWR1243/ESP32 radar-data communication concept. The repository currently lacks firmware and hardware artifacts.
- **Invisible Virtual Pen** — not included as a verified project link because no corresponding public repository or supporting project description was found during this audit. Add its details after confirming the implementation and technologies.

## Repository structure

```text
.
├── public/
│   └── favicon.svg        # Browser favicon
├── src/
│   ├── main.jsx           # Portfolio app and project content
│   └── styles.css         # Design tokens, layout, and responsive styles
├── index.html             # HTML entry point and SEO metadata
├── package.json           # Dependencies and npm scripts
├── package-lock.json      # Locked dependency tree
├── .gitignore
└── README.md
```

`dist/` is Vite's generated output directory. It is currently tracked in the repository; see **Deployment and generated output** below before removing it.

## Requirements

- Node.js **20.19+** or **22.12+** (required by the Vite version in the lockfile)
- npm
- Git (to clone the repository)

## Install and run locally

### Windows 10, PowerShell, and VS Code

Open the cloned project folder in VS Code, then open **Terminal → New Terminal**. Check the installed tools:

```powershell
node -v
npm.cmd -v
```

If PowerShell reports that `npm.ps1` cannot run because script execution is disabled, use `npm.cmd` as below. This avoids changing the machine's execution policy.

```powershell
npm.cmd install
npm.cmd run dev
```

Vite prints a local address in the terminal, usually `http://localhost:5173/`. Ctrl-click it in the VS Code terminal or copy it into a browser. Keep the terminal running while you use the development site; press `Ctrl+C` to stop it.

### macOS, Linux, or a shell where npm is available

```bash
npm install
npm run dev
```

## Build and preview

Create a production build:

```powershell
# Windows PowerShell
npm.cmd run build
```

```bash
# macOS/Linux
npm run build
```

Vite writes the generated static site to `dist/`. To test that build locally, use `npm.cmd run preview` on Windows or `npm run preview` on macOS/Linux; open the local URL printed by Vite.

The scripts documented here match `package.json`: `dev`, `build`, and `preview`.

## Deploy to Vercel

Import this GitHub repository into Vercel and use the Vite project defaults, or check these project settings:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install` (Vercel manages this during deployment)

No environment variables are required by the current application. Do not add secrets to the repository. This audit does not change Vercel project settings or the live deployment.

### Deployment and generated output

The repository currently tracks `dist/`, and `.gitignore` did not previously exclude it. A standard Vite deployment generates `dist/` during the build; Vercel does not need a committed copy for that workflow. The ignore file now excludes future generated output. Because the existing build artifacts are already tracked, this change alone does **not** untrack or delete them. Review and remove the tracked `dist/` directory in a separate, approved cleanup after confirming deployment behavior.

## Contact

- **Location:** Bangalore, India
- **Email:** [vivekanandnaikk@gmail.com](mailto:vivekanandnaikk@gmail.com)
- **LinkedIn:** [linkedin.com/in/vivekanand-naik](https://www.linkedin.com/in/vivekanand-naik)
- **GitHub:** [github.com/vivekanandnaikk](https://github.com/vivekanandnaikk)
- **Live portfolio:** [vivekanandnaik-portfolio.vercel.app](https://vivekanandnaik-portfolio.vercel.app/)
