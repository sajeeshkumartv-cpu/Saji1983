// ElectroLab JS Application Logic

// ==========================================
// 1. DATABASE & CONSTANTS
// ==========================================

const METALS = {
    Mg: { symbol: "Mg", name: "Magnesium", potential: -2.37, mass: 24.31, charge: 2, color: "#d1d5db", solutionColor: "rgba(255, 255, 255, 0.02)" },
    Zn: { symbol: "Zn", name: "Zinc", potential: -0.76, mass: 65.38, charge: 2, color: "#94a3b8", solutionColor: "rgba(255, 255, 255, 0.02)" },
    Fe: { symbol: "Fe", name: "Iron", potential: -0.44, mass: 55.85, charge: 2, color: "#71717a", solutionColor: "rgba(34, 197, 94, 0.05)" },
    Cu: { symbol: "Cu", name: "Copper", potential: 0.34, mass: 63.55, charge: 2, color: "#ea580c", solutionColor: "rgba(14, 165, 233, 0.15)" },
    Ag: { symbol: "Ag", name: "Silver", potential: 0.80, mass: 107.87, charge: 1, color: "#ffffff", solutionColor: "rgba(255, 255, 255, 0.05)" },
    Au: { symbol: "Au", name: "Gold", potential: 1.50, mass: 196.97, charge: 3, color: "#eab308", solutionColor: "rgba(234, 179, 8, 0.1)" }
};

const REDOX_SANDBOX_COUPLES = {
    "zn-cu": {
        anodeMetal: "Zn",
        cathodeMetal: "Cu",
        anodeHalf: "Zn → Zn²⁺ + 2e⁻",
        cathodeHalf: "Cu²⁺ + 2e⁻ → Cu",
        netEq: "Zn + Cu²⁺ → Zn²⁺ + Cu",
        instructions: "Click the pulsing valence electrons on the Zn atoms to transfer them to the Cu²⁺ ions!"
    },
    "mg-fe": {
        anodeMetal: "Mg",
        cathodeMetal: "Fe",
        anodeHalf: "Mg → Mg²⁺ + 2e⁻",
        cathodeHalf: "Fe²⁺ + 2e⁻ → Fe",
        netEq: "Mg + Fe²⁺ → Mg²⁺ + Fe",
        instructions: "Click the pulsing valence electrons on the Mg atoms to transfer them to the Fe²⁺ ions!"
    },
    "cu-ag": {
        anodeMetal: "Cu",
        cathodeMetal: "Ag",
        anodeHalf: "Cu → Cu²⁺ + 2e⁻",
        cathodeHalf: "2Ag⁺ + 2e⁻ → 2Ag",
        netEq: "Cu + 2Ag⁺ → Cu²⁺ + 2Ag",
        instructions: "Click the pulsing valence electrons on the Cu atoms to transfer them to the Ag⁺ ions!"
    }
};

const FARADAY_CONSTANT = 96485; // C / mol

const QUIZ_DATABASE = {
    redox: [
        {
            text: "What is the oxidation state of Manganese in KMnO₄?",
            options: ["+2", "+5", "+7", "+6"],
            correct: 2,
            explanation: "In KMnO₄, Potassium (K) is +1 and Oxygen (O) is -2. So, (+1) + Mn + 4(-2) = 0, which solves to Mn = +7."
        },
        {
            text: "Identify the species being oxidized in: Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂(g).",
            options: ["H⁺", "Mg²⁺", "Mg(s)", "H₂"],
            correct: 2,
            explanation: "Magnesium metal goes from an oxidation state of 0 to +2, losing electrons. Therefore, Mg(s) is oxidized."
        },
        {
            text: "What is the oxidation state of Oxygen in Hydrogen Peroxide (H₂O₂)?",
            options: ["-2", "-1", "+1", "-0.5"],
            correct: 1,
            explanation: "In peroxides like H₂O₂, Oxygen carries a unique oxidation state of -1."
        },
        {
            text: "In the reaction: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, Chromium is being:",
            options: ["Oxidized, losing 3 electrons", "Reduced, gaining 3 electrons per Chromium atom", "Oxidized, gaining 6 electrons", "Reduced, losing 6 electrons"],
            correct: 1,
            explanation: "Each Chromium in Cr₂O₇²⁻ starts at +6 state and is reduced to +3 by gaining 3 electrons."
        },
        {
            text: "Which of the following compounds contains Nitrogen with an oxidation state of +5?",
            options: ["NH₃", "NO₂", "HNO₃", "N₂O"],
            correct: 2,
            explanation: "In HNO₃, H is +1 and O is -2. So (+1) + N + 3(-2) = 0, yielding N = +5."
        }
    ],
    galvanic: [
        {
            text: "In a Galvanic Cell, at which electrode does oxidation occur?",
            options: ["Anode", "Cathode", "Salt Bridge", "Platinum wire"],
            correct: 0,
            explanation: "Oxidation always happens at the Anode, while reduction occurs at the Cathode (AN OX & RED CAT)."
        },
        {
            text: "Which of the following values represents a spontaneous cell reaction?",
            options: ["E°cell = -0.50 V", "E°cell = +1.10 V", "E°cell = 0.00 V", "Gibbs Free Energy is positive"],
            correct: 1,
            explanation: "For galvanic cells, spontaneity requires a positive potential (E°cell > 0), matching a negative Gibbs Free Energy (ΔG < 0)."
        },
        {
            text: "Calculate the cell potential for Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) given standard values E°(Zn²⁺/Zn) = -0.76V and E°(Cu²⁺/Cu) = +0.34V.",
            options: ["-0.42 V", "+0.42 V", "-1.10 V", "+1.10 V"],
            correct: 3,
            explanation: "E°cell = E°cathode - E°anode = +0.34V - (-0.76V) = +1.10 V."
        },
        {
            text: "What is the primary role of the salt bridge in a galvanic cell?",
            options: [
                "To conduct electrons directly between the beakers",
                "To maintain electrical neutrality in both half-cells",
                "To increase the speed of chemical oxidation",
                "To serve as a secondary electrical source"
            ],
            correct: 1,
            explanation: "The salt bridge allows anions and cations to migrate between chambers, maintaining electrical neutrality so current can continue flowing."
        },
        {
            text: "Which metal would serve best as a sacrificial anode to protect an Iron pipe (E° = -0.44V) from rusting?",
            options: ["Copper (E° = +0.34V)", "Silver (E° = +0.80V)", "Zinc (E° = -0.76V)", "Gold (E° = +1.50V)"],
            correct: 2,
            explanation: "A sacrificial anode must have a lower reduction potential (be more active) than the iron. Zinc (-0.76V) is more active and will oxidize instead of iron."
        }
    ],
    faraday: [
        {
            text: "According to Faraday's Law, if the current (I) is doubled and time (t) is halved, what happens to the deposited mass?",
            options: ["Doubled", "Halved", "Quadrupled", "Remains unchanged"],
            correct: 3,
            explanation: "Mass is proportional to the product of Current and Time (I * t). Doubling current (2x) while halving time (0.5x) leaves the product unchanged."
        },
        {
            text: "What physical constant represents the electrical charge carried by exactly one mole of electrons?",
            options: ["Avogadro's Number", "Faraday's Constant", "Planck's Constant", "Boltzmann Constant"],
            correct: 1,
            explanation: "Faraday's Constant (~96,485 Coulombs per mole) represents the total charge carried by one mole of valence electrons."
        },
        {
            text: "How many Faradays of electricity are required to deposit 1 mole of solid Copper from a solution of Cu²⁺?",
            options: ["1 Faraday", "2 Faradays", "3 Faradays", "0.5 Faradays"],
            correct: 1,
            explanation: "Depositing 1 mole of Cu from Cu²⁺ requires 2 moles of electrons, which is equivalent to 2 Faradays (since z = 2)."
        },
        {
            text: "If a current of 2.0 A is run through a silver bath (Ag⁺) for 965 seconds, how many grams of Silver are plated? (M = 107.87 g/mol, F ≈ 96500 C/mol)",
            options: ["1.08 g", "2.16 g", "10.8 g", "21.6 g"],
            explanation: "m = (I * t * M) / (z * F) = (2 * 965 * 108) / (1 * 96500) = (1930 * 108) / 96500 = 2.16 g.",
            correct: 1
        },
        {
            text: "Which reaction takes place at the Anode of an electrolytic cell used to purify impure copper?",
            options: [
                "Cu²⁺(aq) + 2e⁻ → Cu(s)",
                "Cu(s) → Cu²⁺(aq) + 2e⁻",
                "2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻",
                "O₂(g) + 4H⁺ + 4e⁻ → 2H₂O"
            ],
            correct: 1,
            explanation: "At the anode, oxidation occurs. In copper refining, solid copper from the impure anode dissolves (oxidizes) into copper ions: Cu(s) → Cu²⁺(aq) + 2e⁻."
        }
    ]
};

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================

