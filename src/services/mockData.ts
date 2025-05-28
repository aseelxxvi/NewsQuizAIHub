import { Question } from "@/components/quiz/QuizQuestion";

export interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  image: string; // Changed from imageUrl
  date: string;
  author: {
    name: string;
    avatar: string;
  };
  readTime: string;
  likes: number;
  excerpt: string;
  comments?: Array<{
    id: string;
    user: {
      name: string;
      avatar: string;
    };
    text: string;
    date: string;
  }>;
  hasQuiz?: boolean;
}

// Update the Quiz interface to include the isFeatured property
export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  questionCount: number;
  timeEstimate: string;
  difficulty: string;
  questions?: Question[];
  articleId?: string;
  isFeatured?: boolean;
}

// Mock data for articles
export const articles: Article[] = [
  {
    id: "1",
    title: "The Future of AI in Healthcare",
    content: "AI is revolutionizing healthcare by improving diagnostics, treatment planning, and patient care. Machine learning algorithms can now analyze medical images with accuracy rivaling human experts. AI-powered predictive analytics help identify patients at risk for certain conditions before symptoms appear. Natural language processing is making electronic health records more accessible and useful. These advancements are not replacing healthcare professionals, but rather augmenting their capabilities, allowing them to make better-informed decisions and spend more time on patient care. The integration of AI in healthcare systems is still in its early stages, but the potential benefits for patients and providers are enormous.",
    excerpt: "AI is revolutionizing healthcare through improved diagnostics, treatment planning, and patient care.",
    category: "Technology",
    image: "/images/article-ai.jpg",
    date: "2024-07-20",
    author: {
      name: "Dr. Emily Carter",
      avatar: "/images/avatars/emily.jpg"
    },
    readTime: "5 min",
    likes: 124,
    comments: [
      {
        id: "c1",
        user: {
          name: "John Smith",
          avatar: "/images/avatars/john.jpg"
        },
        text: "This is incredibly insightful. I work in healthcare and we're just beginning to see the impact of AI.",
        date: "2024-07-21"
      },
      {
        id: "c2",
        user: {
          name: "Sarah Green",
          avatar: "/images/avatars/sarah.jpg"
        },
        text: "I wonder about the ethical implications. Who's responsible if an AI misdiagnoses someone?",
        date: "2024-07-22"
      }
    ],
    hasQuiz: true
  },
  {
    id: "2",
    title: "Sustainable Living: A Guide",
    content: "Simple steps for a sustainable lifestyle include reducing single-use plastics, conserving water and energy, choosing locally sourced food, and practicing mindful consumption. Small changes in daily habits can collectively make a significant impact on environmental conservation. This guide explores practical ways to incorporate sustainability into your home, diet, transportation, and shopping choices without drastically changing your lifestyle or budget.",
    excerpt: "Discover practical ways to reduce your environmental footprint through simple daily choices.",
    category: "Lifestyle",
    image: "/images/article-sustainable.jpg",
    date: "2024-07-15",
    author: {
      name: "Sarah Green",
      avatar: "/images/avatars/sarah.jpg"
    },
    readTime: "4 min",
    likes: 98,
    comments: []
  },
  {
    id: "3",
    title: "The Art of Minimalism",
    content: "Finding joy in less is the cornerstone of minimalism, which emphasizes quality over quantity and intentionality over impulse. This philosophy extends beyond decluttering physical spaces to include digital minimalism, financial simplicity, and mental clarity. By eliminating excess, we create room for what truly matters. The minimalist approach isn't about deprivation but rather about making conscious choices that align with personal values and long-term well-being.",
    excerpt: "Explore how reducing physical and mental clutter can lead to greater fulfillment and purpose.",
    category: "Lifestyle",
    image: "/images/article-minimalism.jpg",
    date: "2024-07-10",
    author: {
      name: "John Smith",
      avatar: "/images/avatars/john.jpg"
    },
    readTime: "3 min",
    likes: 75,
    comments: []
  },
  {
    id: "4",
    title: "Exploring the Wonders of Space",
    content: "Latest discoveries in space exploration include potential signs of ancient microbial life on Mars, new exoplanets in the habitable zone of distant stars, and breakthroughs in understanding dark matter and dark energy. Private companies are revolutionizing space travel, making it more accessible and economically viable. International collaborations are planning ambitious missions to the Moon and beyond, opening new frontiers for human exploration and scientific discovery.",
    excerpt: "Recent space discoveries and missions are reshaping our understanding of the cosmos.",
    category: "Science",
    image: "/images/article-space.jpg",
    date: "2024-07-05",
    author: {
      name: "Dr. Alex Johnson",
      avatar: "/images/avatars/alex.jpg"
    },
    readTime: "6 min",
    likes: 156,
    comments: []
  },
  {
    id: "5",
    title: "The Benefits of Meditation",
    content: "How meditation can improve your life through stress reduction, enhanced focus, better sleep quality, and emotional regulation. Regular practice has been linked to physical health benefits including lower blood pressure and improved immune function. Scientific research continues to validate ancient wisdom about meditation's effects on brain structure and function. This article provides simple techniques for beginners and tips for establishing a sustainable daily practice.",
    excerpt: "Discover how a regular meditation practice can transform your mental and physical well-being.",
    category: "Health",
    image: "/images/article-meditation.jpg",
    date: "2024-07-01",
    author: {
      name: "Laura White",
      avatar: "/images/avatars/laura.jpg"
    },
    readTime: "5 min",
    likes: 112,
    comments: []
  },
  {
    id: "6",
    title: "The Impact of Climate Change",
    content: "Understanding the effects of climate change requires examining rising global temperatures, extreme weather events, sea level rise, biodiversity loss, and agricultural disruptions. These interconnected phenomena affect human health, economic stability, and geopolitical relations. While the challenges are daunting, solutions exist through renewable energy transition, sustainable agriculture, conservation efforts, and international cooperation. Individual actions combined with systemic change can mitigate the worst potential outcomes.",
    excerpt: "An examination of climate change effects and potential solutions at individual and global levels.",
    category: "World",
    image: "/images/article-climate.jpg",
    date: "2024-06-25",
    author: {
      name: "Dr. Michael Brown",
      avatar: "/images/avatars/michael.jpg"
    },
    readTime: "7 min",
    likes: 143,
    comments: []
  },
  {
    id: "7",
    title: "The History of the Internet",
    content: "A journey through the evolution of the internet from ARPANET in the late 1960s to today's ubiquitous global network. Key milestones include the development of TCP/IP protocols, the creation of the World Wide Web, the browser wars of the 1990s, the dot-com bubble and crash, and the rise of social media and mobile internet. This technological revolution has fundamentally transformed how we communicate, work, learn, and entertain ourselves, creating new industries while disrupting traditional ones.",
    excerpt: "Trace the development of the internet from military project to global information superhighway.",
    category: "Technology",
    image: "/images/article-internet.jpg",
    date: "2024-06-20",
    author: {
      name: "David Lee",
      avatar: "/images/avatars/david.jpg"
    },
    readTime: "8 min",
    likes: 89,
    comments: []
  },
  {
    id: "8",
    title: "The Power of Positive Thinking",
    content: "How positive thinking can transform your life through improved mental outlook, stress reduction, better physical health outcomes, and enhanced resilience. While not a panacea, optimism has been scientifically linked to longer lifespan, lower rates of depression, and better coping skills during hardships. Practical techniques for cultivating positive thinking include gratitude practices, cognitive reframing, and mindfulness. The balance between positive thinking and realistic assessment is key to psychological well-being.",
    excerpt: "Learn how cultivating an optimistic mindset can improve health, relationships, and achievement.",
    category: "Health",
    image: "/images/article-positive.jpg",
    date: "2024-06-15",
    author: {
      name: "Emily Carter",
      avatar: "/images/avatars/emily.jpg"
    },
    readTime: "4 min",
    likes: 115,
    comments: []
  },
  {
    id: "9",
    title: "The Future of Electric Cars",
    content: "Exploring the advancements in electric vehicle technology including battery innovations, charging infrastructure expansion, autonomous driving features, and design evolution. The automotive industry is undergoing its most significant transformation since mass production began, with traditional manufacturers competing alongside tech-focused startups. Government policies worldwide are increasingly favoring EV adoption through incentives and regulations. The environmental impact, while overall positive, includes considerations about battery production and electricity sources.",
    excerpt: "Innovations in battery technology and infrastructure are accelerating the electric vehicle revolution.",
    category: "Technology",
    image: "/images/article-electric.jpg",
    date: "2024-06-10",
    author: {
      name: "Alex Johnson",
      avatar: "/images/avatars/alex.jpg"
    },
    readTime: "6 min",
    likes: 131,
    comments: []
  },
  {
    id: "10",
    title: "The Importance of Education",
    content: "Why education is crucial for personal and societal growth extends beyond academic knowledge to include critical thinking skills, civic participation, economic opportunity, and social cohesion. Global educational inequalities remain a significant challenge, with disparities in access and quality affecting individual lives and national development. Innovations in educational approaches, including technology integration, personalized learning, and experiential methods, are reshaping traditional models. Lifelong learning has become essential in a rapidly changing world requiring continuous skill adaptation.",
    excerpt: "Education empowers individuals, strengthens communities, and drives economic and social progress.",
    category: "Lifestyle",
    image: "/images/article-education.jpg",
    date: "2024-06-05",
    author: {
      name: "Sarah Green",
      avatar: "/images/avatars/sarah.jpg"
    },
    readTime: "5 min",
    likes: 104,
    comments: []
  },
];

