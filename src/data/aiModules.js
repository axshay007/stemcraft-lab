export const AI_AGE_TRACKS = [
  {
    age: '7–10 yrs',
    grades: 'Grades 2–5',
    badge: 'Beginner · AI Genius Junior',
    icon: '🎨',
    color: '#1d5fd6',
    bg: '#edf3fd',
    program: 'AI Genius (Modules 1–4)',
    focus: 'ML for Kids, PictoBlox Art/Comics, mBlock Emotion & Gesture Detection, Scratch + AI Code 101.',
    starterProjectId: 'pictoblox-emotion-detector',
  },
  {
    age: '11–13 yrs',
    grades: 'Grades 6–8',
    badge: 'Intermediate · AI Genius Apps & Python Bridge',
    icon: '📱',
    color: '#0f766e',
    bg: '#e9f6f4',
    program: 'AI Genius (Modules 5–8) + Bridge',
    focus: 'Teachable Machine Pose/Sound, Thunkable AI Translators, MIT App Inventor MoneyWise & EduBlocks Python.',
    starterProjectId: 'thunkable-ai-translator',
  },
  {
    age: '14–17 yrs',
    grades: 'Grades 9–12',
    badge: 'Advanced · AI Expert: LLMs & Python',
    icon: '🧠',
    color: '#d94826',
    bg: '#fdf0ec',
    program: 'AI Expert (Modules 1–8)',
    focus: 'Python, OpenCV Vision, TensorFlow Image Classification, Hugging Face NLP, Speech & Gemini Prompt Engineering.',
    starterProjectId: 'gemini-speech-neural-hub',
  },
];