const state = {
    player: {
        score: 0,
        rank: "Novice Chemist"
    },
    sandbox: {
        coupleId: "zn-cu",
        atomsCount: 12,
        ionsCount: 8,
        transferredCount: 0
    },
    galvanic: {
        anode: "Zn",
        anodeConc: 1.0,
        cathode: "Cu",
        cathodeConc: 1.0,
        device: "voltmeter",
        isPlaying: true
    },
    plating: {
        activeJob: "Au",
        current: 2.5,
        time: 120,
        depositedMass: 0,
        elapsedTime: 0,
        isRunning: false,
        intervalId: null
    },
    arena: {
        active: false,
        category: "redox",
        questionIndex: 0,
        questionsList: [],
        score: 0,
        streak: 0,
        timeLeft: 15,
        timerInterval: null,
        history: [], // tracks user's choices & results
        stats: {
            redox: 0,
            galvanic: 0,
            faraday: 0
        }
    }
};

// ==========================================
// 3. TAB ROUTING & INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initModals();
    initPlayerState();
    
    // Init modules
    initSandbox();
    initGalvanic();
    initPlating();
    initArena();
});

function initNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const tabContents = document.querySelectorAll(".tab-content");
    const currentTabTitle = document.getElementById("current-tab-title");
    const currentTabDesc = document.getElementById("current-tab-desc");

    const tabMeta = {
        sandbox: {
            title: "Redox Sandbox",
            desc: "Understand oxidation, reduction, and electron transfer by interacting with atoms and ions."
        },
        galvanic: {
            title: "Galvanic Cell Lab",
            desc: "Select metal electrodes and concentrations to build a spontaneous battery cells."
        },
        plating: {
            title: "Faraday Plating Simulator",
            desc: "Control current and duration to plate exact target masses of metals using electrolysis."
        },
        arena: {
            title: "Redox Arena",
            desc: "Defend the grid from corrosion monsters by solving electrochemical challenges."
        }
    };

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");
            
            // Toggle Nav Active state
            navItems.forEach(n => n.classList.remove("active"));
            item.classList.add("active");

            // Toggle Tab displays
            tabContents.forEach(tab => {
                tab.classList.remove("active");
                if (tab.id === `tab-${targetTab}`) {
                    tab.classList.add("active");
                }
            });

            // Update Header Title/Desc
            if (tabMeta[targetTab]) {
                currentTabTitle.textContent = tabMeta[targetTab].title;
                currentTabDesc.textContent = tabMeta[targetTab].desc;
            }

            // Pause background intervals if transitioning out of plating
            if (targetTab !== 'plating' && state.plating.isRunning) {
                stopPlatingSimulation();
            }
        });
    });
}

function initModals() {
    const refBtn = document.getElementById("btn-potentials-ref");
    const modal = document.getElementById("potentials-modal");
    const closeBtn = document.getElementById("btn-close-modal");

    refBtn.addEventListener("click", () => {
        modal.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });
}

function initPlayerState() {
    updatePlayerUI();
}

function addXP(amount) {
    state.player.score += amount;
    
    // Rank evaluation
    if (state.player.score >= 1000) {
        state.player.rank = "Grandmaster Chemist";
    } else if (state.player.score >= 500) {
        state.player.rank = "Electrode Specialist";
    } else if (state.player.score >= 200) {
        state.player.rank = "Assistant Researcher";
    } else {
        state.player.rank = "Novice Chemist";
    }

    updatePlayerUI();
}

function updatePlayerUI() {
    document.getElementById("player-score").textContent = `${state.player.score} XP`;
    document.getElementById("player-rank").textContent = state.player.rank;
}

// ==========================================
// 4. MODULE: REDOX SANDBOX
// ==========================================

function initSandbox() {
    const reactionSelect = document.getElementById("sandbox-reaction-select");
    const resetBtn = document.getElementById("sandbox-reset-btn");

    reactionSelect.addEventListener("change", (e) => {
        state.sandbox.coupleId = e.target.value;
        resetSandbox();
    });

    resetBtn.addEventListener("click", resetSandbox);

    // Initial load
    resetSandbox();
}

