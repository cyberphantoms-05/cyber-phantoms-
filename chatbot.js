// Comprehensive Database - Events, Admissions & Scholarships
const database = {
  events: {
    current: [
      {
        name: "TechSprint Hackathon",
        description: "A live hackathon where participants collaborate to build innovative technical solutions within a limited time with mentorship from industry experts",
        organized_by: "GDG On Campus & College Tech Club",
        dates: { registration: "26 Dec 2025", start: "27 Dec 2025", end: "20 Jan 2026" },
        format: "Online",
        highlights: ["Live coding & teamwork", "Mentorship by industry experts", "Real-world problem statements", "Prizes and recognition"],
        registration_status: "Closed"
      },
      {
        name: "Google Cloud Bootcamp",
        description: "A hands-on bootcamp designed to introduce students to Google Cloud fundamentals, cloud computing concepts, and real-world labs",
        organized_by: "Google Developer Groups (GDG)",
        dates: { registration: "15 Jan 2026", start: "20 Jan 2026", end: "25 Jan 2026" },
        format: "Online",
        highlights: ["Cloud fundamentals", "Hands-on labs", "Certificate of participation", "Industry experts"],
        registration_status: "Open"
      }
    ],
    upcoming: [
      {
        name: "AI Tools by Google",
        description: "An upcoming workshop focused on the practical use of Google AI tools in automation, analytics, and modern digital products",
        organized_by: "Google Cloud & Google Developer Groups",
        dates: { registration: "12 Feb 2026", start: "18 Feb 2026", end: "25 Feb 2026" },
        format: "Online",
        highlights: ["Overview of Google AI tools", "Real-world AI use cases", "Beginner-friendly sessions"],
        registration_status: "Coming Soon"
      },
      {
        name: "Free SOC Analyst Course",
        description: "Comprehensive course covering cybersecurity fundamentals and SOC analyst role and practices",
        organized_by: "Security & Cloud Club",
        dates: { registration: "TBD", start: "Feb 2026", end: "Mar 2026" },
        format: "Online",
        highlights: ["Security operations", "Threat detection", "Incident response"],
        registration_status: "Coming Soon"
      },
      {
        name: "Google Dorking Masterclass",
        description: "Advanced search techniques and OSINT using Google Dorking for information gathering",
        organized_by: "Security Club",
        dates: { registration: "Feb 2026", start: "Mar 2026", end: "Apr 2026" },
        format: "Online",
        highlights: ["Advanced search techniques", "Information gathering", "OSINT basics"],
        registration_status: "Coming Soon"
      },
      {
        name: "Kaggle Competition - Google",
        description: "Data science competition where students compete on real-world data analysis challenges",
        organized_by: "Data Science Club & Google",
        dates: { registration: "Jan 2026", start: "20 Jan 2026", end: "28 Feb 2026" },
        format: "Online",
        highlights: ["Data science challenges", "Real datasets", "Prizes for winners"],
        registration_status: "Open"
      },
      {
        name: "Learn Hacking - Android",
        description: "Ethical hacking basics focused on Android platform security and mobile application testing",
        organized_by: "Security Club",
        dates: { registration: "Feb 2026", start: "Mar 2026", end: "Apr 2026" },
        format: "Offline (Hands-on)",
        highlights: ["Android basics", "Mobile security", "Hands-on practice"],
        registration_status: "Coming Soon"
      }
    ],
    previous: [
      { name: "AI Agents Workshop", description: "Workshop on AI agents and automation" },
      { name: "Career Guidance Programs", description: "Career planning and resume building sessions" },
      { name: "Blood Donation Camp", description: "Community blood donation drive" },
      { name: "Awareness Rallies", description: "Social awareness campaigns" },
      { name: "Theatre & Street Plays", description: "Theatrical performances with social messages" }
    ]
  },
  admissions: {
    requirements: [
      {
        program: "Bachelor of Technology (B.Tech)",
        requirements: [
          "12th pass with 60% aggregate marks",
          "Valid JEE Main / entrance exam score",
          "Age between 17-25 years",
          "Indian citizen or foreign national with valid credentials"
        ],
        duration: "4 years",
        seats: "Varies by specialization"
      },
      {
        program: "Bachelor of Science (B.Sc)",
        requirements: [
          "12th pass with 50% aggregate marks",
          "Physics, Chemistry, Mathematics (PCM) or Biology (PCB) mandatory",
          "Merit-based or entrance exam based"
        ],
        duration: "3 years",
        seats: "Limited seats available"
      }
    ],
    process: "1. Check eligibility criteria\n2. Fill online application form\n3. Pay application fee\n4. Submit required documents\n5. Wait for merit list\n6. Attend counseling session\n7. Complete admission formalities",
    documents: [
      "10th & 12th mark sheets",
      "Entrance exam scorecard",
      "Identity proof (Aadhaar/Passport)",
      "Address proof",
      "Category certificate (if applicable)",
      "Medical certificate",
      "Character certificate"
    ]
  },
  scholarships: {
    available: [
      {
        name: "Merit Scholarship",
        eligibility: "Students with 85%+ marks in 12th",
        amount: "50,000 - 1,00,000 per year",
        benefit: "Full tuition fee waiver + monthly stipend",
        deadline: "During admission"
      },
      {
        name: "Need-Based Scholarship",
        eligibility: "Annual family income < 4 LPA",
        amount: "Up to 90% of tuition fee",
        benefit: "Based on financial need assessment",
        deadline: "During or after admission"
      },
      {
        name: "SC/ST/OBC Scholarship",
        eligibility: "Students belonging to reserved categories",
        amount: "As per government guidelines",
        benefit: "Tuition fee waiver + stipend",
        deadline: "During admission"
      },
      {
        name: "Sports Scholarship",
        eligibility: "Outstanding sports performance at national/state level",
        amount: "Partial to full fee waiver",
        benefit: "Fee waiver + coaching support",
        deadline: "During admission"
      },
      {
        name: "Girl Child Scholarship",
        eligibility: "Female students with >70% marks",
        amount: "30,000 - 60,000 per year",
        benefit: "Special support for girls education",
        deadline: "During admission"
      },
      {
        name: "Minority Scholarship",
        eligibility: "Students from minority communities",
        amount: "As per central/state government scheme",
        benefit: "Financial support for education",
        deadline: "Throughout the year"
      }
    ]
  }
};

