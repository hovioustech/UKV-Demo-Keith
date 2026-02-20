import { RichCurriculum } from './types';

export const OFFLINE_CURRICULUM: Record<string, RichCurriculum> = {
  // Track 1: Foundations of Regenerative Land Systems
  // Domain d1: Soil Microbiology & Carbon Cycles, Chapter 1: Scope & Definitions
  'd1_1': {
    curriculum: [
      {
        title: "The Living Soil Matrix",
        content: "Soil is not merely dirt; it is a complex biological engine. Regenerative land systems begin with the understanding of the Soil Food Web—a community of organisms living all or part of their lives in the soil.",
        subsections: [
          { title: "Microbial Diversity", content: "Bacteria, fungi, protozoa, and nematodes form the base of the ecosystem, driving nutrient cycling and soil structure." },
          { title: "Carbon Sequestration", content: "Photosynthesis pulls CO2 from the atmosphere, pumping liquid carbon (exudates) into the soil to feed microbes, eventually forming stable humus." }
        ]
      },
      {
        title: "Scope of Practice",
        content: "This module defines the boundaries of soil health management: from microscopic analysis to landscape-scale carbon accounting."
      }
    ],
    dataPoints: [
      { label: "Carbon Sequestration Potential", value: "3-10 tons/acre/year", trend: 'up' },
      { label: "Microbial Biomass Index", value: "85/100", trend: 'stable' },
      { label: "Water Retention Increase", value: "25,000 gal/acre per 1% SOM", trend: 'up' }
    ],
    potentialIndicator: {
      score: 94,
      label: "Critical Infrastructure",
      description: "Soil health is the foundational asset for all terrestrial life and climate stability. High ROI through reduced input costs and carbon credit yields."
    },
    fullStackLesson: {
      title: "Building a Soil Health Monitoring API",
      steps: [
        { title: "Sensor Integration", description: "Deploying LoRaWAN-enabled moisture and NPK sensors across the field.", code: "const sensor = new SoilSensor({ type: 'NPK', interval: '1h' });" },
        { title: "Data Ingestion", description: "Creating a Node.js backend to ingest telemetry and store it in a time-series database.", code: "app.post('/telemetry', (req, res) => { db.insert(req.body); });" },
        { title: "Visualization", description: "Using D3.js to map microbial activity hotspots based on sensor data." }
      ]
    },
    learningOutcomes: [
      "Analyze the role of microbial diversity in soil health",
      "Evaluate carbon sequestration potential in various soil types",
      "Design a soil health monitoring strategy"
    ],
    academicReferences: [
      { title: "The Soil Food Web", author: "Dr. Elaine Ingham", year: 2021 },
      { title: "Carbon Sequestration in Soils", author: "Lal, R.", year: 2018 }
    ]
  },
  // Track 2: Climate-Smart Agroforestry Deployment
  // Domain d4: Alley Cropping Systems, Chapter 1
  'd4_1': {
    curriculum: [
      {
        title: "Agroforestry Architectures",
        content: "Alley cropping involves planting rows of trees at wide spacing with a companion crop grown in the alleys between the rows.",
        subsections: [
          { title: "Vertical Stacking", content: "Maximizing photosynthetic surface area by utilizing multiple canopy layers." },
          { title: "Microclimate Modification", content: "Trees act as windbreaks and provide shade, reducing evapotranspiration in the alley crops." }
        ]
      }
    ],
    dataPoints: [
      { label: "Land Equivalent Ratio (LER)", value: "1.4 - 1.6", trend: 'up' },
      { label: "Biodiversity Gain", value: "+40% vs Monoculture", trend: 'up' }
    ],
    potentialIndicator: {
      score: 88,
      label: "High Yield Resilience",
      description: "Agroforestry systems provide diversified income streams and extreme weather resilience."
    },
    fullStackLesson: {
      title: "Canopy Mapping with Computer Vision",
      steps: [
        { title: "Drone Imagery", description: "Capturing high-res multispectral imagery of the orchard." },
        { title: "AI Classification", description: "Using TensorFlow to identify tree health and canopy density.", code: "model.predict(imageChunk).then(healthScore => { ... });" }
      ]
    },
    learningOutcomes: [
      "Evaluate the efficiency of vertical stacking in agroforestry",
      "Design a climate-resilient alley cropping system"
    ],
    academicReferences: [
      { title: "Agroforestry Systems", author: "Nair, P.K.R.", year: 2019 }
    ]
  },
  // Track 3: Workforce Training & Field Operations
  // Domain d6: Heavy Machinery & Precision Ag, Chapter 1
  'd6_1': {
    curriculum: [
      {
        title: "Precision Operations",
        content: "Modern field operations rely on GPS-guided machinery and autonomous systems to minimize soil compaction and maximize input efficiency.",
        subsections: [
          { title: "RTK Positioning", content: "Real-Time Kinematic positioning provides centimeter-level accuracy for planting and harvesting." },
          { title: "Autonomous Fleets", content: "Small, lightweight autonomous robots replacing heavy tractors to preserve soil structure." }
        ]
      }
    ],
    dataPoints: [
      { label: "Fuel Efficiency Gain", value: "30%", trend: 'up' },
      { label: "Compaction Reduction", value: "60%", trend: 'up' }
    ],
    potentialIndicator: {
      score: 91,
      label: "Operational Excellence",
      description: "The transition to precision ag is the primary driver of operational profitability in large-scale regenerative systems."
    },
    fullStackLesson: {
      title: "Fleet Management Dashboard",
      steps: [
        { title: "WebSocket Stream", description: "Real-time position tracking of all autonomous units.", code: "socket.on('position', (data) => { updateMap(data); });" },
        { title: "Geofencing", description: "Defining exclusion zones to protect sensitive ecological areas." }
      ]
    },
    learningOutcomes: [
      "Optimize autonomous fleet operations for soil preservation",
      "Implement RTK positioning for centimeter-level accuracy"
    ],
    academicReferences: [
      { title: "Precision Agriculture", author: "Stafford, J.V.", year: 2020 }
    ]
  },
  // Track 4: Housing, ADU, and Climate Infrastructure
  // Domain d8: Modular Construction & Prefab, Chapter 1
  'd8_1': {
    curriculum: [
      {
        title: "Regenerative Built Environments",
        content: "Housing is an extension of the ecosystem. Modular construction allows for high-precision, low-waste assembly of carbon-sequestering homes.",
        subsections: [
          { title: "Embodied Carbon", content: "Using materials like mass timber and hempcrete to turn buildings into carbon sinks." },
          { title: "Circular Design", content: "Designing for deconstruction and material reuse at the end of the building's lifecycle." }
        ]
      }
    ],
    dataPoints: [
      { label: "Construction Waste Reduction", value: "90%", trend: 'up' },
      { label: "Build Time Acceleration", value: "50%", trend: 'up' }
    ],
    potentialIndicator: {
      score: 85,
      label: "Scalable Shelter",
      description: "Modular climate-resilient housing addresses the global housing crisis while meeting strict environmental targets."
    },
    fullStackLesson: {
      title: "BIM to Field Integration",
      steps: [
        { title: "Digital Twin", description: "Creating a 1:1 digital replica of the modular unit." },
        { title: "Assembly Tracking", description: "QR code tracking for every component from factory to site.", code: "scanComponent(id).then(status => { updateGantt(status); });" }
      ]
    },
    learningOutcomes: [
      "Analyze the lifecycle carbon impact of modular construction",
      "Evaluate circular design principles in built environments"
    ],
    academicReferences: [
      { title: "Circular Economy in Construction", author: "Adams, K.", year: 2022 }
    ]
  },
  // Track 5: Governance, Policy, and County Deployment
  // Domain d10: Zoning Reform & Land Use, Chapter 1
  'd10_1': {
    curriculum: [
      {
        title: "Policy as Infrastructure",
        content: "The greatest barrier to regenerative transition is often legal. Zoning reform is the 'software update' required for the physical landscape.",
        subsections: [
          { title: "Agri-hood Zoning", content: "Creating legal frameworks that allow for high-density residential integrated with commercial agriculture." },
          { title: "Easement Innovation", content: "Using conservation easements to protect land while allowing for regenerative economic activity." }
        ]
      }
    ],
    dataPoints: [
      { label: "Policy Adoption Rate", value: "15% YoY Increase", trend: 'up' },
      { label: "Land Value Uplift", value: "20-40%", trend: 'up' }
    ],
    potentialIndicator: {
      score: 79,
      label: "Systemic Unlock",
      description: "Policy reform has a high difficulty but acts as a massive multiplier for all other regenerative assets."
    },
    fullStackLesson: {
      title: "Public Comment Sentiment Analysis",
      steps: [
        { title: "Scraping Portals", description: "Automating the collection of public hearing transcripts." },
        { title: "NLP Pipeline", description: "Using LLMs to categorize community concerns and support levels.", code: "const sentiment = await ai.analyze(transcript);" }
      ]
    },
    learningOutcomes: [
      "Evaluate the impact of zoning reform on land use efficiency",
      "Design policy frameworks for agri-hood integration"
    ],
    academicReferences: [
      { title: "Zoning for Sustainability", author: "Elliott, D.L.", year: 2021 }
    ]
  },
  // Track 6: Capital Formation & Institutional Finance
  // Domain d12: Carbon Credit Verification, Chapter 1
  'd12_1': {
    curriculum: [
      {
        title: "The New Gold Standard",
        content: "Natural capital is the most undervalued asset class. Verification turns ecological health into liquid financial instruments.",
        subsections: [
          { title: "MRV Systems", content: "Monitoring, Reporting, and Verification—the backbone of high-quality carbon and biodiversity credits." },
          { title: "Tokenization", content: "Fractionalizing land assets to allow for retail and institutional investment in regenerative projects." }
        ]
      }
    ],
    dataPoints: [
      { label: "VCM Market Cap", value: "$2B -> $50B (2030 est)", trend: 'up' },
      { label: "Premium for 'Removal' Credits", value: "3x vs Avoidance", trend: 'up' }
    ],
    potentialIndicator: {
      score: 96,
      label: "Economic Engine",
      description: "Financializing the transition is the only way to reach the scale required for global climate goals."
    },
    fullStackLesson: {
      title: "On-Chain Credit Issuance",
      steps: [
        { title: "Smart Contract", description: "Minting tokens only when MRV data meets the 'Additionality' threshold.", code: "if (mrv.verified) { mintCredit(projectOwner, amount); }" },
        { title: "Audit Trail", description: "Immutable ledger of all soil core samples and satellite verifications." }
      ]
    },
    learningOutcomes: [
      "Analyze MRV systems for high-quality carbon credits",
      "Evaluate tokenization strategies for natural capital"
    ],
    academicReferences: [
      { title: "Natural Capital Accounting", author: "Obst, C.", year: 2020 }
    ]
  },
  // Track 7: Health, Performance, and Human Systems
  // Domain d14: Nutrient Density & Epigenetics, Chapter 1
  'd14_1': {
    curriculum: [
      {
        title: "Soil to Soul",
        content: "Human health is a downstream effect of soil health. Nutrient density is the bridge between regenerative agriculture and preventative medicine.",
        subsections: [
          { title: "Phytochemical Richness", content: "Regenerative crops contain significantly higher levels of antioxidants and minerals." },
          { title: "Gut Microbiome", content: "The direct link between soil microbial diversity and the human internal ecosystem." }
        ]
      }
    ],
    dataPoints: [
      { label: "Antioxidant Variance", value: "20-50% Higher", trend: 'up' },
      { label: "Healthcare Cost Reduction", value: "Est. $1.2T Global", trend: 'up' }
    ],
    potentialIndicator: {
      score: 92,
      label: "Human Capital",
      description: "The health benefits of regenerative systems create a massive, often unpriced, positive externality."
    },
    fullStackLesson: {
      title: "Nutrient Tracking App",
      steps: [
        { title: "Spectroscopy Integration", description: "Connecting handheld nutrient scanners to a mobile app." },
        { title: "Personalized Nutrition", description: "Mapping food source data to individual biometric markers.", code: "match(foodProfile, userBiometrics);" }
      ]
    },
    learningOutcomes: [
      "Evaluate the link between soil health and nutrient density",
      "Analyze the impact of regenerative food on the gut microbiome"
    ],
    academicReferences: [
      { title: "The Hidden Half of Nature", author: "Montgomery, D.R.", year: 2016 }
    ]
  },
  // Track 8: Founder, Ethics, and Generational Stewardship
  // Domain d16: Ethical Leadership, Chapter 1
  'd16_1': {
    curriculum: [
      {
        title: "The 100-Year Vision",
        content: "Regenerative leadership requires a shift from quarterly returns to generational stewardship. It is the art of building systems that outlive their creators.",
        subsections: [
          { title: "Steward Ownership", content: "Legal structures where the company is 'self-owned' and profits are reinvested in the mission." },
          { title: "Ethical Algorithms", content: "Ensuring that AI and automation in land management prioritize ecological health over pure extraction." }
        ]
      }
    ],
    dataPoints: [
      { label: "Longevity of Steward-Owned Firms", value: "2x vs Traditional", trend: 'up' },
      { label: "Employee Retention", value: "95%", trend: 'stable' }
    ],
    potentialIndicator: {
      score: 89,
      label: "Cultural Foundation",
      description: "Without ethical stewardship, technical solutions eventually revert to extractive patterns."
    },
    fullStackLesson: {
      title: "Governance Voting Platform",
      steps: [
        { title: "Quadratic Voting", description: "Implementing a voting system that prevents 'tyranny of the majority' in land trusts.", code: "function calculateWeight(tokens) { return Math.sqrt(tokens); }" },
        { title: "Transparency Portal", description: "Real-time dashboard of all executive decisions and their ecological impact scores." }
      ]
    },
    learningOutcomes: [
      "Design steward-ownership structures for long-term mission",
      "Evaluate ethical implications of AI in land management"
    ],
    academicReferences: [
      { title: "Steward Ownership", author: "Sanders, A.", year: 2022 }
    ]
  }
};