function resetSandbox() {
    const couple = REDOX_SANDBOX_COUPLES[state.sandbox.coupleId];
    
    // Update equations info text
    document.getElementById("ox-half-eq").textContent = couple.anodeHalf;
    document.getElementById("red-half-eq").textContent = couple.cathodeHalf;
    document.getElementById("net-eq").textContent = couple.netEq;
    document.getElementById("sandbox-instruction-text").textContent = couple.instructions;
    document.getElementById("sandbox-metal-label").textContent = `${METALS[couple.anodeMetal].name} Lattice (${couple.anodeMetal})`;
    document.getElementById("sandbox-solution-label").textContent = `${couple.cathodeMetal} solution (${couple.cathodeMetal}²⁺)`;

    document.getElementById("sandbox-feedback-msg").innerHTML = `Lattice reset. Click on a yellow electron (e⁻) in the ${couple.anodeMetal} lattice to trigger oxidation!`;

    // Render components
    renderSandboxLattice();
    renderSandboxSolution();
}

function renderSandboxLattice() {
    const lattice = document.getElementById("metal-lattice");
    lattice.innerHTML = "";
    const couple = REDOX_SANDBOX_COUPLES[state.sandbox.coupleId];
    const metal = METALS[couple.anodeMetal];

    // Generate metal atoms grid (3x4 = 12 atoms)
    for (let i = 0; i < state.sandbox.atomsCount; i++) {
        const atom = document.createElement("div");
        atom.className = `sandbox-atom`;
        atom.style.background = `radial-gradient(circle at 35% 35%, #fff 0%, ${metal.color} 80%, #000 100%)`;
        atom.style.borderColor = metal.color;
        atom.innerHTML = `<span>${couple.anodeMetal}</span>`;

        // Add 2 valence electrons per metal atom
        const eRing = document.createElement("div");
        eRing.className = "electron-ring";
        atom.appendChild(eRing);

        const e1 = document.createElement("div");
        e1.className = "valence-electron val-e-1";
        e1.textContent = "e⁻";
        e1.addEventListener("click", (e) => triggerElectronTransfer(e, atom, i));

        const e2 = document.createElement("div");
        e2.className = "valence-electron val-e-2";
        e2.textContent = "e⁻";
        e2.addEventListener("click", (e) => triggerElectronTransfer(e, atom, i));

        atom.appendChild(e1);
        atom.appendChild(e2);
        lattice.appendChild(atom);
    }
}

function renderSandboxSolution() {
    const beaker = document.getElementById("solution-beaker");
    beaker.innerHTML = "";
    
    const couple = REDOX_SANDBOX_COUPLES[state.sandbox.coupleId];
    const cathodeMetal = METALS[couple.cathodeMetal];

    // Set beaker liquid background color
    beaker.style.setProperty('--solution-bg', cathodeMetal.solutionColor);
    
    // Clear old classes, apply active color class
    beaker.className = "solution-container";
    if (couple.cathodeMetal === "Cu") beaker.classList.add("copper-sol");
    if (couple.cathodeMetal === "Fe") beaker.classList.add("iron-sol");
    if (couple.cathodeMetal === "Ag") beaker.classList.add("silver-sol");

    // Distribute 8 positive ions inside the solution beaker container
    for (let i = 0; i < state.sandbox.ionsCount; i++) {
        const ion = document.createElement("div");
        ion.className = "solution-ion";
        ion.style.borderColor = cathodeMetal.color;
        ion.style.color = cathodeMetal.color;
        
        // Charges: Cu²⁺, Fe²⁺, Ag⁺
        const valencyText = cathodeMetal.charge === 1 ? "+" : "2+";
        ion.textContent = `${couple.cathodeMetal}${valencyText}`;
        
        // Random positioning within bottom 75% of solution beaker
        const topPos = 25 + Math.random() * 60;
        const leftPos = 5 + Math.random() * 80;
        ion.style.top = `${topPos}%`;
        ion.style.left = `${leftPos}%`;

        beaker.appendChild(ion);
    }
}

function triggerElectronTransfer(eEvent, atomElement, atomIndex) {
    eEvent.stopPropagation();
    
    // Block transfer if atom is already oxidised/reacted
    if (atomElement.classList.contains("reacted")) return;

    const couple = REDOX_SANDBOX_COUPLES[state.sandbox.coupleId];
    const anodeMetal = METALS[couple.anodeMetal];
    const cathodeMetal = METALS[couple.cathodeMetal];

    const electronEl = eEvent.target;
    const rectStart = electronEl.getBoundingClientRect();

    // Find a target ion in the solution beaker to receive it
    const ions = document.querySelectorAll("#solution-beaker .solution-ion:not(.reducting)");
    if (ions.length === 0) {
        document.getElementById("sandbox-feedback-msg").textContent = "Solution fully reduced! Reset the simulation to start again.";
        return;
    }

    // Pick random target ion
    const targetIon = ions[Math.floor(Math.random() * ions.length)];
    const rectEnd = targetIon.getBoundingClientRect();

    // Create flying electron animation element in global body layer
    const flyingE = document.createElement("div");
    flyingE.className = "flying-e";
    flyingE.textContent = "e⁻";
    flyingE.style.left = `${rectStart.left}px`;
    flyingE.style.top = `${rectStart.top}px`;
    document.body.appendChild(flyingE);

    // Remove electron from atom visually immediately
    electronEl.style.display = "none";

    // Play flow animation across the screen
    setTimeout(() => {
        flyingE.style.left = `${rectEnd.left + 10}px`;
        flyingE.style.top = `${rectEnd.top + 10}px`;
    }, 50);

    // Collision Event (when electron hits target ion)
    setTimeout(() => {
        flyingE.remove();
        
        // Reduce Ion: triggers transition animation, turns into metal coating
        targetIon.classList.add("reducting");
        targetIon.textContent = cathodeMetal.symbol;
        targetIon.style.background = cathodeMetal.color;
        targetIon.style.color = "#000";
        targetIon.style.boxShadow = `0 0 10px ${cathodeMetal.color}`;

        // Check if atom has lost both electrons.
        // Zn loses 2e⁻ to become Zn²⁺
        let activeElectrons = atomElement.querySelectorAll(".valence-electron");
        let hiddenElectrons = 0;
        activeElectrons.forEach(ae => {
            if (ae.style.display === "none") hiddenElectrons++;
        });

        if (hiddenElectrons === 2) {
            // Oxidation Complete: Atom dissolves into solution!
            atomElement.classList.add("reacted");
            atomElement.querySelector(".electron-ring").style.display = "none";
            atomElement.style.background = "transparent";
            atomElement.style.borderStyle = "dashed";
            atomElement.querySelector("span").textContent = "";

            // Create a newly dissolved anode ion in the sandbox beaker list
            const newAnodeIon = document.createElement("div");
            newAnodeIon.className = "solution-ion";
            newAnodeIon.style.borderColor = anodeMetal.color;
            newAnodeIon.style.color = anodeMetal.color;
            newAnodeIon.style.boxShadow = `0 0 8px ${anodeMetal.color}`;
            newAnodeIon.textContent = `${anodeMetal.symbol}²⁺`;
            
            // Place it floating near the left side of the solution beaker
            const beaker = document.getElementById("solution-beaker");
            const topPos = 25 + Math.random() * 60;
            const leftPos = 5 + Math.random() * 40;
            newAnodeIon.style.top = `${topPos}%`;
            newAnodeIon.style.left = `${leftPos}%`;
            beaker.appendChild(newAnodeIon);

            addXP(10);
            document.getElementById("sandbox-feedback-msg").innerHTML = 
                `<span class='text-glow-orange'>OXIDATION!</span> ${anodeMetal.symbol} metal lost electrons and dissolved. ` +
                `<span class='text-glow-blue'>REDUCTION!</span> ${cathodeMetal.symbol}²⁺ gained electrons and plated out! (+10 XP)`;
        } else {
            // First electron transferred
            document.getElementById("sandbox-feedback-msg").innerHTML = 
                `First electron transferred. Transfer another electron from the same atom to complete its oxidation!`;
        }
    }, 850);
}