// Language detection
function detectLanguage(text) {
  const hindiRegex = /[\u0900-\u097F]/g;
  const hindiChars = (text.match(hindiRegex) || []).length;
  return hindiChars > text.length * 0.1 ? 'hindi' : 'english';
}

// Check if query is event, admission, or scholarship related
function categorizeQuery(query) {
  const q = query.toLowerCase();
  
  if (q.includes('event') || q.includes('hackathon') || q.includes('bootcamp') || q.includes('workshop') || 
      q.includes('techsprint') || q.includes('current') || q.includes('upcoming') || q.includes('previous') ||
      q.includes('happening') || q.includes('going on') || q.includes('program')) {
    return 'events';
  }
  
  if (q.includes('admission') || q.includes('admission') || q.includes('apply') || q.includes('enroll') ||
      q.includes('requirement') || q.includes('eligible') || q.includes('process') || q.includes('document') ||
      q.includes('b.tech') || q.includes('btech') || q.includes('b.sc') || q.includes('bsc') || q.includes('m.tech') ||
      q.includes('mtech') || q.includes('m.sc') || q.includes('msc') || q.includes('degree') || q.includes('course')) {
    return 'admissions';
  }
  
  if (q.includes('scholarship') || q.includes('financial') || q.includes('fee') || q.includes('waiver') ||
      q.includes('merit') || q.includes('award') || q.includes('grant') || q.includes('aid') || q.includes('fund')) {
    return 'scholarships';
  }
  
  return null;
}

// Initialize
window.addEventListener('load', function() {
  const input = document.getElementById('chatInput');
  input.focus();
  
  input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  input.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 100) + 'px';
  });
});

function setSuggestion(text) {
  const input = document.getElementById('chatInput');
  input.value = text;
  input.focus();
  input.style.height = 'auto';
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  
  if (!message) return;
  
  addMessage(message, 'user');
  input.value = '';
  input.style.height = 'auto';
  
  showTypingIndicator();
  
  setTimeout(() => {
    removeTypingIndicator();
    const language = detectLanguage(message);
    const response = generateResponse(message, language);
    addMessage(response, 'bot');
  }, 800 + Math.random() * 1200);
}