// Mock data for quizzes
export const quizzes: Quiz[] = [
  {
    id: "1",
    title: "General Knowledge Quiz",
    description: "Test your general knowledge with this quiz.",
    category: "General Knowledge",
    image: "/images/quiz-general.jpg",
    questionCount: 10,
    timeEstimate: "10-15 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "1",
        text: "What is the capital of France?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Paris" },
          { id: "b", text: "London" },
          { id: "c", text: "Rome" },
          { id: "d", text: "Berlin" },
        ],
        correctOptionId: "a",
      },
      {
        id: "2",
        text: "What is the highest mountain in the world?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "K2" },
          { id: "b", text: "Mount Everest" },
          { id: "c", text: "Kangchenjunga" },
          { id: "d", text: "Lhotse" },
        ],
        correctOptionId: "b",
      },
      {
        id: "3",
        text: "What is the chemical symbol for water?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "H2O" },
          { id: "b", text: "CO2" },
          { id: "c", text: "O2" },
          { id: "d", text: "N2" },
        ],
        correctOptionId: "a",
      },
      {
        id: "4",
        text: "True or false: The Earth is flat.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "false",
      },
      {
        id: "5",
        text: "The first man landed on the moon in ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "1969",
      },
    ],
  },
  {
    id: "2",
    title: "World History Quiz",
    description: "Explore major events in world history.",
    category: "History",
    image: "/images/quiz-history.jpg",
    questionCount: 10,
    timeEstimate: "10-15 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "6",
        text: "In what year did World War I begin?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "1914" },
          { id: "b", text: "1939" },
          { id: "c", text: "1905" },
          { id: "d", text: "1917" },
        ],
        correctOptionId: "a",
      },
      {
        id: "7",
        text: "Who was the first President of the United States?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Thomas Jefferson" },
          { id: "b", text: "George Washington" },
          { id: "c", text: "Abraham Lincoln" },
          { id: "d", text: "John Adams" },
        ],
        correctOptionId: "b",
      },
      {
        id: "8",
        text: "The Renaissance began in which country?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "France" },
          { id: "b", text: "Italy" },
          { id: "c", text: "England" },
          { id: "d", text: "Spain" },
        ],
        correctOptionId: "b",
      },
      {
        id: "9",
        text: "True or false: The Roman Empire fell in 476 AD.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "10",
        text: "The Magna Carta was signed in ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "1215",
      },
    ],
  },
  {
    id: "3",
    title: "Science and Technology Quiz",
    description: "Challenge your knowledge of science and technology.",
    category: "Science",
    image: "/images/quiz-science.jpg",
    questionCount: 10,
    timeEstimate: "10-15 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "11",
        text: "What is the speed of light?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "300,000 km/s" },
          { id: "b", text: "150,000 km/s" },
          { id: "c", text: "450,000 km/s" },
          { id: "d", text: "200,000 km/s" },
        ],
        correctOptionId: "a",
      },
      {
        id: "12",
        text: "What is the chemical symbol for gold?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Ag" },
          { id: "b", text: "Au" },
          { id: "c", text: "Fe" },
          { id: "d", text: "Cu" },
        ],
        correctOptionId: "b",
      },
      {
        id: "13",
        text: "What is the largest planet in our solar system?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Mars" },
          { id: "b", text: "Jupiter" },
          { id: "c", text: "Saturn" },
          { id: "d", text: "Neptune" },
        ],
        correctOptionId: "b",
      },
      {
        id: "14",
        text: "True or false: Water boils at 100°C.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "15",
        text: "The inventor of the telephone was ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "Alexander Graham Bell",
      },
    ],
  },
  {
    id: "4",
    title: "Current Affairs Quiz",
    description: "Stay updated with the latest current affairs.",
    category: "World",
    image: "/images/quiz-current.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Easy",
    questions: [
      {
        id: "16",
        text: "Which country hosted the 2024 Summer Olympics?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "France" },
          { id: "b", text: "USA" },
          { id: "c", text: "Japan" },
          { id: "d", text: "Australia" },
        ],
        correctOptionId: "a",
      },
      {
        id: "17",
        text: "Who is the current President of the United States?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Donald Trump" },
          { id: "b", text: "Joe Biden" },
          { id: "c", text: "Barack Obama" },
          { id: "d", text: "George W. Bush" },
        ],
        correctOptionId: "b",
      },
      {
        id: "18",
        text: "What is the capital of Canada?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Toronto" },
          { id: "b", text: "Ottawa" },
          { id: "c", text: "Vancouver" },
          { id: "d", text: "Montreal" },
        ],
        correctOptionId: "b",
      },
      {
        id: "19",
        text: "True or false: The UK is part of the European Union.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "false",
      },
      {
        id: "20",
        text: "The currency of Japan is the ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "Yen",
      },
    ],
  },
  {
    id: "5",
    title: "Picture Quiz: Famous Landmarks",
    description: "Identify famous landmarks from around the world.",
    category: "Geography",
    image: "/images/quiz-landmarks.jpg",
    questionCount: 6,
    timeEstimate: "5-10 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "21",
        text: "Which landmark is this?",
        type: "picture",
        image: "/images/landmark-eiffel.jpg",
        options: [
          { id: "a", text: "Eiffel Tower" },
          { id: "b", text: "Big Ben" },
          { id: "c", text: "Colosseum" },
          { id: "d", text: "Statue of Liberty" },
        ],
        correctOptionId: "a",
      },
      {
        id: "22",
        text: "Which landmark is this?",
        type: "picture",
        image: "/images/landmark-tajmahal.jpg",
        options: [
          { id: "a", text: "Great Wall of China" },
          { id: "b", text: "Taj Mahal" },
          { id: "c", text: "Machu Picchu" },
          { id: "d", text: "Pyramids of Giza" },
        ],
        correctOptionId: "b",
      },
      {
        id: "23",
        text: "Which landmark is this?",
        type: "picture",
        image: "/images/landmark-colosseum.jpg",
        options: [
          { id: "a", text: "Eiffel Tower" },
          { id: "b", text: "Big Ben" },
          { id: "c", text: "Colosseum" },
          { id: "d", text: "Statue of Liberty" },
        ],
        correctOptionId: "c",
      },
      {
        id: "24",
        text: "True or false: This is the Sydney Opera House.",
        type: "true-false",
        image: "/images/landmark-sydney.jpg",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "25",
        text: "This is the ____.",
        type: "fill-blank",
        image: "/images/landmark-liberty.jpg",
        options: [],
        correctOptionId: "Statue of Liberty",
      },
      {
        id: "26",
        text: "Which landmark is this?",
        type: "picture",
        image: "/images/landmark-machu.jpg",
        options: [
          { id: "a", text: "Great Wall of China" },
          { id: "b", text: "Taj Mahal" },
          { id: "c", text: "Machu Picchu" },
          { id: "d", text: "Pyramids of Giza" },
        ],
        correctOptionId: "c",
      },
    ],
  },
  {
    id: "6",
    title: "Quiz Based on Article: The Future of AI in Healthcare",
    description: "Test your understanding of the article on AI in healthcare.",
    category: "Technology",
    image: "/images/quiz-ai.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Medium",
    articleId: "1",
    questions: [
      {
        id: "27",
        text: "According to the article, how is AI impacting healthcare?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Reducing costs" },
          { id: "b", text: "Improving diagnostics" },
          { id: "c", text: "Enhancing patient care" },
          { id: "d", text: "All of the above" },
        ],
        correctOptionId: "d",
      },
      {
        id: "28",
        text: "What is one of the main benefits of AI in healthcare?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Slower diagnosis" },
          { id: "b", text: "Less accurate results" },
          { id: "c", text: "Faster and more accurate diagnosis" },
          { id: "d", text: "Increased human error" },
        ],
        correctOptionId: "c",
      },
      {
        id: "29",
        text: "AI is being used to develop new ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "drugs",
      },
      {
        id: "30",
        text: "True or false: AI can completely replace doctors.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "false",
      },
      {
        id: "31",
        text: "AI helps in healthcare by improving ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "efficiency",
      },
    ],
  },
  {
    id: "7",
    title: "Easy Quiz on Basic Math",
    description: "Test your basic math skills with this easy quiz.",
    category: "Mathematics",
    image: "/images/quiz-math.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Easy",
    questions: [
      {
        id: "32",
        text: "What is 2 + 2?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "3" },
          { id: "b", text: "4" },
          { id: "c", text: "5" },
          { id: "d", text: "6" },
        ],
        correctOptionId: "b",
      },
      {
        id: "33",
        text: "What is 5 x 5?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "10" },
          { id: "b", text: "15" },
          { id: "c", text: "20" },
          { id: "d", text: "25" },
        ],
        correctOptionId: "d",
      },
      {
        id: "34",
        text: "What is 10 / 2?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "3" },
          { id: "b", text: "4" },
          { id: "c", text: "5" },
          { id: "d", text: "6" },
        ],
        correctOptionId: "c",
      },
      {
        id: "35",
        text: "True or false: 7 - 3 = 4",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "36",
        text: "What is the next number in the sequence: 2, 4, 6, ____?",
        type: "fill-blank",
        options: [],
        correctOptionId: "8",
      },
    ],
  },
  {
    id: "8",
    title: "Intermediate Quiz on US History",
    description: "Test your knowledge of US History with this quiz.",
    category: "History",
    image: "/images/quiz-ushistory.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "37",
        text: "Who was the third president of the United States?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "John Adams" },
          { id: "b", text: "Thomas Jefferson" },
          { id: "c", text: "James Madison" },
          { id: "d", text: "James Monroe" },
        ],
        correctOptionId: "b",
      },
      {
        id: "38",
        text: "In what year did the American Civil War begin?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "1812" },
          { id: "b", text: "1861" },
          { id: "c", text: "1776" },
          { id: "d", text: "1941" },
        ],
        correctOptionId: "b",
      },
      {
        id: "39",
        text: "Which event is known as the Boston ____ Party?",
        type: "fill-blank",
        options: [],
        correctOptionId: "Tea",
      },
      {
        id: "40",
        text: "True or false: Abraham Lincoln was the 16th president.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "41",
        text: "The Declaration of Independence was signed in ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "1776",
      },
    ],
  },
  {
    id: "9",
    title: "Hard Quiz on Advanced Physics",
    description: "Challenge your knowledge of physics with this hard quiz.",
    category: "Science",
    image: "/images/quiz-physics.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Hard",
    questions: [
      {
        id: "42",
        text: "What is the Schrödinger equation used to describe?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Classical mechanics" },
          { id: "b", text: "Quantum mechanics" },
          { id: "c", text: "Thermodynamics" },
          { id: "d", text: "Electromagnetism" },
        ],
        correctOptionId: "b",
      },
      {
        id: "43",
        text: "What is the value of the gravitational constant (G)?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "6.674 × 10^-11 Nm²/kg²" },
          { id: "b", text: "9.8 m/s²" },
          { id: "c", text: "3.0 × 10^8 m/s" },
          { id: "d", text: "1.602 × 10^-19 C" },
        ],
        correctOptionId: "a",
      },
      {
        id: "44",
        text: "The principle of wave-particle ____ describes how every particle may be described as a wave.",
        type: "fill-blank",
        options: [],
        correctOptionId: "duality",
      },
      {
        id: "45",
        text: "True or false: The speed of light is constant in all frames of reference.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "46",
        text: "What is the term for the energy possessed by a body by virtue of its movement?",
        type: "fill-blank",
        options: [],
        correctOptionId: "kinetic",
      },
    ],
  },
  {
    id: "10",
    title: "Quiz on Famous Authors",
    description: "Test your knowledge of famous authors and their works.",
    category: "Literature",
    image: "/images/quiz-authors.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "47",
        text: "Who wrote 'Pride and Prejudice'?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Jane Austen" },
          { id: "b", text: "Charlotte Brontë" },
          { id: "c", text: "Emily Dickinson" },
          { id: "d", text: "Louisa May Alcott" },
        ],
        correctOptionId: "a",
      },
      {
        id: "48",
        text: "Which author wrote '1984'?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Aldous Huxley" },
          { id: "b", text: "George Orwell" },
          { id: "c", text: "Ray Bradbury" },
          { id: "d", text: "H.G. Wells" },
        ],
        correctOptionId: "b",
      },
      {
        id: "49",
        text: "'To Kill a Mockingbird' was written by Harper ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "Lee",
      },
      {
        id: "50",
        text: "True or false: William Shakespeare wrote 'Hamlet'.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "true",
      },
      {
        id: "51",
        text: "The author of 'The Great Gatsby' is F. Scott ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "Fitzgerald",
      },
    ],
  },
  {
    id: "11",
    title: "Quiz on the Solar System",
    description: "Test your knowledge about planets and celestial bodies in our solar system.",
    category: "Science",
    image: "/images/quiz-solar.jpg",
    questionCount: 5,
    timeEstimate: "5-10 minutes",
    difficulty: "Medium",
    questions: [
      {
        id: "52",
        text: "Which planet is known as the 'Red Planet'?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Venus" },
          { id: "b", text: "Mars" },
          { id: "c", text: "Jupiter" },
          { id: "d", text: "Saturn" },
        ],
        correctOptionId: "b",
      },
      {
        id: "53",
        text: "Which is the largest planet in our solar system?",
        type: "multiple-choice",
        options: [
          { id: "a", text: "Earth" },
          { id: "b", text: "Saturn" },
          { id: "c", text: "Jupiter" },
          { id: "d", text: "Uranus" },
        ],
        correctOptionId: "c",
      },
      {
        id: "54",
        text: "The largest moon of Saturn is ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "Titan",
      },
      {
        id: "55",
        text: "True or false: Neptune is the farthest planet from the Sun.",
        type: "true-false",
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctOptionId: "false",
      },
      {
        id: "56",
        text: "The first planet from the Sun is ____.",
        type: "fill-blank",
        options: [],
        correctOptionId: "Mercury",
      },
    ],
    isFeatured: true,
  },
];

