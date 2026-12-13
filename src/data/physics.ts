import type { AcademicLesson } from "./academic-lessons";
import type { DeepLesson } from "./deep-lessons";

export const PHYSICS_LESSONS: AcademicLesson[] = [
  {
    "id": "general-physics-1",
    "courseId": "general-physics",
    "module": 1,
    "title": "Measurement, units, dimensions and errors",
    "outcome": "Convert SI units, check dimensions, estimate uncertainty and present laboratory tables and graphs properly.",
    "minutes": 55,
    "lesson": "Every physics answer needs a unit. The SI base units include the metre, kilogram, second, ampere and kelvin, and derived units such as the newton are built from them. Dimensions show what kind of quantity you have, so they catch algebra mistakes before numbers do. A measurement also carries uncertainty from the instrument and from repeated readings, and honest reporting states that uncertainty.",
    "example": "A metal block has mass 0.240 kg and volume 30 cm³. Convert the volume first: 30 cm³ = 30 × 10⁻⁶ m³ = 3.0 × 10⁻⁵ m³. Density = mass/volume = 0.240/(3.0 × 10⁻⁵) = 8000 kg/m³.",
    "task": "Measure your hostel room door width three times, record the readings in a table with units in the heading, then report the mean with an uncertainty.",
    "questions": [
      {
        "prompt": "Convert 72 km/h to m/s.",
        "options": [
          "12 m/s",
          "20 m/s",
          "25 m/s",
          "72 m/s"
        ],
        "answer": 1,
        "why": "72 km/h = 72 × 1000 m / 3600 s = 72000/3600 = 20 m/s. Dividing by 3.6 does the same job."
      },
      {
        "prompt": "A length measured as 9.6 cm should be 10.0 cm. The percentage error is:",
        "options": [
          "0.4%",
          "4%",
          "40%"
        ],
        "answer": 1,
        "why": "Error = 10.0 - 9.6 = 0.4 cm. Percentage error = 0.4/10.0 × 100 = 4%."
      },
      {
        "prompt": "The dimension of force is:",
        "options": [
          "MLT⁻¹",
          "ML²T⁻²",
          "MLT⁻²",
          "ML⁻¹T⁻²"
        ],
        "answer": 2,
        "why": "Force = mass × acceleration, and acceleration has dimension LT⁻², so force is M × LT⁻² = MLT⁻²."
      }
    ],
    "terms": [
      "SI unit",
      "dimension",
      "uncertainty",
      "significant figures",
      "systematic error",
      "gradient"
    ]
  },
  {
    "id": "general-physics-2",
    "courseId": "general-physics",
    "module": 2,
    "title": "Vectors and scalars",
    "outcome": "Resolve vectors into components, add them, and state a resultant with magnitude and direction.",
    "minutes": 50,
    "lesson": "A scalar has size only, like mass, speed and temperature. A vector has size and direction, like displacement, velocity and force, so vectors add by components, never by simply adding sizes unless they point the same way. Resolve each vector into x and y parts with cosine and sine, add the parts separately, then rebuild the resultant with Pythagoras and a tangent for the angle.",
    "example": "A student walks 30 m east then 40 m north. Resultant displacement = √(30² + 40²) = √2500 = 50 m. Direction: tan θ = 40/30, so θ = 53° north of east.",
    "task": "Draw a scale diagram for a danfo travelling 60 m east then 80 m north, and check your drawing against a component calculation.",
    "questions": [
      {
        "prompt": "Which quantity is a scalar?",
        "options": [
          "velocity",
          "force",
          "speed",
          "displacement"
        ],
        "answer": 2,
        "why": "Speed has size only. Velocity, force and displacement all need a direction."
      },
      {
        "prompt": "A 10 N force acts at 60° to the horizontal. Its horizontal component is:",
        "options": [
          "5 N",
          "8.7 N",
          "10 N"
        ],
        "answer": 0,
        "why": "Horizontal component = F cos θ = 10 × cos 60° = 10 × 0.5 = 5 N."
      },
      {
        "prompt": "Two perpendicular forces of 6 N and 8 N act together. The resultant is:",
        "options": [
          "14 N",
          "10 N",
          "2 N"
        ],
        "answer": 1,
        "why": "Resultant = √(6² + 8²) = √100 = 10 N, not 6 + 8."
      }
    ],
    "terms": [
      "scalar",
      "vector",
      "component",
      "resultant",
      "equilibrium",
      "unit vector"
    ]
  },
  {
    "id": "general-physics-3",
    "courseId": "general-physics",
    "module": 3,
    "title": "Kinematics: motion in a straight line",
    "outcome": "Use the equations of uniformly accelerated motion, motion graphs and projectile motion with g = 9.8 m/s².",
    "minutes": 60,
    "lesson": "Kinematics describes motion without asking what caused it. Displacement, velocity and acceleration are linked by v = u + at, s = ut + ½at² and v² = u² + 2as when acceleration is constant. On graphs, the gradient of a displacement-time graph is velocity, the gradient of a velocity-time graph is acceleration, and the area under a velocity-time graph is displacement. Projectiles split into steady horizontal motion and vertical motion under gravity.",
    "example": "An okada starts from rest with acceleration 2.5 m/s² for 8 s. Final velocity v = 0 + 2.5 × 8 = 20 m/s. Distance s = 0 + ½ × 2.5 × 8² = 80 m.",
    "task": "Time a dropped stone from a known hostel balcony height, predict the time with s = ½gt², and compare. Do not drop anything where people walk.",
    "questions": [
      {
        "prompt": "A bus has u = 5 m/s and accelerates at 2 m/s² for 4 s. Its final velocity is:",
        "options": [
          "11 m/s",
          "13 m/s",
          "20 m/s"
        ],
        "answer": 1,
        "why": "v = u + at = 5 + 2 × 4 = 13 m/s."
      },
      {
        "prompt": "A velocity-time graph is a triangle of base 10 s and height 20 m/s. The displacement is:",
        "options": [
          "200 m",
          "100 m",
          "50 m"
        ],
        "answer": 1,
        "why": "Displacement is the area: ½ × 10 × 20 = 100 m."
      },
      {
        "prompt": "A stone falls from rest for 2 s. With g = 9.8 m/s² its speed is:",
        "options": [
          "9.8 m/s",
          "19.6 m/s",
          "39.2 m/s"
        ],
        "answer": 1,
        "why": "v = u + gt = 0 + 9.8 × 2 = 19.6 m/s."
      }
    ],
    "terms": [
      "displacement",
      "velocity",
      "acceleration",
      "projectile",
      "gradient",
      "free fall"
    ]
  },
  {
    "id": "general-physics-4",
    "courseId": "general-physics",
    "module": 4,
    "title": "Newton laws and friction",
    "outcome": "Apply Newton laws with free-body diagrams, including friction, inclines and connected bodies.",
    "minutes": 60,
    "lesson": "Newton first law says velocity stays constant unless a resultant force acts. The second law, F = ma, links resultant force to acceleration in the same direction. The third law pairs equal and opposite forces on different bodies. Friction opposes slipping or attempted slipping, with limiting static friction μsN and kinetic friction μkN, where N is the normal reaction. Always draw the free-body diagram before writing equations.",
    "example": "A 20 kg crate has a resultant force of 60 N. Acceleration a = F/m = 60/20 = 3 m/s² in the direction of the resultant force.",
    "task": "Push a loaded box across the floor, note when it just starts to move, and explain the change from static to kinetic friction.",
    "questions": [
      {
        "prompt": "The weight of a 5 kg mass, with g = 9.8 m/s², is:",
        "options": [
          "5 N",
          "49 N",
          "0.51 N"
        ],
        "answer": 1,
        "why": "Weight = mg = 5 × 9.8 = 49 N. Mass is 5 kg; weight is a force."
      },
      {
        "prompt": "A block has normal reaction 100 N and μk = 0.3. Kinetic friction is:",
        "options": [
          "3 N",
          "30 N",
          "300 N"
        ],
        "answer": 1,
        "why": "Friction = μkN = 0.3 × 100 = 30 N."
      },
      {
        "prompt": "Action and reaction forces do not cancel because they:",
        "options": [
          "have different sizes",
          "act on different bodies",
          "act at different times"
        ],
        "answer": 1,
        "why": "The pair acts on two different bodies, so each body feels only one of them."
      }
    ],
    "terms": [
      "resultant force",
      "normal reaction",
      "static friction",
      "kinetic friction",
      "free-body diagram",
      "weight"
    ]
  },
  {
    "id": "general-physics-5",
    "courseId": "general-physics",
    "module": 5,
    "title": "Work, energy and power",
    "outcome": "Calculate work, kinetic and potential energy, power and efficiency, including generator and pump problems.",
    "minutes": 55,
    "lesson": "Work is force times displacement in the direction of the force, W = Fs cos θ, measured in joules. Kinetic energy is ½mv² and gravitational potential energy is mgh. Energy is conserved, so losses to friction appear as heat and sound. Power is the rate of doing work, P = W/t = Fv, and efficiency compares useful output with total input. Electricity bills use the kilowatt-hour, an energy unit.",
    "example": "Lifting a 10 kg bag of rice through 3 m needs work = mgh = 10 × 9.8 × 3 = 294 J, stored as gravitational potential energy if lifted steadily.",
    "task": "Read the wattage on a hostel appliance, estimate its daily use in hours, and calculate the energy in kilowatt-hours.",
    "questions": [
      {
        "prompt": "The kinetic energy of a 2 kg mass moving at 10 m/s is:",
        "options": [
          "20 J",
          "100 J",
          "200 J"
        ],
        "answer": 1,
        "why": "KE = ½mv² = ½ × 2 × 10² = 100 J. Square the speed first."
      },
      {
        "prompt": "A machine does 600 J of work in 3 s. Its power is:",
        "options": [
          "200 W",
          "1800 W",
          "0.005 W"
        ],
        "answer": 0,
        "why": "Power = work/time = 600/3 = 200 W."
      },
      {
        "prompt": "A force at right angles to the motion does work equal to:",
        "options": [
          "Fs",
          "zero",
          "½Fs"
        ],
        "answer": 1,
        "why": "W = Fs cos 90° = Fs × 0 = 0 J. Only the component along the motion does work."
      }
    ],
    "terms": [
      "work",
      "kinetic energy",
      "potential energy",
      "power",
      "efficiency",
      "kilowatt-hour"
    ]
  },
  {
    "id": "general-physics-6",
    "courseId": "general-physics",
    "module": 6,
    "title": "Momentum and collisions",
    "outcome": "Use conservation of momentum and impulse in collisions, recoil and bouncing problems.",
    "minutes": 55,
    "lesson": "Momentum p = mv is a vector, so direction signs matter. In any collision with no external impulse, total momentum is conserved, whether bodies stick, bounce or explode apart. Kinetic energy is conserved only in elastic collisions. Impulse, force times contact time, equals the change in momentum, which is why airbags and soft landings reduce injury: the same momentum change spread over a longer time needs a smaller force.",
    "example": "A football of mass 0.5 kg moving at 20 m/s has momentum p = mv = 0.5 × 20 = 10 kg m/s in its direction of travel.",
    "task": "Roll two coins on a table so one strikes the other, observe the directions afterwards, and describe the momentum transfer.",
    "questions": [
      {
        "prompt": "A force of 100 N acts for 0.2 s. The impulse is:",
        "options": [
          "20 N s",
          "500 N s",
          "0.002 N s"
        ],
        "answer": 0,
        "why": "Impulse = Ft = 100 × 0.2 = 20 N s, equal to the change in momentum."
      },
      {
        "prompt": "In an elastic collision, what is conserved?",
        "options": [
          "momentum only",
          "kinetic energy only",
          "both momentum and kinetic energy"
        ],
        "answer": 2,
        "why": "Elastic means kinetic energy is conserved as well as momentum. Inelastic collisions conserve momentum only."
      },
      {
        "prompt": "A gun recoils because:",
        "options": [
          "momentum of bullet plus gun stays zero overall",
          "the bullet pushes air backwards",
          "gravity pulls the gun"
        ],
        "answer": 0,
        "why": "Starting from rest, total momentum stays zero, so the gun gains momentum opposite to the bullet."
      }
    ],
    "terms": [
      "momentum",
      "impulse",
      "elastic collision",
      "inelastic collision",
      "recoil",
      "conservation"
    ]
  },
  {
    "id": "general-physics-7",
    "courseId": "general-physics",
    "module": 7,
    "title": "Rotational and circular motion",
    "outcome": "Handle circular motion, torque, moment of inertia and angular momentum with radians.",
    "minutes": 55,
    "lesson": "Circular motion needs a resultant force towards the centre, F = mv²/r, giving centripetal acceleration v²/r. Angles in rotation formulas are in radians, with arc length s = rθ and angular velocity ω = 2π/T. Torque is force times perpendicular distance from the pivot. Moment of inertia measures resistance to angular acceleration, and angular momentum Iω is conserved when no external torque acts.",
    "example": "An okada of total mass 200 kg rounds a bend of radius 20 m at 10 m/s. Centripetal acceleration = v²/r = 100/20 = 5 m/s². Required resultant force = ma = 200 × 5 = 1000 N towards the centre.",
    "task": "Spin a bottle top or coin, time ten revolutions, and calculate its angular velocity in rad/s.",
    "questions": [
      {
        "prompt": "A wheel has period 2 s. Its angular velocity is:",
        "options": [
          "π rad/s",
          "2π rad/s",
          "0.5 rad/s"
        ],
        "answer": 0,
        "why": "ω = 2π/T = 2π/2 = π rad/s, about 3.14 rad/s."
      },
      {
        "prompt": "A 20 N force acts 0.5 m from a pivot at right angles. The torque is:",
        "options": [
          "40 N m",
          "10 N m",
          "0.025 N m"
        ],
        "answer": 1,
        "why": "Torque = F × d = 20 × 0.5 = 10 N m."
      },
      {
        "prompt": "Centripetal force is best described as:",
        "options": [
          "an extra force added to others",
          "the resultant force towards the centre",
          "a force pointing outwards"
        ],
        "answer": 1,
        "why": "It is the name for the inward resultant, supplied by friction, tension or gravity, not an extra force."
      }
    ],
    "terms": [
      "centripetal acceleration",
      "angular velocity",
      "radian",
      "torque",
      "moment of inertia",
      "angular momentum"
    ]
  },
  {
    "id": "general-physics-8",
    "courseId": "general-physics",
    "module": 8,
    "title": "Gravitation",
    "outcome": "Use Newton law of gravitation, gravitational field strength, orbits and Kepler third law.",
    "minutes": 50,
    "lesson": "Every mass attracts every other mass with F = Gm₁m₂/r², an inverse-square law. Gravitational field strength g is force per unit mass, and near Earth surface it is 9.8 N/kg, falling with altitude. A satellite in orbit is in continuous free fall around Earth, with gravity supplying the centripetal force. Kepler third law links orbital period and radius: T² is proportional to r³.",
    "example": "At a height equal to Earth radius above the surface, distance from the centre doubles, so g falls by a factor of four: g = 9.8/4 = 2.45 m/s².",
    "task": "Find the orbital period of a geostationary satellite from general knowledge and explain why it must orbit above the equator.",
    "questions": [
      {
        "prompt": "If the separation of two masses doubles, the gravitational force becomes:",
        "options": [
          "half",
          "one quarter",
          "double"
        ],
        "answer": 1,
        "why": "Force follows 1/r², so doubling r divides the force by 2² = 4."
      },
      {
        "prompt": "Astronauts in orbit feel weightless because:",
        "options": [
          "gravity is zero there",
          "they and their craft fall together",
          "there is no air"
        ],
        "answer": 1,
        "why": "Gravity still acts strongly; the craft and crew are in free fall together, so no normal reaction is felt."
      },
      {
        "prompt": "Kepler third law says T² is proportional to:",
        "options": [
          "r",
          "r²",
          "r³"
        ],
        "answer": 2,
        "why": "For orbits around the same body, T² ∝ r³."
      }
    ],
    "terms": [
      "gravitational field",
      "inverse-square law",
      "orbital speed",
      "escape speed",
      "Kepler laws",
      "weightlessness"
    ]
  },
  {
    "id": "general-physics-9",
    "courseId": "general-physics",
    "module": 9,
    "title": "Oscillations and simple harmonic motion",
    "outcome": "Analyse simple harmonic motion, pendulum and spring periods, and resonance, with a laboratory graph method.",
    "minutes": 55,
    "lesson": "Simple harmonic motion happens when acceleration is proportional to displacement and directed back to equilibrium, a = -ω²x. The period of a mass on a spring is T = 2π√(m/k) and of a simple pendulum T = 2π√(L/g) for small swings. Maximum speed is ωA and maximum acceleration is ω²A, where A is amplitude. Resonance occurs when a driving frequency matches the natural frequency, giving large amplitude.",
    "example": "A pendulum of length 1.0 m has period T = 2π√(L/g) = 2π√(1.0/9.8) = 2π × 0.319 = 2.01 s, using g = 9.8 m/s².",
    "task": "Hang a key on a string, time 20 small swings, and calculate g from your length and period.",
    "questions": [
      {
        "prompt": "A vibration has period 0.5 s. Its frequency is:",
        "options": [
          "0.5 Hz",
          "2 Hz",
          "5 Hz"
        ],
        "answer": 1,
        "why": "Frequency f = 1/T = 1/0.5 = 2 Hz."
      },
      {
        "prompt": "Quadrupling a pendulum length multiplies its period by:",
        "options": [
          "4",
          "2",
          "16"
        ],
        "answer": 1,
        "why": "T ∝ √L, and √4 = 2, so the period doubles."
      },
      {
        "prompt": "In SHM, acceleration is greatest when:",
        "options": [
          "passing equilibrium",
          "at maximum displacement",
          "speed is greatest"
        ],
        "answer": 1,
        "why": "a = -ω²x, so acceleration is largest at the extremes and zero at equilibrium."
      }
    ],
    "terms": [
      "amplitude",
      "period",
      "frequency",
      "simple harmonic motion",
      "resonance",
      "natural frequency"
    ]
  },
  {
    "id": "general-physics-10",
    "courseId": "general-physics",
    "module": 10,
    "title": "Waves and sound",
    "outcome": "Use the wave equation, harmonics in strings and pipes, echo ranging, beats and the Doppler effect.",
    "minutes": 55,
    "lesson": "Waves transfer energy without transferring matter. The wave equation v = fλ links speed, frequency and wavelength. Sound needs a medium and travels at about 340 m/s in air. Strings and air columns vibrate in harmonics with fixed nodes and antinodes. Echoes measure distance using half the round-trip time, beats arise from two close frequencies, and the Doppler effect shifts frequency when source or observer moves.",
    "example": "A sound of frequency 170 Hz in air at 340 m/s has wavelength λ = v/f = 340/170 = 2.0 m.",
    "task": "Clap near a large wall, estimate the echo delay, and calculate the distance to the wall. State your uncertainty honestly.",
    "questions": [
      {
        "prompt": "An echo returns after 0.4 s. With sound speed 340 m/s, the wall is:",
        "options": [
          "136 m away",
          "68 m away",
          "34 m away"
        ],
        "answer": 1,
        "why": "Sound travels 340 × 0.4 = 136 m in total, there and back, so the wall is 136/2 = 68 m away."
      },
      {
        "prompt": "Doubling the distance from a sound source makes the intensity:",
        "options": [
          "half",
          "one quarter",
          "double"
        ],
        "answer": 1,
        "why": "Intensity follows an inverse-square law, so it falls to 1/2² = one quarter."
      },
      {
        "prompt": "Two tuning forks of 256 Hz and 260 Hz sound together. The beat frequency is:",
        "options": [
          "516 Hz",
          "4 Hz",
          "2 Hz"
        ],
        "answer": 1,
        "why": "Beat frequency = difference = 260 - 256 = 4 Hz."
      }
    ],
    "terms": [
      "wavelength",
      "frequency",
      "harmonic",
      "node",
      "Doppler effect",
      "intensity"
    ]
  },
  {
    "id": "general-physics-11",
    "courseId": "general-physics",
    "module": 11,
    "title": "Heat and thermodynamics basics",
    "outcome": "Calculate heating, latent heat, gas laws, thermal expansion and heat-engine efficiency.",
    "minutes": 55,
    "lesson": "Heat is energy in transfer because of a temperature difference; temperature measures average particle kinetic energy. Heating without change of state uses Q = mcΔT, and change of state uses Q = mL at constant temperature. Gas laws link pressure, volume and absolute temperature in kelvin. The first law of thermodynamics is energy conservation for heat and work, and no heat engine converts all heat input into work.",
    "example": "Heating 2 kg of water by 50 °C, with c = 4200 J/(kg °C), needs Q = mcΔT = 2 × 4200 × 50 = 420000 J = 420 kJ.",
    "task": "Estimate the energy your hostel kettle uses to boil one litre of water and compare with its rating plate.",
    "questions": [
      {
        "prompt": "27 °C in kelvin is:",
        "options": [
          "27 K",
          "300 K",
          "246 K"
        ],
        "answer": 1,
        "why": "T(K) = T(°C) + 273 = 27 + 273 = 300 K."
      },
      {
        "prompt": "During melting at constant temperature, supplied heat:",
        "options": [
          "raises kinetic energy",
          "breaks bonds, raising potential energy",
          "is lost"
        ],
        "answer": 1,
        "why": "Latent heat separates particles against attractions, so temperature stays constant while internal energy rises."
      },
      {
        "prompt": "A heat engine takes in 1000 J and does 300 J of work. Its efficiency is:",
        "options": [
          "30%",
          "70%",
          "300%"
        ],
        "answer": 0,
        "why": "Efficiency = useful output/input = 300/1000 × 100 = 30%. The rest is rejected as heat."
      }
    ],
    "terms": [
      "specific heat capacity",
      "latent heat",
      "absolute temperature",
      "internal energy",
      "thermal expansion",
      "efficiency"
    ]
  },
  {
    "id": "general-physics-12",
    "courseId": "general-physics",
    "module": 12,
    "title": "Electricity and circuits",
    "outcome": "Analyse series and parallel circuits, electrical power, internal resistance and safe practical work.",
    "minutes": 60,
    "lesson": "Current is rate of flow of charge, I = Q/t, and potential difference is energy per unit charge. Ohm law, V = IR, holds for ohmic conductors at constant temperature. Resistors in series add; resistors in parallel combine by reciprocals and share the same voltage. Power P = VI = I²R = V²/R decides fuse ratings and heating. Real supplies have internal resistance, so terminal voltage falls under load. Practical work demands correct meter connections and fused, insulated leads.",
    "example": "A 12 V battery across a 4 Ω resistor gives current I = V/R = 12/4 = 3 A. Power dissipated P = VI = 12 × 3 = 36 W.",
    "task": "List three hostel appliances with their wattages and calculate the total current if all run together at 220 V.",
    "questions": [
      {
        "prompt": "Resistors of 2 Ω and 3 Ω in series give total resistance:",
        "options": [
          "1.2 Ω",
          "5 Ω",
          "6 Ω"
        ],
        "answer": 1,
        "why": "Series resistances add: 2 + 3 = 5 Ω."
      },
      {
        "prompt": "A current of 2 A flows for 60 s. The charge passed is:",
        "options": [
          "30 C",
          "120 C",
          "0.033 C"
        ],
        "answer": 1,
        "why": "Q = It = 2 × 60 = 120 C."
      },
      {
        "prompt": "An ammeter must be connected:",
        "options": [
          "in parallel",
          "in series",
          "across the battery only"
        ],
        "answer": 1,
        "why": "An ammeter measures current through a branch, so it goes in series and has very low resistance."
      }
    ],
    "terms": [
      "current",
      "potential difference",
      "resistance",
      "internal resistance",
      "fuse",
      "electrical power"
    ]
  }
];

