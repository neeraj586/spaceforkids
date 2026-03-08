export const CATEGORIES = [
  { id: 'star', name: 'Star', explanation: 'A giant ball of hot glowing gas', color: '#fcd34d', comparison: ['sun'] },
  { id: 'planet', name: 'Planet', explanation: 'A world that goes around a star', color: '#3b82f6', comparison: ['sun', 'earth'] },
  { id: 'dwarf', name: 'Dwarf Planet', explanation: 'A smaller round world orbiting the Sun', color: '#cbd5e1' },
  { id: 'moon', name: 'Moon', explanation: 'A world that goes around a planet', color: '#94a3b8', comparison: ['earth', 'moon'] },
  { id: 'asteroid', name: 'Asteroid', explanation: 'A rocky object in space', color: '#78716c' },
  { id: 'comet', name: 'Comet', explanation: 'An icy object with a glowing tail', color: '#22d3ee' },
  { id: 'meteor', name: 'Meteor', explanation: 'A streak of light in the sky', color: '#f87171' },
  { id: 'meteorite', name: 'Meteorite', explanation: 'A rock that lands on Earth', color: '#44403c' },
  { id: 'galaxy', name: 'Galaxy', explanation: 'A huge group of stars', color: '#c084fc' },
  { id: 'solar_system', name: 'Solar System', explanation: 'Our Sun and everything orbiting it', color: '#fbbf24' }
];

export const LESSONS = [
  {
    id: 'intro',
    title: 'Welcome to Space School!',
    steps: [
      {
        text: 'The Sun is a star. Stars make their own light.',
        visual: 'sun_comparison',
        objects: [{ id: 'sun', label: 'Sun', type: 'star' }]
      },
      {
        text: 'Planets do not make their own light. They go around stars.',
        visual: 'planet_orbit',
        objects: [{ id: 'sun', type: 'star' }, { id: 'earth', type: 'planet' }]
      },
      {
        text: 'Moons travel around planets.',
        visual: 'moon_orbit',
        objects: [{ id: 'earth', type: 'planet' }, { id: 'moon', type: 'moon' }]
      }
    ]
  },
  {
    id: 'rocks',
    title: 'Space Rocks!',
    steps: [
      {
        text: 'Asteroids are rocky objects in space.',
        visual: 'asteroid_field',
        objects: [{ id: 'asteroid', type: 'asteroid' }]
      },
      {
        text: 'Comets are icy objects. When they get close to the Sun, they grow a bright tail.',
        visual: 'comet_tail',
        objects: [{ id: 'comet', type: 'comet' }]
      },
      {
        text: 'When a space rock burns in the sky, we see a meteor.',
        visual: 'meteor_streak',
        objects: [{ id: 'meteor', type: 'meteor' }]
      },
      {
        text: 'If it reaches the ground, it becomes a meteorite.',
        visual: 'meteorite_land',
        objects: [{ id: 'meteorite', type: 'meteorite' }]
      }
    ]
  },
  {
    id: 'scale',
    title: 'Big & Small',
    steps: [
      { text: 'This is where we live: Earth!', visual: 'zoom_1', objects: [{ id: 'earth', label: 'Earth' }] },
      { text: 'Earth is part of the Solar System.', visual: 'zoom_2', objects: [{ id: 'solar_system', label: 'Solar System' }] },
      { text: 'A galaxy is a huge group of stars. Our home is the Milky Way.', visual: 'zoom_3', objects: [{ id: 'galaxy', label: 'Milky Way' }] }
    ]
  }
];

export const CELESTIAL_BODIES = [
  { id: 'sun', name: 'The Sun', type: 'Star', color: '#fcd34d', info: 'The giant engine of our solar system!', metaphor: 'A giant glowing campfire.' },
  { id: 'mercury', name: 'Mercury', type: 'Planet', color: '#94a3b8', info: 'The smallest and fastest planet.', metaphor: 'A speedy runner on the inside track.' },
  { id: 'venus', name: 'Venus', type: 'Planet', color: '#fbbf24', info: 'Earth’s sister planet. Very hot!', metaphor: 'A giant space greenhouse.' },
  { id: 'earth', name: 'Earth', type: 'Planet', color: '#3b82f6', info: 'Our beautiful blue home.', metaphor: 'A blue marble in the dark.' },
  { id: 'mars', name: 'Mars', type: 'Planet', color: '#ef4444', info: 'The Red Planet.', metaphor: 'A rusty desert world.' },
  { id: 'jupiter', name: 'Jupiter', type: 'Planet', color: '#f97316', info: 'The king of planets!', metaphor: 'A giant vacuum cleaner for space rocks.' },
  { id: 'saturn', name: 'Saturn', type: 'Planet', color: '#eab308', info: 'Jewel of the solar system.', metaphor: 'The planet with the hula hoops.' },
  { id: 'uranus', name: 'Uranus', type: 'Planet', color: '#22d3ee', info: 'An icy giant.', metaphor: 'The sideways-spinning snowball.' },
  { id: 'neptune', name: 'Neptune', type: 'Planet', color: '#6366f1', info: 'The windy planet.', metaphor: 'A dark blue storm world.' },
  { id: 'pluto', name: 'Pluto', type: 'Dwarf Planet', color: '#cbd5e1', info: 'A tiny, icy world.', metaphor: 'A small snow-covered island.' }
];