export const AI_SYLLABUS_MODULES = [
  // ---- 7–10 yrs (Beginner · AI Genius Modules 1–4) ----
  {
    id: 'aig-1',
    num: 'G-M1',
    course: 'AI Genius',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'AI Fun With Machine Learning For Kids',
    platform: 'ML for Kids + Scratch',
    focus: 'Train starter text & sound recognition models and plug them into playful Scratch games.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'teachable-pose-game',
  },
  {
    id: 'aig-2',
    num: 'G-M2',
    course: 'AI Genius',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'AI Creativity With PictoBlox',
    platform: 'PictoBlox',
    focus: 'Build AI art generators, music composers, doodle classifiers & AI-powered comic stories.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'pictoblox-emotion-detector',
  },
  {
    id: 'aig-3',
    num: 'G-M3',
    course: 'AI Genius',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'AI Concepts With mBlock',
    platform: 'mBlock',
    focus: 'Hands-on emotion detection, object recognition, hand gestures & voice command triggers.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'pictoblox-emotion-detector',
  },
  {
    id: 'aig-4',
    num: 'G-M4',
    course: 'AI Genius',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    title: 'Scratch + AI Code 101 (Unlock AI Junior)',
    platform: 'AI Code 101 + Scratch',
    focus: 'Combine image models, text models, sound classifiers & starter chatbots in one project.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'smart-traffic-ai',
  },

  // ---- 11–13 yrs (Intermediate · AI Genius Modules 5–8) ----
  {
    id: 'aig-5',
    num: 'G-M5',
    course: 'AI Genius',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Intro to AI With Scratch + Teachable Machine',
    platform: 'Google Teachable Machine',
    focus: 'Train custom webcam pose, audio & image classes and trigger interactive storytelling scenes.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'teachable-pose-game',
  },
  {
    id: 'aig-6',
    num: 'G-M6',
    course: 'AI Genius',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Mobile App Development With AI in Thunkable',
    platform: 'Thunkable (Blockly + JS)',
    focus: 'Build real mobile AI translators, voice assistants & live image scanner apps.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'thunkable-ai-translator',
  },
  {
    id: 'aig-7',
    num: 'G-M7',
    course: 'AI Genius',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Real-World AI Apps With MIT App Inventor',
    platform: 'MIT App Inventor + ChatGPT',
    focus: 'Build "MoneyWise" financial literacy assistants for budgeting, saving & smart decisions.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'edublocks-python-chatbot',
  },
  {
    id: 'aig-8',
    num: 'G-M8',
    course: 'AI Genius',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    title: 'Python AI Projects For Kids (Unlock AI Genius)',
    platform: 'EduBlocks (Block → Python)',
    focus: 'Transition from blocks to Python by building AI chatbots, smart quizzes & Google translation bots.',
    lessons: '6 Lessons · 10+ Projects',
    launchId: 'edublocks-python-chatbot',
  },

  // ---- 14–17 yrs (Advanced · AI Expert Modules 1–8) ----
  {
    id: 'aie-1',
    num: 'E-M1',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Introduction To AI, ML, Deep Learning & NLP',
    platform: 'Python · Google Colab · GitHub',
    focus: 'Core foundations of neural networks, deep learning, NLP & Git/VS Code workflow.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'gemini-speech-neural-hub',
  },
  {
    id: 'aie-2',
    num: 'E-M2',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Visionary AI: Computer Vision With OpenCV',
    platform: 'Python · OpenCV · VS Code',
    focus: 'Read camera streams, detect edges, filter visual data & recognize colors/faces with OpenCV.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'opencv-vision-classifier',
  },
  {
    id: 'aie-3',
    num: 'E-M3',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Getting Started With Image Classification',
    platform: 'OpenCV · TensorFlow · GitHub',
    focus: 'Feature extraction, dataset splitting, facial recognition & model accuracy tuning.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'opencv-vision-classifier',
  },
  {
    id: 'aie-4',
    num: 'E-M4',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'NLP With Hugging Face API (Unlock Enthusiast)',
    platform: 'Hugging Face · OpenAI · Python',
    focus: 'Sentiment analysis, story generation, machine translation & transformer chatbots.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'gemini-speech-neural-hub',
  },
  {
    id: 'aie-5',
    num: 'E-M5',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Creative Fusion: AI Meets Art And Words',
    platform: 'Python · Hugging Face · Diffusers',
    focus: 'Turn text prompts into generative art & compose image-driven multimodal narratives.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'ai-vision-station',
  },
  {
    id: 'aie-6',
    num: 'E-M6',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Speech Symphony: Talk & Listen With AI',
    platform: 'Python · Speech Recognition · TTS',
    focus: 'Implement Speech-to-Text (STT) and Text-to-Speech (TTS) interactive voice agents.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'voice-assistant-hub',
  },
  {
    id: 'aie-7',
    num: 'E-M7',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'Prompt Playground: Mastering AI With Gemini',
    platform: 'Google AI Studio · Gemini API',
    focus: 'Craft system prompts, few-shot examples & structured outputs using the Gemini API.',
    lessons: '6 Lessons · 6+ Projects',
    launchId: 'gemini-speech-neural-hub',
  },
  {
    id: 'aie-8',
    num: 'E-M8',
    course: 'AI Expert',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    title: 'AI Showcase: Capstone Creation (Unlock AI Expert)',
    platform: 'GitHub · Gemini · Hugging Face',
    focus: 'Design, build, test, and publish a full end-to-end AI application portfolio project.',
    lessons: '6 Lessons · Capstone',
    launchId: 'gemini-speech-neural-hub',
  },
];

