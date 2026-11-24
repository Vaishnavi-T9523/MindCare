const categoriesData = [
  {
    name: 'Suicide Prevention & Crisis',
    slug: 'suicide-prevention',
    description: 'Immediate crisis intervention and compassionate listening for those in extreme distress or experiencing suicidal ideation.',
    icon: 'PhoneCall',
    order: 1
  },
  {
    name: 'General Mental Health',
    slug: 'general-mental-health',
    description: 'Comprehensive psychological counseling, guidance, and emotional support for everyday mental wellness.',
    icon: 'Heart',
    order: 2
  },
  {
    name: 'Anxiety & Depression',
    slug: 'anxiety-depression',
    description: 'Support, active listening, and evidence-based guidance for anxiety, panic attacks, low mood, and depressive episodes.',
    icon: 'Activity',
    order: 3
  },
  {
    name: 'Student & Youth Distress',
    slug: 'student-youth',
    description: 'Dedicated support for adolescents, students dealing with exam stress, peer pressure, and career anxiety.',
    icon: 'BookOpen',
    order: 4
  },
  {
    name: 'Women & Domestic Distress',
    slug: 'women-distress',
    description: 'Confidential support lines for women dealing with emotional trauma, domestic distress, and psychological abuse.',
    icon: 'Shield',
    order: 5
  },
  {
    name: 'Substance Abuse & Addiction',
    slug: 'substance-abuse',
    description: 'Guidance and rehabilitation support for individuals and families affected by substance dependency and addiction.',
    icon: 'LifeBuoy',
    order: 6
  },
  {
    name: 'LGBTQ+ Affirmative Support',
    slug: 'lgbtq-support',
    description: 'Queer-affirmative, non-judgmental counseling and crisis support for LGBTQIA+ individuals.',
    icon: 'Users',
    order: 7
  },
  {
    name: 'Elderly & Senior Care',
    slug: 'elderly-care',
    description: 'Emotional companionship, elder abuse prevention, and psychological support for senior citizens.',
    icon: 'Smile',
    order: 8
  }
];