// ==========================================
// 5. MODULE: GALVANIC CELL BENCH
// ==========================================

function initGalvanic() {
    const anodeSelect = document.getElementById("anode-metal-select");
    const anodeConcInput = document.getElementById("anode-conc");
    const cathodeSelect = document.getElementById("cathode-metal-select");
    const cathodeConcInput = document.getElementById("cathode-conc");
    const deviceButtons = document.querySelectorAll(".btn-device");

    // Listeners
    anodeSelect.addEventListener("change", (e) => {
        state.galvanic.anode = e.target.value;
        updateGalvanicCell();
    });
    anodeConcInput.addEventListener("input", (e) => {
        state.galvanic.anodeConc = parseFloat(e.target.value);
        document.getElementById("anode-conc-val").textContent = `${state.galvanic.anodeConc.toFixed(2)} M`;
        updateGalvanicCell();
    });
    cathodeSelect.addEventListener("change", (e) => {
        state.galvanic.cathode = e.target.value;
        updateGalvanicCell();
    });
    cathodeConcInput.addEventListener("input", (e) => {
        state.galvanic.cathodeConc = parseFloat(e.target.value);
        document.getElementById("cathode-conc-val").textContent = `${state.galvanic.cathodeConc.toFixed(2)} M`;
        updateGalvanicCell();
    });

    deviceButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            deviceButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            state.galvanic.device = btn.getAttribute("data-device");
            updateGalvanicCell();
        });
    });

    // Setup initial view
    updateGalvanicCell();
}

function updateGalvanicCell() {
    const anode = METALS[state.galvanic.anode];
    const cathode = METALS[state.galvanic.cathode];
    
    // Elements references
    const statusTag = document.getElementById("battery-status-tag");
    const mathStandardVal = document.getElementById("math-standard-pot");
    const mathNernstVal = document.getElementById("math-nernst-pot");
    const mathNernstExpr = document.getElementById("math-nernst-expr");
    
    const oxEqn = document.getElementById("galvanic-ox-eqn");
    const redEqn = document.getElementById("galvanic-red-eqn");

    const voltmeterScreen = document.getElementById("voltmeter-digital");
    const voltmeterNeedle = document.getElementById("voltmeter-needle");
    
    const bulbDev = document.getElementById("load-bulb");
    const motorDev = document.getElementById("load-motor");
    const voltDev = document.getElementById("voltmeter-instrument");

    // Standard Potential: E°cell = E°cathode - E°anode
    const stdPotential = cathode.potential - anode.potential;
    mathStandardVal.textContent = `${stdPotential >= 0 ? "+" : ""}${stdPotential.toFixed(2)} V`;

    // Redox half-reactions balanced calculations
    // Least common multiple of valence charges to determine number of transferred electrons (n)
    const n = getLCM(anode.charge, cathode.charge);
    const anodeCoeff = n / anode.charge;
    const cathodeCoeff = n / cathode.charge;

    // Reaction quotient: Q = [Anode]^coeff / [Cathode]^coeff
    const Q = Math.pow(state.galvanic.anodeConc, anodeCoeff) / Math.pow(state.galvanic.cathodeConc, cathodeCoeff);
    
    // Nernst Equation: Ecell = E°cell - (0.0592 / n) * log10(Q)
    const logQ = Math.log10(Q);
    const nernstPotential = stdPotential - (0.0592 / n) * logQ;
    mathNernstVal.textContent = `${nernstPotential >= 0 ? "+" : ""}${nernstPotential.toFixed(3)} V`;
    
    // Render equations
    mathNernstExpr.innerHTML = `E<sub>cell</sub> = ${stdPotential.toFixed(2)}V - (${(0.0592).toFixed(4)}/${n}) log(${Q.toFixed(4)}) = <span class="${nernstPotential >= 0 ? 'text-glow-green' : 'text-glow-red'}">${nernstPotential >= 0 ? '+' : ''}${nernstPotential.toFixed(3)} V</span>`;

    // Dynamic equation representation
    oxEqn.textContent = `${anodeCoeff > 1 ? anodeCoeff : ''}${anode.symbol}(s) → ${anodeCoeff > 1 ? anodeCoeff : ''}${anode.symbol}${anode.charge === 1 ? '⁺' : anode.charge === 2 ? '²⁺' : '³⁺'}(aq) + ${n}e⁻`;
    redEqn.textContent = `${cathodeCoeff > 1 ? cathodeCoeff : ''}${cathode.symbol}${cathode.charge === 1 ? '⁺' : cathode.charge === 2 ? '²⁺' : '³⁺'}(aq) + ${n}e⁻ → ${cathodeCoeff > 1 ? cathodeCoeff : ''}${cathode.symbol}(s)`;

    // Change layout labels
    document.getElementById("strip-anode").querySelector(".strip-metal-text").textContent = anode.symbol;
    document.getElementById("strip-cathode").querySelector(".strip-metal-text").textContent = cathode.symbol;
    document.getElementById("anode-solution-text").textContent = `${anode.symbol}${anode.charge === 1 ? '⁺' : '²⁺'} (${state.galvanic.anodeConc.toFixed(2)}M)`;
    document.getElementById("cathode-solution-text").textContent = `${cathode.symbol}${cathode.charge === 1 ? '⁺' : cathode.charge === 2 ? '²⁺' : '³⁺'} (${state.galvanic.cathodeConc.toFixed(2)}M)`;

    // Update Beakers solutions colors
    const beakerAnode = document.getElementById("beaker-anode").querySelector(".beaker-solution");
    const beakerCathode = document.getElementById("beaker-cathode").querySelector(".beaker-solution");
    
    beakerAnode.style.background = `linear-gradient(180deg, rgba(255,255,255,0.02) 0%, ${anode.solutionColor} 100%)`;
    beakerCathode.style.background = `linear-gradient(180deg, rgba(255,255,255,0.02) 0%, ${cathode.solutionColor} 100%)`;

    // Update strip style appearances
    document.getElementById("strip-anode").style.background = `linear-gradient(to right, #94a3b8, ${anode.color})`;
    document.getElementById("strip-cathode").style.background = `linear-gradient(to right, #94a3b8, ${cathode.color})`;

    // Generate ion floats in solutions
    generateIonParticles("anode-ion-particles", anode.symbol, anode.charge);
    generateIonParticles("cathode-ion-particles", cathode.symbol, cathode.charge);

    // Device Loads logic
    voltDev.classList.add("hidden");
    bulbDev.classList.add("hidden");
    motorDev.classList.add("hidden");

    if (state.galvanic.device === "voltmeter") {
        voltDev.classList.remove("hidden");
    } else if (state.galvanic.device === "bulb") {
        bulbDev.classList.remove("hidden");
    } else if (state.galvanic.device === "motor") {
        motorDev.classList.remove("hidden");
    }

    // Toggle running animations state based on spontaneous feasibility
    const cellVisualizer = document.querySelector(".cell-visualizer");
    const saltBridgeFlow = document.getElementById("salt-bridge-flow");
    
    // Clear animations styles
    cellVisualizer.classList.remove("circuit-running");
    saltBridgeFlow.classList.remove("active");
    document.getElementById("anode-corrosion").classList.remove("active");
    document.getElementById("cathode-plating").classList.remove("active");
    document.getElementById("bulb-glow-element").parentElement.classList.remove("bulb-lit");
    document.getElementById("motor-propeller").classList.remove("spinning");

    if (nernstPotential > 0.005) {
        // Spontaneous Cell (Spontaneous redox battery)
        statusTag.textContent = "Status: Generating Power";
        statusTag.className = "cell-status-badge text-glow-green";

        // Enable animations
        cellVisualizer.classList.add("circuit-running");
        saltBridgeFlow.classList.add("active");
        document.getElementById("anode-corrosion").classList.add("active");
        
        const cathodePlatingOverlay = document.getElementById("cathode-plating");
        cathodePlatingOverlay.classList.add("active");
        cathodePlatingOverlay.style.background = cathode.color === "#ffffff" ? "rgba(255,255,255,0.4)" : cathode.color;

        // Voltmeter needle rotation: Standard voltmeter needle swings up to +60 degrees for max voltage 3.0V
        const deg = Math.min(60, (nernstPotential / 3.0) * 60);
        voltmeterNeedle.style.transform = `rotate(${deg}deg)`;
        voltmeterScreen.textContent = `+${nernstPotential.toFixed(2)} V`;
        voltmeterScreen.className = "voltmeter-screen text-glow-blue";

        // Device load visuals
        if (state.galvanic.device === "bulb") {
            const glowEl = document.getElementById("bulb-glow-element");
            glowEl.parentElement.classList.add("bulb-lit");
            // Set bulb glow brightness according to voltage intensity
            const intensity = Math.min(1.0, nernstPotential / 1.5);
            glowEl.style.opacity = intensity;
        } else if (state.galvanic.device === "motor") {
            const prop = document.getElementById("motor-propeller");
            prop.classList.add("spinning");
            // Speed of spinner regulated by voltage quotient
            const speed = Math.max(0.08, 0.4 - (nernstPotential / 2.0) * 0.3);
            prop.style.animationDuration = `${speed}s`;
        }

    } else {
        // Non-Spontaneous Setup!
        statusTag.textContent = "Status: Idle / Reverse Bias Needed";
        statusTag.className = "cell-status-badge text-glow-red";

        // Needle goes negative direction or stays flat
        const deg = Math.max(-60, (nernstPotential / 3.0) * 60);
        voltmeterNeedle.style.transform = `rotate(${deg}deg)`;
        voltmeterScreen.textContent = `${nernstPotential.toFixed(2)} V`;
        voltmeterScreen.className = "voltmeter-screen text-glow-red";
    }
}

