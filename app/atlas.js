const atlas=[
  {
    "id": 1,
    "name": "Osteoarthritis",
    "shape": "The smooth cartilage cap is uneven and thin, with a bony projection at the edge.",
    "site": "Cartilage and bone",
    "job": "Involves cartilage breakdown and remodeling of the bone beneath the articular surface.",
    "chapter": 0,
    "group": "Common Joint Disorders",
    "photo": "Anterior view of a knee model"
  },
  {
    "id": 2,
    "name": "Rheumatoid arthritis",
    "shape": "A thick, red, folded membrane crowds the margins of the joint space.",
    "site": "Synovial membrane",
    "job": "Begins with autoimmune inflammation of the synovial lining and can damage bone and cartilage.",
    "chapter": 1,
    "group": "Common Joint Disorders",
    "photo": "Joint capsule and cartilage in a sectioned model"
  },
  {
    "id": 3,
    "name": "Gout",
    "shape": "Long needle-shaped crystals lie next to a round immune cell in joint fluid.",
    "site": "Joint fluid and nearby tissues",
    "job": "Triggers an inflammatory response to monosodium urate crystals in or around a joint.",
    "chapter": 2,
    "group": "Common Joint Disorders",
    "photo": "Foot model showing the first toe and metatarsal"
  },
  {
    "id": 4,
    "name": "Sprain",
    "shape": "Some fibers in a band connecting two bones have frayed and pulled apart.",
    "site": "Ligament",
    "job": "Injures the ligament that normally limits excessive movement between bones.",
    "chapter": 3,
    "group": "Common Joint Disorders",
    "photo": "Section of the foot and ankle"
  },
  {
    "id": 5,
    "name": "Meniscal tear",
    "shape": "A short split cuts through the inner rim of the crescent on the right of the tibial plateau.",
    "site": "Knee fibrocartilage",
    "job": "Disrupts a knee pad of fibrocartilage that distributes load.",
    "chapter": 4,
    "group": "Common Joint Disorders",
    "photo": "Knee model showing the articulation in profile"
  },
  {
    "id": 6,
    "name": "Dislocation",
    "shape": "The rounded upper end of the arm bone has moved clear of its shallow socket.",
    "site": "Articular surfaces",
    "job": "Separates the articular surfaces completely, leaving no normal contact.",
    "chapter": 5,
    "group": "Common Joint Disorders",
    "photo": "Shoulder model showing the upper arm and scapula"
  },
  {
    "id": 7,
    "name": "Bursitis",
    "shape": "A fluid-filled sac beneath the skin bulges above the bony point of the elbow.",
    "site": "Bursa",
    "job": "Inflames a small sac that reduces friction as tissues move past one another.",
    "chapter": 6,
    "group": "Common Joint Disorders",
    "photo": "Flexed elbow model"
  },
  {
    "id": 8,
    "name": "Tendinitis",
    "shape": "A band of parallel fibers above the heel bone shows localized redness near its attachment.",
    "site": "Tendon",
    "job": "Inflames the structure that carries muscle force to bone.",
    "chapter": 7,
    "group": "Common Joint Disorders",
    "photo": "Medial section through the ankle and foot"
  }
];
const problems=[["After an ankle twist", "What if the ligament fibers stretch but stay connected?", 3], ["A smaller contact area", "What if a torn meniscus spreads the same load over a smaller area?", 4], ["Contact remains", "What if the humeral head slips partway out of the socket but still touches it?", 5], ["A tendon still pulls", "What if a finger tendon still transmits force, but its surrounding sleeve becomes inflamed?", 7]];
const questions=[
  [
    "Which change best fits osteoarthritis?",
    [
      "Thinning cartilage and remodeling of bone beneath it",
      "Complete separation of joint surfaces",
      "Inflammation limited to a tendon sheath"
    ],
    0,
    "Cartilage damage and subchondral bone changes can occur together in osteoarthritis."
  ],
  [
    "Which tissue is a primary target in rheumatoid arthritis?",
    [
      "Intervertebral disc",
      "Synovial membrane",
      "Achilles tendon"
    ],
    1,
    "Autoimmune inflammation thickens the synovial lining and may damage adjacent tissues."
  ],
  [
    "Which pairing is correct?",
    [
      "Pseudogout and monosodium urate",
      "Gout and monosodium urate",
      "Gout and calcium pyrophosphate"
    ],
    1,
    "Urate crystals drive gout. Calcium pyrophosphate crystals cause pseudogout."
  ],
  [
    "An ankle twists and a band between two bones partially tears. What is the injury?",
    [
      "Sprain",
      "Bursitis",
      "Tendinitis"
    ],
    0,
    "A sprain stretches or tears a ligament. The tear can be partial or complete."
  ],
  [
    "How does a dislocation differ from a subluxation?",
    [
      "The joint must be permanently fused",
      "The joint surfaces lose all normal contact",
      "Some contact always remains"
    ],
    1,
    "Subluxation means partial displacement. Dislocation means complete loss of normal articular contact."
  ],
  [
    "Which structure is inflamed in bursitis?",
    [
      "A fluid-filled sac that reduces friction",
      "A crescent of fibrocartilage",
      "A muscle attachment that transmits force"
    ],
    0,
    "A bursa separates surfaces that might otherwise rub against each other."
  ],
  [
    "Which term identifies inflammation of the tendon itself?",
    [
      "Adhesive capsulitis",
      "Tenosynovitis",
      "Tendinitis"
    ],
    2,
    "Tenosynovitis affects the sheath. Adhesive capsulitis affects the shoulder capsule."
  ],
  [
    "A tear splits a crescent-shaped pad on the tibial plateau. Which tissue is damaged?",
    [
      "Synovial membrane",
      "Compact bone",
      "Fibrocartilage"
    ],
    2,
    "A meniscus is fibrocartilage that helps distribute load across the knee."
  ],
  [
    "Why does a suddenly hot, painful, swollen joint need urgent assessment?",
    [
      "An infection can quickly damage the joint",
      "It always proves gout",
      "All such joints are dislocated"
    ],
    0,
    "Septic arthritis can progress rapidly. Symptoms alone cannot establish the cause."
  ],
  [
    "A person has more motion than usual but maintains alignment. Which term fits best?",
    [
      "Instability",
      "Hypermobility",
      "Ankylosis"
    ],
    1,
    "Hypermobility concerns range. Instability concerns control of alignment. Fusion in ankylosis restricts motion."
  ]
];