function addMessage(text, sender) {
  const messagesContainer = document.getElementById('chatMessages');
  
  const initialMessage = messagesContainer.querySelector('.initial-message');
  if (initialMessage) {
    initialMessage.remove();
  }
  
  const messageGroup = document.createElement('div');
  messageGroup.className = `message-group ${sender}`;
  
  const avatar = document.createElement('div');
  avatar.className = `message-avatar ${sender}`;
  avatar.textContent = sender === 'user' ? '👤' : '🤖';
  
  const content = document.createElement('div');
  content.className = 'message-content';
  
  // Format markdown to HTML
  let html = text;
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/\n/g, '<br>');
  
  content.innerHTML = html;
  
  if (sender === 'user') {
    messageGroup.appendChild(content);
    messageGroup.appendChild(avatar);
  } else {
    messageGroup.appendChild(avatar);
    messageGroup.appendChild(content);
  }
  
  messagesContainer.appendChild(messageGroup);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
  const messagesContainer = document.getElementById('chatMessages');
  const messageGroup = document.createElement('div');
  messageGroup.className = 'message-group bot';
  messageGroup.id = 'typingIndicator';
  
  const avatar = document.createElement('div');
  avatar.className = 'message-avatar bot';
  avatar.textContent = '🤖';
  
  const bubble = document.createElement('div');
  bubble.className = 'typing-bubble';
  
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'typing-dot';
    bubble.appendChild(dot);
  }
  
  messageGroup.appendChild(avatar);
  messageGroup.appendChild(bubble);
  messagesContainer.appendChild(messageGroup);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) indicator.remove();
}

function generateResponse(message, language) {
  const category = categorizeQuery(message);
  
  if (!category) {
    if (language === 'hindi') {
      return "मुझे केवल इवेंट्स, प्रवेश, और छात्रवृत्ति के बारे में जानकारी दे सकते हैं। कृपया इन विषयों में से किसी के बारे में पूछें। 😊";
    } else {
      return "I can help you with information about events, admissions, and scholarships. Feel free to ask me anything related to these topics! 😊";
    }
  }
  
  if (category === 'events') {
    return language === 'hindi' ? generateHindiEventResponse(message) : generateEnglishEventResponse(message);
  } else if (category === 'admissions') {
    return language === 'hindi' ? generateHindiAdmissionResponse(message) : generateEnglishAdmissionResponse(message);
  } else if (category === 'scholarships') {
    return language === 'hindi' ? generateHindiScholarshipResponse(message) : generateEnglishScholarshipResponse(message);
  }
}

function generateEnglishEventResponse(query) {
  const q = query.toLowerCase();
  
  if (q.includes('current') || q.includes('live') || q.includes('happening') || q.includes('now')) {
    let response = "🟢 **Currently Live Events**\n\n";
    if (database.events.current && database.events.current.length > 0) {
      database.events.current.forEach((e, i) => {
        response += `**${i + 1}. ${e.name}**\n`;
        response += `${e.description}\n\n`;
        response += `📅 Dates: ${e.dates.start} to ${e.dates.end}\n`;
        response += `📌 Format: ${e.format}\n`;
        response += `✅ Status: ${e.registration_status}\n`;
        response += `👥 Organized by: ${e.organized_by}\n\n`;
      });
    } else {
      response += "No current events at the moment.";
    }
    return response;
  }
  
  if (q.includes('upcoming') || q.includes('coming') || q.includes('future')) {
    let response = "🔵 **Upcoming Events**\n\n";
    database.events.upcoming.forEach((e, i) => {
      response += `**${i + 1}. ${e.name}**\n`;
      response += `${e.description}\n\n`;
      response += `📅 Registration: ${e.dates.registration}\n`;
      response += `📅 Duration: ${e.dates.start} to ${e.dates.end}\n`;
      response += `📌 Format: ${e.format}\n`;
      response += `✅ Status: ${e.registration_status}\n\n`;
    });
    return response;
  }
  
  if (q.includes('previous') || q.includes('past') || q.includes('before')) {
    let response = "⚪ **Previous Events**\n\n";
    if (database.events.previous && database.events.previous.length > 0) {
      database.events.previous.forEach((e, i) => {
        response += `**${i + 1}. ${e.name}**\n${e.description}\n\n`;
      });
    } else {
      response += "No previous events data available.";
    }
    return response;
  }
  
  // Default events response
  let response = "📚 **Events Overview**\n\n";
  response += `We have **${database.events.current ? database.events.current.length : 0}** events currently happening, **${database.events.upcoming ? database.events.upcoming.length : 0}** upcoming events, and **${database.events.previous ? database.events.previous.length : 0}** past events.\n\n`;
  response += "You can ask me about:\n";
  response += "• What events are currently happening?\n";
  response += "• Tell me about upcoming events\n";
  response += "• Show me previous events\n";
  response += "• Details about any specific event\n\n";
  response += "Feel free to ask for more details about any event!";
  return response;
}