function generateIonParticles(containerId, symbol, charge) {
    const parent = document.getElementById(containerId);
    parent.innerHTML = "";
    const chargeSymbol = charge === 1 ? "+" : charge === 2 ? "2+" : "3+";

    // Create 4 floating particle labels inside the beaker solution layer
    for (let i = 0; i < 4; i++) {
        const particle = document.createElement("div");
        particle.className = "animated-ion";
        particle.textContent = `${symbol}${chargeSymbol}`;
        
        // Random positioning in boundary limit
        particle.style.top = `${15 + Math.random() * 60}%`;
        particle.style.left = `${10 + Math.random() * 70}%`;
        
        // Stagger animation timing
        particle.style.animationDelay = `${i * 0.8}s`;
        parent.appendChild(particle);
    }
}

function getLCM(a, b) {
    return (a * b) / getGCD(a, b);
}

function getGCD(a, b) {
    while (b) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// ==========================================
// 6. MODULE: FARADAY PLATING SIMULATOR
// ==========================================

function initPlating() {
    const jobs = document.querySelectorAll(".job-card");
    const currentInput = document.getElementById("plating-current");
    const timeInput = document.getElementById("plating-time");
    const startBtn = document.getElementById("btn-start-plating");

    jobs.forEach(job => {
        job.addEventListener("click", () => {
            if (state.plating.isRunning) return; // Lock options during electrolysis run
            
            jobs.forEach(j => j.classList.remove("active"));
            job.classList.add("active");
            state.plating.activeJob = job.getAttribute("data-metal");
            updatePlatingJobDetails();
        });
    });

    currentInput.addEventListener("input", (e) => {
        state.plating.current = parseFloat(e.target.value);
        document.getElementById("plating-current-val").textContent = `${state.plating.current.toFixed(1)} A`;
        document.getElementById("power-i").textContent = `${state.plating.current.toFixed(1)} A`;
    });

    timeInput.addEventListener("input", (e) => {
        state.plating.time = parseInt(e.target.value);
        document.getElementById("plating-time-val").textContent = `${state.plating.time} s`;
        document.getElementById("plating-timer-txt").textContent = `0.0s / ${state.plating.time}s`;
    });

    startBtn.addEventListener("click", () => {
        if (state.plating.isRunning) {
            stopPlatingSimulation();
        } else {
            startPlatingSimulation();
        }
    });

    // Set initial configuration
    updatePlatingJobDetails();
}

function updatePlatingJobDetails() {
    const metal = METALS[state.plating.activeJob];
    const keyGraphic = document.getElementById("key-graphic");
    const keyOverlay = document.getElementById("key-overlay");
    const bathLabel = document.getElementById("bath-solution-label");
    const anodeLabel = document.getElementById("anode-metal-label-bath");
    const liquid = document.getElementById("bath-liquid-element");

    // Match bath solution text and pure metal source anode
    bathLabel.textContent = `${metal.name} Solution (${metal.symbol}${metal.charge === 1 ? '+' : metal.charge === 2 ? '²+' : '³+'})`;
    anodeLabel.textContent = `Pure ${metal.name}`;
    
    // Liquid chemical solution bath hue
    liquid.style.background = metal.solutionColor;

    // Reset anode visual strip background
    document.getElementById("plating-metal-anode").style.background = `linear-gradient(to bottom, #7e7e82 0%, ${metal.color} 80%, #000 100%)`;

    // Match overlay key SVG paths to color correctly
    keyOverlay.innerHTML = keyGraphic.innerHTML;
    keyOverlay.style.color = metal.color;
    keyOverlay.style.opacity = 0;

    // Reset HUD details
    const targetMassText = document.querySelector(`.job-card.active .job-details strong`).textContent;
    document.getElementById("current-deposited-mass").textContent = `0.000 g / ${targetMassText}`;
    document.getElementById("plating-progress-bar").style.width = "0%";
    document.getElementById("plating-timer-txt").textContent = `0.0s / ${state.plating.time}s`;
    document.getElementById("plating-accuracy-txt").textContent = "-%";
    document.getElementById("plating-verdict-txt").textContent = "Awaiting Power";
    document.getElementById("plating-verdict-txt").className = "val text-glow-blue";
}

function startPlatingSimulation() {
    state.plating.isRunning = true;
    state.plating.elapsedTime = 0;
    state.plating.depositedMass = 0;
    
    const startBtn = document.getElementById("btn-start-plating");
    startBtn.textContent = "Abort Electrolysis";
    startBtn.style.background = "linear-gradient(135deg, var(--accent-red) 0%, #b91c1c 100%)";
    startBtn.style.color = "#fff";

    document.getElementById("plating-status-indicator").textContent = "POWER: ON";
    document.getElementById("plating-status-indicator").className = "badge label-blue";
    document.getElementById("plating-verdict-txt").textContent = "Plating in progress...";
    document.getElementById("plating-verdict-txt").className = "val text-glow-blue";

    // Disable input sliders during run
    document.getElementById("plating-current").disabled = true;
    document.getElementById("plating-time").disabled = true;

    // Run bubble effects
    createBubbles();

    // 10x accelerated simulation updates every 100ms (1s simulated per 100ms real)
    const timeStepSim = 1.0; 
    const updateRateReal = 100; // ms

    state.plating.intervalId = setInterval(() => {
        state.plating.elapsedTime += timeStepSim;

        if (state.plating.elapsedTime >= state.plating.time) {
            state.plating.elapsedTime = state.plating.time;
            calculatePlatingResults();
            stopPlatingSimulation();
        } else {
            // Live updates of deposition calculation
            const metal = METALS[state.plating.activeJob];
            
            // Faraday's Law: m = (I * t * M) / (z * F)
            const currentMass = (state.plating.current * state.plating.elapsedTime * metal.mass) / (metal.charge * FARADAY_CONSTANT);
            state.plating.depositedMass = currentMass;

            // Update DOM
            const targetMass = getTargetMassForActiveJob();
            document.getElementById("current-deposited-mass").textContent = `${state.plating.depositedMass.toFixed(3)} g / ${targetMass.toFixed(2)} g`;
            
            const progress = (state.plating.depositedMass / targetMass) * 100;
            document.getElementById("plating-progress-bar").style.width = `${Math.min(100, progress)}%`;
            document.getElementById("plating-timer-txt").textContent = `${state.plating.elapsedTime.toFixed(0)}s / ${state.plating.time}s`;

            // Adjust opacity of key gold/copper overlay as it thickness deposits
            const overlay = document.getElementById("key-overlay");
            overlay.style.opacity = Math.min(1.0, currentMass / targetMass);
        }
    }, updateRateReal);
}

function stopPlatingSimulation() {
    state.plating.isRunning = false;
    clearInterval(state.plating.intervalId);

    // Reset button
    const startBtn = document.getElementById("btn-start-plating");
    startBtn.textContent = "Power On & Plate";
    startBtn.style.background = "";
    startBtn.style.color = "";

    document.getElementById("plating-status-indicator").textContent = "POWER: OFF";
    document.getElementById("plating-status-indicator").className = "badge label-orange";

    // Enable sliders
    document.getElementById("plating-current").disabled = false;
    document.getElementById("plating-time").disabled = false;

    // Remove bubbles
    document.getElementById("bubbles-container").innerHTML = "";
}

function calculatePlatingResults() {
    const metal = METALS[state.plating.activeJob];
    const finalMass = (state.plating.current * state.plating.time * metal.mass) / (metal.charge * FARADAY_CONSTANT);
    state.plating.depositedMass = finalMass;

    const targetMass = getTargetMassForActiveJob();
    
    // Evaluate precision accuracy percentage
    let accuracy = 100 - (Math.abs(finalMass - targetMass) / targetMass) * 100;
    accuracy = Math.max(0, accuracy);

    // Update UI elements
    document.getElementById("current-deposited-mass").textContent = `${finalMass.toFixed(3)} g / ${targetMass.toFixed(2)} g`;
    document.getElementById("plating-progress-bar").style.width = `${Math.min(100, (finalMass / targetMass) * 100)}%`;
    document.getElementById("plating-timer-txt").textContent = `${state.plating.time}s / ${state.plating.time}s`;
    document.getElementById("plating-accuracy-txt").textContent = `${accuracy.toFixed(1)}%`;

    const verdictVal = document.getElementById("plating-verdict-txt");
    const overlay = document.getElementById("key-overlay");
    overlay.style.opacity = Math.min(1.0, finalMass / targetMass);

    if (accuracy >= 97.0) {
        verdictVal.textContent = "EXCELLENT! Master Plating";
        verdictVal.className = "val text-glow-green";
        overlay.style.filter = "drop-shadow(0 0 10px rgba(255, 255, 255, 0.4))";
        
        // Reward XP!
        let xpReward = 150;
        if (state.plating.activeJob === "Au") xpReward = 250;
        if (state.plating.activeJob === "Ag") xpReward = 200;
        addXP(xpReward);
        
        triggerSparkleAnimation();
    } else if (accuracy >= 92.0) {
        verdictVal.textContent = "PASSED! Within tolerances";
        verdictVal.className = "val text-glow-yellow";
        addXP(80);
    } else {
        if (finalMass > targetMass) {
            verdictVal.textContent = "FAILED: Plating Over-deposited";
            verdictVal.className = "val text-glow-red";
        } else {
            verdictVal.textContent = "FAILED: Plating Too Thin";
            verdictVal.className = "val text-glow-red";
        }
    }
}

function getTargetMassForActiveJob() {
    if (state.plating.activeJob === "Au") return 0.50;
    if (state.plating.activeJob === "Cu") return 0.85;
    if (state.plating.activeJob === "Ag") return 1.20;
    return 1.00;
}

function createBubbles() {
    const bubbleBox = document.getElementById("bubbles-container");
    bubbleBox.innerHTML = "";

    // Generate looping bubbles
    for (let i = 0; i < 24; i++) {
        const bubble = document.createElement("div");
        bubble.className = "bubble";
        
        // Random distribution horizontally
        bubble.style.left = `${5 + Math.random() * 90}%`;
        // Delay animation to offset bubble launches
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        bubble.style.animationDuration = `${1.2 + Math.random() * 1.5}s`;
        bubbleBox.appendChild(bubble);
    }
}

function triggerSparkleAnimation() {
    // Generate transient flashes inside the electrolysis bath
    const bath = document.querySelector(".electrolysis-bath");
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement("div");
        sparkle.textContent = "✨";
        sparkle.style.position = "absolute";
        sparkle.style.fontSize = `${12 + Math.random() * 14}px`;
        sparkle.style.top = `${20 + Math.random() * 60}%`;
        sparkle.style.left = `${20 + Math.random() * 60}%`;
        sparkle.style.opacity = 0;
        sparkle.style.transition = "all 0.5s ease-out";
        sparkle.style.zIndex = "100";
        bath.appendChild(sparkle);

        // Animate fading glow pop
        setTimeout(() => {
            sparkle.style.transform = `scale(1.4) translateY(-10px)`;
            sparkle.style.opacity = 1;
        }, i * 80);

        setTimeout(() => {
            sparkle.remove();
        }, i * 80 + 600);
    }
}

