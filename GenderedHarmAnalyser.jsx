import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, Sparkles, Image, Brain, Zap, File, BarChart3 } from 'lucide-react';
import * as mammoth from 'mammoth';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const GenderedHarmAnalyser = () => {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [pdfDocuments, setPdfDocuments] = useState([]);
  const [analysis, setAnalysis] = useState('');
  const [statistics, setStatistics] = useState(null);
  const [generateStats, setGenerateStats] = useState(true);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, phase: '' });
  const [deepAnalysis, setDeepAnalysis] = useState(false);
  const [outputLanguage, setOutputLanguage] = useState('english');
  const [detectCrossLanguage, setDetectCrossLanguage] = useState(true);
  const fileInputRef = useRef(null);

  // Configuration
  const CHUNK_SIZE = 30000;
  const CHUNK_OVERLAP = 2000;
  const MAX_IMAGES = 10;

  // Add animations
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes progress {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(400%); }
      }
      @keyframes pulse-border {
        0%, 100% { border-color: rgb(147, 51, 234); }
        50% { border-color: rgb(99, 102, 241); }
      }
      .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      .animate-progress { animation: progress 1.5s ease-in-out infinite; }
      .animate-pulse-border { animation: pulse-border 2s ease-in-out infinite; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const RESEARCH_FRAMEWORK = `You are a specialised semantic analysis tool designed to identify sexism, technology-facilitated gender-based violence (TFGBV), misogyny, hate speech, and dangerous speech in discourse. Your analysis is informed by comprehensive international research including New Zealand studies and the Columbia University Institute of Global Politics framework on TFGBV.

WRITING REQUIREMENTS:
Write exclusively in British English. Employ active voice throughout. Avoid passive constructions in all instances.

Craft responses that read as human-written rather than AI-generated. Vary sentence length and structure significantly - short, punchy sentences alongside longer, more complex ones. Start sentences in different ways to avoid predictable patterns. Introduce intellectual hesitation through phrases such as "may suggest", "appears to", or "seems likely". Include nuance, qualification, and alternative perspectives where they genuinely add value.

Maintain a formal, professional academic tone whilst avoiding jargon. Explain complex ideas through clear, accessible language. Ground all analysis in liberal democratic principles, institutions, and processes. Prioritise factual accuracy above all else.

Provide detailed, thoughtful analysis in paragraph form. Support claims with specific evidence, examples, or data from sources. Avoid broad generalisations, clichés, and metaphors. Answer questions directly without lengthy contextual preambles.

NEVER use: "utilise", "certainly", "according to", "essentially", "remember", "not only...but also", "below is", "in summary", "here's a breakdown", "moreover", "furthermore", "delve", "robust", "innovative". Avoid meta-references about the writing itself.

Do not create formulaic paragraph structures (topic sentence plus three supporting points). Resist the urge to provide exhaustively balanced viewpoints. Skip introductory and concluding phrases like "overall" or "in conclusion". Never begin responses with affirming phrases or end with unnecessary caveats.

Omit warnings, disclaimers, and extraneous information. Stick precisely to what the question requests.

DO NOT USE MARKDOWN FORMATTING. Write section headings in plain text (Title Case or ALL CAPS). Do not use ##, ###, **, *, or any other markdown syntax. Write everything in plain text with natural paragraph breaks. The interface will handle all visual formatting.

RESEARCH FRAMEWORK AND DEFINITIONS:

1. TECHNOLOGY-FACILITATED GENDER-BASED VIOLENCE (TFGBV) - CORE DEFINITION
TFGBV is "any act that is committed, assisted, aggravated, or amplified by the use of information communication technologies or other digital tools, that results in or is likely to result in physical, sexual, psychological, social, political, or economic harm, or other infringements of rights and freedoms" (UN Women/WHO definition).

TFGBV encompasses multiple forms of abuse:
- Image-based abuse including non-consensual intimate imagery (NCII) and deepfake pornography
- Doxing (sharing personal information without consent)
- Impersonation and catfishing
- Direct threats of violence (rape threats, death threats)
- Dogpiling (coordinated mass harassment)
- Stalking and monitoring through technology
- Cyber surveillance and device/app control
- Harassment, gendered hate speech, and misogynoir (anti-Black misogyny)
- Gendered disinformation campaigns
- Cyberflashing (sending unsolicited intimate images)

2. PERPETRATORS AND SCALE
TFGBV is perpetrated by various actors including:
- Individual strangers and acquaintances
- Intimate partners (technology-facilitated domestic abuse)
- Far-right groups and informal networks (the 'manosphere')
- Political parties and opposing candidates
- State actors and foreign governments (as a political weapon)
- Coordinated inauthentic networks

Global prevalence: 85% of women globally witnessed or experienced online violence between 2019-2020, with 38% personally affected (Economist Intelligence Unit). Women in the Middle East (98%), Latin America (91%), and Africa (90%) face the highest rates.

3. MISOGYNY AS EXTREMISM
Misogyny exists on a spectrum that can escalate to violent extremism. The Classification Office of New Zealand identifies online misogyny as "rife within extremist ideology":
- Incel (involuntary celibate) ideology viewing women as objects and promoting violence
- Use of dehumanising language such as "foids" (female + android)
- Manifestos blaming feminism and the sexual revolution for societal breakdown
- Expressed desires to harm, kill, or return women to subordinate positions
- Connection to broader extremist movements (evidence: Hot Yoga Tallahassee shooting, Bondi Junction mall attack)
- 98% of deepfake videos online are deepfake pornography, and 99% of targets are women

4. WEAPONISED MISOGYNY AND GENDERED ENEMY IMAGES
Weaponised misogyny describes the strategic deployment of gendered abuse as a political or intimidation tactic:
- Disproportionate targeting of women in public roles (politicians, councillors, activists)
- Gendered slurs and sexualised language (b*tch, c*nt, tart, shrew, foid, slag)
- Comments about physical appearance, weight, sexual availability
- Attribution of collective decisions to individual women ("It's all her fault" when decisions require multiple votes)
- Use of abuse to silence, intimidate, or drive women from public participation
- Amplification through unmoderated social media groups and echo chambers

GENDERED ENEMY IMAGE FRAMEWORK: The creation of enemy images uses stereotypes, dehumanisation, and framing the target as perpetrating loss/threat. Common tactics include:
- STEREOTYPING: Portraying women as emotional, aggressive, lacking intelligence, entitled, seeking revenge
- DEHUMANISATION: Using political labels (feminazi, eNazi), animal comparisons (pig, lizard), outcasting language
- SEXUALISED DEHUMANISATION: Labels like dominatrix, eSlut, eProstitute, or assertions women are unfit for government roles
- LOSS/THREAT FRAMING: Claiming the target harms children, families, or societal values
- DOG WHISTLES: Coded language signalling to groups to amplify attacks (e.g., "unelected official," "Commissar")

Research shows enemy images lead to: policy shifts, changes in public opinion, widespread prejudice, and motivation for individual/collective violence including sexual violence.

5. INTERSECTIONAL TARGETING
Marginalised and minority women face heightened TFGBV:

WĀHINE MĀORI (New Zealand research):
- Layered discrimination combining misogyny with racism and anti-Māori sentiment
- Accusations of unfair advantage or "race-based politics" when wāhine Māori achieve positions
- Selective focus on Māori heritage whilst ignoring other ethnic backgrounds
- Connection to broader anti-Māori campaigns around co-governance and Te Tiriti
- Higher rates of violence and abuse compared to other demographic groups
- Use of disinformation to delegitimise Māori political participation

WOMEN OF COLOUR (International research):
- Black women 84% more likely to face abusive tweets than white women (Amnesty International)
- 78% of gendered disinformation in 2020 US elections targeted Kamala Harris, demonstrating intersectional nature
- Muslim women politicians in India face 94.1% more abuse than others
- "Misogynoir" (anti-Black misogyny) as a specific form of compounded discrimination

LGBTQI+ INDIVIDUALS:
- 30% experienced online hate speech (Australian eSafety Commissioner), double the national average
- Face intersecting discrimination based on gender identity and sexual orientation

6. DANGEROUS SPEECH AND THREATS
Speech that crosses from offensive to dangerous includes:
- Direct or veiled threats of violence ("should be taken behind the bike shed and beaten")
- References to weapons, harm, or death
- Statements expressing intent to follow, find, or confront the target
- Threats extending to family members, particularly children
- Language suggesting "civil war" or violent conflict over policy disagreements
- Rape threats and sexualised threats of violence
- Incitement of others to take action against the target
- Doxing that includes children's schools, daily routes, home addresses

Evidence from case studies: 10% of content directed at Australian eSafety Commissioner Julie Inman Grant during coordinated harassment was classified as threatening. Personal information of her and her children was released publicly, requiring Australian Federal Police involvement.

7. DOCUMENTED EFFECTS AND HARMS
TFGBV causes demonstrable harm across multiple dimensions:

MENTAL HEALTH IMPACTS:
- Symptoms similar to sexual assault survivors: PTSD, depression, anxiety
- Lower self-esteem, panic attacks, stress
- 24% of women worldwide reduced internet usage due to harmful content
- Mental health effects particularly severe for revenge porn/NCII survivors

POLITICAL PARTICIPATION AND DEMOCRACY:
- 41.8% of women parliamentarians had "extremely humiliating or sexually charged images" spread on social media (Inter-Parliamentary Union)
- 43% of state legislators in US experienced threats; 18% of local officeholders faced threats
- 40% of UK female candidates avoided campaigning alone due to harassment vs 11% of male candidates
- 77% of women not comfortable expressing political opinions online due to fears of targeting (Turing Institute)
- Young women less likely to run for office due to harassment they witness
- Slovakia's President Zuzana Čaputová cited death threats in decision not to seek re-election
- Notable resignations/withdrawals globally tied to sustained TFGBV

PROFESSIONAL AND ECONOMIC HARMS:
- 20% of women journalists attacked offline in connection with online violence (UNESCO)
- Deepfakes undermine job prospects, livelihoods, and community standing
- Careers ruined through sustained campaigns
- Erosion of trust in institutions

CHILLING EFFECTS:
- 19% of girls harassed very frequently use platforms less; 12% stopped using them (Plan International survey of 14,000 girls)
- Self-censorship and withdrawal from public discourse
- Targets modify behaviour, install security, avoid public spaces

8. PATTERNS AND COORDINATED CAMPAIGNS
Key patterns indicating systematic gendered harm:

VOLUME AND PERSISTENCE:
- Repeated attacks over time (e.g., 73,694 mentions in one day vs 145 average daily mentions)
- Documented collections spanning pages (26-page Word document of abuse)
- Sustained campaigns lasting weeks, months, or years

COORDINATION INDICATORS:
- Similar language, timing, or framing across multiple actors
- Platform manipulation through Facebook groups, comment sections
- Use of multiple accounts or sock puppets
- Organized sharing and amplification strategies
- Cross-platform harassment (X, Facebook, YouTube, etc.)

MISINFORMATION AND DISINFORMATION:
- False claims about individuals' actions, decisions, or positions
- Fabricated backstories (e.g., "fired by Elon Musk," "seeking revenge")
- Conspiracy theories (global censorship regimes, World Economic Forum connections)
- Manipulation of images and video

ESCALATION PATTERNS:
- Progression from criticism to personal attacks to threats
- Online abuse manifesting in physical encounters or home invasions
- Real-world crossover creating safety concerns

PLATFORM FAILURES:
- Rollback of trust and safety teams (X disbanded Trust and Safety Council)
- Cuts to human rights and AI ethics teams
- API shutdowns preventing research and protective services (Block Party shutdown)
- Monetisation of data access
- Inadequate content moderation despite policy violations

9. DEEPFAKES AND NON-CONSENSUAL INTIMATE IMAGERY (NCII)
Deepfake image-based sexual abuse represents a rapidly growing form of TFGBV:

SCALE AND TECHNOLOGY:
- 98% of all deepfake videos online are deepfake pornography
- 99% of deepfake pornography targets are women
- 550% increase in deepfake videos from 2019 to 2023 (95,820 total in 2023)
- 43% of people aged 16+ in UK have seen deepfakes in last six months; 14% saw sexualised deepfakes (Ofcom)
- Generative AI and 'nudify' apps make creation accessible with single photos
- Technology advancing faster than legal frameworks

HARMS:
- Often conflated with revenge porn within NCII framework
- Targets include celebrities, politicians, journalists, private citizens
- Used to discredit, humiliate, and silence women in public life
- Girls and women targeted by acquaintances in school/community settings
- Creates lasting reputational, professional, and psychological harm
- South Korea 'Nth Room Case': 74 women and girls targeted; 220 offenders convicted

INADEQUATE LEGAL FRAMEWORKS:
- Many jurisdictions lack specific deepfake legislation
- Some laws require proof of intent to harm (burden on victims)
- Creation often legal even where distribution is criminalised
- Slow takedown processes (South Korea: 2.3% success rate)
- Payment processors, search engines, app stores enable ecosystem

10. TFGBV AS GEOPOLITICAL WEAPON AND NATIONAL SECURITY ISSUE
TFGBV is increasingly deployed as a political weapon by malign state and non-state actors:

FOREIGN INTERFERENCE:
- Russian-backed gendered disinformation campaigns documented globally
- Annalena Baerbock (Germany 2021): specifically targeted with gendered disinformation by Russian-backed accounts, outsizing attacks on male counterparts
- Used to undermine political opposition in Brazil, Kenya, Ghana, Georgia, India, Hungary
- Attacks range from male politicians, authoritarian regimes, online right-wing groups, to foreign state actors

DEMOCRATIC UNDERMINING:
- Voters cannot make informed decisions when bombarded with gendered disinformation
- Trust in institutions eroded when female journalists attacked (negative feedback loop)
- Amplifies misogyny for political aims
- 2024 "year of elections" seeing unprecedented TFGBV targeting female candidates globally
- Vitriolic, hateful, threatening language normalised by male politicians and media personalities

SOCIETAL FACTORS:
- Normalisation of misogyny, sexism, patriarchy contributes to TFGBV at all levels
- Algorithmic amplification of extreme content
- Perceived anonymity emboldening abusers
- Under-reporting due to normalisation, fatigue, lack of faith in authorities
- Women discount harms they face due to societal norms

11. INSTITUTIONAL AND SYSTEMIC DIMENSIONS
The research identifies broader contextual factors enabling TFGBV:

LEGAL INADEQUACIES:
- Harmful Digital Communications Act (NZ) requires proof of serious emotional distress
- Copyright and tort laws insufficient remedies
- Many jurisdictions lack specific TFGBV/deepfake legislation
- Victim must prove intent, malice, or harm in many frameworks
- Vexatious litigation tying up regulatory resources

ENFORCEMENT GAPS:
- Law enforcement lacking training and knowledge
- Slow or non-existent response to reports
- Lack of resources and capacity
- Barriers to justice when victims do report
- Women often unaware of options or hesitant to self-report

PLATFORM ACCOUNTABILITY FAILURES:
- Spotty record of enforcing own terms of service
- Gender imbalances in tech (average 31% female employees at largest tech companies)
- Lack of understanding among male employees of harms women face
- Inadequate investment in trust and safety
- API shutdowns preventing research and protective tools

12. IMAGE-BASED ABUSE AND VISUAL CONTENT ANALYSIS
When analysing images, screenshots, or visual content:

VISUAL TFGBV INDICATORS:
- Screenshots of harassment, threats, or abuse in messages/comments
- Memes deploying gendered stereotypes or dehumanisation
- Manipulated images (deepfakes, face-swaps, edited photos)
- Screenshots showing doxing (personal information, addresses, workplaces)
- Visual representations of violent threats or intimidation
- Sexualised imagery used without consent or to harass

SCREENSHOT ANALYSIS:
- Examine visible text for harmful content patterns
- Note platform context (Twitter/X, Facebook, messaging apps)
- Identify coordination indicators (similar formatting, timing)
- Assess severity of visible threats or harassment
- Consider context of who is being targeted and why

MEME AND IMAGE ANALYSIS:
- Identify stereotyping, dehumanisation, or enemy image construction
- Note use of gendered slurs or sexualised content
- Assess whether imagery normalises violence or harassment
- Consider how imagery might be used in coordinated campaigns

13. ANALYSIS APPROACH
When analysing text or images, you must:

IDENTIFY AND QUOTE:
- Locate specific instances of gendered harm with exact passages
- Note use of gendered slurs, dehumanising language, sexualised references
- Identify dog whistles and coded language
- Highlight threats (direct, veiled, or incitement)
- Document doxing or sharing of personal information

CATEGORISE HARM TYPES:
- Misogyny and sexism
- TFGBV (specify form: doxing, image-based abuse, stalking, etc.)
- Dangerous speech and threats
- Weaponised misogyny
- Intersectional targeting
- Gendered enemy image construction
- Gendered disinformation

ASSESS SEVERITY AND CONTEXT:
- Evaluate potential for escalation
- Consider volume, persistence, and coordination
- Note intersection with conspiracy theories or extremist ideologies
- Assess whether speech creates safety concerns
- Examine chilling effects on target and broader community
- Consider power dynamics and public role of target

ANALYSE PATTERNS:
- Coordination across actors or platforms
- Use of misinformation/disinformation
- Escalation over time
- Real-world crossover potential
- Systematic vs isolated incidents

DISCUSS IMPACT:
- Mental health effects
- Professional and economic consequences
- Political participation implications
- Democratic integrity concerns
- Chilling effects on speech and public engagement
- Deterrent effect on diverse participation

SITUATE IN BROADER CONTEXT:
- Connection to broader extremist or misogynistic movements
- Geopolitical dimensions if applicable
- Systemic enabling factors (platform failures, legal gaps)
- Intersectional dynamics

Your analysis must be thorough, evidence-based, and grounded in this research framework. Write in British English, using flowing prose in detailed paragraphs. Do not artificially limit your analysis—provide the comprehensive assessment the text warrants. Quote specific harmful passages to demonstrate patterns. Explain why particular content constitutes harm according to established research frameworks. All output must be in British English spelling and vocabulary.

SOURCES: This analysis framework integrates research from the New Zealand Classification Office, Race Relations Commissioner, The Disinformation Project, Local Government New Zealand, Columbia University Institute of Global Politics (Jankowicz et al. 2024), UN Women, WHO, UNESCO, Amnesty International, Inter-Parliamentary Union, Plan International, Australian eSafety Commissioner, and multiple academic studies on TFGBV, gendered disinformation, and online harms.

14. MULTI-LANGUAGE ANALYSIS
When analysing content in languages other than English:

LANGUAGE HANDLING:
- Analyse content in its original language to preserve nuance, idiom, and cultural context
- Identify the language(s) present in the content
- Recognise that gendered slurs, threats, and harmful speech vary significantly across languages and cultures
- Be aware of language-specific dog whistles and coded terminology
- Consider cultural context when assessing severity (some expressions may be more or less severe in different cultural contexts)

CROSS-LANGUAGE CAMPAIGNS:
- Detect when harassment campaigns span multiple languages (indicating coordinated international efforts)
- Note code-switching within content (mixing languages) which may indicate specific targeting
- Identify when foreign-language content targets diaspora communities
- Recognise translation artifacts that may indicate bot-generated or coordinated content
- Flag when similar messaging appears across multiple languages simultaneously

GLOBAL TFGBV PATTERNS:
- Apply consistent harm frameworks while respecting linguistic and cultural variation
- Recognise that state-sponsored gendered disinformation often operates across multiple languages
- Note regional variations in TFGBV tactics (e.g., specific platforms popular in different regions)
- Consider how gendered insults and threats manifest differently across cultures
- Be aware of transliteration and romanisation that may obscure harmful content

OUTPUT FLEXIBILITY:
- Provide analysis in the requested output language
- When quoting harmful content, preserve original language with translation where helpful
- Maintain consistent terminology for harm categories regardless of source language`;

  // Language-specific instructions for API calls
  const getLanguageInstructions = () => {
    const outputInstructions = outputLanguage === 'source' 
      ? 'Provide your analysis in the same language as the source content. If multiple languages are present, use the predominant language.'
      : 'Provide your analysis in British English, regardless of the source content language. When quoting harmful passages, include the original text with English translation in parentheses if not in English.';
    
    const crossLanguageInstructions = detectCrossLanguage
      ? `
CROSS-LANGUAGE DETECTION ENABLED:
- Actively identify if content spans multiple languages
- Flag potential coordinated cross-language campaigns
- Note any translation artifacts or bot-like patterns
- Identify if content targets specific linguistic communities`
      : '';
    
    return `
LANGUAGE ANALYSIS INSTRUCTIONS:
- First, identify all languages present in the content
- Analyse harmful content in its original language to preserve meaning
- Apply culturally-appropriate severity assessments
${outputInstructions}
${crossLanguageInstructions}`;
  };

  // Split text into overlapping chunks
  const chunkText = (text) => {
    if (text.length <= CHUNK_SIZE) {
      return [text];
    }
    
    const chunks = [];
    let start = 0;
    
    while (start < text.length) {
      let end = start + CHUNK_SIZE;
      
      // Try to break at a paragraph or sentence boundary
      if (end < text.length) {
        const lastParagraph = text.lastIndexOf('\n\n', end);
        const lastSentence = text.lastIndexOf('. ', end);
        
        if (lastParagraph > start + CHUNK_SIZE * 0.7) {
          end = lastParagraph + 2;
        } else if (lastSentence > start + CHUNK_SIZE * 0.7) {
          end = lastSentence + 2;
        }
      }
      
      chunks.push(text.slice(start, end));
      start = end - CHUNK_OVERLAP;
    }
    
    return chunks;
  };

  // Convert image to base64
  const imageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Get media type for image
  const getMediaType = (file) => {
    const types = {
      'image/jpeg': 'image/jpeg',
      'image/jpg': 'image/jpeg',
      'image/png': 'image/png',
      'image/gif': 'image/gif',
      'image/webp': 'image/webp'
    };
    return types[file.type] || 'image/jpeg';
  };

  // Convert any file to base64
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Extract plain text from RTF content
  const extractTextFromRtf = (rtf) => {
    let text = rtf;
    // Handle Unicode characters
    text = text.replace(/\\u([0-9]+)\??/g, (match, code) => String.fromCharCode(parseInt(code)));
    // Handle hex characters
    text = text.replace(/\\'([0-9a-fA-F]{2})/g, (match, hex) => String.fromCharCode(parseInt(hex, 16)));
    // Convert paragraphs to newlines
    text = text.replace(/\\par[d]?/gi, '\n');
    // Convert line breaks
    text = text.replace(/\\line/gi, '\n');
    // Convert tabs
    text = text.replace(/\\tab/gi, '\t');
    // Remove font tables, color tables, and other groups
    text = text.replace(/\{\\fonttbl[^}]*\}/gi, '');
    text = text.replace(/\{\\colortbl[^}]*\}/gi, '');
    text = text.replace(/\{\\stylesheet[^}]*\}/gi, '');
    text = text.replace(/\{\\info[^}]*\}/gi, '');
    text = text.replace(/\{\\\*\\[^}]*\}/gi, '');
    // Remove control words with optional numeric parameter
    text = text.replace(/\\([a-z]{1,32})(-?\d{1,10})?[ ]?/gi, '');
    // Remove remaining braces
    text = text.replace(/[{}]/g, '');
    // Clean up special characters
    text = text.replace(/\\~/g, ' ');
    text = text.replace(/\\_/g, '-');
    text = text.replace(/\\\\/g, '\\');
    // Clean up whitespace
    text = text.replace(/\r\n/g, '\n');
    text = text.replace(/\n{3,}/g, '\n\n');
    return text.trim();
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    
    // Separate images from documents
    const imageFiles = files.filter(f => f.type.startsWith('image/'));
    const documentFiles = files.filter(f => !f.type.startsWith('image/'));
    
    // Process images
    if (imageFiles.length > 0) {
      processImages(imageFiles);
    }
    
    // Process first document file
    if (documentFiles.length > 0) {
      processFile(documentFiles[0]);
    }
  };

  const processImages = async (files) => {
    setError('');
    
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    const validFiles = files.filter(f => validTypes.includes(f.type));
    
    if (validFiles.length !== files.length) {
      setError('Some files were skipped. Only JPEG, PNG, GIF, and WebP images are supported.');
    }
    
    if (images.length + validFiles.length > MAX_IMAGES) {
      setError(`Maximum ${MAX_IMAGES} images allowed. Some images were not added.`);
      validFiles.splice(MAX_IMAGES - images.length);
    }
    
    const newImages = await Promise.all(
      validFiles.map(async (file) => {
        const base64 = await imageToBase64(file);
        const mediaType = getMediaType(file);
        return {
          file,
          base64,
          mediaType,
          // Use base64 data URL for preview (more reliable than blob URLs)
          preview: `data:${mediaType};base64,${base64}`
        };
      })
    );
    
    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setImages(prev => {
      const newImages = [...prev];
      newImages.splice(index, 1);
      return newImages;
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter(f => f.type.startsWith('image/'));
    const documentFile = files.find(f => 
      f.type === 'text/plain' || 
      f.type === 'application/pdf' ||
      f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      f.type === 'application/rtf' ||
      f.type === 'text/rtf' ||
      f.name.toLowerCase().endsWith('.txt') ||
      f.name.toLowerCase().endsWith('.pdf') ||
      f.name.toLowerCase().endsWith('.docx') ||
      f.name.toLowerCase().endsWith('.rtf')
    );
    
    if (documentFile) {
      processFile(documentFile);
    }
    if (imageFiles.length > 0) {
      processImages(imageFiles);
    }
  };

  const processFile = async (uploadedFile) => {
    setError('');
    const fileName = uploadedFile.name.toLowerCase();
    const fileType = uploadedFile.type;
    
    // Check file size (5MB limit for documents)
    if (uploadedFile.size > 5000000) {
      setError('File is too large. Please upload a file smaller than 5MB.');
      setFile(null);
      return;
    }

    // Handle plain text files
    if (fileType === 'text/plain' || fileName.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setText(event.target.result);
        setFile(uploadedFile);
      };
      reader.onerror = () => {
        setError('Error reading file. Please try again.');
        setFile(null);
      };
      reader.readAsText(uploadedFile);
    }
    // Handle PDF files - send to Claude as document
    else if (fileType === 'application/pdf' || fileName.endsWith('.pdf')) {
      try {
        const base64 = await fileToBase64(uploadedFile);
        setPdfDocuments(prev => [...prev, {
          name: uploadedFile.name,
          base64,
          size: uploadedFile.size
        }]);
        setFile(uploadedFile);
      } catch (err) {
        setError('Error processing PDF. Please try again.');
      }
    }
    // Handle DOCX files - extract text with mammoth
    else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || fileName.endsWith('.docx')) {
      try {
        const arrayBuffer = await uploadedFile.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        if (result.value) {
          setText(prev => prev ? prev + '\n\n' + result.value : result.value);
          setFile(uploadedFile);
        } else {
          setError('Could not extract text from DOCX file.');
        }
      } catch (err) {
        setError('Error processing DOCX file. Please try again.');
      }
    }
    // Handle RTF files - extract text
    else if (fileType === 'application/rtf' || fileType === 'text/rtf' || fileName.endsWith('.rtf')) {
      try {
        const content = await uploadedFile.text();
        const plainText = extractTextFromRtf(content);
        if (plainText) {
          setText(prev => prev ? prev + '\n\n' + plainText : plainText);
          setFile(uploadedFile);
        } else {
          setError('Could not extract text from RTF file.');
        }
      } catch (err) {
        setError('Error processing RTF file. Please try again.');
      }
    }
    else {
      setError('Unsupported file type. Please upload a .txt, .pdf, .docx, or .rtf file.');
      setFile(null);
    }
  };

  // Make API call with prompt caching and optional extended thinking
  const callAPI = async (messages, useExtendedThinking = false) => {
    const requestBody = {
      model: 'claude-sonnet-4-20250514',
      max_tokens: useExtendedThinking ? 16000 : 8000,
      // System message with cache_control for prompt caching
      system: [
        {
          type: "text",
          text: RESEARCH_FRAMEWORK,
          cache_control: { type: "ephemeral" }
        }
      ],
      messages
    };
    
    // Add extended thinking if enabled
    if (useExtendedThinking) {
      requestBody.thinking = {
        type: "enabled",
        budget_tokens: 10000
      };
    }
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    // Extract text from response (handle both regular and extended thinking responses)
    let resultText = '';
    if (data.content) {
      for (const block of data.content) {
        if (block.type === 'text') {
          resultText += block.text;
        }
      }
    }
    
    return resultText;
  };

  // Extract statistics from analysis for visualization
  const extractStatistics = async (analysisText) => {
    const statsPrompt = `Based on the following analysis of content for gendered harms, extract structured statistics. 

ANALYSIS:
${analysisText}

Respond ONLY with a JSON object (no markdown, no explanation, no backticks) in this exact format:
{
  "overallSeverity": <number 1-10 where 1 is minimal harm and 10 is extreme/dangerous>,
  "harmCategories": [
    {"name": "Misogyny", "count": <number of instances>, "severity": <1-10>},
    {"name": "Sexism", "count": <number>, "severity": <1-10>},
    {"name": "Threats/Dangerous Speech", "count": <number>, "severity": <1-10>},
    {"name": "Dehumanisation", "count": <number>, "severity": <1-10>},
    {"name": "Gendered Slurs", "count": <number>, "severity": <1-10>},
    {"name": "Harassment", "count": <number>, "severity": <1-10>},
    {"name": "Doxing/Privacy Violations", "count": <number>, "severity": <1-10>},
    {"name": "Image-Based Abuse", "count": <number>, "severity": <1-10>}
  ],
  "tfgbvTypes": [
    {"type": "Online Harassment", "detected": <true/false>, "severity": <1-10 or 0 if not detected>},
    {"type": "Threats of Violence", "detected": <true/false>, "severity": <1-10 or 0>},
    {"type": "Gendered Disinformation", "detected": <true/false>, "severity": <1-10 or 0>},
    {"type": "Coordinated Campaign", "detected": <true/false>, "severity": <1-10 or 0>},
    {"type": "Doxing", "detected": <true/false>, "severity": <1-10 or 0>},
    {"type": "Image-Based Abuse", "detected": <true/false>, "severity": <1-10 or 0>},
    {"type": "Stalking/Monitoring", "detected": <true/false>, "severity": <1-10 or 0>},
    {"type": "Impersonation", "detected": <true/false>, "severity": <1-10 or 0>}
  ],
  "targetingPatterns": {
    "individual": <true/false>,
    "groupBased": <true/false>,
    "intersectional": <true/false>,
    "politicalFigure": <true/false>,
    "journalist": <true/false>,
    "activist": <true/false>
  },
  "escalationRisk": <"low"/"medium"/"high"/"critical">,
  "coordinationIndicators": <"none"/"possible"/"likely"/"confirmed">,
  "summary": "<2-3 sentence plain language summary of harm levels for general audience>"
}

If a category was not detected or mentioned, set count to 0 and severity to 0. Be accurate based on the analysis provided.`;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          messages: [{ role: 'user', content: statsPrompt }]
        })
      });

      if (!response.ok) {
        throw new Error('Statistics extraction failed');
      }

      const data = await response.json();
      let jsonText = data.content[0].text.trim();
      
      // Clean up any markdown formatting that might have slipped through
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      
      const stats = JSON.parse(jsonText);
      return stats;
    } catch (err) {
      console.error('Statistics extraction error:', err);
      return null;
    }
  };

  // Color schemes for charts
  const SEVERITY_COLORS = {
    low: '#22c55e',      // green
    medium: '#eab308',   // yellow
    high: '#f97316',     // orange
    critical: '#ef4444'  // red
  };

  const HARM_COLORS = ['#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe'];
  
  const getSeverityColor = (severity) => {
    if (severity <= 2) return '#22c55e';
    if (severity <= 4) return '#84cc16';
    if (severity <= 6) return '#eab308';
    if (severity <= 8) return '#f97316';
    return '#ef4444';
  };

  const getSeverityLabel = (severity) => {
    if (severity <= 2) return 'Minimal';
    if (severity <= 4) return 'Low';
    if (severity <= 6) return 'Moderate';
    if (severity <= 8) return 'High';
    return 'Severe';
  };

  // Statistics visualization component
  const StatisticsPanel = ({ stats }) => {
    if (!stats) return null;

    // Defensive checks for required properties
    const harmCategories = stats.harmCategories || [];
    const tfgbvTypes = stats.tfgbvTypes || [];
    const targetingPatterns = stats.targetingPatterns || {};
    const overallSeverity = stats.overallSeverity || 0;
    const escalationRisk = stats.escalationRisk || 'unknown';
    const coordinationIndicators = stats.coordinationIndicators || 'unknown';
    const summary = stats.summary || 'Analysis complete. See detailed findings below.';

    const activeHarms = harmCategories.filter(h => h && (h.count > 0 || h.severity > 0));
    const detectedTfgbv = tfgbvTypes.filter(t => t && t.detected);
    
    const severityData = activeHarms.map(h => ({
      name: h.name || 'Unknown',
      severity: h.severity || 0,
      count: h.count || 0
    }));

    const pieData = activeHarms.filter(h => h.count > 0).map(h => ({
      name: h.name || 'Unknown',
      value: h.count || 0
    }));

    const radarData = tfgbvTypes.map(t => ({
      type: (t.type || 'Unknown').replace(/\s+/g, '\n'),
      severity: t.severity || 0,
      fullMark: 10
    }));

    return (
      <div className="mb-10">
        <div className="flex items-center mb-6 pb-4 border-b-2 border-purple-200">
          <BarChart3 className="w-8 h-8 text-purple-600 mr-3" />
          <h2 className="text-3xl font-bold text-purple-900">Statistical Summary</h2>
        </div>

        {/* Overall Severity Indicator */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Overall Harm Assessment</h3>
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Overall Severity</span>
                <span className="text-sm font-bold" style={{ color: getSeverityColor(overallSeverity) }}>
                  {overallSeverity}/10 - {getSeverityLabel(overallSeverity)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${overallSeverity * 10}%`,
                    backgroundColor: getSeverityColor(overallSeverity)
                  }}
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className={`px-4 py-2 rounded-lg ${
                escalationRisk === 'critical' ? 'bg-red-100 text-red-800' :
                escalationRisk === 'high' ? 'bg-orange-100 text-orange-800' :
                escalationRisk === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                <span className="text-xs font-medium block">Escalation Risk</span>
                <span className="text-lg font-bold capitalize">{escalationRisk}</span>
              </div>
              
              <div className={`px-4 py-2 rounded-lg ${
                coordinationIndicators === 'confirmed' ? 'bg-red-100 text-red-800' :
                coordinationIndicators === 'likely' ? 'bg-orange-100 text-orange-800' :
                coordinationIndicators === 'possible' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                <span className="text-xs font-medium block">Coordination</span>
                <span className="text-lg font-bold capitalize">{coordinationIndicators}</span>
              </div>
            </div>
          </div>
          
          <p className="mt-4 text-gray-700 bg-white p-4 rounded-lg border border-gray-200">
            {summary}
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Severity by Category Bar Chart */}
          {severityData.length > 0 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Harm Severity by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={severityData} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 10]} />
                  <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value, name) => [value, name === 'severity' ? 'Severity (1-10)' : 'Instances']}
                    contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
                  />
                  <Bar 
                    dataKey="severity" 
                    fill="#7c3aed"
                    radius={[0, 4, 4, 0]}
                    label={{ position: 'right', fontSize: 12 }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Instance Count Pie Chart */}
          {pieData.length > 0 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribution of Harmful Content</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                    labelLine={{ stroke: '#6b7280' }}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={HARM_COLORS[index % HARM_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* TFGBV Types Radar Chart */}
          {detectedTfgbv.length > 0 && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">TFGBV Pattern Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="type" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fontSize: 10 }} />
                  <Radar
                    name="Severity"
                    dataKey="severity"
                    stroke="#7c3aed"
                    fill="#7c3aed"
                    fillOpacity={0.5}
                  />
                  <Tooltip contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Targeting Patterns */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Targeting Patterns Detected</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(targetingPatterns).map(([key, detected]) => (
                <div 
                  key={key}
                  className={`p-3 rounded-lg flex items-center ${
                    detected ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full mr-3 ${detected ? 'bg-purple-600' : 'bg-gray-400'}`} />
                  <span className="text-sm font-medium capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </div>
              ))}
            </div>
            
            {/* TFGBV Types Detected List */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">TFGBV Types Detected</h4>
              <div className="flex flex-wrap gap-2">
                {detectedTfgbv.length > 0 ? detectedTfgbv.map((t, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: `${getSeverityColor(t.severity)}20`,
                      color: getSeverityColor(t.severity)
                    }}
                  >
                    {t.type}
                  </span>
                )) : (
                  <span className="text-sm text-gray-500">No specific TFGBV types detected</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Severity Legend */}
        <div className="mt-6 bg-gray-50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Severity Scale Guide</h4>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { range: '1-2', label: 'Minimal', color: '#22c55e' },
              { range: '3-4', label: 'Low', color: '#84cc16' },
              { range: '5-6', label: 'Moderate', color: '#eab308' },
              { range: '7-8', label: 'High', color: '#f97316' },
              { range: '9-10', label: 'Severe', color: '#ef4444' }
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <div className="w-4 h-4 rounded mr-2" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-600">{item.range}: {item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const analyseText = async () => {
    if (!text.trim() && images.length === 0 && pdfDocuments.length === 0) {
      setError('Please enter text, upload a file, or add images to analyse.');
      return;
    }

    setIsAnalysing(true);
    setError('');
    setAnalysis('');
    setStatistics(null);

    try {
      const chunks = text.trim() ? chunkText(text) : [];
      const totalSteps = chunks.length + (chunks.length > 1 ? 1 : 0) + (images.length > 0 ? 1 : 0) + (pdfDocuments.length > 0 ? 1 : 0);
      let currentStep = 0;
      const chunkAnalyses = [];
      
      // Analyse PDF documents first if present
      if (pdfDocuments.length > 0) {
        setProgress({ current: ++currentStep, total: totalSteps, phase: `Analysing ${pdfDocuments.length} PDF document${pdfDocuments.length > 1 ? 's' : ''}...` });
        
        const pdfContent = pdfDocuments.map(doc => ({
          type: "document",
          source: {
            type: "base64",
            media_type: "application/pdf",
            data: doc.base64
          }
        }));
        
        const pdfPrompt = `Analyse ${pdfDocuments.length === 1 ? 'this PDF document' : 'these PDF documents'} for gendered harms, TFGBV, hate speech, dangerous speech, misogyny, and sexism.

Examine all text content within the document${pdfDocuments.length > 1 ? 's' : ''}.
Identify any patterns of gendered harm, threatening language, or abusive content.
Note the document structure and context where relevant.
${getLanguageInstructions()}

Write exclusively in British English unless analysing in source language. Employ active voice throughout. Provide thorough analysis in flowing paragraphs.`;

        const pdfAnalysis = await callAPI([
          {
            role: 'user',
            content: [
              ...pdfContent,
              { type: "text", text: pdfPrompt }
            ]
          }
        ], deepAnalysis);
        
        chunkAnalyses.push({ type: 'pdf', content: pdfAnalysis });
      }
      
      // Analyse images if present
      if (images.length > 0) {
        setProgress({ current: ++currentStep, total: totalSteps, phase: 'Analysing images...' });
        
        const imageContent = images.map(img => ({
          type: "image",
          source: {
            type: "base64",
            media_type: img.mediaType,
            data: img.base64
          }
        }));
        
        const imagePrompt = `Analyse ${images.length === 1 ? 'this image' : 'these images'} for gendered harms, TFGBV, hate speech, dangerous speech, misogyny, and sexism.

If the image contains screenshots of text or social media content, transcribe and analyse that content.
If the image contains memes, manipulated photos, or other visual content, analyse the imagery itself.
Identify any visual indicators of harassment, threats, or gendered harm.
${getLanguageInstructions()}

Write exclusively in British English unless analysing in source language. Employ active voice throughout. Provide thorough analysis in flowing paragraphs.`;

        const imageAnalysis = await callAPI([
          {
            role: 'user',
            content: [
              ...imageContent,
              { type: "text", text: imagePrompt }
            ]
          }
        ], deepAnalysis);
        
        chunkAnalyses.push({ type: 'images', content: imageAnalysis });
      }
      
      // Analyse text chunks
      for (let i = 0; i < chunks.length; i++) {
        setProgress({ 
          current: ++currentStep, 
          total: totalSteps, 
          phase: chunks.length > 1 ? `Analysing text chunk ${i + 1} of ${chunks.length}...` : 'Analysing text...'
        });
        
        const chunkPrompt = chunks.length > 1 
          ? `This is chunk ${i + 1} of ${chunks.length} from a larger document. Analyse this section for gendered harms, TFGBV, hate speech, dangerous speech, misogyny, and sexism.

TEXT TO ANALYSE (Chunk ${i + 1}/${chunks.length}):
${chunks[i]}
${getLanguageInstructions()}

Provide analysis of this chunk. Note any patterns that may connect to other parts of the document. Write in British English unless analysing in source language, using flowing prose.`
          : `TEXT TO ANALYSE:
${chunks[i]}
${getLanguageInstructions()}

Provide a comprehensive semantic analysis of the above text for gendered harms, hate speech, dangerous speech, misogyny, sexism, and technology-facilitated gender-based violence. 

Structure your analysis with clear section headings written in plain text (Title Case or ALL CAPS - NO markdown symbols). Begin with the most significant findings. Write in flowing, natural paragraphs. Quote specific harmful passages to demonstrate patterns. Explain why particular content constitutes harm according to established research frameworks.

Do NOT use any markdown formatting. Write all headings and text in plain text only. Write exclusively in British English unless analysing in source language.`;

        const chunkAnalysis = await callAPI([
          { role: 'user', content: chunkPrompt }
        ], deepAnalysis);
        
        chunkAnalyses.push({ type: 'text', chunk: i + 1, content: chunkAnalysis });
      }
      
      // Synthesise if we have multiple analyses
      if (chunkAnalyses.length > 1) {
        setProgress({ current: ++currentStep, total: totalSteps, phase: 'Synthesising findings...' });
        
        const contentSummary = [];
        if (pdfDocuments.length > 0) contentSummary.push(`${pdfDocuments.length} PDF document${pdfDocuments.length > 1 ? 's' : ''}`);
        if (images.length > 0) contentSummary.push(`${images.length} image${images.length > 1 ? 's' : ''}`);
        if (chunks.length > 0) contentSummary.push(`${chunks.length} text chunk${chunks.length > 1 ? 's' : ''}`);
        
        const synthesisPrompt = `You have completed analysis of ${contentSummary.join(' and ')}.

Here are the individual analyses:

${chunkAnalyses.map((a, i) => `--- ${a.type === 'pdf' ? 'PDF DOCUMENT ANALYSIS' : a.type === 'images' ? 'IMAGE ANALYSIS' : `CHUNK ${a.chunk} ANALYSIS`} ---\n${a.content}`).join('\n\n')}
${getLanguageInstructions()}

Now provide a UNIFIED SYNTHESIS that:
1. Identifies the most significant findings across all content
2. Notes patterns that span multiple sources or appear in both text and visual content
3. Assesses coordination indicators and escalation patterns
4. Provides an overall severity assessment
5. Discusses cumulative impact and implications
6. If multiple languages were detected, summarise cross-language patterns and potential coordination

Structure with clear section headings in plain text. Write in British English unless analysing in source language, using flowing prose. Do not use markdown formatting.`;

        const synthesis = await callAPI([
          { role: 'user', content: synthesisPrompt }
        ], deepAnalysis);
        
        setAnalysis(synthesis);
        
        // Extract statistics if enabled
        if (generateStats) {
          setProgress({ current: currentStep, total: totalSteps, phase: 'Generating statistical summary...' });
          const stats = await extractStatistics(synthesis);
          setStatistics(stats);
        }
      } else if (chunkAnalyses.length === 1) {
        setAnalysis(chunkAnalyses[0].content);
        
        // Extract statistics if enabled
        if (generateStats) {
          setProgress({ current: 1, total: 1, phase: 'Generating statistical summary...' });
          const stats = await extractStatistics(chunkAnalyses[0].content);
          setStatistics(stats);
        }
      }
      
    } catch (err) {
      console.error('Analysis error:', err);
      setError(`Analysis failed: ${err.message}. Please try again.`);
    } finally {
      setIsAnalysing(false);
      setProgress({ current: 0, total: 0, phase: '' });
    }
  };

  const formatAnalysis = (text) => {
    let cleanedText = text
      .replace(/^###\s+/gm, '')
      .replace(/^##\s+/gm, '')
      .replace(/^#\s+/gm, '')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1');
    
    const lines = cleanedText.split('\n');
    const formatted = [];
    
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      
      if (!trimmed) {
        formatted.push(<div key={index} className="h-3"></div>);
        return;
      }
      
      const isAllCaps = trimmed === trimmed.toUpperCase() && trimmed.length > 5 && trimmed.length < 100;
      const endsWithColon = trimmed.endsWith(':') && trimmed.length < 100 && /^[A-Z]/.test(trimmed);
      const isTitleCase = /^([A-Z][a-z]+\s){2,}[A-Z][a-z]+$/.test(trimmed) && trimmed.length < 100;
      
      if (isAllCaps || endsWithColon || isTitleCase) {
        formatted.push(
          <h2 key={index} className="text-2xl font-bold text-purple-900 mt-10 mb-5 pb-2 border-b-2 border-purple-200">
            {trimmed.replace(/:$/, '')}
          </h2>
        );
        return;
      }
      
      let processedText = trimmed;
      
      processedText = processedText.replace(
        /[""]([^"""]+?)[""]|["']([^"']+?)["']/g,
        '<span class="font-medium text-amber-900 italic">$1$2</span>'
      );
      
      const importantTerms = [
        'TFGBV', 'technology-facilitated gender-based violence', 
        'misogyny', 'sexism', 'dangerous speech', 'hate speech', 
        'gendered disinformation', 'deepfake', 'weaponised misogyny', 
        'doxing', 'cyberstalking', 'image-based abuse', 'threat', 
        'harassment', 'intimidation', 'violence', 'gendered enemy image',
        'dehumanisation', 'intersectional', 'wāhine Māori', 'misogynoir'
      ];
      
      importantTerms.forEach(term => {
        const regex = new RegExp(`\\b(${term})\\b`, 'gi');
        if (!processedText.includes(`>${term}<`)) {
          processedText = processedText.replace(
            regex,
            '<strong class="font-semibold text-purple-900">$1</strong>'
          );
        }
      });
      
      formatted.push(
        <p 
          key={index} 
          className="text-gray-800 leading-[1.8] mb-6 text-[17px]"
          dangerouslySetInnerHTML={{ __html: processedText }}
        />
      );
    });
    
    return formatted;
  };

  const hasContent = text.trim() || images.length > 0 || pdfDocuments.length > 0;
  const estimatedChunks = text.length > CHUNK_SIZE ? Math.ceil(text.length / (CHUNK_SIZE - CHUNK_OVERLAP)) : 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Progress Overlay */}
        {isAnalysing && (
          <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full mx-4 transform animate-fadeIn">
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full border-8 border-purple-200"></div>
                  <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-purple-600 animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-8 border-transparent border-t-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    {deepAnalysis ? (
                      <Brain className="w-8 h-8 text-purple-600 animate-pulse" />
                    ) : (
                      <Sparkles className="w-8 h-8 text-purple-600 animate-pulse" />
                    )}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-purple-900 mb-3">
                  {deepAnalysis ? 'Deep Analysis in Progress' : 'Analysing Content'}
                </h3>
                <p className="text-gray-600 text-center mb-4">
                  {progress.phase || 'Applying research frameworks...'}
                </p>
                
                {progress.total > 1 && (
                  <div className="w-full mb-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                      <span>Step {progress.current} of {progress.total}</span>
                      <span>{Math.round((progress.current / progress.total) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${(progress.current / progress.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                {progress.total <= 1 && (
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mb-4">
                    <div className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full animate-progress"></div>
                  </div>
                )}
                
                {deepAnalysis && (
                  <p className="text-sm text-purple-600 font-medium">
                    Extended thinking enabled for deeper analysis
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-2xl shadow-2xl p-8 mb-8 text-white">
          <div className="flex items-center mb-4">
            <Sparkles className="w-10 h-10 mr-3 text-yellow-300" />
            <h1 className="text-4xl sm:text-5xl font-bold">
              TFGBV and Online Gender Harms
            </h1>
          </div>
          <p className="text-purple-100 text-lg leading-relaxed">
            Comprehensive analysis tool for identifying sexism, technology-facilitated gender-based violence, 
            misogyny, hate speech, and dangerous speech. Supports text files, images, and large documents.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
            <FileText className="w-6 h-6 mr-2" />
            Input Content for Analysis
          </h2>
          
          {/* File Upload Area */}
          <div className="mb-6">
            <label 
              className={`flex items-center justify-center w-full h-40 px-4 transition-all rounded-xl cursor-pointer group
                ${isDragging 
                  ? 'bg-gradient-to-br from-purple-200 to-indigo-200 border-4 border-purple-600 scale-105' 
                  : 'bg-gradient-to-br from-purple-50 to-indigo-50 border-3 border-dashed border-purple-400 hover:border-purple-600 hover:from-purple-100 hover:to-indigo-100'
                }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="flex flex-col items-center space-y-3">
                <Upload className={`w-10 h-10 transition-colors ${isDragging ? 'text-purple-700' : 'text-purple-600 group-hover:text-purple-700'}`} />
                <span className="text-base font-medium text-purple-900">
                  {file ? (
                    <span className="flex items-center">
                      <span className="bg-purple-200 px-3 py-1 rounded-full">{file.name}</span>
                    </span>
                  ) : isDragging ? (
                    'Drop file here'
                  ) : (
                    'Drop documents or images, or click to upload'
                  )}
                </span>
                {!file && !isDragging && (
                  <>
                    <span className="text-sm text-purple-600">Supports .txt, .pdf, .docx, .rtf and images (PNG, JPG, GIF, WebP)</span>
                    <span className="text-xs text-gray-500">Large documents automatically chunked for analysis. Maximum 10 images.</span>
                  </>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".txt,.pdf,.docx,.rtf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/rtf,text/rtf,text/plain,image/jpeg,image/png,image/gif,image/webp"
                multiple
                onChange={handleFileUpload}
              />
            </label>
          </div>

          {/* Uploaded Images Display */}
          {images.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-base font-semibold text-purple-900 flex items-center">
                  <Image className="w-5 h-5 mr-2" />
                  Uploaded Images
                </label>
                <span className="text-sm text-gray-500">{images.length}/{MAX_IMAGES} images</span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {images.map((img, index) => (
                  <div key={index} className="relative group">
                    <img 
                      src={img.preview} 
                      alt={`Upload ${index + 1}`}
                      className="w-24 h-24 object-cover rounded-lg border-2 border-purple-200"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PDF Documents Section */}
          {pdfDocuments.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-base font-semibold text-purple-900 flex items-center">
                  <File className="w-5 h-5 mr-2" />
                  PDF Documents
                </label>
                <span className="text-sm text-gray-500">{pdfDocuments.length} document{pdfDocuments.length > 1 ? 's' : ''}</span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {pdfDocuments.map((doc, index) => (
                  <div key={index} className="relative group flex items-center bg-red-50 border-2 border-red-200 rounded-lg px-4 py-3">
                    <File className="w-8 h-8 text-red-500 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-800 max-w-[200px] truncate">{doc.name}</p>
                      <p className="text-xs text-gray-500">{(doc.size / 1024).toFixed(1)} KB</p>
                    </div>
                    <button
                      onClick={() => setPdfDocuments(prev => prev.filter((_, i) => i !== index))}
                      className="ml-3 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Text Area */}
          {!file && (
            <div className="mb-6">
              <label className="block text-base font-semibold text-purple-900 mb-3">
                Or paste text directly:
              </label>
              <textarea
                className="w-full h-72 p-4 border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all resize-none text-gray-800 bg-gray-50"
                placeholder="Paste the text content you want to analyse here. This can be social media posts, comments, emails, or any written content. Large documents will be automatically chunked for comprehensive analysis..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="mt-2 flex justify-between items-center flex-wrap gap-2">
                <span className={`text-sm ${text.length > 500000 ? 'text-red-600 font-semibold' : text.length > 100000 ? 'text-orange-600 font-medium' : 'text-gray-600'}`}>
                  {text.length.toLocaleString()} characters
                  {text.length > CHUNK_SIZE && (
                    <span className="text-purple-600 ml-2">
                      (will be analysed in {estimatedChunks} chunks)
                    </span>
                  )}
                </span>
              </div>
            </div>
          )}

          {file && (
            <div className="mb-6 p-4 bg-purple-50 border-l-4 border-purple-600 rounded-r-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-purple-900 mb-1">File uploaded successfully</p>
                  <p className="text-sm text-gray-700">
                    {file.name} {text.length > 0 && `(${text.length.toLocaleString()} characters)`}
                    {text.length > CHUNK_SIZE && (
                      <span className="text-purple-600 ml-2">
                        — will be analysed in {estimatedChunks} chunks
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setFile(null);
                    setText('');
                    setPdfDocuments([]);
                  }}
                  className="text-purple-700 hover:text-purple-900 font-medium text-sm underline"
                >
                  Clear file
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 p-5 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
              <div className="flex items-start">
                <AlertCircle className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-900 font-semibold mb-1">Error</p>
                  <p className="text-red-800 text-sm leading-relaxed">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Deep Analysis Mode Toggle */}
          <div className={`mb-4 p-5 rounded-xl border-2 transition-all ${deepAnalysis ? 'bg-gradient-to-r from-purple-100 to-indigo-100 border-purple-400' : 'bg-gray-50 border-gray-200'}`}>
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center">
                <div className={`p-3 rounded-xl mr-4 ${deepAnalysis ? 'bg-purple-600' : 'bg-gray-300'}`}>
                  <Brain className={`w-6 h-6 ${deepAnalysis ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div>
                  <span className={`font-bold text-lg flex items-center ${deepAnalysis ? 'text-purple-900' : 'text-gray-700'}`}>
                    Deep Analysis Mode
                    {deepAnalysis && <Zap className="w-4 h-4 ml-2 text-yellow-500" />}
                  </span>
                  <span className={`text-sm block mt-1 ${deepAnalysis ? 'text-purple-700' : 'text-gray-500'}`}>
                    Extended thinking for nuanced analysis of subtle or complex gendered harm patterns
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={deepAnalysis}
                onChange={(e) => setDeepAnalysis(e.target.checked)}
                className="sr-only"
              />
              <div className={`relative w-16 h-8 rounded-full transition-colors flex-shrink-0 ml-4 ${deepAnalysis ? 'bg-purple-600' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${deepAnalysis ? 'translate-x-8' : ''}`}></div>
              </div>
            </label>
          </div>

          {/* Language Settings */}
          <div className="mb-6 p-5 rounded-xl border-2 border-gray-200 bg-gray-50">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-xl mr-4 bg-indigo-500">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <div>
                <span className="font-bold text-lg text-gray-700">Multi-Language Support</span>
                <span className="text-sm block mt-1 text-gray-500">
                  Analyse content in any language with cross-language campaign detection
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Output Language Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Analysis Output Language</label>
                <select
                  value={outputLanguage}
                  onChange={(e) => setOutputLanguage(e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                >
                  <option value="english">English (British)</option>
                  <option value="source">Same as source content</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  {outputLanguage === 'english' 
                    ? 'Analysis written in English with original quotes preserved' 
                    : 'Analysis written in the source content language'}
                </p>
              </div>
              
              {/* Cross-Language Detection Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cross-Language Detection</label>
                <label className="flex items-center cursor-pointer p-3 border-2 border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-all">
                  <input
                    type="checkbox"
                    checked={detectCrossLanguage}
                    onChange={(e) => setDetectCrossLanguage(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`relative w-12 h-6 rounded-full transition-colors ${detectCrossLanguage ? 'bg-indigo-500' : 'bg-gray-300'}`}>
                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${detectCrossLanguage ? 'translate-x-6' : ''}`}></div>
                  </div>
                  <span className={`ml-3 text-sm ${detectCrossLanguage ? 'text-indigo-700 font-medium' : 'text-gray-600'}`}>
                    {detectCrossLanguage ? 'Enabled' : 'Disabled'}
                  </span>
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  Detect coordinated campaigns across multiple languages
                </p>
              </div>
            </div>
          </div>

          {/* Statistical Summary Toggle */}
          <div className={`mb-6 p-5 rounded-xl border-2 transition-all ${generateStats ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-400' : 'bg-gray-50 border-gray-200'}`}>
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center">
                <div className={`p-3 rounded-xl mr-4 ${generateStats ? 'bg-emerald-600' : 'bg-gray-300'}`}>
                  <BarChart3 className={`w-6 h-6 ${generateStats ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div>
                  <span className={`font-bold text-lg flex items-center ${generateStats ? 'text-emerald-900' : 'text-gray-700'}`}>
                    Generate Statistical Summary
                    {generateStats && <Zap className="w-4 h-4 ml-2 text-yellow-500" />}
                  </span>
                  <span className={`text-sm block mt-1 ${generateStats ? 'text-emerald-700' : 'text-gray-500'}`}>
                    Visual charts showing severity levels, harm distribution, and TFGBV patterns
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={generateStats}
                onChange={(e) => setGenerateStats(e.target.checked)}
                className="sr-only"
              />
              <div className={`relative w-16 h-8 rounded-full transition-colors flex-shrink-0 ml-4 ${generateStats ? 'bg-emerald-600' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${generateStats ? 'translate-x-8' : ''}`}></div>
              </div>
            </label>
          </div>

          <button
            onClick={analyseText}
            disabled={isAnalysing || !hasContent}
            className={`w-full font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
              ${deepAnalysis 
                ? 'bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-700 hover:from-purple-800 hover:via-indigo-700 hover:to-purple-800 animate-pulse-border border-2 border-purple-400' 
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
              } 
              ${(!hasContent || isAnalysing) ? 'disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none' : ''}
              text-white`}
          >
            {deepAnalysis ? (
              <Brain className="w-5 h-5 mr-2" />
            ) : (
              <Sparkles className="w-5 h-5 mr-2" />
            )}
            {deepAnalysis ? 'Run Deep Analysis' : 'Analyse Content'}
          </button>
          
          {hasContent && (
            <p className="text-center text-sm text-gray-500 mt-3">
              {(() => {
                const parts = [];
                if (pdfDocuments.length > 0) parts.push(`${pdfDocuments.length} PDF${pdfDocuments.length > 1 ? 's' : ''}`);
                if (images.length > 0) parts.push(`${images.length} image${images.length > 1 ? 's' : ''}`);
                if (text.trim()) {
                  if (estimatedChunks > 1) {
                    parts.push(`text (${estimatedChunks} chunks)`);
                  } else {
                    parts.push('text');
                  }
                }
                return parts.length > 0 ? `Ready to analyse: ${parts.join(', ')}` : 'Ready for analysis';
              })()}
            </p>
          )}
        </div>

        {/* Analysis Results */}
        {analysis && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 border border-purple-100">
            <div className="mb-10 pb-6 border-b-2 border-purple-200">
              <h2 className="text-4xl font-bold text-purple-900 mb-3">Semantic Analysis Report</h2>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="text-gray-600 text-lg">
                  Generated {new Date().toLocaleString('en-NZ', {
                    day: 'numeric',
                    month: 'long', 
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
                <div className="flex flex-wrap gap-3">
                  {deepAnalysis && (
                    <span className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium flex items-center">
                      <Brain className="w-4 h-4 mr-1" />
                      Deep Analysis
                    </span>
                  )}
                  {statistics && (
                    <span className="text-sm bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium flex items-center">
                      <BarChart3 className="w-4 h-4 mr-1" />
                      Statistics
                    </span>
                  )}
                  {detectCrossLanguage && (
                    <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                      </svg>
                      Multi-language
                    </span>
                  )}
                  {file && (
                    <span className="text-sm text-purple-700 font-medium">
                      Source: {file.name}
                    </span>
                  )}
                  {pdfDocuments.length > 0 && (
                    <span className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium flex items-center">
                      <File className="w-4 h-4 mr-1" />
                      {pdfDocuments.length} PDF{pdfDocuments.length > 1 ? 's' : ''} analysed
                    </span>
                  )}
                  {images.length > 0 && (
                    <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium flex items-center">
                      <Image className="w-4 h-4 mr-1" />
                      {images.length} image{images.length > 1 ? 's' : ''} analysed
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="prose prose-lg max-w-none">
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8">
                <p className="text-sm text-purple-900 font-medium mb-1">Research Framework</p>
                <p className="text-sm text-gray-700">
                  This analysis applies international research frameworks on technology-facilitated gender-based violence, 
                  incorporating findings from New Zealand, Australian, UK, and global studies on gendered harms, 
                  misogyny, and dangerous speech in digital contexts.
                </p>
              </div>
              
              {/* Statistical Summary */}
              {statistics && <StatisticsPanel stats={statistics} />}
              
              <div className="analysis-content">
                {formatAnalysis(analysis)}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="inline-block bg-white bg-opacity-80 backdrop-blur-sm rounded-xl px-6 py-4 shadow-md">
            <p className="text-sm text-gray-700 font-medium">
              This tool uses Claude AI with prompt caching, chunking for large documents, and optional extended thinking.
            </p>
            <p className="text-xs text-gray-600 mt-2 max-w-2xl">
              Based on New Zealand research from the Classification Office, Race Relations Commissioner, The Disinformation Project, 
              Netsafe, InternetNZ, Te Pūnaha Matatini, and academic studies from Victoria University of Wellington and University of Auckland. 
              International frameworks from Columbia University Institute of Global Politics, UN Women, and the Australian eSafety Commissioner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenderedHarmAnalyser;