quizzes.forEach((quiz) => {
  if (quiz.questions) {
    quiz.questions.forEach((question: any) => {
      // Add explanation if it doesn't exist
      if (!question.explanation && question.correctOptionId) {
        const correctOption = question.options.find((opt: any) => opt.id === question.correctOptionId);
        if (correctOption) {
          question.explanation = `The correct answer is ${correctOption.text}.`;
        }
      }
    });
  }
});

// Mock function to get an article by ID
export const getArticleById = (id: string) => {
  return articles.find((article) => article.id === id);
};

// Mock function to get related articles by article ID
export const getRelatedArticlesById = (id: string) => {
  const article = getArticleById(id);
  if (!article) return [];
  
  // Get articles in the same category (excluding the current article)
  return articles
    .filter(a => a.category === article.category && a.id !== id)
    .slice(0, 3)
    .map(article => ({
      id: article.id,
      title: article.title,
      excerpt: article.excerpt,
      image: article.image,
      category: article.category
    }));
};

// Mock function to get a quiz by ID
export const getQuizById = (id: string) => {
  return quizzes.find((quiz) => quiz.id === id);
};

// Mock function to get a quiz by article ID
export const getQuizByArticleId = (articleId: string) => {
  return quizzes.find((quiz) => quiz.articleId === articleId);
};

// Mock data for news categories
export const newsCategories = [
  "World",
  "Technology",
  "Science",
  "Health",
  "Lifestyle",
  "Entertainment",
  "Sports",
  "Business",
  "Politics",
  "Education",
];

// Mock function to get bookmarked articles (for ProfilePage)
export const getBookmarkedArticles = () => {
  // In a real app, this would fetch from local storage or a database
  return articles.slice(0, 3);
};
