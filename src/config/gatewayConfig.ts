/**
 * AIRWAYS AVIATION ACADEMY – GATEWAY CONFIGURATION
 *
 * Update external destination links, media paths, or copy here in one place.
 */

export const GATEWAY_CONFIG = {
  brand: {
    name: 'Airways Aviation Academy',
    location: 'Hyderabad',
    logoPath: '/assets/aistudio/images__1__521a170a.png',
    logoAlt: 'Airways Aviation Academy logo',
  },

  header: {
    heading: 'YOUR PILOT JOURNEY STARTS HERE.',
    description:
      'Every great pilot begins with a first step. Discover your possibilities and take your first step towards the skies.',
  },

  steps: {
    stepOne: {
      id: 'step-01',
      numberLabel: 'STEP 01',
      visitedLabel: 'VISITED',
      title: 'EXPLORE THE ACADEMY',
      description:
        'Discover our training programmes, aircraft fleet, facilities and global opportunities.',
      buttonLabel: 'EXPLORE OUR WEBSITE',
      imagePath: '/src/assets/images/step_one_fleet_1797824164593.jpg',
      imageAlt:
        'Single-engine Diamond DA40 style training aircraft parked outside the Airways Aviation Academy hangar',
      href: 'https://airways-aviation-india.marketing-aviationacademy.workers.dev/',
    },
    stepTwo: {
      id: 'step-02',
      numberLabel: 'STEP 02',
      title: 'TAKE YOUR FIRST STEP',
      description:
        'Share your details with us and let our academy team guide you towards your pilot training journey.',
      buttonLabel: 'REGISTER YOUR INTEREST',
      imagePath: '/src/assets/images/step_two_cockpit_1797824165109.jpg',
      imageAlt:
        'Student pilot wearing a pilot shirt and aviation headset seated inside a modern glass-cockpit training aircraft',
      href: 'https://docs.google.com/forms/d/e/1FAIpQLSfT7iGFad1mA00IA-jGD6KX4kOEvukuOqWItRDm7M63pt3gyg/viewform?usp=header',
    },
  },

  footer: {
    tagline: "THE SKY IS NOT THE LIMIT. IT'S YOUR BEGINNING.",
    attribution: 'Airways Aviation Academy | Hyderabad',
  },
} as const;