export const PHYSICS_DEEP: Record<string, DeepLesson> = {
  "general-physics-1": {
    "prerequisites": [
      "Basic algebra and rearranging formulas.",
      "Plotting points and drawing a straight line of best fit."
    ],
    "sections": [
      {
        "heading": "Units first, numbers second",
        "explanation": "Mixing units is the commonest source of lost marks. Convert to SI base units first: metres, kilograms, seconds, amperes, kelvin. Prefixes are powers of ten: 1 km = 1000 m, 1 cm = 0.01 m. Areas and volumes need care, because the conversion factor is squared or cubed: 1 m² = 10000 cm², not 100 cm².",
        "code": "72 km/h = 72 × 1000/3600 = 20 m/s\n1 m² = (100 cm)² = 10000 cm²\n1 litre = 1000 cm³ = 0.001 m³"
      },
      {
        "heading": "Dimensions: a free error check",
        "explanation": "Dimensions build quantities from mass M, length L and time T: velocity LT⁻¹, force MLT⁻², energy ML²T⁻². Both sides of a correct equation match, as do quantities added together. A formula whose dimensions mismatch is wrong before any numbers go in.",
        "code": "Check s = ut + ½at²: [ut] = LT⁻¹ × T = L\n[at²] = LT⁻² × T² = L. Both sides are lengths."
      },
      {
        "heading": "Errors, uncertainty and significant figures",
        "explanation": "Random errors scatter readings and shrink on averaging. Systematic errors, like a balance zero error, shift every reading alike and averaging does not remove them. Report value ± uncertainty, matched in decimal places."
      },
      {
        "heading": "Laboratory tables, graphs and slope",
        "explanation": "A practical report needs aim, apparatus, method, table, graph, analysis, conclusion, error discussion and safety. Table headings carry quantity and unit, such as L (m), so entries are pure numbers. Plot the independent variable horizontally, fill the page with your scales, draw a best-fit line, and take the gradient from a large triangle on the line, never two raw points. Slope gives a constant; intercept exposes systematic error.",
        "code": "Gradient = Δy/Δx on the best-fit line, with its unit"
      }
    ],
    "workedExamples": [
      {
        "title": "Combining percentage uncertainties",
        "prompt": "A hostel notice board measures 12.0 ± 0.1 cm by 5.0 ± 0.1 cm on a scale drawing. Find its area with uncertainty.",
        "reasoning": [
          "Area = length × width = 12.0 × 5.0 = 60 cm².",
          "For a product, add percentage uncertainties: 0.1/12.0 × 100 = 0.83% and 0.1/5.0 × 100 = 2.0%.",
          "Total percentage uncertainty = 0.83 + 2.0 = 2.83%, so absolute uncertainty = 0.0283 × 60 = 1.7 cm²."
        ],
        "solution": "Area = 60 ± 2 cm².",
        "result": "Area = 60 ± 2 cm² (about ±2.8%).",
        "whyItWorks": "Percentage uncertainties add for products; absolute uncertainties add for sums."
      },
      {
        "title": "Finding a spring constant from a graph slope",
        "prompt": "In a practical, extension x is plotted against load F. The best-fit line passes through (0 N, 0 m) and (4.0 N, 0.080 m). Find the spring constant k.",
        "reasoning": [
          "The gradient of x against F is Δx/ΔF = 0.080/4.0 = 0.020 m/N.",
          "Hooke law says F = kx, so x/F = 1/k.",
          "Therefore k = 1/0.020 = 50 N/m."
        ],
        "solution": "Gradient = 0.020 m/N, so k = 50 N/m.",
        "result": "k = 50 N/m.",
        "whyItWorks": "Check which axis is which before inverting a slope."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student converts 2.0 m² to 200 cm², multiplying by 100. Spot and fix.",
        "reasoning": [
          "The factor 100 converts metres to centimetres for a length.",
          "Area is length × length, so the factor must be squared: 100² = 10000."
        ],
        "solution": "2.0 m² = 2.0 × 10000 = 20000 cm².",
        "result": "Correct value: 20000 cm².",
        "whyItWorks": "Square conversion factors for area, cube them for volume."
      }
    ],
    "guided": [
      {
        "prompt": "Four readings of a wire diameter are 4.82, 4.86, 4.84 and 4.84 mm. Report the diameter with uncertainty.",
        "hints": [
          "Mean first: add the readings and divide by four.",
          "Estimate uncertainty from half the range of readings.",
          "Round the value to the same decimal place as the uncertainty."
        ],
        "solution": "Mean = (4.82 + 4.86 + 4.84 + 4.84)/4 = 19.36/4 = 4.84 mm. Range = 4.86 - 4.82 = 0.04 mm, half-range = 0.02 mm. Report 4.84 ± 0.02 mm.",
        "explanation": "The spread of repeats sets the quoted uncertainty."
      }
    ],
    "misconceptions": [
      "Averaging repeats does not fix a systematic error such as a balance that reads 2 g with nothing on it.",
      "Calculator decimals do not mean accuracy.",
      "Forcing a best-fit line through the origin can hide a zero error."
    ],
    "transfer": "A journey is 4.2 km in 14 minutes. Convert to SI, find average speed in m/s, and state sensible uncertainties.",
    "recap": [
      "Convert to SI units before substituting into any formula.",
      "Dimensions must match on both sides of an equation.",
      "Percentage uncertainties add for products and quotients.",
      "Graph gradient comes from a large triangle on the best-fit line, with units."
    ],
    "practice": [
      {
        "prompt": "Convert 0.35 m to centimetres and 2500 g to kilograms.",
        "solution": "0.35 m = 0.35 × 100 = 35 cm. 2500 g = 2500/1000 = 2.5 kg."
      },
      {
        "prompt": "A sample has mass 780 g and volume 100 cm³. Find its density in kg/m³.",
        "solution": "Density = 7.8 g/cm³ = 7800 kg/m³."
      },
      {
        "prompt": "A voltmeter reads 6.0 ± 0.1 V. Find the percentage uncertainty.",
        "solution": "Percentage uncertainty = 0.1/6.0 × 100 = 1.7%."
      },
      {
        "prompt": "Find the dimension of pressure, given pressure = force/area.",
        "solution": "Force is MLT⁻² and area is L², so pressure is MLT⁻²/L² = ML⁻¹T⁻²."
      },
      {
        "prompt": "How many significant figures are in 0.00450 m?",
        "solution": "Digits 4, 5 and final 0 count: three significant figures."
      }
    ]
  },
  "general-physics-2": {
    "prerequisites": [
      "Pythagoras theorem and basic sine, cosine and tangent.",
      "Drawing and reading scale diagrams."
    ],
    "sections": [
      {
        "heading": "Scalars, vectors and notation",
        "explanation": "Distance, speed, mass, energy and temperature are scalars: a size and unit finish the description. Displacement, velocity, acceleration, force and momentum are vectors: the direction is part of the answer, so 50 m north-east is a different displacement from 50 m south-west. Draw vectors as arrows, or write components such as (3, 4) m. Negating a vector reverses it.",
        "checkpoint": "Classify: 30 °C, 12 m/s north, 5 kg, 40 N downward."
      },
      {
        "heading": "Resolving into components",
        "explanation": "Any vector splits into perpendicular components. For a vector F at angle θ above the horizontal, the horizontal component is F cos θ and the vertical component is F sin θ. Add x-components and y-components separately, then rebuild. On slopes, resolve parallel and perpendicular to the surface.",
        "code": "Fx = F cos θ    Fy = F sin θ\nResultant R = √(Rx² + Ry²),  tan θ = Ry/Rx"
      },
      {
        "heading": "Adding and subtracting vectors",
        "explanation": "Subtraction is addition of the negative: A - B means A plus reversed B, vital for changes in velocity and momentum. In equilibrium, components sum to zero in every direction and the force triangle closes. Solve equilibrium with ΣFx = 0 and ΣFy = 0.",
        "checkpoint": "A book rests on a table. Name the two forces and explain why they are not an action-reaction pair."
      },
      {
        "heading": "Unit vectors and direction language",
        "explanation": "A unit vector has magnitude one and carries only direction; divide a vector by its magnitude to get one. State directions unambiguously, naming the reference: 53° north of east. Bearings run clockwise from north."
      }
    ],
    "workedExamples": [
      {
        "title": "Resultant of two perpendicular forces",
        "prompt": "A crate is pulled by 20 N east and 20 N north at the same time. Find the resultant force.",
        "reasoning": [
          "Add components: Rx = 20 N, Ry = 20 N.",
          "Magnitude R = √(20² + 20²) = √800 = 28.3 N.",
          "Direction: tan θ = 20/20 = 1, so θ = 45° north of east."
        ],
        "solution": "Resultant = 28.3 N at 45° north of east.",
        "result": "28 N at 45° north of east (to two significant figures).",
        "whyItWorks": "Equal perpendicular components give 45° and magnitude √2 times each."
      },
      {
        "title": "Resolving a rope pull",
        "prompt": "A rope pulls a danfo with 50 N at 37° above the horizontal. Take sin 37° = 0.60 and cos 37° = 0.80. Find the components.",
        "reasoning": [
          "Horizontal component = F cos θ = 50 × 0.80 = 40 N.",
          "Vertical component = F sin θ = 50 × 0.60 = 30 N.",
          "Check: √(40² + 30²) = √2500 = 50 N, as required."
        ],
        "solution": "Horizontal 40 N forward, vertical 30 N upward.",
        "result": "40 N horizontal and 30 N vertical.",
        "whyItWorks": "Spotting the 3-4-5 triangle speeds up checking."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student adds a 30 m walk east and a 40 m walk north to get a displacement of 70 m. Spot and fix the error.",
        "reasoning": [
          "Displacements in different directions cannot be added as plain numbers.",
          "Use components or Pythagoras for perpendicular parts."
        ],
        "solution": "Displacement = √(30² + 40²) = 50 m at 53° north of east. The distance walked is 70 m, but displacement is 50 m.",
        "result": "Displacement 50 m; distance 70 m.",
        "whyItWorks": "Distance adds directly; displacement needs direction-aware addition."
      }
    ],
    "guided": [
      {
        "prompt": "Vectors A = (6, 2) m and B = (-2, 5) m. Find A + B and its magnitude.",
        "hints": [
          "Add x-components together and y-components together.",
          "The resultant components are (6 - 2, 2 + 5).",
          "Use Pythagoras on the resultant components."
        ],
        "solution": "A + B = (4, 7) m. Magnitude = √(4² + 7²) = √65 = 8.1 m.",
        "explanation": "Component addition beats drawing for exam speed."
      }
    ],
    "misconceptions": [
      "Speed and velocity differ: velocity includes direction, so constant speed in a circle still means changing velocity.",
      "A resultant is not generally the sum of magnitudes; that only works for vectors in the same direction.",
      "Zero resultant force does not mean zero velocity; it means velocity is constant."
    ],
    "transfer": "A footballer runs 40 m north, 30 m east, then 40 m south. Find distance and displacement, and explain the difference.",
    "recap": [
      "Vectors need magnitude and direction; scalars need magnitude only.",
      "Resolve with F cos θ and F sin θ, add components, rebuild with Pythagoras.",
      "Equilibrium means components sum to zero in every direction.",
      "Distance adds directly; displacement does not."
    ],
    "practice": [
      {
        "prompt": "Resolve a 100 N force at 30° above the horizontal.",
        "solution": "Fx = 100 cos 30° = 100 × 0.866 = 86.6 N. Fy = 100 sin 30° = 100 × 0.5 = 50 N."
      },
      {
        "prompt": "Forces of 15 N east and 15 N west act on a box. Find the resultant.",
        "solution": "Opposite directions cancel: 15 - 15 = 0 N. The box is in equilibrium horizontally."
      },
      {
        "prompt": "Find the unit vector in the direction of (3, 4).",
        "solution": "Magnitude = √(9 + 16) = 5. Unit vector = (3/5, 4/5) = (0.6, 0.8)."
      },
      {
        "prompt": "Two forces, 30 N east and 40 N north, act on a body in equilibrium with a third force. Find the third force.",
        "solution": "The first two give resultant 50 N at 53° north of east, so the third force is 50 N at 53° south of west, components (-30, -40) N."
      },
      {
        "prompt": "A cyclist rides 12 km east then returns 12 km west. State distance and displacement.",
        "solution": "Distance = 24 km. Displacement = 0 km, because start and finish coincide."
      },
      {
        "prompt": "Calculate the dot product of (2, 3) and (4, -1).",
        "solution": "Dot product = 2 × 4 + 3 × (-1) = 8 - 3 = 5, a scalar."
      }
    ]
  },
  "general-physics-3": {
    "prerequisites": [
      "Rearranging equations and substituting values.",
      "Gradient and area of straight-line graphs."
    ],
    "sections": [
      {
        "heading": "The language of motion",
        "explanation": "Displacement is change of position with direction; distance is path length. Velocity and acceleration are rates of change and vectors, so declare a positive direction and stick to it. Average velocity is total displacement over total time. Instantaneous velocity is the displacement-time gradient.",
        "code": "v = Δs/Δt    a = Δv/Δt\nDeclare a positive direction before calculating."
      },
      {
        "heading": "Equations for constant acceleration",
        "explanation": "Four equations link u, v, a, s and t at constant acceleration. Pick the one with your three knowns and the unknown, rearrange, then substitute with units. Deceleration is just negative acceleration. Use g = 9.8 m/s² unless estimation with g = 10 m/s² is stated.",
        "code": "v = u + at\ns = ut + ½at²\nv² = u² + 2as\ns = ½(u + v)t"
      },
      {
        "heading": "Motion graphs and the laboratory",
        "explanation": "Displacement-time gradient is velocity. Velocity-time gradient is acceleration and area is displacement, with area below the axis negative. In the laboratory, tabulate time and displacement from a ticker timer or light gates, plot, and read tangent gradients. Safety: keep falling masses clear of feet and clamp stands."
      },
      {
        "heading": "Projectiles: two motions at once",
        "explanation": "A projectile keeps constant horizontal velocity, ignoring air resistance, with vertical acceleration g. Treat directions separately, linked by one time. At maximum height only vertical velocity is zero. Vertical motion sets flight time; range is horizontal velocity times that time. Air resistance shortens range and steepens descent."
      }
    ],
    "workedExamples": [
      {
        "title": "Braking distance of a danfo",
        "prompt": "A danfo at 20 m/s brakes at 4 m/s². Find stopping distance and time.",
        "reasoning": [
          "Take forward as positive: u = 20 m/s, v = 0, a = -4 m/s².",
          "Distance from v² = u² + 2as: 0 = 400 + 2 × (-4) × s, so 8s = 400 and s = 50 m.",
          "Time: 0 = 20 - 4t, so t = 5 s. Check s = ½ × 20 × 5 = 50 m."
        ],
        "solution": "Stopping distance 50 m in 5 s.",
        "result": "50 m and 5.0 s.",
        "whyItWorks": "Two agreeing routes check your work."
      },
      {
        "title": "Football projectile",
        "prompt": "A football is kicked at 20 m/s, 30° up. With g = 9.8 m/s², find height, flight time and range.",
        "reasoning": [
          "Resolve: uy = 20 sin 30° = 10 m/s; ux = 20 cos 30° = 17.3 m/s.",
          "Height from v² = u² - 2gh at the top: 0 = 100 - 19.6h, so h = 5.1 m.",
          "Time up: 0 = 10 - 9.8t gives t = 1.02 s, so flight time = 2.04 s.",
          "Range = ux × flight time = 17.3 × 2.04 = 35 m."
        ],
        "solution": "Height 5.1 m, time 2.0 s, range 35 m.",
        "result": "h = 5.1 m, T = 2.0 s, range = 35 m.",
        "whyItWorks": "Vertical motion sets the clock for horizontal travel."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student uses a = 30/5 = 6 m/s² for acceleration from 10 to 30 m/s in 5 s. Spot and fix.",
        "reasoning": [
          "Acceleration is change in velocity over time: a = (30 - 10)/5 = 4 m/s², not 30/5.",
          "Then s = 10 × 5 + ½ × 4 × 25 = 50 + 50 = 100 m.",
          "Check with average velocity: ½(10 + 30) × 5 = 100 m."
        ],
        "solution": "Correct distance is 100 m.",
        "result": "s = 100 m.",
        "whyItWorks": "Acceleration is Δv/Δt; subtract the initial velocity."
      }
    ],
    "guided": [
      {
        "prompt": "A stone is dropped from a balcony 19.6 m above the ground. Using g = 9.8 m/s², find the fall time and impact speed.",
        "hints": [
          "Dropped means u = 0 and a = g downward.",
          "Use s = ½gt² and solve for t.",
          "Impact speed follows from v = gt."
        ],
        "solution": "19.6 = ½ × 9.8 × t², so t² = 4.0 and t = 2.0 s. v = 9.8 × 2.0 = 19.6 m/s downward.",
        "explanation": "Ugly roots usually mean a setup slip; recheck."
      }
    ],
    "misconceptions": [
      "Deceleration is acceleration opposite velocity.",
      "At the top of a projectile path, only vertical velocity is zero.",
      "Average speed is total distance over total time."
    ],
    "transfer": "A hose jet leaves horizontally at 8 m/s from 1.25 m up. Estimate where it lands, stating g and assumptions.",
    "recap": [
      "Declare a sign convention and use it throughout.",
      "Pick the constant-acceleration equation matching knowns and unknown.",
      "Velocity-time area is displacement; gradient is acceleration.",
      "Projectiles: horizontal steady, vertical under g, same time."
    ],
    "practice": [
      {
        "prompt": "A car accelerates from 10 m/s to 30 m/s in 5 s. Find its acceleration.",
        "solution": "a = Δv/Δt = (30 - 10)/5 = 4 m/s²."
      },
      {
        "prompt": "A ball is thrown vertically up at 19.6 m/s. Find its maximum height, g = 9.8 m/s².",
        "solution": "0 = u² - 2gh, so h = 19.6²/(2 × 9.8) = 384.16/19.6 = 19.6 m."
      },
      {
        "prompt": "A driver at 15 m/s reacts for 0.8 s, then brakes at 5 m/s². Find total stopping distance.",
        "solution": "Reaction: 12 m. Braking: s = 225/10 = 22.5 m. Total 34.5 m."
      },
      {
        "prompt": "A velocity-time graph rises steadily from 0 to 12 m/s in 6 s. Find acceleration and displacement.",
        "solution": "a = 12/6 = 2 m/s². Displacement = ½ × 6 × 12 = 36 m."
      },
      {
        "prompt": "An okada covers 240 m in 12 s at constant speed. Find its speed in km/h.",
        "solution": "Speed = 240/12 = 20 m/s. Convert: 20 × 3.6 = 72 km/h."
      },
      {
        "prompt": "A stone falls for 3 s from rest. Find its speed and distance fallen, g = 9.8 m/s².",
        "solution": "v = 9.8 × 3 = 29.4 m/s. s = ½ × 9.8 × 9 = 44.1 m."
      }
    ]
  },
  "general-physics-4": {
    "prerequisites": [
      "Resolving forces into components.",
      "Kinematics equations for constant acceleration."
    ],
    "sections": [
      {
        "heading": "Newton laws stated carefully",
        "explanation": "First law: velocity stays constant unless a resultant force acts, so equilibrium means zero resultant, not zero motion. Second law: F = ma for the resultant force. Third law: force pairs act on different bodies. Most errors come from using one force instead of the resultant, or inventing forces no body exerts.",
        "code": "ΣF = ma   (resultant force, not any single force)"
      },
      {
        "heading": "Free-body diagrams and friction",
        "explanation": "Draw the body alone: weight mg down, normal reaction perpendicular to the surface, tension along ropes, friction opposing slipping. Static friction adjusts up to μsN; kinetic friction is μkN. Normal reaction equals mg only on horizontal surfaces with no other vertical forces. On inclines resolve weight into mg sin θ and mg cos θ.",
        "code": "Friction limit: F ≤ μsN (static), F = μkN (sliding)\nIncline: along slope mg sin θ, into slope mg cos θ"
      },
      {
        "heading": "Connected bodies and lifts",
        "explanation": "Bodies joined by a light string share tension and acceleration magnitude. Write F = ma for each body, then solve together. In a lift accelerating up, N = m(g + a); down, N = m(g - a); in free fall N = 0. Apparent weight is the normal reaction."
      },
      {
        "heading": "Laboratory: friction investigation",
        "explanation": "Aim: measure μk for a block on a bench. Apparatus: block, spring balance or pulley masses, metre rule. Pull at constant velocity, record pull for several loads, tabulate friction against normal reaction, and plot friction against N: gradient is μk, intercept exposes zero error. Safety: guard feet from falling masses, clamp the pulley."
      }
    ],
    "workedExamples": [
      {
        "title": "Pushing a crate with friction",
        "prompt": "A 10 kg crate is pushed with 50 N, μk = 0.20. Find acceleration, g = 9.8 m/s².",
        "reasoning": [
          "Normal reaction N = mg = 10 × 9.8 = 98 N.",
          "Kinetic friction = μkN = 0.20 × 98 = 19.6 N, opposing motion.",
          "Resultant force = 50 - 19.6 = 30.4 N.",
          "Acceleration a = F/m = 30.4/10 = 3.04 m/s²."
        ],
        "solution": "Acceleration is 3.0 m/s² in the push direction.",
        "result": "a = 3.0 m/s².",
        "whyItWorks": "Only the resultant force accelerates the crate."
      },
      {
        "title": "Block on an incline with friction",
        "prompt": "A 5 kg block slides down a 30° slope, μk = 0.10. Find acceleration, g = 9.8 m/s².",
        "reasoning": [
          "Component down slope = mg sin 30° = 5 × 9.8 × 0.5 = 24.5 N.",
          "Normal reaction N = mg cos 30° = 49 × 0.866 = 42.4 N.",
          "Friction up slope = 0.10 × 42.4 = 4.24 N.",
          "Resultant = 24.5 - 4.24 = 20.3 N, so a = 20.3/5 = 4.1 m/s² down the slope."
        ],
        "solution": "Acceleration is 4.1 m/s² down the slope.",
        "result": "a = 4.1 m/s².",
        "whyItWorks": "Frictionless a would be 4.9 m/s²; friction trims it."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student gives normal reaction as mg = 588 N for 60 kg in a lift accelerating up at 2 m/s². Spot and fix.",
        "reasoning": [
          "The person accelerates upward, so the resultant force is upward, not zero.",
          "N - mg = ma, so N = m(g + a) = 60 × (9.8 + 2) = 60 × 11.8 = 708 N."
        ],
        "solution": "Normal reaction 708 N; the person feels heavier.",
        "result": "N = 708 N.",
        "whyItWorks": "Normal reaction equals mg only at zero vertical acceleration."
      }
    ],
    "guided": [
      {
        "prompt": "Masses 3 kg and 5 kg hang over a smooth pulley. Find acceleration and tension, g = 9.8 m/s².",
        "hints": [
          "Take 5 kg descending as positive.",
          "T - 3g = 3a and 5g - T = 5a.",
          "Add the equations to eliminate T, then substitute back."
        ],
        "solution": "Adding: a = 2 × 9.8/8 = 2.45 m/s². T = 3 × 12.25 = 37 N.",
        "explanation": "Separate F = ma equations, one shared acceleration."
      }
    ],
    "misconceptions": [
      "Friction opposes slipping, and pushes walking feet and driving wheels forward.",
      "Action and reaction act on different bodies.",
      "Mass cancels in mg = ma; heavy bodies fall no faster in vacuum."
    ],
    "transfer": "Passengers lurch forward when a danfo brakes. Explain with Newton first law; what force slows each passenger?",
    "recap": [
      "Resultant force, not single forces, goes into F = ma.",
      "Friction limits are μsN static and μkN kinetic, opposing slipping.",
      "On inclines resolve weight into mg sin θ and mg cos θ.",
      "Apparent weight is the normal reaction and changes in accelerating lifts."
    ],
    "practice": [
      {
        "prompt": "What resultant force gives a 4 kg mass acceleration 3 m/s²?",
        "solution": "F = ma = 4 × 3 = 12 N in the direction of acceleration."
      },
      {
        "prompt": "A 2 kg block needs 9.8 N to just start sliding on a horizontal bench. Find μs, g = 9.8 m/s².",
        "solution": "N = mg = 19.6 N. At the point of slipping, μs = F/N = 9.8/19.6 = 0.50."
      },
      {
        "prompt": "A 60 kg person stands in a lift accelerating downward at 2 m/s². Find the normal reaction.",
        "solution": "mg - N = ma, so N = m(g - a) = 60 × 7.8 = 468 N. The person feels lighter."
      },
      {
        "prompt": "Two trolleys of 2 kg and 3 kg are tied together and pulled with resultant force 10 N. Find acceleration and tension in the link if the 3 kg trolley is behind.",
        "solution": "a = 10/5 = 2 m/s². Tension T = 3 × 2 = 6 N."
      },
      {
        "prompt": "A 1 kg mass hangs from a spring balance in a lift at rest, then accelerating up at 1.2 m/s². Compare readings.",
        "solution": "At rest 9.8 N; accelerating up, 11 N."
      }
    ]
  },
  "general-physics-5": {
    "prerequisites": [
      "Newton second law and resolving forces.",
      "Squares, square roots and unit conversion."
    ],
    "sections": [
      {
        "heading": "Work and the angle that matters",
        "explanation": "Work is W = Fs cos θ, θ between force and displacement. Only the component along the motion counts, so carrying a bag horizontally does no mechanical work on it. Negative work removes energy, as friction does. Force-displacement graph area is work.",
        "code": "W = Fs cos θ    1 J = 1 N m",
        "checkpoint": "A rope pulls a box at 60° to the horizontal. Which component does the work?"
      },
      {
        "heading": "Kinetic and potential energy",
        "explanation": "Kinetic energy ½mv² grows with speed squared, so doubling speed quadruples braking distance. Potential energy mgh needs a reference level; only changes matter. Spring energy is ½kx². Net work equals change in kinetic energy, often avoiding acceleration and time entirely.",
        "code": "KE = ½mv²    GPE = mgh    spring EPE = ½kx²"
      },
      {
        "heading": "Conservation, losses and efficiency",
        "explanation": "Energy is transferred, never created or destroyed. Efficiency is useful out over total in, always below 100% in real machines. A hostel generator might convert 25% of petrol energy to electricity, losing the rest as heat and sound. Sankey arrows show the split."
      },
      {
        "heading": "Power, the kilowatt-hour and bills",
        "explanation": "Power is rate of energy transfer: P = W/t, and P = Fv for a vehicle against resistance. Electricity sells by the kilowatt-hour: 1 kWh = 3.6 × 10⁶ J, one unit. Kilowatts times hours audits a NEPA bill or sizes a generator."
      }
    ],
    "workedExamples": [
      {
        "title": "Borehole pump power and efficiency",
        "prompt": "A pump lifts 500 kg of water through 12 m in 60 s. Its efficiency is 70%. Using g = 9.8 m/s², find the useful power and the electrical input power.",
        "reasoning": [
          "Useful work = mgh = 500 × 9.8 × 12 = 58800 J.",
          "Useful power = 58800/60 = 980 W.",
          "Efficiency = useful/input, so input = 980/0.70 = 1400 W."
        ],
        "solution": "Useful power 980 W; input power 1400 W (1.4 kW).",
        "result": "980 W useful, 1.4 kW input.",
        "whyItWorks": "Working back to input, divide by efficiency."
      },
      {
        "title": "Stopping distance by energy",
        "prompt": "A 4 kg block slides at 10 m/s on a floor with friction force 20 N. How far does it slide before stopping?",
        "reasoning": [
          "Initial kinetic energy = ½ × 4 × 10² = 200 J.",
          "Friction does negative work -20 × s, removing all 200 J.",
          "20s = 200, so s = 10 m."
        ],
        "solution": "The block slides 10 m.",
        "result": "s = 10 m.",
        "whyItWorks": "Energy methods skip acceleration when force and distance are known."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student says doubling a car speed from 10 m/s to 20 m/s doubles its kinetic energy and braking distance. Spot and fix the error.",
        "reasoning": [
          "KE = ½mv² contains v squared, so doubling v multiplies KE by four.",
          "Braking work Fs must remove that energy, so with the same friction force the distance also quadruples."
        ],
        "solution": "Kinetic energy and braking distance both increase by a factor of four.",
        "result": "Factor of four, not two.",
        "whyItWorks": "Write the formula before judging any factor change."
      }
    ],
    "guided": [
      {
        "prompt": "A danfo moves at 15 m/s against total resistive force 800 N. Find the engine power needed to maintain speed, and the energy used in 10 minutes.",
        "hints": [
          "At constant speed, driving force balances resistance: 800 N.",
          "Use P = Fv for a moving vehicle.",
          "Energy = power × time, with time in seconds."
        ],
        "solution": "P = 800 × 15 = 12000 W = 12 kW. Energy in 600 s = 12000 × 600 = 7.2 × 10⁶ J = 7.2 MJ.",
        "explanation": "P = Fv serves engines, pumps and cyclists at steady speed."
      }
    ],
    "misconceptions": [
      "Holding a bag still does no mechanical work on it.",
      "Potential energy needs a reference level; only changes in mgh are physical.",
      "A kilowatt-hour is energy, not power. Confusing them ruins bill calculations."
    ],
    "transfer": "A 2.5 kW generator runs 5 hours at full load. Find energy in kWh, and what you would switch off to halve it.",
    "recap": [
      "Work needs the force component along the displacement: W = Fs cos θ.",
      "KE = ½mv² and GPE = mgh; net work equals change in KE.",
      "Efficiency = useful out over total in, always below one.",
      "Power P = W/t = Fv; 1 kWh = 3.6 × 10⁶ J."
    ],
    "practice": [
      {
        "prompt": "A 50 N force pulls a box 6 m at 60° to the motion. Find the work done.",
        "solution": "W = Fs cos θ = 50 × 6 × 0.5 = 150 J."
      },
      {
        "prompt": "A spring of k = 200 N/m is stretched 0.10 m. Find stored energy.",
        "solution": "EPE = ½kx² = ½ × 200 × 0.01 = 1.0 J."
      },
      {
        "prompt": "A machine takes in 500 J and delivers 400 J usefully. Find efficiency.",
        "solution": "Efficiency = 400/500 × 100 = 80%."
      },
      {
        "prompt": "A 1.5 kW heater runs for 4 hours. Find energy used in kWh and joules.",
        "solution": "Energy = 1.5 × 4 = 6 kWh. In joules: 6 × 3.6 × 10⁶ = 2.16 × 10⁷ J."
      },
      {
        "prompt": "A 2 kg ball falls 5 m from rest. Find its speed just before impact, ignoring air resistance, g = 9.8 m/s².",
        "solution": "mgh = ½mv², mass cancels: v = √(2gh) = √(98) = 9.9 m/s."
      },
      {
        "prompt": "A student of mass 60 kg climbs 3 m of stairs in 4 s. Find average power against gravity.",
        "solution": "Work = mgh = 60 × 9.8 × 3 = 1764 J. Power = 1764/4 = 441 W."
      }
    ]
  },
  "general-physics-6": {
    "prerequisites": [
      "Velocity as a vector with sign conventions.",
      "Kinetic energy calculations."
    ],
    "sections": [
      {
        "heading": "Momentum and impulse",
        "explanation": "Momentum p = mv carries direction, so assign signs first. Impulse Ft equals change in momentum, mv - mu. Stretching contact time cuts average force for the same momentum change, as foam under a falling phone shows. Force-time graph area is impulse.",
        "code": "p = mv    Ft = Δp = mv - mu"
      },
      {
        "heading": "Conservation of momentum",
        "explanation": "With negligible external impulse, total momentum before equals total after, in each direction. This covers sticking, bouncing and explosions. Choose a positive direction, sign every momentum, and solve. The centre of mass keeps constant velocity whatever happens inside."
      },
      {
        "heading": "Elastic, inelastic and restitution",
        "explanation": "Kinetic energy survives only in elastic collisions. Inelastic collisions convert some to heat, sound and deformation; sticking loses the maximum allowed. Restitution compares separation with approach speed: 1 elastic, 0 sticking. Compute KE before and after separately when asked for energy lost."
      },
      {
        "heading": "Laboratory: trolley collisions",
        "explanation": "Aim: test momentum conservation. Apparatus: two trolleys, runway, light gates, balance. Launch one trolley into a stationary one with a sticking pad, record velocities, tabulate momentum and KE before and after, repeat with varied masses. Level the runway against friction error. Safety: stop trolleys falling off bench ends."
      }
    ],
    "workedExamples": [
      {
        "title": "Trolleys that stick together",
        "prompt": "A 2 kg trolley at 6 m/s hits a stationary 4 kg trolley and they stick. Find the common velocity and kinetic energy lost.",
        "reasoning": [
          "Momentum before = 2 × 6 + 0 = 12 kg m/s.",
          "After: (2 + 4)v = 6v, so v = 12/6 = 2 m/s.",
          "KE before = ½ × 2 × 36 = 36 J. KE after = ½ × 6 × 4 = 12 J. Lost = 24 J."
        ],
        "solution": "Common velocity 2 m/s; 24 J of kinetic energy lost to heat, sound and deformation.",
        "result": "v = 2 m/s, KE lost = 24 J.",
        "whyItWorks": "Missing kinetic energy changed form, not vanished."
      },
      {
        "title": "Elastic collision check",
        "prompt": "A 1 kg ball at 8 m/s collides elastically head-on with a stationary 3 kg ball. The 1 kg ball rebounds at 4 m/s. Find the 3 kg ball velocity and verify energy.",
        "reasoning": [
          "Momentum: before = 1 × 8 = 8 kg m/s. After: 1 × (-4) + 3v = 8, so 3v = 12 and v = 4 m/s.",
          "KE before = ½ × 1 × 64 = 32 J.",
          "KE after = ½ × 1 × 16 + ½ × 3 × 16 = 8 + 24 = 32 J. Equal, so elastic."
        ],
        "solution": "The 3 kg ball moves at 4 m/s; kinetic energy is conserved at 32 J.",
        "result": "v = 4 m/s, KE conserved.",
        "whyItWorks": "Dropping the rebound sign breaks the balance."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student applies kinetic energy conservation to two danfo buses that crumple and stick after colliding. Spot and fix the error.",
        "reasoning": [
          "Crumpling converts kinetic energy to deformation, heat and sound, so KE is not conserved.",
          "Momentum is still conserved because the collision forces are internal."
        ],
        "solution": "Use momentum conservation to find the wreck velocity; expect a large KE loss.",
        "result": "Momentum yes, kinetic energy no.",
        "whyItWorks": "Stick or crumple means inelastic."
      }
    ],
    "guided": [
      {
        "prompt": "A bullet of mass 0.020 kg leaves a 4 kg gun at 400 m/s. Find the recoil speed of the gun, initially at rest.",
        "hints": [
          "Total momentum starts at zero and stays zero.",
          "Bullet momentum = 0.020 × 400 = 8.0 kg m/s forward.",
          "Gun momentum must be 8.0 kg m/s backward; divide by gun mass."
        ],
        "solution": "Recoil speed = 8.0/4 = 2.0 m/s backward.",
        "explanation": "Recoil is momentum conservation from zero total."
      }
    ],
    "misconceptions": [
      "Equal opposite momenta sum to zero.",
      "Kinetic energy conservation is the exception, not the rule, in everyday collisions.",
      "Impulse needs force and time together."
    ],
    "transfer": "A goalkeeper steps back while catching. Explain with impulse, and estimate average force stopping a 0.45 kg ball at 25 m/s in 0.15 s.",
    "recap": [
      "Impulse Ft equals change in momentum, with signs.",
      "Total momentum is conserved in collisions and explosions.",
      "Kinetic energy survives only in elastic collisions.",
      "Longer contact time means smaller average force for the same Δp."
    ],
    "practice": [
      {
        "prompt": "A 0.5 kg ball hits a wall at 10 m/s and rebounds at 8 m/s. Find the impulse from the wall.",
        "solution": "Take rebound as positive: Δp = 0.5 × 8 - 0.5 × (-10) = 4 + 5 = 9 N s."
      },
      {
        "prompt": "A 1000 kg car at 15 m/s stops in 3 s. Find the average braking force.",
        "solution": "Δp = 1000 × 15 = 15000 kg m/s. Average force = 15000/3 = 5000 N opposing motion."
      },
      {
        "prompt": "Two skaters, 50 kg and 70 kg, push apart from rest. The 50 kg skater moves at 1.4 m/s. Find the other speed.",
        "solution": "Momenta balance: 50 × 1.4 = 70 kg m/s, so the 70 kg skater moves at 70/70 = 1.0 m/s oppositely."
      },
      {
        "prompt": "A 3 kg mass at 4 m/s and a 1 kg mass at -4 m/s stick together. Find the final velocity.",
        "solution": "Total momentum = 12 - 4 = 8 kg m/s. Total mass 4 kg, so v = 2 m/s in the 3 kg direction."
      },
      {
        "prompt": "A force-time graph is a triangle of peak 200 N and base 0.3 s. Find the impulse.",
        "solution": "Impulse = area = ½ × 0.3 × 200 = 30 N s."
      },
      {
        "prompt": "State the coefficient of restitution for a ball dropped from 1.0 m that rebounds to 0.64 m.",
        "solution": "Speed ratio = √(0.64/1.0) = 0.80, so e = 0.80."
      }
    ]
  },
  "general-physics-7": {
    "prerequisites": [
      "Radians and converting degrees to radians.",
      "Newton second law and friction limits."
    ],
    "sections": [
      {
        "heading": "Describing rotation",
        "explanation": "Rotation uses radians: arc s = rθ, one revolution 2π rad. Angular velocity ω = 2π/T = 2πf. A point at radius r moves at v = rω, with tangential acceleration rα. All points on a wheel share ω, but rim points move fastest.",
        "code": "s = rθ    v = rω    ω = 2π/T = 2πf",
        "checkpoint": "A ceiling fan turns at 3 revolutions per second. What is ω in rad/s?"
      },
      {
        "heading": "Centripetal acceleration and force",
        "explanation": "Circular motion at constant speed still accelerates towards the centre: a = v²/r. The inward resultant mv²/r comes from something real: friction for a turning danfo, tension, gravity, or banked-track reaction. If supply fails, the body leaves tangentially, not outward."
      },
      {
        "heading": "Torque and rotational dynamics",
        "explanation": "Torque is F times perpendicular distance from the pivot. Moment of inertia depends on mass distribution: hoop MR², disc ½MR². Rotational laws mirror linear ones: τ = Iα, KE = ½Iω², angular momentum L = Iω conserved without external torque."
      },
      {
        "heading": "Laboratory: circular motion check",
        "explanation": "Aim: verify F = mv²/r with a whirling bung. Apparatus: bung, string through glass tube, hanging masses, stopwatch, rule. Set radius with a marker, whirl with hanging mass level, time 20 revolutions, tabulate radius, period and weight, then plot and compare gradient with theory. Safety: clear space, eye protection; released bungs fly tangentially."
      }
    ],
    "workedExamples": [
      {
        "title": "Friction needed on a bend",
        "prompt": "A car rounds a flat bend of radius 20 m at 10 m/s. Using g = 9.8 m/s², find the minimum coefficient of friction needed.",
        "reasoning": [
          "Centripetal acceleration needed = v²/r = 100/20 = 5 m/s².",
          "Friction supplies it: μmg = mv²/r, mass cancels, so μ = v²/(rg).",
          "μ = 100/(20 × 9.8) = 100/196 = 0.51."
        ],
        "solution": "Minimum μ is about 0.51; wet roads below this mean skidding at that speed.",
        "result": "μ(min) = 0.51.",
        "whyItWorks": "Mass cancels: loaded and empty vehicles need the same μ."
      },
      {
        "title": "Flywheel energy and torque",
        "prompt": "A flywheel has moment of inertia 2.0 kg m² and spins at 10 rad/s. Find its rotational kinetic energy, and the torque needed for angular acceleration 3 rad/s².",
        "reasoning": [
          "Rotational KE = ½Iω² = ½ × 2.0 × 100 = 100 J.",
          "Torque τ = Iα = 2.0 × 3 = 6 N m."
        ],
        "solution": "Stored energy 100 J; torque 6 N m.",
        "result": "100 J and 6 N m.",
        "whyItWorks": "I replaces m, ω replaces v, τ replaces F."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student adds a centripetal force to the tension when analysing a stone whirled on a string, counting both. Spot and fix the error.",
        "reasoning": [
          "Centripetal force is not a separate interaction; it is the role the resultant force plays.",
          "Here tension alone is the resultant towards the centre, so T = mv²/r."
        ],
        "solution": "Count tension once: T = mv²/r. Adding centripetal force double-counts.",
        "result": "One inward force: tension.",
        "whyItWorks": "Draw only real forces; centripetal names their resultant."
      }
    ],
    "guided": [
      {
        "prompt": "A ceiling fan blade tip is 0.60 m from the axis and the fan rotates at 120 revolutions per minute. Find the tip speed.",
        "hints": [
          "Convert: 120 rpm = 120/60 = 2 revolutions per second, so f = 2 Hz.",
          "ω = 2πf = 4π = 12.6 rad/s.",
          "Tip speed v = rω."
        ],
        "solution": "v = 0.60 × 12.6 = 7.5 m/s.",
        "explanation": "Convert rpm before using formulas."
      }
    ],
    "misconceptions": [
      "Centrifugal force is not a real force on the rotating body; the outward feel is inertia.",
      "Constant speed in a circle still means acceleration, because direction changes.",
      "Degrees must become radians before using s = rθ or v = rω."
    ],
    "transfer": "Pick a spinning dancer or swinging leg. Explain where torque, inertia and angular momentum conservation appear.",
    "recap": [
      "Radians first: s = rθ, v = rω, ω = 2πf.",
      "Centripetal acceleration v²/r points to the centre, supplied by real forces.",
      "Torque τ = Iα mirrors F = ma; rotational KE is ½Iω².",
      "Angular momentum Iω is conserved without external torque."
    ],
    "practice": [
      {
        "prompt": "Find the arc length for radius 3 m and angle 60°.",
        "solution": "60° = π/3 = 1.047 rad. s = rθ = 3 × 1.047 = 3.14 m."
      },
      {
        "prompt": "A see-saw balances with a 30 kg child 1.2 m from the pivot. Where must a 40 kg child sit?",
        "solution": "Torques balance: 30 × 1.2 = 40 × d, so d = 36/40 = 0.90 m on the other side."
      },
      {
        "prompt": "A disc of mass 4 kg and radius 0.5 m has I = ½MR². Find I and its angular momentum at ω = 8 rad/s.",
        "solution": "I = ½ × 4 × 0.25 = 0.50 kg m². L = Iω = 0.50 × 8 = 4.0 kg m²/s."
      },
      {
        "prompt": "A stone on a 0.8 m string moves in a circle at 4 m/s. Find centripetal acceleration.",
        "solution": "a = v²/r = 16/0.8 = 20 m/s² towards the centre."
      },
      {
        "prompt": "A wheel accelerates from rest to 20 rad/s in 5 s. Find angular acceleration and angle turned.",
        "solution": "α = 20/5 = 4 rad/s². θ = ½αt² = ½ × 4 × 25 = 50 rad."
      },
      {
        "prompt": "Why does a cyclist lean into a bend?",
        "solution": "Leaning tilts the normal reaction so its resultant with weight points towards the centre of the turn, supplying centripetal force without relying on friction alone."
      }
    ]
  },
  "general-physics-8": {
    "prerequisites": [
      "Inverse-square relationships and powers of ten.",
      "Circular motion: F = mv²/r."
    ],
    "sections": [
      {
        "heading": "Newton law of gravitation",
        "explanation": "Two masses attract with F = Gm₁m₂/r², r centre-to-centre, G = 6.67 × 10⁻¹¹ N m²/kg². Earth pulls you and you pull Earth equally, but Earth barely accelerates. Doubling separation quarters the force.",
        "code": "F = Gm₁m₂/r²    G = 6.67 × 10⁻¹¹ N m²/kg²",
        "checkpoint": "Why do we not feel the gravitational pull of a nearby building?"
      },
      {
        "heading": "Gravitational field strength",
        "explanation": "Field strength g = GM/r² is force per unit mass, 9.8 N/kg at Earth surface, falling with altitude. Weight mg changes with place, mass does not: 60 kg weighs 588 N in Akure, about 96 N on the Moon.",
        "code": "g = GM/r²    weight = mg"
      },
      {
        "heading": "Orbits as free fall",
        "explanation": "A satellite falls around Earth, gravity supplying centripetal force: GMm/r² = mv²/r, so v = √(GM/r). Lower orbits are faster. Geostationary satellites circle the equator in 24 hours, so dishes point one fixed way. Crew and craft fall together, giving zero apparent weight.",
        "code": "GMm/r² = mv²/r   so   v = √(GM/r)"
      },
      {
        "heading": "Kepler laws and escape speed",
        "explanation": "Kepler third law T² ∝ r³ compares orbits without G or M: four times radius, eight times period. Escape speed √(2GM/R) is 11.2 km/s for Earth. Potential energy U = -GMm/r is negative, zero at infinity."
      }
    ],
    "workedExamples": [
      {
        "title": "Low orbit speed and period",
        "prompt": "Estimate the speed and period of a satellite skimming Earth surface. Take Earth radius R = 6.4 × 10⁶ m and g = 9.8 m/s².",
        "reasoning": [
          "Gravity supplies centripetal force: mg = mv²/R, so v = √(gR).",
          "v = √(9.8 × 6.4 × 10⁶) = √(6.27 × 10⁷) = 7900 m/s, about 7.9 km/s.",
          "Period T = 2πR/v = 2π × 6.4 × 10⁶/7900 = 5100 s, about 85 minutes."
        ],
        "solution": "Orbital speed about 7.9 km/s, period about 85 minutes.",
        "result": "v = 7.9 km/s, T = 85 min.",
        "whyItWorks": "Real low orbits run slightly slower and longer."
      },
      {
        "title": "Weight at twice Earth radius from the centre",
        "prompt": "A 60 kg student is in a craft at distance 2R from Earth centre, where R is Earth radius. Find g there and the student weight, taking surface g = 9.8 m/s².",
        "reasoning": [
          "g follows inverse square: at 2R, g = 9.8/2² = 9.8/4 = 2.45 N/kg.",
          "Weight = mg = 60 × 2.45 = 147 N.",
          "Mass is still 60 kg; only the field changed."
        ],
        "solution": "g = 2.45 N/kg and weight = 147 N.",
        "result": "g = 2.45 m/s², weight 147 N.",
        "whyItWorks": "Ratios avoid G and Earth mass."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student explains astronaut weightlessness by saying there is no gravity in orbit. Spot and fix the error.",
        "reasoning": [
          "At typical station height, g is still about 8.7 m/s², most of its surface value.",
          "The station and crew fall together around Earth, so no normal reaction pushes on the crew, and apparent weight is zero."
        ],
        "solution": "Gravity is present and essential; free fall removes the feeling of weight.",
        "result": "Weightlessness is free fall, not zero gravity.",
        "whyItWorks": "Without gravity the station would fly off tangentially."
      }
    ],
    "guided": [
      {
        "prompt": "Earth orbits the Sun in 1 year at 1 astronomical unit. A planet orbits at 4 AU. Find its period using Kepler third law.",
        "hints": [
          "T² ∝ r³, so (T₂/T₁)² = (r₂/r₁)³.",
          "Radius ratio is 4, so (T₂/T₁)² = 64.",
          "Take the square root."
        ],
        "solution": "T₂/T₁ = 8, so the period is 8 years.",
        "explanation": "Ratios need no constants."
      }
    ],
    "misconceptions": [
      "Weight and mass are different: mass is invariant, weight depends on local g.",
      "Orbital speed falls with radius, so outer satellites move slower, not faster.",
      "Escape speed is about direction-independent energy, not about thrust; rockets escape slowly by burning fuel."
    ],
    "transfer": "Explain why geostationary orbit must be equatorial, circular and at one specific height.",
    "recap": [
      "F = Gm₁m₂/r², inverse-square in centre distance.",
      "g = GM/r²; weight = mg changes with place, mass does not.",
      "Orbit: gravity supplies mv²/r, giving v = √(GM/r).",
      "Kepler: T² ∝ r³; weightlessness is shared free fall."
    ],
    "practice": [
      {
        "prompt": "A planet has twice Earth mass and twice Earth radius. Find surface g relative to Earth.",
        "solution": "g ∝ M/R², so factor = 2/2² = 0.5. Surface g = 4.9 m/s²."
      },
      {
        "prompt": "Earth escape speed is 11.2 km/s and low-orbit speed 7.9 km/s. Verify the √2 relationship.",
        "solution": "7.9 × √2 = 7.9 × 1.414 = 11.2 km/s. Escape speed is √2 times circular orbit speed at the same radius."
      },
      {
        "prompt": "Find the weight of a 60 kg student on the Moon, g = 1.6 N/kg.",
        "solution": "Weight = 60 × 1.6 = 96 N, compared with 588 N on Earth."
      },
      {
        "prompt": "Two masses attract with force F. If both masses double and separation doubles, find the new force.",
        "solution": "Numerator grows by 2 × 2 = 4; denominator by 2² = 4. Force stays F."
      },
      {
        "prompt": "A satellite period is 100 minutes. Roughly how many orbits per day?",
        "solution": "Day = 1440 minutes. Orbits = 1440/100 = 14.4, about 14 orbits."
      },
      {
        "prompt": "Why does the Moon not fall straight into Earth?",
        "solution": "It continually falls towards Earth but its tangential velocity carries it sideways, so the fall curves into an orbit."
      }
    ]
  },
  "general-physics-9": {
    "prerequisites": [
      "Circular motion and angular velocity.",
      "Graph gradients and Hooke law F = kx."
    ],
    "sections": [
      {
        "heading": "The SHM condition",
        "explanation": "SHM needs acceleration proportional to displacement and directed back to equilibrium: a = -ω²x. Velocity peaks at equilibrium, acceleration at extremes. Amplitude A is maximum displacement, f = 1/T, and ω = 2πf.",
        "code": "a = -ω²x    ω = 2π/T = 2πf\nv(max) = ωA    a(max) = ω²A",
        "checkpoint": "Sketch displacement, velocity and acceleration against time for one cycle and mark where each is zero."
      },
      {
        "heading": "Springs and pendulums",
        "explanation": "Spring: T = 2π√(m/k). Pendulum at small angles: T = 2π√(L/g), independent of mass and amplitude. Both m/k and L/g reduce to seconds squared. Large swings lengthen pendulum period slightly.",
        "code": "Spring: T = 2π√(m/k)\nPendulum: T = 2π√(L/g)  (small angles)"
      },
      {
        "heading": "Energy in SHM and resonance",
        "explanation": "Energy swaps between kinetic and potential, total E = ½kA² for a spring. Damping drains energy and shrinks amplitude. Resonance builds large amplitude when driving matches natural frequency, as a generator shaking a hostel floor shows."
      },
      {
        "heading": "Laboratory: measuring g with a pendulum",
        "explanation": "Aim: determine g. Apparatus: string, bob, stand, rule, stopwatch. Measure L to bob centre, time 20 small swings for several lengths, tabulate L, T and T². Plot T² against L: gradient = 4π²/g. Safety: clamp the stand, keep the swing path clear."
      }
    ],
    "workedExamples": [
      {
        "title": "Mass on a spring",
        "prompt": "A 0.25 kg mass hangs on a spring of k = 100 N/m. Find the period and frequency of vertical oscillation.",
        "reasoning": [
          "T = 2π√(m/k) = 2π√(0.25/100) = 2π√0.0025.",
          "√0.0025 = 0.050, so T = 2π × 0.050 = 0.31 s.",
          "Frequency f = 1/T = 1/0.31 = 3.2 Hz."
        ],
        "solution": "Period 0.31 s, frequency 3.2 Hz.",
        "result": "T = 0.31 s, f = 3.2 Hz.",
        "whyItWorks": "Gravity shifts equilibrium, not period."
      },
      {
        "title": "Maximum speed and acceleration",
        "prompt": "An oscillator has amplitude 0.10 m and period 2.0 s. Find maximum speed and maximum acceleration.",
        "reasoning": [
          "ω = 2π/T = 2π/2.0 = π = 3.14 rad/s.",
          "v(max) = ωA = 3.14 × 0.10 = 0.31 m/s at equilibrium.",
          "a(max) = ω²A = 9.87 × 0.10 = 0.99 m/s² at the extremes."
        ],
        "solution": "Maximum speed 0.31 m/s; maximum acceleration 0.99 m/s².",
        "result": "v(max) = 0.31 m/s, a(max) = 0.99 m/s².",
        "whyItWorks": "Speed and acceleration peak a quarter-cycle apart."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "In the pendulum practical, a student plots T² against L in centimetres, gets gradient 0.040 s²/cm, and reports g = 4π²/0.040 = 987 m/s². Spot and fix the error.",
        "reasoning": [
          "The gradient unit is s²/cm, but g needs metres: convert gradient to s²/m by multiplying by 100, giving 4.0 s²/m.",
          "Then g = 4π²/4.0 = 39.5/4.0 = 9.87 m/s²."
        ],
        "solution": "Correct g is about 9.9 m/s²; the error was a unit conversion in the gradient.",
        "result": "g = 9.9 m/s².",
        "whyItWorks": "Gradients carry units; audit them when g looks impossible."
      }
    ],
    "guided": [
      {
        "prompt": "A pendulum practical graph of T² against L has gradient 4.03 s²/m. Calculate g and compare with 9.8 m/s².",
        "hints": [
          "Theory: T² = (4π²/g)L, so gradient = 4π²/g.",
          "Rearrange: g = 4π²/gradient.",
          "4π² = 39.48; divide by 4.03."
        ],
        "solution": "g = 39.48/4.03 = 9.80 m/s², matching the accepted value.",
        "explanation": "Many lengths beat one timing."
      }
    ],
    "misconceptions": [
      "Pendulum period does not depend on bob mass; a heavier bob is pulled harder but also harder to accelerate.",
      "Amplitude does not affect period for small swings, though it sets maximum speed.",
      "Resonance is not any large vibration; it needs driving at the natural frequency."
    ],
    "transfer": "A generator rattles one hostel window only. Explain with resonance and suggest two fixes.",
    "recap": [
      "SHM: a = -ω²x, with v(max) = ωA and a(max) = ω²A.",
      "Spring period 2π√(m/k); pendulum period 2π√(L/g).",
      "Energy swaps between kinetic and potential; total ½kA² for springs.",
      "Pendulum graph T² against L has gradient 4π²/g."
    ],
    "practice": [
      {
        "prompt": "Find the frequency of an oscillator with period 0.25 s.",
        "solution": "f = 1/0.25 = 4.0 Hz."
      },
      {
        "prompt": "A spring stretches 0.050 m under a 2.0 kg mass. Find k, using g = 9.8 m/s².",
        "solution": "At equilibrium kx = mg, so k = 2.0 × 9.8/0.050 = 19.6/0.050 = 392 N/m."
      },
      {
        "prompt": "A pendulum length increases from 0.25 m to 1.0 m. By what factor does the period change?",
        "solution": "T ∝ √L, factor = √(1.0/0.25) = √4 = 2. The period doubles."
      },
      {
        "prompt": "A spring oscillator has k = 50 N/m and amplitude 0.20 m. Find total energy.",
        "solution": "E = ½kA² = ½ × 50 × 0.04 = 1.0 J."
      },
      {
        "prompt": "An SHM displacement is x = 0.05 cos(10t) metres. State amplitude, ω and period.",
        "solution": "Amplitude 0.05 m, ω = 10 rad/s, T = 2π/10 = 0.63 s."
      },
      {
        "prompt": "Why time 20 swings instead of one in the pendulum practical?",
        "solution": "Reaction-time error is shared over 20 periods, cutting percentage uncertainty roughly twentyfold before dividing."
      }
    ]
  },
  "general-physics-10": {
    "prerequisites": [
      "Frequency, period and SHM ideas.",
      "Basic trigonometry for path differences."
    ],
    "sections": [
      {
        "heading": "Wave basics and the wave equation",
        "explanation": "Waves transfer energy without net matter transfer. Transverse waves oscillate across travel, longitudinal waves along it, like sound. Speed v = fλ is set by the medium; entering a new medium keeps frequency and changes wavelength.",
        "code": "v = fλ    T = 1/f\nSound in air: about 340 m/s",
        "checkpoint": "A wave has f = 50 Hz and λ = 0.40 m. Find its speed."
      },
      {
        "heading": "Sound, echoes and intensity",
        "explanation": "Sound needs a medium, travelling faster in liquids and solids than air. Echo distance = speed × time/2 for the round trip. Intensity follows inverse square; pitch is frequency, loudness relates to amplitude. Decibels are logarithmic."
      },
      {
        "heading": "Standing waves, strings and pipes",
        "explanation": "Reflected waves superpose into standing waves with nodes and antinodes. Strings and open pipes give harmonics f, 2f, 3f with f₁ = v/2L; closed pipes give odd harmonics, f₁ = v/4L. Frets shorten strings to raise pitch.",
        "code": "String/open pipe: f₁ = v/2L\nClosed pipe: f₁ = v/4L"
      },
      {
        "heading": "Beats, Doppler effect and laboratory sound",
        "explanation": "Close frequencies give beats at their difference, used in tuning. Doppler shift raises pitch on approach, lowers it on recession. Resonance tubes measure sound speed in the laboratory. Safety: keep loud sources brief and away from ears."
      }
    ],
    "workedExamples": [
      {
        "title": "Harmonics of a guitar string",
        "prompt": "A string of length 0.65 m carries waves at 260 m/s. Find the fundamental and third harmonic frequencies.",
        "reasoning": [
          "Fundamental f₁ = v/2L = 260/(2 × 0.65) = 260/1.30 = 200 Hz.",
          "Harmonics are whole multiples: third harmonic = 3 × 200 = 600 Hz."
        ],
        "solution": "Fundamental 200 Hz; third harmonic 600 Hz.",
        "result": "f₁ = 200 Hz, f₃ = 600 Hz.",
        "whyItWorks": "Halving length doubles every harmonic."
      },
      {
        "title": "Doppler shift of an approaching siren",
        "prompt": "An ambulance siren emits 700 Hz and approaches at 20 m/s. Sound speed is 340 m/s. Find the heard frequency.",
        "reasoning": [
          "Moving source approaching: f' = f × v/(v - vs).",
          "f' = 700 × 340/(340 - 20) = 700 × 340/320.",
          "340/320 = 1.0625, so f' = 744 Hz."
        ],
        "solution": "Heard frequency is about 744 Hz, higher than emitted.",
        "result": "f' = 744 Hz.",
        "whyItWorks": "Approach shrinks the denominator, raising frequency."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student hears an echo after 1.0 s and calculates the cliff distance as 340 × 1.0 = 340 m. Spot and fix the error.",
        "reasoning": [
          "The sound travelled to the cliff and back, covering twice the distance.",
          "Distance = vt/2 = 340 × 1.0/2 = 170 m."
        ],
        "solution": "Correct distance is 170 m.",
        "result": "170 m, not 340 m.",
        "whyItWorks": "Echo problems hide a factor of two."
      }
    ],
    "guided": [
      {
        "prompt": "A closed pipe of length 0.85 m resonates at its fundamental with sound speed 340 m/s. Find the frequency.",
        "hints": [
          "Closed pipe fundamental: L = λ/4, so λ = 4L.",
          "λ = 4 × 0.85 = 3.4 m.",
          "Use f = v/λ."
        ],
        "solution": "f = 340/3.4 = 100 Hz.",
        "explanation": "Closed pipes sound an octave lower."
      }
    ],
    "misconceptions": [
      "Wave speed does not depend on amplitude or, for sound in a given medium, on frequency; the medium sets it.",
      "Particles in a wave oscillate about fixed positions; they do not travel with the wave.",
      "Louder is not higher: amplitude controls loudness, frequency controls pitch."
    ],
    "transfer": "Explain which generator sounds carry furthest through hostel walls, using frequency and absorption.",
    "recap": [
      "v = fλ; medium sets speed, source sets frequency.",
      "Echo distance = vt/2, always halving the round trip.",
      "Strings and open pipes: f₁ = v/2L; closed pipes f₁ = v/4L.",
      "Beats at difference frequency; Doppler raises pitch on approach."
    ],
    "practice": [
      {
        "prompt": "Find the wavelength of a 680 Hz sound in air at 340 m/s.",
        "solution": "λ = v/f = 340/680 = 0.50 m."
      },
      {
        "prompt": "A sonar pulse returns after 0.20 s in water where sound speed is 1500 m/s. Find the depth.",
        "solution": "Depth = vt/2 = 1500 × 0.20/2 = 150 m."
      },
      {
        "prompt": "An open pipe of length 0.50 m has sound speed 340 m/s inside. Find its fundamental.",
        "solution": "f₁ = v/2L = 340/1.0 = 340 Hz."
      },
      {
        "prompt": "Intensity at 2 m from a source is 8 units. Find intensity at 4 m.",
        "solution": "Inverse square: doubling distance quarters intensity, so 8/4 = 2 units."
      },
      {
        "prompt": "Two notes of 440 Hz and 444 Hz sound together. Describe what is heard.",
        "solution": "Beats at 444 - 440 = 4 Hz: loudness pulses four times per second."
      },
      {
        "prompt": "Why can sound not travel through the vacuum of space?",
        "solution": "Sound is a mechanical wave needing particles to compress and rarefy; vacuum has none. Light needs no medium."
      }
    ]
  },
  "general-physics-11": {
    "prerequisites": [
      "Energy, power and efficiency calculations.",
      "Kelvin conversion and simple ratios."
    ],
    "sections": [
      {
        "heading": "Temperature, heat and internal energy",
        "explanation": "Temperature measures average particle kinetic energy; heat is energy transferred by temperature difference; internal energy totals particle kinetic and potential energy. Kelvin starts at absolute zero, -273 °C, and gas laws demand it.",
        "code": "T(K) = T(°C) + 273",
        "checkpoint": "Which has more internal energy: a cup of boiling water or a full bucket at 40 °C? Defend your answer."
      },
      {
        "heading": "Heating and change of state",
        "explanation": "Heating without phase change: Q = mcΔT, with water c = 4200 J/(kg °C). Change of state at constant temperature: Q = mL, paying to break bonds. Heating curves slope during warming and plateau during melting or boiling.",
        "code": "Q = mcΔT    Q = mL\nWater c = 4200 J/(kg °C)"
      },
      {
        "heading": "Gas laws and kinetic theory",
        "explanation": "For fixed gas mass pV/T is constant, T in kelvin, combining Boyle, Charles and pressure laws. Pressure comes from molecular wall collisions; heating raises molecular speeds, as danfo tyre pressure shows.",
        "code": "p₁V₁/T₁ = p₂V₂/T₂   (T in kelvin)"
      },
      {
        "heading": "First law, engines and heat transfer",
        "explanation": "First law ΔU = Q - W is energy conservation: heat raises internal energy or does work. Engines reject some heat to a cold sink, so efficiency never reaches 100%. Heat moves by conduction, convection and radiation."
      }
    ],
    "workedExamples": [
      {
        "title": "Kettle heating time",
        "prompt": "A 1500 W kettle heats 1.0 kg of water from 25 °C to 100 °C. Taking c = 4200 J/(kg °C), find the ideal time.",
        "reasoning": [
          "ΔT = 100 - 25 = 75 °C.",
          "Q = mcΔT = 1.0 × 4200 × 75 = 315000 J.",
          "Time t = Q/P = 315000/1500 = 210 s, about 3.5 minutes."
        ],
        "solution": "Ideal heating time 210 s; real kettles take longer through losses.",
        "result": "t = 210 s (3.5 min).",
        "whyItWorks": "Ideal versus real time reveals losses."
      },
      {
        "title": "Mixing hot and cold water",
        "prompt": "0.50 kg of water at 80 °C mixes with 1.5 kg at 20 °C in an insulated container. Find the final temperature.",
        "reasoning": [
          "Heat lost by hot water = heat gained by cold water; c cancels.",
          "0.50 × (80 - T) = 1.5 × (T - 20).",
          "40 - 0.50T = 1.5T - 30, so 70 = 2.0T and T = 35 °C."
        ],
        "solution": "Final temperature 35 °C.",
        "result": "T = 35 °C.",
        "whyItWorks": "Result sits nearer the larger mass temperature."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "Gas at 27 °C and 100 kPa is heated at constant volume to 327 °C. A student computes new pressure as 100 × 327/27 = 1211 kPa. Spot and fix the error.",
        "reasoning": [
          "Gas laws need absolute temperature: 27 °C = 300 K and 327 °C = 600 K.",
          "p₂ = p₁T₂/T₁ = 100 × 600/300 = 200 kPa."
        ],
        "solution": "Correct pressure is 200 kPa, double the original.",
        "result": "p₂ = 200 kPa.",
        "whyItWorks": "Kelvin before any gas ratio."
      }
    ],
    "guided": [
      {
        "prompt": "Gas at 200 kPa occupies 3.0 litres. It expands isothermally to 100 kPa. Find the new volume.",
        "hints": [
          "Isothermal means constant temperature, so Boyle law applies: p₁V₁ = p₂V₂.",
          "200 × 3.0 = 100 × V₂.",
          "Divide both sides by 100."
        ],
        "solution": "V₂ = 600/100 = 6.0 litres.",
        "explanation": "Halving pressure doubles volume at constant temperature."
      }
    ],
    "misconceptions": [
      "Heat and temperature are not the same: heat is transferred energy, temperature is a state.",
      "Boiling water stays at 100 °C however hard it boils; extra heat makes steam faster, not hotter water.",
      "Cold does not flow; heat flows from hot to cold, and insulation only slows it."
    ],
    "transfer": "Why does a metal bench feel colder than wood at the same temperature?",
    "recap": [
      "Q = mcΔT for heating; Q = mL for change of state.",
      "Gas laws use kelvin: p₁V₁/T₁ = p₂V₂/T₂.",
      "First law: ΔU = Q - W, energy conservation with signs declared.",
      "Engines reject heat; efficiency stays below 100%."
    ],
    "practice": [
      {
        "prompt": "Find heat needed to melt 0.50 kg of ice at 0 °C, L = 334 kJ/kg.",
        "solution": "Q = mL = 0.50 × 334 = 167 kJ."
      },
      {
        "prompt": "A 10 m steel rail, α = 12 × 10⁻⁶ /°C, warms by 30 °C. Find its expansion.",
        "solution": "ΔL = αLΔT = 12 × 10⁻⁶ × 10 × 30 = 3.6 × 10⁻³ m = 3.6 mm."
      },
      {
        "prompt": "Gas does 2000 J of work while receiving 5000 J of heat. Find ΔU.",
        "solution": "ΔU = Q - W = 5000 - 2000 = 3000 J increase."
      },
      {
        "prompt": "A metal block of 0.40 kg gains 3600 J and warms by 10 °C. Find its specific heat capacity.",
        "solution": "c = Q/(mΔT) = 3600/(0.40 × 10) = 3600/4 = 900 J/(kg °C)."
      },
      {
        "prompt": "Work done by gas expanding at constant pressure 100 kPa from 0.010 m³ to 0.030 m³?",
        "solution": "W = pΔV = 100000 × 0.020 = 2000 J."
      },
      {
        "prompt": "Why are cooking pots often blackened outside but shiny inside lids?",
        "solution": "Black surfaces absorb and emit radiation well, aiding heating; shiny surfaces reflect radiation, reducing heat loss."
      }
    ]
  },
  "general-physics-12": {
    "prerequisites": [
      "Algebra with fractions and reciprocals.",
      "Energy and power, including the kilowatt-hour."
    ],
    "sections": [
      {
        "heading": "Charge, current and potential difference",
        "explanation": "Current I = Q/t is rate of charge flow. Potential difference V = W/Q is energy per unit charge: 12 V gives each coulomb 12 J. Ohm law V = IR holds for metals at constant temperature; filament lamps curve.",
        "code": "I = Q/t    V = W/Q    V = IR",
        "checkpoint": "Sketch current against voltage for a resistor and for a filament lamp, and explain the difference."
      },
      {
        "heading": "Series and parallel rules",
        "explanation": "Series: same current, voltages and resistances add. Parallel: same voltage, branch currents add, reciprocals of resistance add, total below the smallest branch. Homes wire in parallel so appliances get full mains voltage independently.",
        "code": "Series: R = R₁ + R₂\nParallel: 1/R = 1/R₁ + 1/R₂"
      },
      {
        "heading": "Power, fuses and household energy",
        "explanation": "Power P = VI = I²R = V²/R sets heating and fuse choice: rating just above normal current, melting in a fault. Energy is kilowatts times hours on NEPA bills. Earth wires and insulation protect users. Never bypass a fuse with wire."
      },
      {
        "heading": "Internal resistance and the circuit practical",
        "explanation": "Real supplies have internal resistance r: terminal voltage V = EMF - Ir. Plotting V against I gives gradient -r, intercept EMF. Practical: diagram first, ammeter in series, voltmeter in parallel, variable resistor at maximum, paired readings tabulated with units. Safety: insulated leads, switch off before rewiring, report damaged cables."
      }
    ],
    "workedExamples": [
      {
        "title": "Series-parallel combination",
        "prompt": "A 6 Ω and a 3 Ω resistor in parallel connect in series with a 4 Ω resistor across 12 V. Find total current and the branch currents.",
        "reasoning": [
          "Parallel pair: 1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6, so R = 2 Ω.",
          "Total resistance = 2 + 4 = 6 Ω. Total current I = 12/6 = 2 A.",
          "Voltage across parallel pair = IR = 2 × 2 = 4 V.",
          "Branch currents: 4/6 = 0.67 A and 4/3 = 1.33 A, summing to 2 A."
        ],
        "solution": "Total current 2 A, splitting 0.67 A and 1.33 A between branches.",
        "result": "I = 2 A; branches 0.67 A and 1.33 A.",
        "whyItWorks": "Branch currents sum to the total."
      },
      {
        "title": "Kettle current, resistance and energy",
        "prompt": "A hostel kettle is rated 2000 W at 220 V. Find its operating current, resistance, energy for 30 minutes, and a sensible fuse.",
        "reasoning": [
          "I = P/V = 2000/220 = 9.1 A.",
          "R = V/I = 220/9.1 = 24 Ω (equivalently V²/P = 48400/2000 = 24.2 Ω).",
          "Energy = 2.0 kW × 0.50 h = 1.0 kWh.",
          "Fuse rating just above 9.1 A, so a 13 A fuse."
        ],
        "solution": "Current 9.1 A, resistance about 24 Ω, energy 1.0 kWh, 13 A fuse.",
        "result": "9.1 A, 24 Ω, 1.0 kWh, 13 A fuse.",
        "whyItWorks": "Pick the fuse rating just above operating current."
      },
      {
        "title": "Exam trap: spot and fix",
        "prompt": "A student connects an ammeter directly across a 12 V battery to measure its current, and a voltmeter in series with a lamp. Spot and fix both errors.",
        "reasoning": [
          "An ammeter has very low resistance, so across a battery it nearly short-circuits it, drawing huge current and damaging meter and battery.",
          "A voltmeter has very high resistance, so in series it blocks current and the lamp stays off.",
          "Correct: ammeter in series with the component, voltmeter in parallel across it."
        ],
        "solution": "Swap both meters: ammeter series, voltmeter parallel.",
        "result": "Ammeter in series; voltmeter in parallel.",
        "whyItWorks": "Meter resistance explains both connection rules."
      }
    ],
    "guided": [
      {
        "prompt": "A battery of EMF 12 V and internal resistance 1 Ω drives a 5 Ω load. Find current and terminal voltage.",
        "hints": [
          "Total resistance = 5 + 1 = 6 Ω.",
          "Current I = EMF/total R = 12/6 = 2 A.",
          "Terminal voltage = IR(load) = 2 × 5 = 10 V, or EMF - Ir = 12 - 2 = 10 V."
        ],
        "solution": "Current 2 A; terminal voltage 10 V, with 2 V lost inside the battery.",
        "explanation": "Dimming headlights show internal resistance."
      }
    ],
    "misconceptions": [
      "Current is not used up; voltage drops across components.",
      "Parallel resistance is smaller than any single branch, never the sum.",
      "A bigger fuse is a fire risk, not an upgrade."
    ],
    "transfer": "Audit a hostel room: wattages, daily hours, monthly kWh, two savings.",
    "recap": [
      "I = Q/t, V = W/Q and V = IR for ohmic conductors.",
      "Series resistances add; parallel reciprocals add.",
      "P = VI = I²R = V²/R; energy in kWh is kW times hours.",
      "Terminal voltage V = EMF - Ir; ammeter series, voltmeter parallel."
    ],
    "practice": [
      {
        "prompt": "A wire has resistivity 1.7 × 10⁻⁸ Ω m, length 10 m, area 1.0 × 10⁻⁶ m². Find resistance.",
        "solution": "R = ρL/A = 1.7 × 10⁻⁸ × 10/(1.0 × 10⁻⁶) = 0.17 Ω."
      },
      {
        "prompt": "Two 6 Ω resistors in parallel connect across 12 V. Find total current.",
        "solution": "Parallel R = 3 Ω, so I = 12/3 = 4 A, splitting 2 A per branch."
      },
      {
        "prompt": "A 60 W bulb runs 5 hours daily for 30 days. Find energy in kWh.",
        "solution": "Energy = 0.060 kW × 5 × 30 = 9.0 kWh."
      },
      {
        "prompt": "A potential divider has 2 kΩ and 3 kΩ in series across 10 V. Find voltage across the 3 kΩ resistor.",
        "solution": "Total 5 kΩ, current 2 mA. Voltage = 10 × 3/5 = 6 V."
      },
      {
        "prompt": "Why are transmission cables run at high voltage?",
        "solution": "For fixed power P = VI, higher voltage means lower current, and cable heating I²R falls with current squared."
      },
      {
        "prompt": "A cell EMF 1.5 V drives 0.50 A with terminal voltage 1.3 V. Find internal resistance.",
        "solution": "Lost volts = 0.2 V = Ir, so r = 0.2/0.50 = 0.40 Ω."
      }
    ]
  }
};