const helplinesData = [
  {
    name: 'Tele-MANAS (Govt of India)',
    category: 'General Mental Health',
    phone: '14416',
    alternatePhone: '1800-891-4416',
    tollFree: true,
    email: 'telemanas@mohfw.gov.in',
    website: 'https://telemanas.mohfw.gov.in',
    description: 'Tele Mental Health Assistance and Networking Across States (Tele-MANAS) is the flagship 24/7 mental health initiative launched by the Ministry of Health and Family Welfare (MoHFW), Government of India. Provides free, confidential, multilingual psychiatric and psychological counseling.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['Hindi', 'English', 'Tamil', 'Telugu', 'Bengali', 'Marathi', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Assamese'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Free Psychological Counseling', 'Psychiatric Referral', 'Crisis De-escalation', 'Multilingual Support'],
    officialSourceUrl: 'https://telemanas.mohfw.gov.in',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-20'),
    isEmergencyCrisis: true,
    verificationNotes: 'Verified via National Health Mission & Ministry of Health & Family Welfare portal. Active toll-free service.'
  },
  {
    name: 'KIRAN Mental Health Helpline',
    category: 'General Mental Health',
    phone: '1800-599-0019',
    alternatePhone: '',
    tollFree: true,
    email: 'kiranhelpline@depwd.gov.in',
    website: 'https://depwd.gov.in',
    description: 'KIRAN is a 24/7 toll-free helpline initiated by the Department of Empowerment of Persons with Disabilities (DEPwD), Ministry of Social Justice and Empowerment. Provides early screening, first-aid, psychological support, and distress management.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['Hindi', 'English', 'Assamese', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Marathi', 'Odia', 'Punjabi', 'Tamil', 'Telugu'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Early Psychological Screening', 'Mental Health First Aid', 'Stress Management', 'Depression Counseling'],
    officialSourceUrl: 'https://depwd.gov.in/kiran-helpline',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-18'),
    isEmergencyCrisis: true,
    verificationNotes: 'Verified via Ministry of Social Justice and Empowerment official announcements.'
  },
  {
    name: 'NIMHANS Psychosocial Helpline',
    category: 'General Mental Health',
    phone: '080-46110007',
    alternatePhone: '',
    tollFree: false,
    email: 'support@nimhans.ac.in',
    website: 'https://nimhans.ac.in',
    description: 'Run by the premier National Institute of Mental Health and Neurosciences (NIMHANS) in Bengaluru. Staffed by qualified clinical psychologists, psychiatrists, and psychiatric social workers offering counseling in multiple Indian languages.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['English', 'Hindi', 'Kannada', 'Telugu', 'Tamil', 'Malayalam'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Clinical Consultation', 'Psychosocial Support', 'Trauma Counseling', 'Specialist Psychiatric Referral'],
    officialSourceUrl: 'https://nimhans.ac.in',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-15'),
    isEmergencyCrisis: false,
    verificationNotes: 'Verified directly from the NIMHANS official institute portal.'
  },
  {
    name: 'Vandrevala Foundation Helpline',
    category: 'Suicide Prevention & Crisis',
    phone: '9999 666 555',
    alternatePhone: '022-25706000',
    tollFree: false,
    email: 'info@vandrevalafoundation.com',
    website: 'https://www.vandrevalafoundation.com',
    description: 'A dedicated mental health helpline operated by trained mental health professionals and clinical psychologists offering free counseling, crisis intervention, and emotional distress management across India.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['English', 'Hindi', 'Gujarati', 'Marathi', 'Bengali', 'Telugu', 'Tamil'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Crisis Intervention', 'Suicide Prevention', 'Anxiety Counseling', 'Depression Support'],
    officialSourceUrl: 'https://www.vandrevalafoundation.com',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-12'),
    isEmergencyCrisis: true,
    verificationNotes: 'Verified from Vandrevala Foundation public outreach directories.'
  },
  {
    name: 'AASRA Crisis Intervention Centre',
    category: 'Suicide Prevention & Crisis',
    phone: '+91-9820466726',
    alternatePhone: '',
    tollFree: false,
    email: 'aasrahelpline@yahoo.com',
    website: 'http://www.aasra.info',
    description: 'A non-profit, non-governmental organisation providing 24/7 confidential crisis intervention to people who are depressed, suicidal, or undergoing severe emotional stress. All volunteers are trained in active, non-judgmental listening.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['English', 'Hindi'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Suicide Prevention', 'Crisis De-escalation', 'Emotional Support', 'Non-judgmental Active Listening'],
    officialSourceUrl: 'http://www.aasra.info',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-10'),
    isEmergencyCrisis: true,
    verificationNotes: 'Verified via AASRA official NGO register and international Befrienders network.'
  },
  {
    name: 'Fortis National Mental Health Helpline',
    category: 'Anxiety & Depression',
    phone: '+91-8376804102',
    alternatePhone: '',
    tollFree: false,
    email: 'mentalhealth@fortishealthcare.com',
    website: 'https://www.fortishealthcare.com',
    description: 'Initiated by Fortis Healthcare Department of Mental Health and Behavioural Sciences. Multilingual 24/7 counseling helpline addressing emotional crises, academic stress, relationship distress, and mood disorders.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['English', 'Hindi', 'Punjabi', 'Bengali', 'Gujarati', 'Assamese'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Psychological Counseling', 'Exam Stress Counseling', 'Depression & Anxiety Management'],
    officialSourceUrl: 'https://www.fortishealthcare.com',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-16'),
    isEmergencyCrisis: false,
    verificationNotes: 'Verified through Fortis Healthcare official Department of Mental Health.'
  },
  {
    name: 'Sneha India Helpline',
    category: 'Suicide Prevention & Crisis',
    phone: '044-24640050',
    alternatePhone: '',
    tollFree: false,
    email: 'help@snehaindia.org',
    website: 'https://snehaindia.org',
    description: 'Sneha is an established suicide prevention organization based in Chennai, offering free and unconditional emotional support to anyone feeling distressed, lonely, or suicidal.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['English', 'Tamil'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Suicide Prevention', 'Distress Alleviation', 'Empathetic Listening'],
    officialSourceUrl: 'https://snehaindia.org',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-14'),
    isEmergencyCrisis: true,
    verificationNotes: 'Verified via Befrienders Worldwide affiliate Sneha India portal.'
  },
  {
    name: 'iCall Psychosocial Helpline (TISS)',
    category: 'Student & Youth Distress',
    phone: '9152987821',
    alternatePhone: '022-25521111',
    tollFree: false,
    email: 'icall@tiss.edu',
    website: 'https://icallhelpline.org',
    description: 'Run by the School of Human Ecology at the Tata Institute of Social Sciences (TISS). Staffed by qualified mental health professionals providing rights-based, queer-affirmative, and non-judgmental counseling.',
    operatingHours: 'Monday to Saturday: 10:00 AM - 08:00 PM IST',
    is24x7: false,
    languages: ['English', 'Hindi', 'Marathi', 'Gujarati', 'Bengali', 'Malayalam'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Youth Counseling', 'Queer-Affirmative Support', 'Relationship Counseling', 'Stress Intervention'],
    officialSourceUrl: 'https://icallhelpline.org',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-19'),
    isEmergencyCrisis: false,
    verificationNotes: 'Verified through Tata Institute of Social Sciences official portal.'
  },
  {
    name: 'National Emergency Response Support System (ERSS)',
    category: 'Suicide Prevention & Crisis',
    phone: '112',
    alternatePhone: '100 / 108',
    tollFree: true,
    email: 'erss@mha.gov.in',
    website: 'https://112.gov.in',
    description: 'Unified Pan-India single emergency number for immediate physical distress, emergency ambulance dispatch, police intervention, or life-threatening crisis situations.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['All Regional Languages', 'Hindi', 'English'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Immediate Police Intervention', 'Emergency Ambulance Dispatch', 'Life Safety Rescue'],
    officialSourceUrl: 'https://112.gov.in',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-22'),
    isEmergencyCrisis: true,
    verificationNotes: 'Official Government of India Emergency Response System.'
  },
  {
    name: 'Women in Distress National Helpline',
    category: 'Women & Domestic Distress',
    phone: '1091',
    alternatePhone: '181',
    tollFree: true,
    email: 'ncw@nic.in',
    website: 'http://ncw.nic.in',
    description: 'National Commission for Women (NCW) emergency helpline providing emergency response, psychosocial assistance, legal guidance, and temporary shelter referrals for women in acute distress.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['Hindi', 'English', 'Regional Languages'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Emergency Police Assistance', 'Crisis Counseling', 'Legal Advice', 'Domestic Violence Intervention'],
    officialSourceUrl: 'http://ncw.nic.in',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-20'),
    isEmergencyCrisis: true,
    verificationNotes: 'Verified through Ministry of Women and Child Development & NCW.'
  },
  {
    name: 'Childline India Foundation',
    category: 'Student & Youth Distress',
    phone: '1098',
    alternatePhone: '',
    tollFree: true,
    email: 'dial1098@childlineindia.org.in',
    website: 'https://childlineindia.org',
    description: 'Emergency 24-hour toll-free service for children in need of care and protection, psychological assistance, prevention of abuse, and child mental health support.',
    operatingHours: '24/7 (All Days)',
    is24x7: true,
    languages: ['All Regional Languages', 'Hindi', 'English'],
    coverageArea: 'Pan-India',
    servicesAvailable: ['Child Crisis Intervention', 'Emotional Counseling', 'Protection from Abuse'],
    officialSourceUrl: 'https://childlineindia.org',
    verificationStatus: 'Verified',
    lastVerifiedDate: new Date('2026-11-21'),
    isEmergencyCrisis: true,
    verificationNotes: 'Official Ministry of Women and Child Development 1098 service.'
  }
];