// ==========================================
// 7. MODULE: QUIZ HUB
// ==========================================

function initArena() {
    const categoryCards = document.querySelectorAll(".category-card");
    const retryBtn = document.getElementById("btn-retry-arena");
    const reviewBtn = document.getElementById("btn-review-answers");
    const closeReviewBtn = document.getElementById("btn-close-review");
    const claimCertBtn = document.getElementById("btn-claim-cert");
    const closeCertBtn = document.getElementById("btn-close-cert-modal");
    const certModal = document.getElementById("certificate-modal");

    // Click Category Card to Start Quiz
    categoryCards.forEach(card => {
        card.addEventListener("click", () => {
            const category = card.getAttribute("data-category");
            startArenaChallenge(category);
        });
    });

    retryBtn.addEventListener("click", () => {
        // Toggle view back to category list selection
        document.getElementById("arena-summary-view").classList.add("hidden");
        document.getElementById("arena-setup-view").classList.remove("hidden");
    });

    reviewBtn.addEventListener("click", () => {
        document.getElementById("arena-summary-view").classList.add("hidden");
        document.getElementById("arena-review-view").classList.remove("hidden");
        renderQuizReview();
    });

    closeReviewBtn.addEventListener("click", () => {
        document.getElementById("arena-review-view").classList.add("hidden");
        document.getElementById("arena-summary-view").classList.remove("hidden");
    });

    claimCertBtn.addEventListener("click", () => {
        openCertificateModal();
    });

    closeCertBtn.addEventListener("click", () => {
        certModal.classList.remove("active");
    });

    certModal.addEventListener("click", (e) => {
        if (e.target === certModal) {
            certModal.classList.remove("active");
        }
    });

    updateQuizOverallStats();
}

