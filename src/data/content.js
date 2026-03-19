export const topics = [
  {
    id: 'algebra',
    label: 'Algebra',
    category: 'math',
    color: '#134074',
    accent: '#2EC4B6',
    icon: 'Σ',
    description: 'Variables, equations, and the language of mathematics.',
    articles: [
      {
        id: 'quadratic',
        title: 'Quadratic Equations',
        readTime: '5 min',
        content: `A quadratic equation is a second-degree polynomial equation in a single variable, generally written as ax² + bx + c = 0. The solutions can be found using the quadratic formula, factoring, or completing the square.

The **Quadratic Formula** is derived by completing the square on the general form and yields:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

The **discriminant** Δ = b² - 4ac determines the nature of roots:
- Δ > 0: Two distinct real roots
- Δ = 0: One repeated real root  
- Δ < 0: Two complex conjugate roots

**Standard Form vs. Vertex Form:**
The vertex form f(x) = a(x - h)² + k reveals the vertex at (h, k), making it easy to identify the parabola's minimum or maximum point.`,
        equations: [
          { label: 'Quadratic Formula', tex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' },
          { label: 'Vertex Form', tex: 'f(x) = a(x-h)^2 + k' },
          { label: 'Discriminant', tex: '\\Delta = b^2 - 4ac' },
        ],
      },
      {
        id: 'linear-systems',
        title: 'Systems of Linear Equations',
        readTime: '6 min',
        content: `A system of linear equations consists of two or more linear equations sharing the same variables. Solutions can be found by substitution, elimination, or matrix methods.

**Cramer's Rule** provides explicit formulas using determinants for the solution of a linear system. For a 2×2 system:

$$x = \\frac{\\det(A_x)}{\\det(A)}, \\quad y = \\frac{\\det(A_y)}{\\det(A)}$$

A system may have one unique solution (consistent and independent), infinitely many solutions (consistent and dependent), or no solution (inconsistent).`,
        equations: [
          { label: 'Cramer\'s Rule (x)', tex: 'x = \\frac{\\det(A_x)}{\\det(A)}' },
          { label: 'Matrix Form', tex: 'A\\mathbf{x} = \\mathbf{b}' },
        ],
      },
    ],
    problems: [
      { q: 'Solve: x² - 5x + 6 = 0', a: 'x = 2, x = 3', hint: 'Factor as (x-2)(x-3)=0', difficulty: 'Easy' },
      { q: 'Solve: 2x² + 3x - 2 = 0', a: 'x = 1/2, x = -2', hint: 'Use the quadratic formula with a=2, b=3, c=-2', difficulty: 'Medium' },
      { q: 'Find the vertex of f(x) = x² - 4x + 7', a: 'Vertex at (2, 3)', hint: 'Complete the square or use h = -b/2a', difficulty: 'Medium' },
      { q: 'Solve: x² + x + 1 = 0', a: 'x = (-1 ± i√3) / 2', hint: 'Discriminant is negative — complex roots', difficulty: 'Hard' },
    ],
  },
  {
    id: 'calculus',
    label: 'Calculus',
    category: 'math',
    color: '#1B6CA8',
    accent: '#52B788',
    icon: '∫',
    description: 'Derivatives, integrals, and the mathematics of change.',
    articles: [
      {
        id: 'differentiation',
        title: 'Rules of Differentiation',
        readTime: '7 min',
        content: `Differentiation is the process of finding the derivative of a function, representing its instantaneous rate of change. The derivative f'(x) describes the slope of the tangent line to the graph of f at any point.

**Core Rules:**
- Power Rule: d/dx [xⁿ] = nxⁿ⁻¹  
- Product Rule: (fg)' = f'g + fg'
- Quotient Rule: (f/g)' = (f'g - fg') / g²
- Chain Rule: d/dx [f(g(x))] = f'(g(x)) · g'(x)`,
        equations: [
          { label: 'Power Rule', tex: '\\frac{d}{dx}[x^n] = nx^{n-1}' },
          { label: 'Chain Rule', tex: '\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)' },
          { label: 'Product Rule', tex: '(fg)\' = f\'g + fg\'' },
        ],
      },
      {
        id: 'integration',
        title: 'Fundamental Theorem of Calculus',
        readTime: '8 min',
        content: `The Fundamental Theorem of Calculus establishes the relationship between differentiation and integration — two central operations in calculus.

**Part 1:** If F is defined by F(x) = ∫ₐˣ f(t) dt, then F'(x) = f(x).

**Part 2:** If F is any antiderivative of f on [a,b], then:

$$\\int_a^b f(x)\\, dx = F(b) - F(a)$$

This powerful result allows us to evaluate definite integrals using antiderivatives.`,
        equations: [
          { label: 'Definite Integral', tex: '\\int_a^b f(x)\\,dx = F(b) - F(a)' },
          { label: 'FTC Part 1', tex: '\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)' },
          { label: 'Integration by Parts', tex: '\\int u\\,dv = uv - \\int v\\,du' },
        ],
      },
    ],
    problems: [
      { q: 'Differentiate f(x) = 3x⁴ - 2x² + 5', a: "f'(x) = 12x³ - 4x", hint: 'Apply power rule term by term', difficulty: 'Easy' },
      { q: 'Find ∫(2x + 3) dx', a: 'x² + 3x + C', hint: 'Integrate term by term', difficulty: 'Easy' },
      { q: 'Differentiate g(x) = sin(x²)', a: "g'(x) = 2x·cos(x²)", hint: 'Use the chain rule', difficulty: 'Medium' },
      { q: 'Evaluate ∫₀¹ x² dx', a: '1/3', hint: 'Find antiderivative then apply bounds', difficulty: 'Medium' },
    ],
  },
  {
    id: 'geometry',
    label: 'Geometry',
    category: 'math',
    color: '#0B2545',
    accent: '#C9A84C',
    icon: '△',
    description: 'Shapes, space, and the mathematics of form.',
    articles: [
      {
        id: 'trigonometry',
        title: 'Trigonometric Identities',
        readTime: '6 min',
        content: `Trigonometric identities are equations involving trigonometric functions that are true for every value of the variable. They are essential tools for simplifying expressions and solving equations.

**Pythagorean Identities:**
sin²θ + cos²θ = 1 (the most fundamental)

**Angle Addition Formulas:**
sin(A+B) = sin A cos B + cos A sin B`,
        equations: [
          { label: 'Pythagorean Identity', tex: '\\sin^2\\theta + \\cos^2\\theta = 1' },
          { label: 'Angle Addition (sin)', tex: '\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B' },
          { label: "Euler's Formula", tex: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta' },
        ],
      },
    ],
    problems: [
      { q: 'Find the area of a triangle with base 8cm and height 5cm', a: '20 cm²', hint: 'A = (1/2) × base × height', difficulty: 'Easy' },
      { q: 'A right triangle has legs 3 and 4. Find the hypotenuse.', a: '5', hint: 'Use Pythagorean theorem: a² + b² = c²', difficulty: 'Easy' },
      { q: 'Simplify: sin²x + cos²x + tan²x - sec²x', a: '0', hint: 'Use Pythagorean identities', difficulty: 'Hard' },
    ],
  },
  {
    id: 'physics',
    label: 'Physics',
    category: 'science',
    color: '#2EC4B6',
    accent: '#134074',
    icon: '⚛',
    description: 'Forces, energy, and the laws governing our universe.',
    articles: [
      {
        id: 'newtons-laws',
        title: "Newton's Laws of Motion",
        readTime: '5 min',
        content: `Isaac Newton's three laws of motion form the foundation of classical mechanics, describing how objects behave when forces act upon them.

**First Law (Inertia):** An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by a net external force.

**Second Law:** The net force acting on an object equals the product of its mass and acceleration.

**Third Law:** For every action, there is an equal and opposite reaction.

These laws explain everything from projectile motion to orbital mechanics and remain valid for objects moving much slower than the speed of light.`,
        equations: [
          { label: "Newton's 2nd Law", tex: '\\mathbf{F} = m\\mathbf{a}' },
          { label: 'Kinematic Equation', tex: 'v^2 = v_0^2 + 2a\\Delta x' },
          { label: "Newton's Law of Gravitation", tex: 'F = G\\frac{m_1 m_2}{r^2}' },
        ],
      },
      {
        id: 'energy',
        title: 'Work, Energy & Power',
        readTime: '6 min',
        content: `Energy is the capacity to do work. The work-energy theorem states that the net work done on an object equals the change in its kinetic energy.

**Conservation of Energy:** In an isolated system, the total mechanical energy (kinetic + potential) remains constant in the absence of non-conservative forces.`,
        equations: [
          { label: 'Kinetic Energy', tex: 'KE = \\frac{1}{2}mv^2' },
          { label: 'Work Done', tex: 'W = Fd\\cos\\theta' },
          { label: 'Mass-Energy Equivalence', tex: 'E = mc^2' },
        ],
      },
    ],
    problems: [
      { q: 'A 5kg object accelerates at 3 m/s². What is the net force?', a: '15 N', hint: 'F = ma', difficulty: 'Easy' },
      { q: 'Calculate the KE of a 2kg ball moving at 10 m/s', a: '100 J', hint: 'KE = (1/2)mv²', difficulty: 'Easy' },
      { q: 'An object falls from rest for 3 seconds. How far does it fall?', a: '≈ 44.1 m', hint: 'Use d = (1/2)gt², g = 9.8 m/s²', difficulty: 'Medium' },
    ],
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    category: 'science',
    color: '#52B788',
    accent: '#E07A5F',
    icon: 'Mol',
    description: 'Elements, reactions, and the building blocks of matter.',
    articles: [
      {
        id: 'periodic-table',
        title: 'The Periodic Table',
        readTime: '7 min',
        content: `The periodic table organizes all known chemical elements by atomic number, electron configuration, and recurring chemical properties. Dmitri Mendeleev published the first widely recognized version in 1869.

**Groups (columns):** Elements in the same group share similar chemical properties due to the same number of valence electrons.

**Periods (rows):** Moving across a period, atomic number increases by one, and elements transition from metals to metalloids to non-metals.

Key periodic trends include: atomic radius, ionization energy, electronegativity, and electron affinity.`,
        equations: [
          { label: 'Ideal Gas Law', tex: 'PV = nRT' },
          { label: 'Molar Mass', tex: 'n = \\frac{m}{M}' },
          { label: "Avogadro's Number", tex: 'N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}' },
        ],
      },
    ],
    problems: [
      { q: 'How many moles are in 44g of CO₂? (M = 44 g/mol)', a: '1 mol', hint: 'n = m/M', difficulty: 'Easy' },
      { q: 'Balance: H₂ + O₂ → H₂O', a: '2H₂ + O₂ → 2H₂O', hint: 'Count atoms on each side', difficulty: 'Easy' },
    ],
  },
  {
    id: 'biology',
    label: 'Biology',
    category: 'science',
    color: '#74C69D',
    accent: '#0B2545',
    icon: 'DNA',
    description: 'Life, cells, and the processes of living organisms.',
    articles: [
      {
        id: 'cell-biology',
        title: 'Cell Structure & Function',
        readTime: '6 min',
        content: `The cell is the fundamental unit of life. All living organisms are composed of one or more cells, and all cells arise from pre-existing cells (Cell Theory).

**Prokaryotic cells** (e.g., bacteria) lack a membrane-bound nucleus and organelles. **Eukaryotic cells** (plants, animals, fungi) contain a nucleus and membrane-bound organelles.

Key organelles include: the nucleus (genetic control), mitochondria (energy production via ATP), ribosomes (protein synthesis), and the endoplasmic reticulum (transport and modification).`,
        equations: [
          { label: 'Cellular Respiration', tex: 'C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + ATP' },
          { label: 'Photosynthesis', tex: '6CO_2 + 6H_2O \\xrightarrow{light} C_6H_{12}O_6 + 6O_2' },
        ],
      },
    ],
    problems: [
      { q: 'What is the powerhouse of the cell?', a: 'The Mitochondria', hint: 'This organelle produces ATP via cellular respiration', difficulty: 'Easy' },
      { q: 'How many chromosomes do human somatic cells have?', a: '46 (23 pairs)', hint: 'Diploid organisms carry two copies of each chromosome', difficulty: 'Easy' },
    ],
  },
];

export const molecules = [
  { id: 'water', name: 'Water', formula: 'H₂O', color: '#2EC4B6', atoms: [
    { symbol: 'O', pos: [0,0,0], color: '#E07A5F', radius: 0.6 },
    { symbol: 'H', pos: [-0.8, -0.5, 0], color: '#AAAAAA', radius: 0.35 },
    { symbol: 'H', pos: [0.8, -0.5, 0], color: '#AAAAAA', radius: 0.35 },
  ], bonds: [[0,1],[0,2]] },
  { id: 'co2', name: 'Carbon Dioxide', formula: 'CO₂', color: '#52B788', atoms: [
    { symbol: 'C', pos: [0,0,0], color: '#444444', radius: 0.5 },
    { symbol: 'O', pos: [-1.2,0,0], color: '#E07A5F', radius: 0.55 },
    { symbol: 'O', pos: [1.2,0,0], color: '#E07A5F', radius: 0.55 },
  ], bonds: [[0,1],[0,2]] },
  { id: 'methane', name: 'Methane', formula: 'CH₄', color: '#C9A84C', atoms: [
    { symbol: 'C', pos: [0,0,0], color: '#444444', radius: 0.5 },
    { symbol: 'H', pos: [0.8,0.8,0.5], color: '#AAAAAA', radius: 0.3 },
    { symbol: 'H', pos: [-0.8,0.8,-0.5], color: '#AAAAAA', radius: 0.3 },
    { symbol: 'H', pos: [0.8,-0.8,-0.5], color: '#AAAAAA', radius: 0.3 },
    { symbol: 'H', pos: [-0.8,-0.8,0.5], color: '#AAAAAA', radius: 0.3 },
  ], bonds: [[0,1],[0,2],[0,3],[0,4]] },
  { id: 'nh3', name: 'Ammonia', formula: 'NH₃', color: '#1B6CA8', atoms: [
    { symbol: 'N', pos: [0,0.4,0], color: '#5577CC', radius: 0.52 },
    { symbol: 'H', pos: [-0.9,-0.3,0.5], color: '#AAAAAA', radius: 0.3 },
    { symbol: 'H', pos: [0.9,-0.3,0.5], color: '#AAAAAA', radius: 0.3 },
    { symbol: 'H', pos: [0,-0.3,-0.9], color: '#AAAAAA', radius: 0.3 },
  ], bonds: [[0,1],[0,2],[0,3]] },
];

export const periodicElements = [
  { symbol:'H',  name:'Hydrogen',    num:1,  mass:'1.008',  group:'Nonmetal',   color:'#A8DADC' },
  { symbol:'He', name:'Helium',      num:2,  mass:'4.003',  group:'Noble Gas',  color:'#2EC4B6' },
  { symbol:'Li', name:'Lithium',     num:3,  mass:'6.941',  group:'Alkali Metal',color:'#134074' },
  { symbol:'C',  name:'Carbon',      num:6,  mass:'12.011', group:'Nonmetal',   color:'#444444' },
  { symbol:'N',  name:'Nitrogen',    num:7,  mass:'14.007', group:'Nonmetal',   color:'#5577CC' },
  { symbol:'O',  name:'Oxygen',      num:8,  mass:'15.999', group:'Nonmetal',   color:'#E07A5F' },
  { symbol:'Na', name:'Sodium',      num:11, mass:'22.990', group:'Alkali Metal',color:'#1B6CA8' },
  { symbol:'Mg', name:'Magnesium',   num:12, mass:'24.305', group:'Alkaline Earth',color:'#52B788' },
  { symbol:'Al', name:'Aluminium',   num:13, mass:'26.982', group:'Post-Transition',color:'#8BAABF' },
  { symbol:'Si', name:'Silicon',     num:14, mass:'28.086', group:'Metalloid',  color:'#C9A84C' },
  { symbol:'Fe', name:'Iron',        num:26, mass:'55.845', group:'Transition Metal',color:'#B5651D' },
  { symbol:'Cu', name:'Copper',      num:29, mass:'63.546', group:'Transition Metal',color:'#CC7722' },
  { symbol:'Au', name:'Gold',        num:79, mass:'196.97', group:'Transition Metal',color:'#FFD700' },
  { symbol:'Ag', name:'Silver',      num:47, mass:'107.87', group:'Transition Metal',color:'#C0C0C0' },
  { symbol:'Pb', name:'Lead',        num:82, mass:'207.2',  group:'Post-Transition',color:'#7D7D7D' },
  { symbol:'U',  name:'Uranium',     num:92, mass:'238.03', group:'Actinide',   color:'#74C69D' },
];