const articlesData = [
  {
    title: 'Breaking the Stigma: Why Seeking Mental Health Support is a Strength, Not a Weakness',
    slug: 'breaking-mental-health-stigma-strength',
    category: 'Stigma & Awareness',
    summary: 'Understanding the societal barriers surrounding emotional well-being in India, deconstructing shame, and recognizing that reaching out for help is an act of courage.',
    readingTime: '5 min read',
    author: 'MindCare Editorial & Clinical Review Team',
    isFeatured: true,
    tags: ['Stigma', 'Awareness', 'Self-Care', 'Community Support'],
    mythsAndFacts: [
      {
        myth: 'Mental health struggles are a sign of personal weakness or lack of willpower.',
        fact: 'Mental health conditions are biological and psychological health experiences, just like diabetes or cardiovascular conditions. Seeking counseling is a sign of proactive health management.'
      },
      {
        myth: 'Therapy and helplines are only for people with severe psychiatric conditions.',
        fact: 'Helplines and counselors provide support for everyday stressors, workplace burnout, exam stress, relationship issues, and emotional overwhelm, not just severe clinical disorders.'
      },
      {
        myth: 'Talking about distress makes suicidal feelings worse.',
        fact: 'Scientific evidence consistently demonstrates that discussing feelings empathetically relieves emotional burden, reduces isolation, and opens a vital path to safety.'
      }
    ],
    content: `## The Weight of Silence

For generations, mental health in Indian families and communities has often been shrouded in silence, misconceptions, and hesitation. When someone experiences a physical ailment—such as a fever, a fractured bone, or hypertension—there is immediate empathy and an appointment with a medical professional. However, when feelings of persistent sadness, anxiety, burnout, or emotional numbness occur, people often hide their suffering for fear of being labeled "weak" or "unstable."

### The Reality of Emotional Well-being

Mental health is not a binary switch where a person is either completely happy or severely ill. It exists on a fluid continuum. Stressors from academics, career uncertainty, family expectations, financial difficulties, and social isolation impact our nervous system daily. 

Admitting that you feel overwhelmed is not a sign of defeat; it is the first conscious step toward healing and resilience.

### How Stigma Impacts Us

1. **Delayed Support**: On average, individuals in India wait months or even years before speaking with a counselor, causing manageable symptoms to deepen into severe depression or chronic panic.
2. **Social Isolation**: Feeling like "no one understands" breeds intense loneliness, which magnifies emotional distress.
3. **Impaired Daily Functioning**: Suppressed emotional pain can manifest as physical symptoms: chronic fatigue, digestive issues, headaches, and insomnia.

### Moving from Silence to Empathy

The most compassionate thing we can do for our friends, family, and ourselves is to normalize conversations around emotional health. You do not need to have all the answers—simply listening without judgment creates a safe harbor for someone in pain.`
  },
  {
    title: 'Understanding Anxiety and Panic: Symptoms, Coping Strategies, and When to Call for Help',
    slug: 'understanding-anxiety-panic-coping-strategies',
    category: 'Anxiety & Depression',
    summary: 'A clear guide to distinguishing between normal stress and clinical anxiety, recognizing physiological panic symptoms, and grounding your body.',
    readingTime: '6 min read',
    author: 'MindCare Clinical Review Team',
    isFeatured: true,
    tags: ['Anxiety', 'Panic Attacks', 'Grounding', 'Mental Health Basics'],
    mythsAndFacts: [
      {
        myth: 'A panic attack can cause a heart attack or death.',
        fact: 'While panic attacks produce intense physical sensations like racing heart and chest tightness, they are safe responses from the nervous system and peak within 10 to 15 minutes.'
      },
      {
        myth: 'Telling someone who is panicking to "just calm down" will help them.',
        fact: 'Telling someone to calm down often increases feelings of failure. Instead, validate their experience, invite them to take slow breaths together, and stay present.'
      }
    ],
    content: `## What is Anxiety?

Anxiety is an evolutionary alarm system designed to protect us from danger. When faced with an impending challenge—such as an examination, a job interview, or a sudden threat—the brain triggers adrenaline, accelerating our heart rate and sharpening our focus. 

However, when this alarm continues ringing long after danger has passed, or sounds when no danger is present, it is termed anxiety.

### Common Signs of Anxiety

- **Physical**: Rapid heartbeat (palpitations), shallow breathing, muscle tension in neck and shoulders, trembling, digestive upset.
- **Cognitive**: Racing thoughts, catastrophic "what-if" scenarios, hyper-vigilance, difficulty concentrating.
- **Behavioral**: Avoiding social gatherings, procrastinating on key tasks out of fear of failure, seeking constant reassurance.

### The Anatomy of a Panic Attack

A panic attack is a sudden surge of overwhelming fear that reaches its peak within minutes. Symptoms often include:
- Intense chest tightness or sensation of choking
- Dizziness, lightheadedness, or feeling disconnected from reality (depersonalization)
- Hot flashes or sudden chills
- An overwhelming urge to escape

### Immediate Coping: The Box Breathing Method

When panic strikes, your sympathetic nervous system is in overdrive. You can manually signal safety to your brain using your breathing:
1. Inhale deeply through your nose for 4 counts.
2. Hold your breath for 4 counts.
3. Exhale smoothly through your mouth for 4 counts.
4. Rest empty for 4 counts.
Repeat this cycle 4 to 5 times. Notice how your shoulders drop and your pulse gradually steadies.`
  },
  {
    title: 'Student Mental Health: Navigating Exam Stress, Expectations, and Burnout',
    slug: 'student-mental-health-exam-stress-burnout',
    category: 'Youth & Students',
    summary: 'Practical guidance for students facing intense academic competition in India, managing parental expectations, and protecting self-worth.',
    readingTime: '5 min read',
    author: 'MindCare Editorial & Clinical Review Team',
    isFeatured: false,
    tags: ['Students', 'Exam Stress', 'Self-Worth', 'Burnout'],
    mythsAndFacts: [
      {
        myth: 'Exam scores define your entire future and self-worth.',
        fact: 'Academic assessments test memory and specific preparation at one point in time; they do not measure intelligence, creativity, resilience, or future success.'
      },
      {
        myth: 'Studying for 16 hours without sleep is the only way to succeed.',
        fact: 'Sleep deprivation impairs memory consolidation, cognitive speed, and emotional stability, leading to severe test-day anxiety and lower retention.'
      }
    ],
    content: `## The Pressure on Indian Youth

Competitive entrance exams (such as JEE, NEET, UPSC, and board examinations) place enormous psychological pressure on young minds across India. When high personal aspirations combine with parental expectations and comparison with peers, students often experience severe burnout, insomnia, and pervasive self-doubt.

### Recognizing Student Burnout

- Sudden drop in motivation and inability to concentrate on even simple topics
- Constant feelings of dread, guilt, and tearfulness
- Changes in appetite and irregular sleep cycles
- Withdrawing from friends and family hobbies

### Healthier Study Habits

- **Use the Pomodoro Technique**: Study with focused attention for 25 minutes, then take a mandatory 5-minute break away from screens.
- **Protect 7 Hours of Sleep**: Your brain consolidates short-term memory into long-term retention during deep REM sleep. Sacrificing sleep directly undermines study effort.
- **Talk to Someone Early**: If you feel panic whenever opening a book, reach out to free student helplines like Tele-MANAS (14416) or iCall (9152987821). Trained counselors are there to support you confidentially.`
  },
  {
    title: 'How to Support a Friend or Loved One in Emotional Distress',
    slug: 'how-to-support-friend-loved-one-distress',
    category: 'Community & Care',
    summary: 'A compassionate guide on active listening, what helpful phrases to use, red flag warnings, and how to gently guide someone to professional help.',
    readingTime: '4 min read',
    author: 'MindCare Editorial Team',
    isFeatured: false,
    tags: ['Caregiving', 'Active Listening', 'Crisis Support'],
    mythsAndFacts: [
      {
        myth: 'You have to give expert solutions when someone tells you they are struggling.',
        fact: 'Most people in distress do not want solutions right away—they want to feel heard, believed, and not alone.'
      }
    ],
    content: `## The Gift of Non-Judgmental Presence

When a loved one confides that they are struggling emotionally, it is natural to feel anxious or want to "fix" the problem immediately. However, rushing to offer advice often inadvertently invalidates their feelings.

### What to Say
- *"I am so glad you felt comfortable sharing this with me."*
- *"That sounds really heavy and exhausting. I am here with you."*
- *"Take your time. You don't have to go through this alone."*
- *"Would you like me to just listen, or would you like to brainstorm options together when you feel ready?"*

### What to Avoid
- *"Look on the bright side, others have it much worse."*
- *"You just need to get out more or think positive thoughts."*
- *"Why are you stressed? You have everything going for you."*

### Recognizing Crisis Red Flags
If someone expresses thoughts of self-harm, gives away treasured belongings, or says goodbyes, take it seriously. Stay with them, remove any dangerous objects, and contact a crisis helpline like AASRA (9820466726) or Tele-MANAS (14416) immediately.`
  }
];