export const AI_CURATED_PROJECTS = [
  /* ===================== 7–10 YRS (BEGINNER · AI GENIUS M1–M4) ===================== */
  {
    id: 'pictoblox-emotion-detector',
    title: 'PictoBlox Emotion & Face Analyzer',
    domain: 'ai',
    archetype: 'emotioncam',
    gradeRange: '2–5',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'PictoBlox / mBlock AI',
    buildTime: '45 mins',
    costInr: 490,
    costUsd: 6,
    summary:
      'From AI Genius Modules 2 & 3 (PictoBlox + mBlock): uses a live camera lens to detect facial expressions (Happy, Surprised, Curious, Neutral), mirrors your mood on an animated OLED smiley matrix & RGB ring!',
    curriculumTags: ['AI Genius Modules 2–3', 'PictoBlox & mBlock', 'Ages 7–10 yrs'],
    abilities: [
      'Scans 68 facial landmarks in real time via PictoBlox Face Detection or mBlock Cognitive Services.',
      'Outputs top predicted emotion confidence % and flashes matching RGB mood lights.',
      'Includes an interactive live webcam Emotion Studio right in the AI/ML tab!',
    ],
    components: [
      { partId: 'camera', name: 'USB Webcam / Laptop Camera Lens', qty: 1, spec: 'Captures 30fps live face frame for landmark scan', voltage: '5V USB', costInr: 0 },
      { partId: 'controller', name: 'PictoBlox Stage / micro:bit / Uno', qty: 1, spec: 'Runs visual AI extension blocks & hardware output', voltage: '5V', costInr: 320 },
      { partId: 'display', name: '8×8 LED Emoji Matrix / OLED Screen', qty: 1, spec: 'Draws Happy 😊 / Surprised 😮 / Cool 😎 icons', voltage: '5V', costInr: 110 },
      { partId: 'ring', name: 'Mood RGB LED Halo', qty: 1, spec: 'Glows Green (Happy), Amber (Surprised), Blue (Calm)', voltage: '5V', costInr: 60 },
    ],
    connections: [
      { wireId: 'em-1', fromPart: 'camera', fromPin: 'VIDEO STREAM', toPart: 'controller', toPin: 'FACE AI BLOCK', colorName: 'Blue', hex: '#2563eb', signal: 'Landmarks', notes: 'Extracts mouth curve, eyebrow lift & eye openness' },
      { wireId: 'em-2', fromPart: 'controller', fromPin: 'I2C / D6', toPart: 'display', toPin: 'MATRIX IN', colorName: 'Teal', hex: '#0d9488', signal: 'Emoji Frame', notes: 'Displays detected mood icon live' },
      { wireId: 'em-3', fromPart: 'controller', fromPin: 'D5 PWM', toPart: 'ring', toPin: 'RGB DATA', colorName: 'Amber', hex: '#d97706', signal: 'Mood Light', notes: 'Lights glowing ring matching detected emotion' },
    ],
    safetyNote: 'Use the live camera demo strictly inside your browser; video frames stay 100% local on your own device and are never uploaded.',
    steps: [
      { title: 'Open PictoBlox or mBlock AI Face Extension', detail: 'Load the Face Detection / Cognitive Services block pack and turn on webcam preview.' },
      { title: 'Test smiles, raised eyebrows & calm poses', detail: 'Watch how eyebrow height and mouth corners shift the emotion confidence bar.' },
      { title: 'Connect Visual Blocks to Emoji Display', detail: 'Set: If emotion = Happy → show 😊 on matrix and light green halo!' },
    ],
    code: {
      arduino: `// Companion Emotion Output Display (Receives 'H', 'S', 'N' from PictoBlox/mBlock Serial)
const int LED_HAPPY = 9, LED_SURP = 10, LED_CALM = 11;
void setup() {
  Serial.begin(9600);
  pinMode(LED_HAPPY, OUTPUT); pinMode(LED_SURP, OUTPUT); pinMode(LED_CALM, OUTPUT);
}
void loop() {
  if (Serial.available()) {
    char mood = Serial.read();
    digitalWrite(LED_HAPPY, mood == 'H');
    digitalWrite(LED_SURP,  mood == 'S');
    digitalWrite(LED_CALM,  mood == 'N');
  }
}`,
      python: `# PictoBlox Python Mode / OpenCV Facial Emotion Threshold Demo
def classify_expression(smile_ratio, brow_lift):
    if smile_ratio > 0.62:
        return ("Happy 😊", 0.94)
    if brow_lift > 0.58:
        return ("Surprised 😮", 0.89)
    return ("Focused / Neutral 😎", 0.86)

print(classify_expression(0.75, 0.30))`,
      blocks: [
        { type: 'event', text: 'When Green Flag clicked (PictoBlox / mBlock AI)', indent: false },
        { type: 'sensor', text: 'Turn ON Camera and Analyse Face Expression', indent: true },
        { type: 'logic', text: 'If Expression == "Happy" → Say "You look happy!" & Glow Green', indent: true },
        { type: 'logic', text: 'Else if Expression == "Surprised" → Bounce Sprite & Glow Gold!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AI Genius (PDF)', type: 'curriculum', title: 'Module 2 & 3 — PictoBlox & mBlock Emotion AI', snippet: 'Hands-on visual block projects for emotion detection, doodle art & voice commands.', url: '#ai-syllabus', badge: 'Grade 3–7' },
    ],
  },

  {
    id: 'teachable-pose-game',
    title: 'Teachable Machine Pose & Sound Game',
    domain: 'ai',
    archetype: 'camera',
    gradeRange: '2–7',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    controllerLabel: 'Teachable Machine',
    buildTime: '45 mins',
    costInr: 450,
    costUsd: 6,
    summary:
      'From AI Genius Modules 1, 4 & 5: train your own Image, Sound (Clap vs Snap), and Pose classifier without writing complex math, then steer a Scratch character or classroom LED!',
    curriculumTags: ['AI Genius M1 & M5', 'Teachable Machine', 'ML for Kids + Scratch'],
    abilities: [
      'Record 20+ examples for Class A ("Hands Up" / "Clap") and Class B ("Wave" / "Whistle").',
      'Exports a real-time confidence bar (0–100%) straight into Scratch or micro:bit.',
      'Teaches why balanced training samples prevent AI bias and mistakes.',
    ],
    components: [
      { partId: 'camera', name: 'Webcam / Mic Input Sensor', qty: 1, spec: 'Captures live pose frames or short audio clips', voltage: '5V USB', costInr: 0 },
      { partId: 'controller', name: 'Teachable Machine + Scratch Bridge', qty: 1, spec: 'In-browser MobileNet neural feature trainer', voltage: '5V', costInr: 350 },
      { partId: 'oled', name: 'Class Winner OLED / Stage Readout', qty: 1, spec: 'Shows live % match for Class A vs Class B', voltage: '5V', costInr: 100 },
    ],
    connections: [
      { wireId: 'tm-1', fromPart: 'camera', fromPin: 'SAMPLES A / B', toPart: 'controller', toPin: 'TRAINER', colorName: 'Blue', hex: '#2563eb', signal: 'Training Set', notes: 'Collect 20 samples per class for strong accuracy' },
      { wireId: 'tm-2', fromPart: 'controller', fromPin: 'PREDICT', toPart: 'oled', toPin: 'CLASS LABEL', colorName: 'Teal', hex: '#0d9488', signal: 'Confidence %', notes: 'Lights winning action block in Scratch' },
    ],
    safetyNote: 'Train classes against plain backgrounds first so the model learns your pose instead of background furniture.',
    steps: [
      { title: 'Create 2 clean classes (e.g., Hands Up vs Idle)', detail: 'Record balanced examples from slightly different angles.' },
      { title: 'Click Train Model & test live confidence', detail: 'Check if prediction crosses 85% before triggering game actions.' },
      { title: 'Wire Class A → Jump! in Scratch Blocks', detail: 'Build a hands-free dodge or music rhythm game.' },
    ],
    code: {
      arduino: `// Receives Teachable Machine Class Index ('1' or '2') over USB Serial
const int GAME_LED = 13;
void setup() { Serial.begin(9600); pinMode(GAME_LED, OUTPUT); }
void loop() {
  if (Serial.available()) {
    char c = Serial.read();
    digitalWrite(GAME_LED, c == '1');
  }
}`,
      python: `# Confidence Threshold Filter for Teachable Machine Predictions
def trigger_action(scores, threshold=0.80):
    best_cls = max(scores, key=scores.get)
    if scores[best_cls] >= threshold:
        return f"TRIGGER: {best_cls} ({int(scores[best_cls]*100)}%)"
    return "UNSURE (keep scanning...)"

print(trigger_action({"Jump": 0.91, "Idle": 0.09}))`,
      blocks: [
        { type: 'event', text: 'Load Teachable Machine Model URL into Scratch', indent: false },
        { type: 'loop', text: 'Forever listen to Camera / Microphone predictions:', indent: false },
        { type: 'logic', text: 'If "Clap" confidence > 85% → Sprite Jumps & Scores +1!', indent: true },
        { type: 'logic', text: 'Else → Stand Ready for Next Move', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AI Genius (PDF)', type: 'curriculum', title: 'Module 1 & 5 — ML for Kids + Google Teachable Machine', snippet: 'Train custom image, audio, and pose classifiers for interactive Scratch games.', url: '#ai-syllabus', badge: 'Grade 3–7' },
    ],
  },

  /* ===================== 11–13 YRS (INTERMEDIATE · AI GENIUS M6–M8) ===================== */
  {
    id: 'thunkable-ai-translator',
    title: 'Thunkable AI Translator & Image Scanner App',
    domain: 'ai',
    archetype: 'neuralnet',
    gradeRange: '6–8',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    controllerLabel: 'Thunkable App AI',
    buildTime: '60 mins',
    costInr: 550,
    costUsd: 7,
    summary:
      'From AI Genius Module 6 (Thunkable Mobile AI): design a pocket mobile app combining Speech Recognition, Cloud Translation, and Image Labeling blocks!',
    curriculumTags: ['AI Genius Module 6', 'Thunkable Blockly JS', 'Ages 11–13 yrs'],
    abilities: [
      'Listens to spoken sentences (Speech Recognizer) and translates across Spanish, Hindi & French.',
      'Reads translated results aloud cleanly via Text-to-Speech blocks.',
      'Scans everyday objects via Phone Camera to display instant AI tags + meaning.',
    ],
    components: [
      { partId: 'input', name: 'Mic + Camera Input Blocks', qty: 1, spec: 'Captures live voice prompt or photo snap', voltage: 'Mobile 5V', costInr: 200 },
      { partId: 'hidden', name: 'Translator & Vision Cloud API Nodes', qty: 1, spec: 'Maps text tokens & image labels in milliseconds', voltage: 'Cloud API', costInr: 200 },
      { partId: 'output', name: 'Speech Synthesizer + Screen UI Card', qty: 1, spec: 'Speaks translated phrase aloud on mobile', voltage: 'Audio', costInr: 150 },
    ],
    connections: [
      { wireId: 'th-1', fromPart: 'input', fromPin: 'MIC SPEECH', toPart: 'hidden', toPin: 'TRANSLATE NODE', colorName: 'Blue', hex: '#2563eb', signal: 'Text Token', notes: 'Converts spoken audio to clean text string' },
      { wireId: 'th-2', fromPart: 'hidden', fromPin: 'TARGET LANG', toPart: 'output', toPin: 'SPEAK BLOCK', colorName: 'Teal', hex: '#0d9488', signal: 'Voice Out', notes: 'Plays native pronunciation via TTS' },
    ],
    safetyNote: 'Store API keys inside app environment variables rather than hardcoding secrets into public shared projects.',
    steps: [
      { title: 'Design mobile screen with Mic Button & Language Picker', detail: 'Add Listen, Translate, and Speak UI cards cleanly.' },
      { title: 'Wire Speech_Recognizer → Translator → Text_to_Speech', detail: 'Connect OnClick events so one tap records, translates & speaks.' },
      { title: 'Add Camera Image Recognizer bonus tab!', detail: 'Snap an apple or book and hear its translated name aloud!' },
    ],
    code: {
      arduino: `// Companion Hardware LCD Translator Ticker (Prints App output via Bluetooth HC-05)
void setup() { Serial.begin(9600); }
void loop() {
  if (Serial.available()) {
    String translated = Serial.readStringUntil('\\n');
    Serial.println("APP_DISPLAY: " + translated);
  }
}`,
      python: `# Simple Multilingual Phrase Mapper + Offline Demo
PHRASES = {
    "hello": {"Spanish": "Hola", "Hindi": "Namaste", "French": "Bonjour"},
    "robot": {"Spanish": "Robot", "Hindi": "Yantra-Manav", "French": "Robot"},
}
word = "hello"
print(f"{word} ->", PHRASES.get(word, {}))`,
      blocks: [
        { type: 'event', text: 'When "Speak & Translate" Button clicked in Thunkable', indent: false },
        { type: 'sensor', text: 'Call Speech Recognizer → store spoken text in variable', indent: true },
        { type: 'logic', text: 'Call Translator API (English → Selected Language)', indent: true },
        { type: 'motion', text: 'Show translated text on label & Speak Aloud!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AI Genius (PDF)', type: 'curriculum', title: 'Module 6 — Mobile App Development With AI in Thunkable', snippet: 'Build translators, voice recognition and image scanner mobile apps.', url: '#ai-syllabus', badge: 'Grade 6–8' },
    ],
  },

  {
    id: 'edublocks-python-chatbot',
    title: 'EduBlocks Python Chatbot & MoneyWise',
    domain: 'ai',
    archetype: 'neuralnet',
    gradeRange: '6–8',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    controllerLabel: 'EduBlocks Python',
    buildTime: '50 mins',
    costInr: 490,
    costUsd: 6,
    summary:
      'From AI Genius Modules 7 & 8: combine MIT App Inventor "MoneyWise" budgeting logic with EduBlocks block-to-Python chatbots, smart greetings & interactive AI quizzes!',
    curriculumTags: ['AI Genius M7–M8', 'EduBlocks Python', 'MIT App Inventor MoneyWise'],
    abilities: [
      'Generates real Python code visually from interlocking EduBlocks.',
      'Builds smart conversational chatbots & ChatGPT/API financial budgeting rules.',
      'Calculates weekly savings goals vs impulse spending inside an interactive quiz flow.',
    ],
    components: [
      { partId: 'input', name: 'Chat Prompt & Budget Input Layer', qty: 1, spec: 'Accepts student questions, allowance & goals', voltage: 'Python UI', costInr: 150 },
      { partId: 'hidden', name: 'Intent Classifier + Budget Rule Engine', qty: 1, spec: 'Routes Greeting / Saving Quiz / Translation', voltage: 'Logic Core', costInr: 220 },
      { partId: 'output', name: 'Chatbot Response & Savings Chart', qty: 1, spec: 'Personalized advice & quiz score output', voltage: 'Display', costInr: 120 },
    ],
    connections: [
      { wireId: 'eb-1', fromPart: 'input', fromPin: 'USER MSG', toPart: 'hidden', toPin: 'TOKENIZER', colorName: 'Blue', hex: '#2563eb', signal: 'Keywords', notes: 'Matches intent & budget numbers' },
      { wireId: 'eb-2', fromPart: 'hidden', fromPin: 'REPLY GEN', toPart: 'output', toPin: 'CHAT LOG', colorName: 'Green', hex: '#16a34a', signal: 'Response', notes: 'Prints friendly answer & updates savings score' },
    ],
    safetyNote: 'Never share personal bank details or real passwords in student chatbot prompts.',
    steps: [
      { title: 'Snap EduBlocks Python variables & if/elif blocks', detail: 'Switch between Block Mode and pure Python view to learn real syntax!' },
      { title: 'Add MoneyWise Savings Rule Engine', detail: 'Compare Needs vs Wants using 50% / 30% / 20% student budgeting logic.' },
      { title: 'Run Interactive AI Quiz Loop', detail: 'Score student financial decisions and give smart encouragement!' },
    ],
    code: {
      arduino: `// Companion Quiz Buzzer & LED Scoreboard via USB Serial
void setup() { Serial.begin(9600); pinMode(13, OUTPUT); }
void loop() {
  if (Serial.available()) {
    int win = Serial.parseInt();
    digitalWrite(13, win > 0);
  }
}`,
      python: `# EduBlocks Python Chatbot + MoneyWise Budgeting Rule
def moneywise_advisor(allowance, want_cost):
    save_target = allowance * 0.20
    if allowance - want_cost >= save_target:
        return f"Smart buy! You still save ₹{round(allowance - want_cost, 1)}!"
    return f"Wait & save! Buying this leaves less than your ₹{round(save_target, 1)} goal."

print(moneywise_advisor(500, 320))
print(moneywise_advisor(500, 450))`,
      blocks: [
        { type: 'event', text: 'Ask Student: "What is your weekly pocket money?"', indent: false },
        { type: 'logic', text: 'Calculate 20% Safe Savings Target in Python variable', indent: true },
        { type: 'sensor', text: 'Compare item price against Safe Spend Limit', indent: true },
        { type: 'motion', text: 'Bot Replies: "Smart Buy!" or "Wait & Save First!"', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AI Genius (PDF)', type: 'curriculum', title: 'Module 7 & 8 — MoneyWise AI App & EduBlocks Python', snippet: 'Real-world financial literacy AI apps and block-to-Python chatbots.', url: '#ai-syllabus', badge: 'Grade 6–8' },
    ],
  },

  /* ===================== 14–17 YRS (ADVANCED · AI EXPERT M1–M8) ===================== */
  {
    id: 'opencv-vision-classifier',
    title: 'OpenCV & TensorFlow Image Classifier',
    domain: 'ai',
    archetype: 'camera',
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    controllerLabel: 'OpenCV + TensorFlow',
    buildTime: '3 hrs',
    costInr: 1850,
    costUsd: 24,
    summary:
      'From AI Expert Modules 2 & 3 (Visionary AI + Image Classification): builds an OpenCV image preprocessing pipeline (gray, Canny edge, Haar face box) feeding a MobileNet/TensorFlow classifier!',
    curriculumTags: ['AI Expert Modules 2–3', 'Python OpenCV & TensorFlow', 'Ages 14–17 yrs'],
    abilities: [
      'Preprocesses camera frames via OpenCV Gaussian blur, Canny edge extraction & HSV masking.',
      'Extracts embeddings through convolutional layers to classify custom objects & faces.',
      'Plots precision, recall & confusion accuracy across test sets in Colab / VS Code.',
    ],
    components: [
      { partId: 'camera', name: 'HD USB Webcam + Pan Gimbal', qty: 1, spec: '1080p stream fed directly into cv2.VideoCapture(0)', voltage: '5V USB', costInr: 780 },
      { partId: 'controller', name: 'Raspberry Pi / Laptop Python + Arduino Servo', qty: 1, spec: 'Runs OpenCV + TensorFlow Lite inference', voltage: '5V', costInr: 650 },
      { partId: 'oled', name: 'OLED Telemetry + Ring Fill Light', qty: 1, spec: 'Displays predicted class & confidence %', voltage: '5V', costInr: 420 },
    ],
    connections: [
      { wireId: 'cv-1', fromPart: 'camera', fromPin: 'BGR FRAME', toPart: 'controller', toPin: 'CV2 PIPELINE', colorName: 'Blue', hex: '#2563eb', signal: 'Video Matrix', notes: 'Resizes to 224×224 RGB normalized tensor' },
      { wireId: 'cv-2', fromPart: 'controller', fromPin: 'I2C / TX', toPart: 'oled', toPin: 'SDA / SCL', colorName: 'Teal', hex: '#0d9488', signal: 'Inference', notes: 'Shows top label + FPS latency' },
    ],
    safetyNote: 'Use balanced validation images (20% holdout split) so accuracy scores reflect real generalization rather than memorization.',
    steps: [
      { title: 'Capture & resize frames cleanly with OpenCV', detail: 'Apply cv2.cvtColor(frame, cv2.COLOR_BGR2RGB) and normalize 0..1.' },
      { title: 'Load pretrained MobileNetV2 & fine-tune head layer', detail: 'Train on 3+ target classes in Google Colab with data augmentation.' },
      { title: 'Run live webcam inference & pan-track target!', detail: 'Center the detected bounding box smoothly via servo pan commands.' },
    ],
    code: {
      arduino: `// Pan Servo Follows OpenCV Bounding Box Center (Serial: "ANG:90")
#include <Servo.h>
Servo pan;
void setup() { Serial.begin(115200); pan.attach(9); pan.write(90); }
void loop() {
  if (Serial.available()) {
    int deg = constrain(Serial.parseInt(), 15, 165);
    pan.write(deg);
  }
}`,
      python: `# AI Expert Modules 2 & 3 — OpenCV + TensorFlow Preprocessing Pipeline
import cv2
import numpy as np

def preprocess_for_mobilenet(bgr_frame):
    rgb = cv2.cvtColor(bgr_frame, cv2.COLOR_BGR2RGB)
    resized = cv2.resize(rgb, (224, 224))
    tensor = (resized.astype(np.float32) / 127.5) - 1.0
    return np.expand_dims(tensor, axis=0)

# Example: gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
# edges = cv2.Canny(gray, 80, 180)`,
      blocks: [
        { type: 'event', text: 'Grab live camera frame in OpenCV VideoCapture(0)', indent: false },
        { type: 'sensor', text: 'Convert BGR → RGB and resize matrix to 224×224 pixels', indent: true },
        { type: 'logic', text: 'Pass normalized tensor into TensorFlow Classifier Head', indent: true },
        { type: 'motion', text: 'Draw bounding box & center target with Servo Turret!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AI Expert (PDF)', type: 'curriculum', title: 'Module 2 & 3 — Visionary AI with OpenCV & Image Classification', snippet: 'Image processing, feature extraction, and CNN accuracy optimization in Python.', url: '#ai-syllabus', badge: 'Grade 8–12' },
    ],
  },

  {
    id: 'gemini-speech-neural-hub',
    title: 'Hugging Face, Gemini LLM & Speech Hub',
    domain: 'ai',
    archetype: 'neuralnet',
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    controllerLabel: 'Python + Gemini / HF',
    buildTime: '3–4 hrs',
    costInr: 1450,
    costUsd: 19,
    summary:
      'Capstone from AI Expert Modules 4, 6, 7 & 8: visualizes a live multi-layer Neural Network connecting Speech-to-Text audio tokens, Hugging Face NLP sentiment, and Gemini API prompt engineering!',
    curriculumTags: ['AI Expert M4, M6–M8', 'Hugging Face & Gemini API', 'Ages 14–17 yrs'],
    abilities: [
      'Demonstrates Input → Hidden Synaptic Weights → Output probability activation in 3D.',
      'Combines Hugging Face sentiment pipeline with structured Gemini system prompts.',
      'Connects Speech-to-Text mic capture to instant Text-to-Speech voice answers.',
    ],
    components: [
      { partId: 'input', name: 'Token / Speech Input Layer (4 Nodes)', qty: 4, spec: 'Encodes prompt tokens, STT transcript & mic features', voltage: 'Data Matrix', costInr: 450 },
      { partId: 'hidden', name: 'Deep Transformer / MLP Layers (2×5 Nodes)', qty: 10, spec: 'Weighted attention & activation connections', voltage: 'Compute', costInr: 650 },
      { partId: 'output', name: 'Gemini Response + TTS Output Layer (3 Nodes)', qty: 3, spec: 'Outputs intent, sentiment score & synthesized audio', voltage: 'API / Audio', costInr: 350 },
    ],
    connections: [
      { wireId: 'nn-1', fromPart: 'input', fromPin: 'EMBEDDING', toPart: 'hidden', toPin: 'ATTENTION W1', colorName: 'Blue', hex: '#2563eb', signal: 'Token Vectors', notes: 'Transforms words into high-dimensional feature vectors' },
      { wireId: 'nn-2', fromPart: 'hidden', fromPin: 'SOFTMAX LOGITS', toPart: 'output', toPin: 'GEMINI / TTS', colorName: 'Teal', hex: '#0d9488', signal: 'Output Action', notes: 'Selects highest-probability reply & speaks via TTS' },
    ],
    safetyNote: 'Validate structured JSON outputs and keep Gemini API keys strictly inside backend environment secrets.',
    steps: [
      { title: 'Structure clear System Role + Constraints Prompt', detail: 'Specify audience grade, tone, and JSON schema for repeatable Gemini replies.' },
      { title: 'Run Hugging Face Sentiment Check on Input', detail: 'Adapt assistant tone automatically for frustrated vs excited learners.' },
      { title: 'Bind Speech-to-Text → LLM → Text-to-Speech', detail: 'Speak a STEM question and hear concise, accurate spoken answers!' },
    ],
    code: {
      arduino: `// Physical Voice Ring & Neural Status Indicator (ESP32 / Uno USB Serial)
const int RING_THINKING = 9, RING_SPEAK = 10;
void setup() { Serial.begin(115200); pinMode(RING_THINKING, OUTPUT); pinMode(RING_SPEAK, OUTPUT); }
void loop() {
  if (Serial.available()) {
    char s = Serial.read();
    digitalWrite(RING_THINKING, s == 'T');
    digitalWrite(RING_SPEAK, s == 'S');
  }
}`,
      python: `# AI Expert Modules 4, 6 & 7 — Hugging Face Sentiment + Gemini Prompt Pipeline
# pip install google-genai transformers
def build_tutor_prompt(student_grade, topic, user_question):
    return (
        f"System: You are a concise STEM mentor for Grade {student_grade}.\\n"
        f"Topic: {topic}. Explain clearly in 3 bullet points + 1 hands-on test.\\n"
        f"Question: {user_question}"
    )

print(build_tutor_prompt(10, "Neural Networks", "Why do hidden layers need ReLU activation?"))`,
      blocks: [
        { type: 'event', text: 'Listen to student voice via Speech-to-Text (Speech Symphony)', indent: false },
        { type: 'sensor', text: 'Analyze mood with Hugging Face NLP Sentiment Classifier', indent: true },
        { type: 'logic', text: 'Send Prompt + Grade Context to Gemini LLM API', indent: true },
        { type: 'motion', text: 'Speak Gemini Answer via TTS & Glow Neural Output Layer!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'AI Expert (PDF)', type: 'curriculum', title: 'Modules 4, 6, 7 & 8 — Hugging Face, Speech Symphony & Gemini API', snippet: 'End-to-end LLM prompt engineering, NLP transformers, and voice capstone workflow.', url: '#ai-syllabus', badge: 'Grade 8–12' },
    ],
  },
];
