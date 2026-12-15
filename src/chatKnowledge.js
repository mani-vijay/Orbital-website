// Each entry: keys = words/phrases that trigger it, answer = the reply.
// Longer/more specific keys score higher. boost: raises/lowers an entry's priority.
export const knowledge = [
  { keys: ['sun', 'star at the center', 'our star'], answer: 'The Sun is a G-type star holding 99.86% of the solar system\'s mass. Its surface is about 5,500°C and its core about 15 million °C. Light from it takes roughly 8 minutes 20 seconds to reach Earth.' },
  { boost: 5, keys: ['mercury'], answer: 'Mercury is the smallest planet and closest to the Sun. A year there lasts 88 Earth days, but one sunrise-to-sunrise takes 176. It has no moons and almost no atmosphere, so temperatures swing from 430°C by day to -180°C at night.' },
  { boost: 5, keys: ['venus'], answer: 'Venus is the hottest planet at about 465°C thanks to a thick CO2 atmosphere. It spins backwards (retrograde), one rotation takes 243 Earth days, and it has no moons.' },
  { boost: 5, keys: ['earth'], answer: 'Earth is the third planet from the Sun and the only known world with liquid surface oceans and life. It has one moon, rotates in 24 hours and orbits the Sun in about 365.25 days.' },
  { boost: 5, keys: ['mars', 'red planet', 'olympus'], answer: 'Mars is the red planet, coloured by iron oxide dust. It has two small moons (Phobos and Deimos), a 24.6 hour day, and Olympus Mons, a volcano nearly three times taller than Everest.' },
  { boost: 5, keys: ['jupiter', 'great red spot'], answer: 'Jupiter is the largest planet, more than 1,300 Earths could fit inside it. It has 95 known moons, a 9.9 hour day, and the Great Red Spot, a storm that has raged for centuries.' },
  { boost: 5, keys: ['saturn', 'rings'], answer: 'Saturn is famous for its rings made of ice and rock. It has 146 known moons, a 10.7 hour day, and is less dense than water, so it would float in a big enough bathtub.' },
  { boost: 5, keys: ['uranus'], answer: 'Uranus is an ice giant tilted about 98°, so it essentially rolls around the Sun on its side. It has 28 known moons and a faint ring system. It takes 84 Earth years to orbit the Sun.' },
  { boost: 5, keys: ['neptune'], answer: 'Neptune is the farthest planet from the Sun, a deep-blue ice giant with the fastest winds in the solar system (over 2,000 km/h). One orbit takes about 165 Earth years.' },
  { boost: 5, keys: ['pluto', 'dwarf planet'], answer: 'Pluto is a dwarf planet in the Kuiper Belt. It was reclassified in 2006 because it has not cleared its orbital neighbourhood. NASA\'s New Horizons flew past it in 2015.' },
  { keys: ['how many planets', 'number of planets', 'planets in'], answer: 'There are 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The first four are rocky; the last four are gas or ice giants.' },
  { keys: ['order of planets', 'list of planets', 'planets in order', 'planet names'], answer: 'In order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' },
  { keys: ['largest', 'biggest', 'largest planet', 'biggest planet'], answer: 'Jupiter is the largest planet in the solar system.' },
  { keys: ['smallest', 'smallest planet'], answer: 'Mercury is the smallest planet in the solar system.' },
  { keys: ['hottest', 'hottest planet'], answer: 'Venus is the hottest planet, at about 465°C, hotter even than Mercury, because of its runaway greenhouse effect.' },
  { keys: ['coldest', 'coldest planet'], answer: 'Uranus has the coldest recorded atmosphere, about -224°C, even though Neptune is farther from the Sun.' },
  { keys: ['moon', 'moons', 'luna'], answer: 'Earth\'s Moon is about 384,400 km away and formed roughly 4.5 billion years ago. Moon counts: Mercury 0, Venus 0, Earth 1, Mars 2, Jupiter 95, Saturn 146, Uranus 28, Neptune 16.' },
  { keys: ['asteroid', 'asteroid belt'], answer: 'The asteroid belt lies between Mars and Jupiter. It holds millions of rocky bodies; the largest object, Ceres, is a dwarf planet about 940 km wide.' },
  { keys: ['comet', 'halley'], answer: 'Comets are icy bodies that grow glowing tails when they near the Sun. Halley\'s Comet returns every ~76 years; it is next due in 2061.' },
  { keys: ['kuiper'], answer: 'The Kuiper Belt is a ring of icy bodies beyond Neptune, home to Pluto and other dwarf planets.' },
  { keys: ['oort'], answer: 'The Oort Cloud is a theorised spherical shell of icy objects at the very edge of the solar system, possibly up to 100,000 AU from the Sun. It is the source of long-period comets.' },
  { keys: ['solar system', 'our system'], answer: 'The solar system is the Sun plus everything bound to it by gravity: 8 planets, dwarf planets, hundreds of moons, asteroids and comets. It formed about 4.6 billion years ago from a collapsing cloud of gas and dust.' },
  { keys: ['orbit', 'orbits', 'orbital', 'revolve'], answer: 'An orbit is the curved path an object takes around another because of gravity. Planets follow slightly oval (elliptical) orbits. Earth orbits the Sun at about 107,000 km/h. Closer planets orbit faster: Mercury takes 88 days, Neptune about 165 years.' },
  { keys: ['gravity'], answer: 'Gravity is the force that attracts masses to each other. It keeps planets orbiting the Sun and moons orbiting planets. Surface gravity: Moon 0.17 g, Mars 0.38 g, Earth 1 g, Jupiter 2.5 g.' },
  { keys: ['light year', 'light-year', 'au', 'astronomical unit'], answer: 'One astronomical unit (AU) is the Earth-Sun distance, about 150 million km. A light-year is the distance light travels in a year, about 9.46 trillion km.' },
  { keys: ['black hole'], answer: 'A black hole is a region where gravity is so strong that nothing, not even light, can escape. They form when massive stars collapse. The Milky Way has one at its centre called Sagittarius A*.' },
  { keys: ['milky way', 'galaxy'], answer: 'The Milky Way is our galaxy, a spiral of 200+ billion stars about 100,000 light-years across. The solar system sits in one of its spiral arms, about 26,000 light-years from the centre.' },
  { keys: ['exoplanet'], answer: 'Exoplanets are planets orbiting other stars. More than 5,800 have been confirmed so far, many found by the Kepler and TESS telescopes.' },
  { keys: ['big bang', 'age of the universe', 'universe'], answer: 'The universe began with the Big Bang about 13.8 billion years ago and has been expanding ever since.' },
  { keys: ['eclipse'], answer: 'A solar eclipse happens when the Moon passes between the Sun and Earth. A lunar eclipse happens when Earth passes between the Sun and Moon.' },
  { keys: ['season'], answer: 'Seasons happen because Earth\'s axis is tilted about 23.5° as it orbits the Sun, so each hemisphere gets more or less direct sunlight at different times of year.' },
  { keys: ['sputnik'], answer: 'Sputnik 1 (1957) was the first artificial satellite and started the Space Age.' },
  { keys: ['apollo', 'moon landing', 'neil armstrong'], answer: 'Apollo 11 (1969) landed the first humans on the Moon. Neil Armstrong took the first step.' },
  { keys: ['voyager'], answer: 'Voyager 1 and 2 launched in 1977 for a grand tour of the outer planets. Voyager 1 is now in interstellar space, the farthest human-made object.' },
  { keys: ['hubble'], answer: 'The Hubble Space Telescope launched in 1990 and has helped measure the age and expansion of the universe.' },
  { keys: ['webb', 'james webb', 'jwst'], answer: 'The James Webb Space Telescope (2021) sees in infrared and observes the earliest galaxies after the Big Bang.' },
  { keys: ['artemis'], answer: 'Artemis is NASA\'s programme to return humans to the Moon and establish a lasting presence there.' },
  { keys: ['mission', 'missions', 'timeline', 'milestone'], answer: 'Key milestones: Sputnik 1 (1957), Apollo 11 (1969), Voyager 1 & 2 (1977), Hubble (1990), James Webb (2021) and the Artemis era (2026). See the Missions section of this page.' },
  { boost: -1.5, keys: ['space', 'astronomy', 'cosmos', 'planet', 'planets', 'star', 'stars'], answer: 'I can tell you about the planets, moons, the Sun, asteroids, comets, orbits, gravity, space missions and more. Try asking about a specific planet or mission!' },
  { keys: ['orbital website', 'this website', 'this site', 'orbital site', 'who made'], answer: 'ORBITAL is a React + Vite website about space exploration, with a planet explorer, a missions timeline, live stats and this chatbot.' },
  { keys: ['subscribe', 'newsletter', 'join'], answer: 'Use the "Get launch updates" form at the bottom of the page to join the crew list.' },
]

export const greetings = ['hi', 'hello', 'hey', 'hii', 'yo', 'good morning', 'good evening', 'good afternoon']
export const thanks = ['thanks', 'thank you', 'thx', 'bye', 'goodbye']

export const suggestions = [
  'How many planets are there?',
  'Which planet is the hottest?',
  'What is an orbit?',
  'Tell me about Voyager',
]

export const refusal =
  'Sorry, I can only answer questions about the solar system, planets, orbits and space exploration (and this Orbital website). Please ask me something about those! 🚀'