function startArenaChallenge(category) {
    state.arena.active = true;
    state.arena.category = category;
    state.arena.questionIndex = 0;
    state.arena.score = 0;
    state.arena.streak = 0;
    state.arena.history = []; // Reset choice logs

    // Grab questions pool and shuffle them
    const pool = QUIZ_DATABASE[category];
    state.arena.questionsList = shuffleArray([...pool]).slice(0, 5);

    // Toggle Panels Display
    document.getElementById("arena-setup-view").classList.add("hidden");
    document.getElementById("arena-summary-view").classList.add("hidden");
    document.getElementById("arena-review-view").classList.add("hidden");
    document.getElementById("arena-active-view").classList.remove("hidden");

    displayArenaQuestion();
}

function displayArenaQuestion() {
    if (state.arena.questionIndex >= state.arena.questionsList.length) {
        endArenaChallenge();
        return;
    }

    const question = state.arena.questionsList[state.arena.questionIndex];
    
    // Set Header titles
    const categoryLabels = {
        redox: "Redox Fundamentals",
        galvanic: "Galvanic Cells",
        faraday: "Faraday's Laws"
    };
    
    document.getElementById("question-index-txt").textContent = `${categoryLabels[state.arena.category]} | Question ${state.arena.questionIndex + 1} / 5`;
    document.getElementById("question-text").textContent = question.text;

    // Reset hints
    const eqHint = document.getElementById("question-equation-hint");
    if (question.equation) {
        eqHint.textContent = question.equation;
        eqHint.classList.remove("hidden");
    } else {
        eqHint.classList.add("hidden");
    }

    // Load Answers grid
    const ansGrid = document.getElementById("answers-grid");
    ansGrid.innerHTML = "";

    question.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "answer-option btn-answer";
        btn.textContent = opt;
        btn.addEventListener("click", () => checkSelectedAnswer(idx, btn));
        ansGrid.appendChild(btn);
    });

    document.getElementById("arena-feedback").textContent = "Select the correct option to proceed.";
    document.getElementById("arena-feedback").className = "arena-feedback";

    // Set 15s timer countdown
    state.arena.timeLeft = 15;
    document.getElementById("question-timer").textContent = `${state.arena.timeLeft}s`;
    document.getElementById("question-timer").style.color = "";
    
    clearInterval(state.arena.timerInterval);
    state.arena.timerInterval = setInterval(() => {
        state.arena.timeLeft--;
        document.getElementById("question-timer").textContent = `${state.arena.timeLeft}s`;
        
        if (state.arena.timeLeft <= 5) {
            document.getElementById("question-timer").style.color = "var(--accent-red)";
        }

        if (state.arena.timeLeft <= 0) {
            clearInterval(state.arena.timerInterval);
            handleQuestionTimeout();
        }
    }, 1000);
}

