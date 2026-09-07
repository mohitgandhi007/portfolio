export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectSection {
  title: string;
  content: string | string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  image: string;
  accentColor: string;
  primaryMetric: { value: string; label: string };
  metrics: ProjectMetric[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;

  // Case Study 10 Distinct Sections
  overview: string;
  problem: string;
  motivation: string;
  architecture: {
    summary: string;
    diagramFlow: string[];
    details: string;
  };
  technology: {
    stack: string[];
    rationale: string;
  };
  developmentJourney: string;
  challenges: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "kompel-pharma",
    number: "01",
    title: "Kompel Pharma ERP",
    subtitle: "Enterprise Pharmaceutical Distribution & Telemetry",
    tagline:
      "Enterprise Resource Planning platform engineered for pharmaceutical logistics, multi-depot inventory tracking, and regulatory audit compliance.",
    category: "Enterprise Systems / Pharma Logistics",
    year: "Production System",
    role: "Full-Stack Software Engineer",
    image: "/images/kompel-pharma.svg",
    accentColor: "rgba(16, 185, 129, 0.15)",
    primaryMetric: { value: "10+", label: "Core Enterprise Modules" },
    metrics: [
      { label: "Inventory Logic", value: "FIFO Strict" },
      { label: "Security", value: "RBAC + Audit" },
      { label: "Database", value: "PostgreSQL" },
      { label: "State Sync", value: "Supabase WAL" },
    ],
    techStack: [
      "React",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "TypeScript",
      "Vercel",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/mohitgandhi007/kompelpharma-sales-project",

    overview:
      "Kompel Pharma ERP is a full-featured Enterprise Resource Planning suite designed for the rigorous compliance and operational workflows of pharmaceutical distribution. The platform consolidates inventory control, warehouse cold-chain tracking, customer relationship management, sales ledgering, role-based access delegation, and hardware-secured locker vaults into a unified, high-reliability web platform.",

    problem:
      "Pharmaceutical supply chains operate under stringent regulatory standards where stock out-of-sequence errors, inventory expiry slippage, or untracked batch modifications cause immense compliance penalties and financial liability. Traditional spreadsheets and legacy CRUD tools lack deterministic FIFO guarantees, immutable change tracking, and granular permissions required across warehouse bays and sales territories.",

    motivation:
      "To architect an enterprise-grade distribution backbone that replaces fragmented paper trails and disconnected software with a single verifiable source of truth—providing warehouse managers, sales representatives, and compliance auditors with real-time operational visibility.",

    architecture: {
      summary:
        "Event-driven layered architecture with client-side reactive state, Supabase edge database integration, and row-level security policies enforcing zero-trust data access.",
      diagramFlow: [
        "Vite + React SPA (Optimistic State & Client Cache)",
        "Supabase Client Layer (Row-Level Security & Auth Tokens)",
        "PostgreSQL Relational Engine (FIFO Queries, Batch Indexing, Constraints)",
        "Write-Ahead Log (WAL) Audit Event Sinks & Real-time Webhooks",
      ],
      details:
        "The system relies on PostgreSQL transactional boundaries to enforce FIFO (First-In, First-Out) dispatch sequencing at the database level. Stock allocations automatically bind to the oldest unexpired batch ID. Any modification to inventory state generates immutable audit ledger records tied to authenticated user IDs and timestamps.",
    },

    technology: {
      stack: [
        "React & Vite (Lightning-fast SPA compilation and reactive interfaces)",
        "Supabase & PostgreSQL (Relational schema, row-level security, realtime events)",
        "Vercel (Edge-cached CDN deployment and continuous deployment)",
        "Tailwind CSS (High-density enterprise UI typography and responsive design system)",
      ],
      rationale:
        "React paired with Vite provides instantaneous interface rendering required for dense inventory tables and rapid barcode entry. PostgreSQL guarantees ACID transaction guarantees vital for stock counts, preventing double-allocation race conditions during high-volume wholesale ordering.",
    },

    developmentJourney:
      "Development began with modeling the complex domain logic of pharmaceutical logistics—specifically tracking medicine lots with differing expiration thresholds, storage requirements, and manufacturer certifications. After finalizing the database schema with foreign key cascades and triggers, the user interfaces were developed module by module: Inventory, Sales CRM, Warehouse Bay Management, Locker Vault Security, and Audit Logs.",

    challenges: [
      "Enforcing strict FIFO dispatch across multiple simultaneous warehouse terminals without causing database lock contention.",
      "Implementing fine-grained Role-Based Access Control (RBAC) separating administrative pricing overrides from standard field sales permissions.",
      "Ensuring sub-second search and filtering performance over tens of thousands of batch SKU records and audit history events.",
    ],

    lessonsLearned: [
      "Complex business logic such as inventory priority and stock reservations must be strictly guarded by database constraints and stored procedures, not just client-side validation.",
      "Designing for enterprise workflows requires prioritizing keyboard efficiency, high-density data grids, and clear error recovery over decorative animations.",
    ],

    futureImprovements: [
      "Offline-first PWA synchronization with IndexedDB for warehouse workers in low-connectivity underground storage bays.",
      "Automated IoT cold-chain temperature telemetry ingestion via MQTT webhooks.",
      "Integration of automated purchase order forecasting algorithms based on historical consumption velocities.",
    ],
  },
  {
    id: "quantum-drug-discovery",
    number: "02",
    title: "Quantovia: Quantum-Assisted Drug Discovery",
    subtitle: "Variational Quantum Algorithms for Molecular Lead Optimization",
    tagline:
      "Scientific cheminformatics pipeline integrating Qiskit QAOA / QUBO optimization with ChEMBL bioactivity datasets, BRICS molecular generation, and AutoDock Vina scoring.",
    category: "Quantum Computing / Computational Chemistry",
    year: "Scientific Pipeline",
    role: "Quantum Software Researcher & Engineer",
    image: "/images/quantum-drug.svg",
    accentColor: "rgba(139, 92, 246, 0.15)",
    primaryMetric: { value: "QAOA", label: "QUBO Energy Minimizer" },
    metrics: [
      { label: "Target Protein", value: "EGFR Kinase" },
      { label: "Data Source", value: "ChEMBL API" },
      { label: "Quantum Framework", value: "Qiskit Aer" },
      { label: "Docking Engine", value: "AutoDock Vina" },
    ],
    techStack: [
      "Python 3.11",
      "Qiskit",
      "RDKit",
      "AutoDock Vina",
      "FastAPI",
      "NumPy / SciPy",
      "React",
      "Vite",
    ],
    githubUrl: "https://github.com/mohitgandhi007/quantum-assisted-drug-discovery",

    overview:
      "Quantovia is a computational platform that explores how Variational Quantum Algorithms—specifically the Quantum Approximate Optimization Algorithm (QAOA)—can be applied to solve combinatorial drug discovery bottlenecks. The pipeline fetches bioactivity data from ChEMBL, generates molecular analogs using BRICS retrosynthetic fragments, computes docking affinities and ADMET properties, and formulates candidate subset selection as a Quadratic Unconstrained Binary Optimization (QUBO) problem executed on simulated quantum circuits.",

    problem:
      "High-throughput screening in drug discovery generates millions of molecular leads. Selecting an optimal subset of candidates that balances high receptor binding affinity while preserving chemical scaffold diversity (avoiding redundant molecules) is an NP-hard combinatorial optimization problem that scales exponentially with library size.",

    motivation:
      "To build an authentic bridge between software engineering and quantum computing research. Rather than treating quantum computers as theoretical abstract machines, this project implements a working hybrid classical-quantum pipeline where quantum algorithms solve real mathematical formulations in computational chemistry.",

    architecture: {
      summary:
        "Hybrid classical-quantum workflow: Classical cheminformatics handles molecule retrieval, synthesis, and scoring; classical-quantum optimization solves the lead selection Hamiltonian.",
      diagramFlow: [
        "ChEMBL API: Target Bioactivity Extraction (EGFR IC50 < 100nM)",
        "RDKit BRICS: Fragment Decomposition & In Silico Molecular Assembly",
        "Physicochemical Filtering: QED, Lipinski Rule of 5, ESOL LogS, PAINS Filters",
        "AutoDock Vina: 3D Receptor Ligand Docking Affinity Calculation",
        "QUBO Formulation: Mathematical Hamiltonian Encoding Quality vs. Diversity",
        "Qiskit Aer QAOA / Classical Simulated Annealing: Statevector Sampling & Solution Extraction",
      ],
      details:
        "The combinatorial selection of k diverse high-affinity molecules is modeled via the objective function E(x) = -α ∑ Q_i x_i + β ∑ S_ij x_i x_j + γ (∑ x_i - k)², where Q_i is the normalized binding affinity/docking score, S_ij is the pairwise Tanimoto molecular fingerprint similarity, and γ enforces the constraint to pick exactly k molecules. This cost function is mapped onto Pauli-Z operators for QAOA circuit optimization.",
    },

    technology: {
      stack: [
        "Qiskit (Parameterized quantum circuits, QAOA ansatz, Aer simulator runtime)",
        "RDKit (SMILES parsing, Morgan chemical fingerprints, Tanimoto metric, BRICS rules)",
        "AutoDock Vina & Meeko (3D molecular docking, receptor grid preparation)",
        "FastAPI (Asynchronous REST backend orchestrating calculation stages)",
        "React + Vite (Interactive chemical visualization, molecular graph inspection)",
      ],
      rationale:
        "Qiskit provides the industry-standard SDK for constructing parameterized quantum Hamiltonians and mapping QUBO matrices into Ising spin glass models. RDKit and AutoDock Vina provide scientifically rigorous, reproducible cheminformatics calculations.",
    },

    developmentJourney:
      "The project was developed in iterative phases: first establishing the classical pipeline (querying ChEMBL for known EGFR inhibitors, running BRICS retrosynthetic fragmentation to generate novel synthetic candidates, and filtering via Lipinski and PAINS rules). Next, AutoDock Vina was automated to compute binding free energy. Finally, the QUBO matrix was constructed and solved both classically (exact eigensolver and simulated annealing) and quantumly via Qiskit QAOA circuits.",

    challenges: [
      "Formulating penalty multiplier γ accurately to ensure QAOA converges to valid k-sparse candidate sets without violating ground-state constraints.",
      "Managing simulation runtime and memory: Simulating statevectors beyond 16-20 qubits requires significant RAM, necessitating qubit reduction techniques and problem decomposition.",
      "Setting up headless AutoDock Vina and PDBQT receptor generation inside automated Python worker pipelines.",
    ],

    lessonsLearned: [
      "Current NISQ-era quantum algorithms require careful hyperparameter tuning (angles γ, β and depth p) to avoid barren plateaus in parameter landscapes.",
      "The value of quantum computing in molecular science lies in hybridization: allowing classical methods to handle filtering and preliminary scoring, while utilizing quantum optimization for combinatorial complexity.",
    ],

    futureImprovements: [
      "Execution on actual IBM Quantum hardware via IBM Quantum Platform and Qiskit Runtime Primitives (Sampler and Estimator).",
      "Expanding to VQE (Variational Quantum Eigensolver) for ground-state electronic structure calculations on small molecular fragments.",
      "Adding 3D interactive Mol* (rcsb-molstar) molecular viewer to the React frontend.",
    ],
  },
  {
    id: "space-odyssey",
    number: "03",
    title: "Space Odyssey",
    subtitle: "Autonomous Conjunction Assessment & Maneuver (ACM) Platform",
    tagline:
      "Orbital dynamics simulation suite featuring J2-perturbed orbit propagation, collision screening via CDMs, and optimal delta-v evasion burn calculation.",
    category: "Orbital Mechanics / Space Traffic Management",
    year: "Simulation Platform",
    role: "Systems & Physics Simulation Engineer",
    image: "/images/space-odyssey.svg",
    accentColor: "rgba(56, 189, 248, 0.15)",
    primaryMetric: { value: "J2-Aware", label: "Cowell Propagator" },
    metrics: [
      { label: "Collision Target", value: "B-Plane Bullseye" },
      { label: "Maneuver Logic", value: "Δv Fuel Optimization" },
      { label: "Contact Tracking", value: "Gantt Pass Windows" },
      { label: "Deployment", value: "Docker / FastAPI" },
    ],
    techStack: [
      "Python 3",
      "FastAPI",
      "NumPy",
      "SciPy",
      "HTML5 Canvas",
      "Vanilla JS",
      "Docker Compose",
      "Pydantic",
    ],
    githubUrl: "https://github.com/mohitgandhi007/spaceOdyssey",

    overview:
      "Space Odyssey is an Autonomous Conjunction Assessment and Maneuver (ACM) simulation suite designed to address the growing space debris threat in Low Earth Orbit (LEO). Built with high-precision physics propagation and telemetry visualization, the platform screens orbital conjunctions against Conjunction Data Messages (CDMs), calculates collision probabilities, plans minimum-fuel evasion and recovery burns, and visualizes satellite groundtracks and ground station passes in real-time.",

    problem:
      "The exponential accumulation of satellites and trackable orbital debris in LEO makes manual collision avoidance unscalable. Satellite operators face dozens of conjunction warnings weekly. Computing evasion burns requires solving orbital perturbation mechanics under tight fuel constraints, while ensuring maneuvers can be uploaded during brief ground station contact windows.",

    motivation:
      "To explore celestial mechanics, numerical ODE propagation, and space traffic safety through clean, performant engineering—bridging rigorous orbital physics equations with real-time browser visualizers.",

    architecture: {
      summary:
        "Containerized FastAPI simulation engine running numerical orbit integrators, streaming telemetry to a modular multi-canvas browser dashboard.",
      diagramFlow: [
        "Numerical Propagator: J2 Earth Oblateness Secular Drift Integration",
        "Conjunction Assessment Engine: CDM Ingestion & Miss Distance Screening",
        "Maneuver Optimization: Along-track / Cross-track Evasion & Recovery Δv Burns",
        "Station Scheduler: Ground Station Elevation Angle Pass Windows (AOS / LOS)",
        "FastAPI REST & Telemetry Endpoints: State Snapshots & JSON Event Streams",
        "Frontend Renderers: 2D Earth Groundtrack, B-Plane Target, Gantt Timeline, Risk Heatmap",
      ],
      details:
        "The propagator solves satellite motion including Earth's geopotential J2 perturbation (Earth oblateness causing nodal regression and apsidal drift). Conjunction assessment projects covariance ellipsoids onto the encounter B-plane to compute probability of collision (Pc) and determine optimal impulsive burn vectors that maximize clearance distance while minimizing propellant mass consumption.",
    },

    technology: {
      stack: [
        "FastAPI & Pydantic (High-throughput typed REST endpoints and simulation state management)",
        "NumPy & SciPy (Vectorized orbital mechanics, matrix operations, numerical integration)",
        "HTML5 Canvas & Vanilla JS (Zero-dependency high-framerate multi-view radar and groundtrack rendering)",
        "Docker & Docker Compose (Deterministic containerized simulation environment)",
      ],
      rationale:
        "NumPy and SciPy provide fast vectorized linear algebra for orbital coordinate frames (ECI to Radial-Intrack-Crosstrack RIC transformations). Pure Canvas renderers guarantee lightweight 60 FPS performance without bulky charting libraries.",
    },

    developmentJourney:
      "The project began by constructing the core physics propagator in Python: validating orbital periods and J2 secular drift against analytical Keplerian formulas. Conjunction assessment logic was implemented next, ingesting standard Conjunction Data Message structures. The maneuver planner was developed to solve prograde/retrograde delta-v pulses and compute return-to-orbit trajectories. Finally, the interactive multi-view frontend (groundtrack map, B-plane bullseye, pass timeline Gantt chart, and risk heatmap) was mounted directly to the FastAPI server.",

    challenges: [
      "Accurately projecting 3D spatial encounter states and positional uncertainties onto the 2D B-plane coordinate system.",
      "Optimizing impulsive thrust timing to maximize miss distance at Time of Closest Approach (TCA) using minimal fuel (under 20 grams of propellant per burn).",
      "Synchronizing multi-canvas renderers with server-side simulation clock steps without visual stuttering or memory leaks.",
    ],

    lessonsLearned: [
      "In orbital mechanics, small burns applied half an orbit before closest approach leverage orbital mechanics to generate massive miss distances far more efficiently than late emergency burns.",
      "Decoupling the simulation loop from rendering pipelines ensures numerical stability regardless of client frame drops.",
    ],

    futureImprovements: [
      "Integrating atmospheric drag perturbations (NRLMSISE-00 model) and solar radiation pressure for very low altitude orbits.",
      "Support for real Space-Track.org TLE (Two-Line Element) live ephemeris ingestion.",
      "3D WebGL / Three.js globe rendering with satellite constellation orbital trails.",
    ],
  },
];
