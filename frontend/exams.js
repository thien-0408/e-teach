const STUDYROOM_EXAMS = [
  {
    "id": "eng-mixed-06",
    "title": "English · Reading & writing",
    "subject": "english",
    "grade": "6",
    "mode": "practice",
    "duration": 25,
    "status": "published",
    "description": "Grade 6 sample: reading, True/False, sentence rearrangement and rewriting. Based on the supplied exercise; the True/False items are added practice.",
    "passages": [
      {
        "id": "tet-passage",
        "title": "Tet in Viet Nam",
        "text": "Tet, or Lunar New Year, is the biggest and most important festival in Viet Nam. It usually takes place in late January or early February. Before Tet, Vietnamese families are very busy. People clean and decorate their houses with colourful flowers. In the North, people love buying peach blossoms, while people in the South prefer yellow apricot blossoms. Mothers often go to the market to buy food, sweets, and new clothes for their children. Fathers and grandparents often make Banh Chung or Banh Tet, the traditional cakes for Lunar New Year.\n\nDuring Tet, people wear their best clothes and visit their relatives and friends. Children are very happy because they receive lucky money in red envelopes from adults. People also go to pagodas to pray for health, luck, and happiness for the whole year. Everyone tries to be polite and cheerful because they believe that what they do on the first days of the new year will affect their luck all year round."
      }
    ],
    "questions": [
      {
        "id": "eng-mixed-06-q1",
        "type": "mcq",
        "prompt": "When does Tet usually take place in Viet Nam?",
        "points": 0.25,
        "passageId": "tet-passage",
        "options": [
          "In early January",
          "In late January or early February",
          "In late February",
          "In March"
        ],
        "correct": 1
      },
      {
        "id": "eng-mixed-06-q2",
        "type": "mcq",
        "prompt": "What flowers do people in the South of Viet Nam prefer at Tet?",
        "points": 0.25,
        "passageId": "tet-passage",
        "options": [
          "Peach blossoms",
          "Roses",
          "Apricot blossoms",
          "Sunflowers"
        ],
        "correct": 2
      },
      {
        "id": "eng-mixed-06-q3",
        "type": "mcq",
        "prompt": "Why are children very excited and happy during Tet?",
        "points": 0.25,
        "passageId": "tet-passage",
        "options": [
          "Because they have to clean the house.",
          "Because they get lucky money in red envelopes.",
          "Because they go to school.",
          "Because they cook Banh Chung."
        ],
        "correct": 1
      },
      {
        "id": "eng-mixed-06-q4",
        "type": "mcq",
        "prompt": "The word “they” in paragraph 2 refers to ______. (Everyone tries to be polite and cheerful because they believe…)",
        "points": 0.25,
        "passageId": "tet-passage",
        "options": [
          "red envelopes",
          "pagodas",
          "people",
          "new clothes"
        ],
        "correct": 2
      },
      {
        "id": "eng-mixed-06-q5",
        "type": "tf",
        "prompt": "People in the South prefer yellow apricot blossoms at Tet.",
        "points": 0.25,
        "passageId": "tet-passage",
        "options": [
          "True",
          "False"
        ],
        "correct": 0
      },
      {
        "id": "eng-mixed-06-q6",
        "type": "tf",
        "prompt": "Children receive lucky money in blue envelopes during Tet.",
        "points": 0.25,
        "passageId": "tet-passage",
        "options": [
          "True",
          "False"
        ],
        "correct": 1
      },
      {
        "id": "eng-mixed-06-q7",
        "type": "rearrange",
        "prompt": "Rearrange the words to make a correct sentence.",
        "points": 0.25,
        "options": [
          "",
          "",
          "",
          ""
        ],
        "tokens": [
          "There",
          "is",
          "a",
          "beautiful",
          "garden",
          "behind",
          "my",
          "house."
        ]
      },
      {
        "id": "eng-mixed-06-q8",
        "type": "rearrange",
        "prompt": "Rearrange the words to make a correct sentence.",
        "points": 0.25,
        "options": [
          "",
          "",
          "",
          ""
        ],
        "tokens": [
          "Mai",
          "often",
          "does",
          "her",
          "homework",
          "in",
          "the",
          "evening."
        ]
      },
      {
        "id": "eng-mixed-06-q9",
        "type": "rearrange",
        "prompt": "Rearrange the words to make a correct sentence.",
        "points": 0.25,
        "options": [
          "",
          "",
          "",
          ""
        ],
        "tokens": [
          "Shall",
          "we",
          "go",
          "to",
          "the",
          "art gallery",
          "this",
          "Saturday",
          "morning?"
        ]
      },
      {
        "id": "eng-mixed-06-q10",
        "type": "rewrite",
        "prompt": "My new school has thirty classrooms and a large library.",
        "points": 0.25,
        "options": [
          "",
          "",
          "",
          ""
        ],
        "prefix": "There are",
        "accepted": [
          "thirty classrooms and a large library in my new school."
        ],
        "marking": "auto"
      },
      {
        "id": "eng-mixed-06-q11",
        "type": "rewrite",
        "prompt": "The city is noisier and more crowded than the countryside.",
        "points": 0.25,
        "options": [
          "",
          "",
          "",
          ""
        ],
        "prefix": "The countryside is",
        "accepted": [
          "quieter and less crowded than the city.",
          "less noisy and less crowded than the city."
        ],
        "marking": "auto"
      },
      {
        "id": "eng-mixed-06-q12",
        "type": "rewrite",
        "prompt": "It is against the rules to pick flowers in the national park.",
        "points": 0.25,
        "options": [
          "",
          "",
          "",
          ""
        ],
        "prefix": "You mustn't",
        "accepted": [
          "pick flowers in the national park."
        ],
        "marking": "auto"
      }
    ],
    "revision": "1"
  },
  {
    "id": "math-01",
    "mode": "formal",
    "grade": "all",
    "title": "Fractions & decimals",
    "subject": "math",
    "duration": 20,
    "description": "Practice equivalent fractions, decimal operations and real-world problems.",
    "status": "published",
    "questions": [
      {
        "id": "math-01-q1",
        "prompt": "Which fraction is equivalent to 0.75?",
        "options": [
          "1/2",
          "2/3",
          "3/4",
          "4/5"
        ],
        "correct": 2,
        "explanation": "0.75 = 75/100 = 3/4 after dividing numerator and denominator by 25."
      },
      {
        "id": "math-01-q2",
        "prompt": "What is 2/5 + 1/5?",
        "options": [
          "3/10",
          "3/5",
          "2/10",
          "1/5"
        ],
        "correct": 1,
        "explanation": "Add the numerators when the denominators are the same."
      },
      {
        "id": "math-01-q3",
        "prompt": "Which decimal is the greatest?",
        "options": [
          "0.39",
          "0.4",
          "0.09",
          "0.309"
        ],
        "correct": 1,
        "explanation": "Write them to three decimal places: 0.390, 0.400, 0.090, 0.309."
      },
      {
        "id": "math-01-q4",
        "prompt": "A bottle contains 1.5 litres of water. You drink 0.35 litres. How much remains?",
        "options": [
          "1.15 L",
          "1.25 L",
          "1.85 L",
          "0.95 L"
        ],
        "correct": 0,
        "explanation": "Subtract 0.35 from 1.50 to get 1.15 litres."
      },
      {
        "id": "math-01-q5",
        "prompt": "Simplify the fraction 12/18.",
        "options": [
          "3/4",
          "6/8",
          "2/3",
          "1/2"
        ],
        "correct": 2,
        "explanation": "Divide both terms by their greatest common divisor, 6."
      }
    ],
    "revision": "1"
  },
  {
    "id": "sci-01",
    "title": "Cells & living systems",
    "subject": "science",
    "duration": 15,
    "description": "Check your understanding of cells, organisms and basic life processes.",
    "status": "published",
    "questions": [
      {
        "id": "sci-01-q1",
        "prompt": "Which part of a cell controls its activities?",
        "options": [
          "Cell membrane",
          "Nucleus",
          "Cytoplasm",
          "Cell wall"
        ],
        "correct": 1,
        "explanation": "The nucleus contains genetic information and controls cell activities."
      },
      {
        "id": "sci-01-q2",
        "prompt": "Which structure is found in plant cells but not animal cells?",
        "options": [
          "Nucleus",
          "Cell membrane",
          "Chloroplast",
          "Cytoplasm"
        ],
        "correct": 2,
        "explanation": "Chloroplasts carry out photosynthesis in plant cells."
      },
      {
        "id": "sci-01-q3",
        "prompt": "What is the basic unit of life?",
        "options": [
          "Organ",
          "Tissue",
          "Organ system",
          "Cell"
        ],
        "correct": 3,
        "explanation": "Cells are the smallest basic units of living organisms."
      },
      {
        "id": "sci-01-q4",
        "prompt": "Which process allows green plants to make food?",
        "options": [
          "Respiration",
          "Photosynthesis",
          "Digestion",
          "Evaporation"
        ],
        "correct": 1,
        "explanation": "Plants use light energy, water and carbon dioxide to make sugars."
      }
    ],
    "revision": "1"
  },
  {
    "id": "eng-01",
    "title": "Reading comprehension",
    "subject": "english",
    "duration": 25,
    "description": "Read closely, identify main ideas and practise grammar in context.",
    "status": "published",
    "questions": [
      {
        "id": "eng-01-q1",
        "prompt": "Read: “Although it was raining, Mia walked to school.” What does “although” express?",
        "options": [
          "A contrast",
          "A reason",
          "A result",
          "A time"
        ],
        "correct": 0,
        "explanation": "Although introduces a contrast or unexpected situation."
      },
      {
        "id": "eng-01-q2",
        "prompt": "Choose the sentence with correct subject–verb agreement.",
        "options": [
          "The dogs runs fast.",
          "She walk to class.",
          "The birds are singing.",
          "They is happy."
        ],
        "correct": 2,
        "explanation": "A plural subject takes the plural verb “are”."
      },
      {
        "id": "eng-01-q3",
        "prompt": "Which word is closest in meaning to “curious”?",
        "options": [
          "Sleepy",
          "Interested",
          "Angry",
          "Careless"
        ],
        "correct": 1,
        "explanation": "A curious person is interested in finding out more."
      },
      {
        "id": "eng-01-q4",
        "prompt": "What is the main idea of a paragraph?",
        "options": [
          "The longest sentence",
          "The central point",
          "The first adjective",
          "An unrelated detail"
        ],
        "correct": 1,
        "explanation": "The main idea is the central message supported by the details."
      }
    ],
    "revision": "1"
  }
];