function generateEnglishAdmissionResponse(query) {
  const q = query.toLowerCase();
  
  let response = "🎓 **Admissions Information**\n\n";
  
  response += "We offer admissions in the following programs:\n\n";
  if (database.admissions && database.admissions.requirements) {
    database.admissions.requirements.forEach((prog, i) => {
      response += `**${i + 1}. ${prog.program}**\n`;
      response += `Duration: ${prog.duration} | Seats: ${prog.seats}\n`;
      response += "Requirements:\n";
      prog.requirements.forEach(req => response += `  • ${req}\n`);
      response += "\n";
    });
  }
  
  response += "**Admission Process:**\n";
  if (database.admissions && database.admissions.process) {
    response += database.admissions.process.split('\n').map(line => `${line}\n`).join('');
  }
  response += "\n**Required Documents:**\n";
  if (database.admissions && database.admissions.documents) {
    database.admissions.documents.forEach(doc => response += `• ${doc}\n`);
  }
  
  response += "\n📌 For detailed information, visit the admissions office or check our website.";
  return response;
}

function generateEnglishScholarshipResponse(query) {
  const q = query.toLowerCase();
  
  let response = "💰 **Available Scholarships**\n\n";
  
  if (database.scholarships && database.scholarships.available) {
    database.scholarships.available.forEach((sch, i) => {
      response += `**${i + 1}. ${sch.name}**\n`;
      response += `💵 Amount: ${sch.amount}\n`;
      response += `📋 Eligibility: ${sch.eligibility}\n`;
      response += `✨ Benefits: ${sch.benefit}\n`;
      response += `📅 Deadline: ${sch.deadline}\n\n`;
    });
  }
  
  response += "**How to Apply:**\n";
  response += "1. Check your eligibility for each scholarship\n";
  response += "2. Prepare required documents\n";
  response += "3. Fill the scholarship application form\n";
  response += "4. Submit before the deadline\n";
  response += "5. Wait for merit list announcement\n\n";
  response += "📌 Contact the financial aid office for more details!";
  return response;
}

function generateHindiEventResponse(query) {
  let response = "📚 **इवेंट्स की जानकारी**\n\n";
  response += `हमारे पास **${database.events.current.length}** वर्तमान इवेंट्स, **${database.events.upcoming.length}** आने वाली इवेंट्स, और **${database.events.previous.length}** पिछली इवेंट्स हैं।\n\n`;
  response += "आप मुझसे पूछ सकते हैं:\n";
  response += "• अभी कौन सी इवेंट्स चल रही हैं?\n";
  response += "• आने वाली इवेंट्स के बारे में बताओ\n";
  response += "• पिछली इवेंट्स दिखाओ\n";
  response += "• किसी विशेष इवेंट की विस्तृत जानकारी\n\n";
  response += "अधिक जानकारी के लिए पूछें!";
  return response;
}

function generateHindiAdmissionResponse(query) {
  let response = "🎓 **प्रवेश की जानकारी**\n\n";
  response += "हम निम्नलिखित कार्यक्रमों में प्रवेश देते हैं:\n\n";
  database.admissions.requirements.forEach((prog, i) => {
    response += `**${i + 1}. ${prog.program}**\n`;
    response += `अवधि: ${prog.duration} | सीटें: ${prog.seats}\n`;
    response += "आवश्यकताएं:\n";
    prog.requirements.forEach(req => response += `  • ${req}\n`);
    response += "\n";
  });
  
  response += "📌 विस्तृत जानकारी के लिए प्रवेश कार्यालय से संपर्क करें।";
  return response;
}

function generateHindiScholarshipResponse(query) {
  let response = "💰 **उपलब्ध छात्रवृत्तियाँ**\n\n";
  
  database.scholarships.available.forEach((sch, i) => {
    response += `**${i + 1}. ${sch.name}**\n`;
    response += `💵 राशि: ${sch.amount}\n`;
    response += `📋 पात्रता: ${sch.eligibility}\n`;
    response += `✨ लाभ: ${sch.benefit}\n`;
    response += `📅 समय सीमा: ${sch.deadline}\n\n`;
  });
  
  response += "📌 आवेदन के लिए वित्तीय सहायता कार्यालय से संपर्क करें!";
  return response;
}