function checkSelectedAnswer(selectedIdx, btnElement) {
    clearInterval(state.arena.timerInterval);
    const question = state.arena.questionsList[state.arena.questionIndex];
    const answersButtons = document.querySelectorAll("#answers-grid .btn-answer");

    // Block extra clicks
    answersButtons.forEach(btn => btn.disabled = true);

    const isCorrect = (selectedIdx === question.correct);

    // Save choice logging history for Review Screen later
    state.arena.history.push({
        question: question.text,
        options: question.options,
        correctIdx: question.correct,
        selectedIdx: selectedIdx,
        isCorrect: isCorrect,
        explanation: question.explanation
    });

    if (isCorrect) {
        btnElement.classList.add("correct");
        state.arena.score++;
        state.arena.streak++;
        
        const feed = document.getElementById("arena-feedback");
        feed.innerHTML = `🌟 CORRECT! ${question.explanation}`;
        feed.className = "arena-feedback text-glow-green";

        document.getElementById("arena-streak").textContent = `${state.arena.streak} 🔥`;
        addXP(50);
    } else {
        btnElement.classList.add("incorrect");
        answersButtons[question.correct].classList.add("correct");
        state.arena.streak = 0;

        const feed = document.getElementById("arena-feedback");
        feed.innerHTML = `❌ INCORRECT. ${question.explanation}`;
        feed.className = "arena-feedback text-glow-red";

        document.getElementById("arena-streak").textContent = `${state.arena.streak} 🔥`;
    }

    setTimeout(() => {
        state.arena.questionIndex++;
        displayArenaQuestion();
    }, 3800);
}

function handleQuestionTimeout() {
    const question = state.arena.questionsList[state.arena.questionIndex];
    const answersButtons = document.querySelectorAll("#answers-grid .btn-answer");

    answersButtons.forEach(btn => btn.disabled = true);
    answersButtons[question.correct].classList.add("correct");
    state.arena.streak = 0;

    // Log choice history as timeout (-1 choice)
    state.arena.history.push({
        question: question.text,
        options: question.options,
        correctIdx: question.correct,
        selectedIdx: -1,
        isCorrect: false,
        explanation: question.explanation
    });

    const feed = document.getElementById("arena-feedback");
    feed.innerHTML = `⏰ TIME OUT! ${question.explanation}`;
    feed.className = "arena-feedback text-glow-red";

    document.getElementById("arena-streak").textContent = `${state.arena.streak} 🔥`;

    setTimeout(() => {
        state.arena.questionIndex++;
        displayArenaQuestion();
    }, 3800);
}

function endArenaChallenge() {
    state.arena.active = false;
    clearInterval(state.arena.timerInterval);

    document.getElementById("arena-active-view").classList.add("hidden");
    const summaryView = document.getElementById("arena-summary-view");
    summaryView.classList.remove("hidden");

    // Check high score stats for this category
    if (state.arena.score > state.arena.stats[state.arena.category]) {
        state.arena.stats[state.arena.category] = state.arena.score;
    }

    const accuracy = (state.arena.score / 5) * 100;
    
    // Update labels in summary
    const headline = document.getElementById("summary-headline");
    const body = document.getElementById("summary-body");
    const xpRewardVal = document.getElementById("summary-xp-earned");
    const accuracyVal = document.getElementById("summary-accuracy");
    const claimBtn = document.getElementById("btn-claim-cert");
    const trophyEl = document.getElementById("summary-trophy");

    accuracyVal.textContent = `${accuracy.toFixed(0)}%`;
    
    // Generate reward and claim details
    if (accuracy === 100) {
        headline.textContent = "Flawless Performance!";
        body.textContent = "Perfect Score! You demonstrated exceptional mastery of this electrochemical category. The Certificate of Mastery is unlocked!";
        trophyEl.textContent = "🏆";
        claimBtn.classList.remove("hidden");
        
        const rewardXP = 150;
        xpRewardVal.textContent = `+${rewardXP} XP`;
        addXP(rewardXP);
    } else if (accuracy >= 60) {
        headline.textContent = "Passing Grade Achieved!";
        body.textContent = `You scored ${state.arena.score}/5. You passed, but get a perfect 100% score to earn the certificate!`;
        trophyEl.textContent = "🎖️";
        claimBtn.classList.add("hidden");
        
        const rewardXP = 50;
        xpRewardVal.textContent = `+${rewardXP} XP`;
        addXP(rewardXP);
    } else {
        headline.textContent = "Practice Makes Perfect!";
        body.textContent = `You scored ${state.arena.score}/5. Go back, review the laboratory simulations, and try again!`;
        trophyEl.textContent = "🔬";
        claimBtn.classList.add("hidden");
        xpRewardVal.textContent = "+0 XP";
    }

    // Refresh general stats profile card
    updateQuizOverallStats();
}

function updateQuizOverallStats() {
    // Total questions correct / total taken across categories
    const highScoresSum = state.arena.stats.redox + state.arena.stats.galvanic + state.arena.stats.faraday;
    const maxPossible = 15;
    const accuracyPercentage = (highScoresSum / maxPossible) * 100;

    document.getElementById("arena-charge-percentage").textContent = `${accuracyPercentage.toFixed(0)}% Accuracy`;
    document.getElementById("arena-charge-bar").style.width = `${accuracyPercentage}%`;
    document.getElementById("arena-correct-count").textContent = `${highScoresSum} / ${maxPossible} Correct`;
}

function renderQuizReview() {
    const list = document.getElementById("review-questions-list");
    list.innerHTML = "";

    state.arena.history.forEach((hist, index) => {
        const item = document.createElement("div");
        item.className = "review-item";

        // Question Title
        const qTitle = document.createElement("h5");
        qTitle.className = "review-question";
        qTitle.textContent = `${index + 1}. ${hist.question}`;
        item.appendChild(qTitle);

        // Choices Listing
        hist.options.forEach((opt, idx) => {
            const line = document.createElement("div");
            line.className = "review-answer-line";
            line.textContent = opt;

            if (idx === hist.correctIdx) {
                // Correct answer marker
                line.classList.add("correct-ref");
                line.innerHTML += " <span>✓ Correct</span>";
            } else if (idx === hist.selectedIdx) {
                // Incorrect choice made by user
                line.classList.add("user-incorrect");
                line.innerHTML += " <span>✗ Your Choice</span>";
            }
            item.appendChild(line);
        });

        // Add explanation
        const explanation = document.createElement("p");
        explanation.className = "review-explanation";
        explanation.innerHTML = `<strong>Explanation:</strong> ${hist.explanation}`;
        item.appendChild(explanation);

        list.appendChild(item);
    });
}

function openCertificateModal() {
    const modal = document.getElementById("certificate-modal");
    
    // Fill certificate details
    const categoryNames = {
        redox: "Redox & Oxidation States",
        galvanic: "Galvanic & Voltaic Cells",
        faraday: "Electrolysis & Faraday's Laws"
    };

    document.getElementById("cert-topic-name").textContent = categoryNames[state.arena.category];
    document.getElementById("cert-player-name").textContent = state.player.rank;

    // Show date
    const dateText = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    document.querySelector(".cert-date p").textContent = dateText;

    modal.classList.add("active");
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