const resourcesData = [
  {
    title: 'The 4-7-8 Relaxing Breathing Technique',
    category: 'Breathing & Grounding',
    description: 'Developed by Dr. Andrew Weil, this evidence-backed breathwork practice acts as a natural tranquilizer for the nervous system, helping lower heart rate and soothe acute anxiety.',
    steps: [
      'Find a comfortable seated position with your back straight and feet flat on the floor.',
      'Place the tip of your tongue against the ridge of tissue just behind your upper front teeth.',
      'Exhale completely through your mouth, making a gentle whoosh sound.',
      'Close your mouth and inhale quietly through your nose to a mental count of 4.',
      'Hold your breath comfortably for a count of 7.',
      'Exhale completely through your mouth, making a whoosh sound to a count of 8.',
      'This completes one breath cycle. Repeat for 4 full cycles.'
    ],
    keyBenefits: [
      'Quickly activates the parasympathetic (rest and digest) nervous system',
      'Reduces physiological symptoms of adrenaline and panic',
      'Improves sleep onset when practiced before bedtime'
    ],
    interactiveType: 'breathing_timer',
    readTime: '3 min practice',
    icon: 'Wind'
  },
  {
    title: 'The 5-4-3-2-1 Sensory Grounding Exercise',
    category: 'Breathing & Grounding',
    description: 'A powerful cognitive grounding tool to pull your mind out of spiraling thoughts, panic, or flashbacks, reconnecting your awareness to the safe physical present.',
    steps: [
      'Look around you and name 5 things you can SEE (e.g., a clock, your shoes, a tree outside).',
      'Notice 4 things you can physically TOUCH or FEEL (e.g., your feet on the floor, the texture of your shirt).',
      'Listen closely and identify 3 things you can HEAR (e.g., traffic hum, fan whirring, birds singing).',
      'Identify 2 things you can SMELL around you (e.g., fresh air, tea, soap).',
      'Notice 1 thing you can TASTE right now (e.g., mint, water, or the clean taste in your mouth).'
    ],
    keyBenefits: [
      'Interrupts the panic-dissociation feedback loop',
      'Directs cognitive resources away from distressing internal loops to external senses',
      'Can be performed anywhere quietly without anyone noticing'
    ],
    interactiveType: 'grounding_54321',
    readTime: '4 min exercise',
    icon: 'Anchor'
  },
  {
    title: 'Healthy Sleep Hygiene & Nightly Wind-Down',
    category: 'Sleep Hygiene',
    description: 'A structured approach to restoring restorative sleep patterns, crucial for emotional regulation, memory consolidation, and stress tolerance.',
    steps: [
      'Maintain a consistent sleep and wake time every day, including weekends.',
      'Discontinue screen use (phones, tablets, laptops) at least 45 minutes before bedtime to prevent blue light from suppressing melatonin.',
      'Keep your sleeping environment dark, cool, and quiet.',
      'Avoid caffeinated beverages (coffee, tea, energy drinks) after 2:00 PM.',
      'If you cannot fall asleep after 20 minutes in bed, get up, sit in dim light, and read a physical book until sleepy.'
    ],
    keyBenefits: [
      'Improves emotional resilience and lowers next-day irritability',
      'Supports brain detoxification and emotional processing',
      'Significantly lowers risks of depression and chronic anxiety'
    ],
    interactiveType: 'checklist',
    readTime: '3 min read',
    icon: 'Moon'
  },
  {
    title: 'The STOP Mindfulness Technique for Overwhelm',
    category: 'Emotional Regulation',
    description: 'A rapid 60-second micro-intervention to break automated reactive cycles when facing acute conflict, sudden bad news, or intense emotional distress.',
    steps: [
      'S - STOP what you are doing. Pause for a moment in your actions or words.',
      'T - TAKE a breath. Inhale deeply, noticing the physical sensation of air entering your lungs.',
      'O - OBSERVE your internal state. What emotions are present? What sensations are in your body? Notice them without judging.',
      'P - PROCEED with intention. Choose the most constructive, kind next step rather than reacting on impulse.'
    ],
    keyBenefits: [
      'Prevents regretful impulsive reactions during interpersonal conflicts',
      'Restores prefrontal cortex control over emotional amygdala hijacking',
      'Creates space between stimulus and conscious response'
    ],
    interactiveType: 'checklist',
    readTime: '2 min read',
    icon: 'ShieldAlert'
  },
  {
    title: 'Daily Routine & Gentle Movement for Low Mood',
    category: 'Daily Routine',
    description: 'When depression or fatigue makes daily life feel insurmountable, the principle of "behavioral activation" helps rebuild momentum one micro-step at a time.',
    steps: [
      'Open your curtains within 15 minutes of waking to let natural morning sunlight reset your circadian clock.',
      'Drink a full glass of water and change out of nightclothes, even if staying home.',
      'Engage in 10 minutes of gentle physical movement: a brisk walk, gentle stretching, or light yoga.',
      'Identify just ONE meaningful task for the day and celebrate its completion without guilt.',
      'Connect with at least one human being daily, even via a brief friendly text message.'
    ],
    keyBenefits: [
      'Counteracts the depressive cycle of withdrawal and apathy',
      'Stimulates dopamine and endorphin release through small accomplishments',
      'Anchors your day with gentle, predictable rhythm'
    ],
    interactiveType: 'checklist',
    readTime: '3 min read',
    icon: 'Sun'
  }
];

module.exports = {
  categoriesData,
  helplinesData,
  articlesData,
  resourcesData
};
