export type Lang = "en" | "mr";

export const SITE_URL = "https://maharashtraanalytica.com/";
export const PHONE_DISPLAY = "+91-9766761150";
export const PHONE_HREF = "tel:+919766761150";
export const WHATSAPP_URL = "https://wa.me/919766761150";
export const EMAIL = "maharashtraanalytica@gmail.com";
export const MAPS_URL = "https://maps.app.goo.gl/ebgV1WcQ496ZQ65t9";

export const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/the-maharashtra-analytica/", key: "linkedin" },
  { name: "Instagram", href: "https://www.instagram.com/themaharashtraanalytica/", key: "instagram" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61587808090746", key: "facebook" },
  { name: "X (Twitter)", href: "https://x.com/MahaAnalytica", key: "x" },
  { name: "YouTube", href: "https://www.youtube.com/@Maharashtra_Analytica", key: "youtube" },
] as const;

export const PRINCIPLE_MEDIA = [
  { key: "stability", image: "/images/value-integrity.png", position: "center 45%" },
  { key: "trust", image: "/images/value-honesty.png", position: "center center" },
  { key: "engagement", image: "/images/constituency-outreach-c6.png", position: "center 22%" },
  { key: "evidence", image: "/images/value-professionalism.png", position: "center 35%" },
  { key: "transparency", image: "/images/value-neutrality.png", position: "center 40%" },
  { key: "improvement", image: "/images/value-excellence.png", position: "center 48%" },
] as const;

export const SERVICE_IMAGES = [
  "/images/political-consulting-c1.png",
  "/images/political-analysis-ground-intelligence.png",
  "/images/political-survey-c2.png",
  "/images/campaign-strategy-c33.png",
  "/images/leadership-development-c5-1.png",
  "/images/constituency-outreach-c6-1.png",
  "/images/policy-governance-c7-1.png",
  "/images/political-evaluation-c9-1.png",
  "/images/media-communication-c4.png",
] as const;

export const PROJECT_IMAGES = [
  "/images/lok-sabha-c1.png",
  "/images/vidhan-sabha-c1.png",
  "/images/zilla-parishad-c1.png",
] as const;

export const CONTENT = {
  en: {
    nav: {
      about: "About",
      leadership: "Leadership",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      site: "Official Site ↗",
    },
    hero: {
      titleBefore: "The ",
      titleAccent: "Maharashtra",
      titleAfter: " Analytica",
      slogan: [
        { lead: "Empowering ", accent: "Leaders" },
        { lead: "Strengthening ", accent: "Politics" },
        { lead: "Creating the ", accent: "Future" },
      ],
      lead: "Built on research, driven by strategy, and guided by analysis—we partner with political parties, candidates, and elected representatives across Maharashtra and India to transform verified ground intelligence into decisive leadership outcomes.",
      ctaSite: "Visit Official Website ↗",
      ctaContact: "Connect With Us",
      crestMotto: ["Built on Research", "Driven by Strategy", "Guided by Analysis"],
      stats: [
        { num: "36", label: "Districts", sub: "Across Maharashtra" },
        { num: "63", label: "Surveys", sub: "Research Engagements" },
        { num: "07", label: "Political Parties", sub: "Political Ecosystems" },
        { num: "10+", label: "Years", sub: "Total Experience" },
        { num: "90%+", label: "Win Rate", sub: "Recorded Outcome" },
      ],
    },
    about: {
      eyebrow: "About Us · Who We Are",
      titleBefore: "Driving Strategic Transformation in ",
      titleAccent: "Maharashtra’s Political Landscape",
      paragraphs: [
        "The Maharashtra Analytica is a Political Consulting and Management Organisation in Maharashtra, Providing Leaders, Candidates, Political Parties, and Institutions with Comprehensive Research, Data-Driven Analysis, and Strategic Advisory.",
        "By Examining Evolving Political Trends, Public Sentiment, Ground Realities, and Digital Media Dynamics, we Deliver Evidence-Based Insights and Strategic Solutions that Support Informed Decision-Making and Effective Political Management.",
      ],
      principles: [
        "Long-Term Stability",
        "Credibility & Trust",
        "Public Engagement",
        "Evidence-Based Methodology",
        "Transparency & Accountability",
        "Continuous Improvement",
      ],
      principlesCaption: "Principles That Guide Lasting Progress",
    },
    founder: {
      eyebrow: "Founder & Leadership",
      titleBefore: "Strategy Begins with ",
      titleAccent: "Understanding.",
      subtitle:
        "A Vision Shaped by Thoughtful Perspectives, Strategic Clarity, and a Commitment to Meaningful Progress in Maharashtra’s Political Landscape.",
      role: "Founder & Director",
      name: "Sandeep Tikate",
      bio1Before: "Sandeep Tikate",
      bio1Mid: " is the Visionary Founder & Director of ",
      bio1Org: "The Maharashtra Analytica",
      bio1After:
        ". Unifying Deep Political Expertise with Rigorous Analytical Acumen, he Guides Parties, Candidates, and Elected Leaders Toward Evidence-Based Campaign Victories and Sustainable Political Success.",
      bio2: "Guiding the Organisation with a Clear Vision, Strategic Perspective, and a Commitment to Creating Meaningful Impact in Maharashtra’s Political Landscape.",
      expPill: "10+ Years Expertise · Electoral & Political Strategy",
      quote: "“Research Strategy Analysis for Leadership.”",
      quoteAuthor: "— Sandeep Tikate",
      msgLabel: "A Message from the Founder",
      msgTitleBefore: "Building Better Decisions Through ",
      msgTitleAccent: "Clarity & Insight.",
      msgParagraphs: [
        "Political Strategy Begins with Understanding the People, Environments, and Realities that Shape Decisions. At The Maharashtra Analytica, We Believe Effective Strategy is Built on Sound Research, Thoughtful Analysis, and a Clear Understanding of the Ground.",
        "Our Approach Combines Political Intelligence, Analytical Thinking, and Strategic Perspective to help Leaders, Organisations, and Candidates Navigate Complex Challenges and make Informed Decisions with Clarity and Confidence.",
        "Our Purpose is Simple: to Transform Information into Insight, Insight into Strategy, and Strategy into Meaningful Action.",
      ],
    },
    services: {
      eyebrow: "Our Services",
      titleBefore: "Pillars of ",
      titleAccent: "Political Consulting & Intelligence",
      items: [
        {
          kicker: "Research & Intelligence",
          title: "Political Consulting & Strategic Research",
          desc: "We provide comprehensive political consulting and strategic research to support parties, leaders, and candidates. By leveraging data analysis, emerging trends, and political insights, we deliver evidence-based strategies for informed decision-making and long-term planning.",
        },
        {
          kicker: "Research & Intelligence",
          title: "Political Analysis & Ground Intelligence",
          desc: "We help leaders and political institutions understand evolving dynamics, local issues, stakeholder perspectives, and emerging trends. Systematic field-level assessments and analytical insights support informed decision-making and effective strategic planning.",
        },
        {
          kicker: "Research & Intelligence",
          title: "Political Survey & Public Insights",
          desc: "We conduct structured political surveys and public opinion research to map public sentiment, community concerns, and emerging trends. Our findings deliver evidence-based insights that guide informed decisions, policy development, and strategy.",
        },
        {
          kicker: "Campaign & Execution",
          title: "Campaign Strategy & Election Execution",
          desc: "We provide comprehensive campaign planning, strategic coordination, communication management, and field-level execution support. Integrating research, data analysis, and ground intelligence strengthens campaign operations and organisational effectiveness.",
        },
        {
          kicker: "Leadership & Growth",
          title: "Leadership & Organisational Excellence",
          desc: "We support leadership development and organisational growth through strategic planning, capacity building, team management, and institutional strengthening. Our approach sharpens leadership capabilities, operational efficiency, and decision-making.",
        },
        {
          kicker: "Grassroots Connect",
          title: "Constituency Outreach & Engagement",
          desc: "We facilitate structured engagement between leadership and constituents to understand local priorities, concerns, and community expectations. Field assessments, consultations, and feedback mechanisms generate actionable insights for responsive leadership.",
        },
        {
          kicker: "Governance & Policy",
          title: "Policy, Governance & Legislative Guidance",
          desc: "We provide policy research, legislative analysis, and governance advisory to support informed policymaking and institutional effectiveness. Examining laws, public programmes, and administrative frameworks yields evidence-based governance insights.",
        },
        {
          kicker: "Performance Audit",
          title: "Political Evaluation & Improvement System",
          desc: "We provide a structured framework to evaluate political performance, organisational effectiveness, and implementation processes. Through assessments, feedback analysis, and measurable indicators, we identify gaps and recommend practical improvements.",
        },
        {
          kicker: "Media & Communication",
          title: "Media, Communication & Branding",
          desc: "We develop strategic communication frameworks, media engagement plans, and digital branding initiatives for political leaders and organisations. Our focus is consistent messaging, coordinated media outreach, and a clear, credible public identity.",
        },
      ],
    },
    projects: {
      eyebrow: "Projects & Case Studies",
      titleBefore: "Featured Projects & ",
      titleAccent: "Campaign Case Studies",
      items: [
        {
          stat: "06",
          statLabel: "Lok Sabha Campaigns",
          title: "Lok Sabha Electoral Strategy & Campaign Victory",
          desc: "Integrated booth-level analysis, sentiment tracking, and tailored messaging across six major urban and rural parliamentary constituencies.",
          result: "90% accuracy in voter-turnout predictions",
        },
        {
          stat: "21",
          statLabel: "Assembly Seat Victories",
          title: "Vidhan Sabha Positioning & Cadre Mobilisation",
          desc: "Conducted 63 structured opinion surveys, reinforced booth committees, and engineered issue-specific messaging across 21 contested assembly seats.",
          result: "Victories across 21 contested assembly seats",
        },
        {
          stat: "72",
          statLabel: "Local Leaders Supported",
          title: "Municipal & Zilla Parishad Ground Intelligence",
          desc: "Continuous digital feedback and grassroots tracking supporting 40 Municipal Councillors and 32 Zilla Parishad Members across all 36 districts.",
          result: "Active network spanning 36 Maharashtra districts",
        },
      ],
      clientsEyebrow: "Clients & Political Engagements",
      clientsTitle: "Advising Across 07 Political Parties & Ecosystems",
      clientsNote:
        "To safeguard strategic confidentiality, individual client names and party mandates are kept strictly private.",
      clients: [
        { num: "06", label: "Lok Sabha Candidates" },
        { num: "21", label: "Vidhan Sabha Candidates" },
        { num: "40", label: "Municipal Councillors" },
        { num: "32", label: "Zilla Parishad Members" },
        { num: "48", label: "Other Politicians" },
      ],
    },
    contact: {
      eyebrow: "Contact · Social · Website",
      title: "Connect With The Maharashtra Analytica",
      desc: "Reach our Pune headquarters directly for political consulting, constituency surveys, strategic briefings, or media enquiries.",
      siteBtn: "maharashtraanalytica.com ↗",
      waBtn: "WhatsApp Us",
      socialTitle: "Official Social Media Handles",
      lblPhone: "Phone",
      lblEmail: "Email",
      lblAddr: "Office Address · Deccan, Pune",
      addr: "OFF NO, CTS, Shree Sai Tower, 273, 15, NC Kelkar Road, Narayan Peth, Pune, Maharashtra 411030",
      lblWeb: "Official Website",
      copy: "Copy",
      copied: "Copied",
      mapBtn: "Map ↗",
    },
    footer: {
      rights: "The Maharashtra Analytica. All Rights Reserved.",
    },
  },
  mr: {
    nav: {
      about: "आमच्याबद्दल",
      leadership: "नेतृत्व",
      services: "सेवा",
      projects: "प्रकल्प",
      contact: "संपर्क",
      site: "मुख्य वेबसाइट ↗",
    },
    hero: {
      titleBefore: "द ",
      titleAccent: "महाराष्ट्र",
      titleAfter: " ॲनालिटिका",
      slogan: [
        { lead: "नेत्यांचे ", accent: "सक्षमीकरण" },
        { lead: "राजकारणाची ", accent: "मजबुती" },
        { lead: "भविष्याची ", accent: "निर्मिती" },
      ],
      lead: "संशोधनावर आधारित, रणनीतीने प्रेरित आणि विश्लेषणाने मार्गदर्शित — महाराष्ट्र व भारतातील राजकीय पक्ष, उमेदवार आणि लोकप्रतिनिधींसाठी प्रत्यक्ष माहितीचे प्रभावी नेतृत्वात रूपांतर करणारी संस्था.",
      ctaSite: "मुख्य वेबसाइटला भेट द्या ↗",
      ctaContact: "संपर्क साधा",
      crestMotto: ["संशोधनावर आधारित", "रणनीतीने प्रेरित", "विश्लेषणाने मार्गदर्शित"],
      stats: [
        { num: "36", label: "जिल्हे", sub: "संपूर्ण महाराष्ट्रात" },
        { num: "63", label: "सर्वेक्षणे", sub: "संशोधन उपक्रम" },
        { num: "07", label: "राजकीय पक्ष", sub: "विविध राजकीय प्रवाह" },
        { num: "10+", label: "वर्षे", sub: "एकूण अनुभव" },
        { num: "90%+", label: "विजय दर", sub: "नोंदवलेला निकाल" },
      ],
    },
    about: {
      eyebrow: "आमच्याबद्दल · आम्ही कोण आहोत",
      titleBefore: "महाराष्ट्राच्या राजकीय क्षेत्रात ",
      titleAccent: "रणनीतीक परिवर्तन",
      paragraphs: [
        "द महाराष्ट्र ॲनालिटिका ही महाराष्ट्रातील एक राजकीय सल्लागार आणि व्यवस्थापन संस्था असून ती नेते, उमेदवार, राजकीय पक्ष आणि संस्थांना सर्वसमावेशक संशोधन, डेटा-आधारित विश्लेषण आणि धोरणात्मक सल्ला प्रदान करते.",
        "बदलते राजकीय प्रवाह, जनमत, प्रत्यक्ष मैदानी वास्तव आणि डिजिटल मीडिया गतिशीलतेचा अभ्यास करून आम्ही माहितीपूर्ण निर्णय घेण्यासाठी व प्रभावी राजकीय व्यवस्थापनासाठी तथ्यपूर्ण अंतर्दृष्टी आणि धोरणात्मक उपाय देतो.",
      ],
      principles: [
        "दीर्घकालीन स्थैर्य",
        "विश्वासार्हता व विश्वास",
        "लोकसहभाग",
        "तथ्यपूर्ण कार्यपद्धती",
        "पारदर्शकता व जबाबदारी",
        "सातत्यपूर्ण सुधारणा",
      ],
      principlesCaption: "शाश्वत प्रगतीला दिशा देणारी तत्त्वे",
    },
    founder: {
      eyebrow: "संस्थापक आणि नेतृत्व",
      titleBefore: "रणनीतीची सुरुवात ",
      titleAccent: "समजुतीने होते.",
      subtitle:
        "विचारपूर्वक दृष्टिकोन, धोरणात्मक स्पष्टता आणि महाराष्ट्राच्या राजकीय क्षेत्रात अर्थपूर्ण प्रगती करण्याच्या वचनबद्धतेतून घडलेली दृष्टी.",
      role: "संस्थापक आणि संचालक",
      name: "Sandeep Tikate",
      bio1Before: "संदीप टिकटे",
      bio1Mid: " हे ",
      bio1Org: "द महाराष्ट्र ॲनालिटिका",
      bio1After:
        "चे दूरदृष्टी असलेले संस्थापक व संचालक आहेत. सखोल राजकीय जाण आणि कठोर विश्लेषणात्मक दृष्टी यांच्या संयोगाने ते राजकीय पक्ष, उमेदवार आणि लोकप्रतिनिधींना तथ्यपूर्ण प्रचार विजय आणि शाश्वत राजकीय यशाकडे मार्गदर्शन करतात.",
      bio2: "स्पष्ट दृष्टी, धोरणात्मक विचारसरणी आणि महाराष्ट्राच्या राजकीय क्षेत्रात अर्थपूर्ण प्रभाव निर्माण करण्याच्या वचनबद्धतेने ते संस्थेचे नेतृत्व करतात.",
      expPill: "१०+ वर्षांचा अनुभव · निवडणूक व राजकीय रणनीती",
      quote: "“नेतृत्वासाठी संशोधन, रणनीती आणि विश्लेषण.”",
      quoteAuthor: "— संदीप टिकटे",
      msgLabel: "संस्थापकांचा संदेश",
      msgTitleBefore: "स्पष्टता आणि अंतर्दृष्टीद्वारे ",
      msgTitleAccent: "उत्तम निर्णय घडवणे.",
      msgParagraphs: [
        "राजकीय रणनीतीची सुरुवात लोक, परिस्थिती आणि निर्णय घडवणाऱ्या वास्तवाची समजून घेण्यातून होते. द महाराष्ट्र ॲनालिटिकामध्ये आमचा विश्वास आहे की प्रभावी रणनीती ही भक्कम संशोधन, विचारपूर्वक विश्लेषण आणि तळागाळाच्या स्पष्ट समजुतीवर आधारित असते.",
        "आमचा दृष्टिकोन राजकीय बुद्धिमत्ता, विश्लेषणात्मक विचार आणि धोरणात्मक दृष्टी यांना एकत्रित करून नेते, संस्था आणि उमेदवारांना गुंतागुंतीच्या आव्हानांवर मात करून स्पष्टता व आत्मविश्वासाने योग्य निर्णय घेण्यास मदत करतो.",
        "आमचा उद्देश साधा आहे: माहितीचे अंतर्दृष्टीत, अंतर्दृष्टीचे रणनीतीत आणि रणनीतीचे अर्थपूर्ण कृतीत रूपांतर करणे.",
      ],
    },
    services: {
      eyebrow: "आमच्या सेवा",
      titleBefore: "राजकीय सल्ला आणि विश्लेषणाचे ",
      titleAccent: "प्रमुख आधारस्तंभ",
      items: [
        {
          kicker: "संशोधन व विश्लेषण",
          title: "राजकीय सल्ला व धोरणात्मक संशोधन",
          desc: "आम्ही राजकीय पक्ष, नेते व उमेदवारांसाठी सर्वसमावेशक राजकीय सल्ला आणि धोरणात्मक संशोधन देतो. डेटा विश्लेषण, बदलते प्रवाह आणि राजकीय अंतर्दृष्टीच्या जोरावर आम्ही दीर्घकालीन नियोजनासाठी तथ्यपूर्ण रणनीती तयार करतो.",
        },
        {
          kicker: "संशोधन व विश्लेषण",
          title: "राजकीय विश्लेषण व ग्राउंड इंटेलिजन्स",
          desc: "बदलती राजकीय समीकरणे, स्थानिक प्रश्न, भागधारकांचे मत आणि नवीन प्रवाह समजून घेण्यास आम्ही मदत करतो. पद्धतशीर क्षेत्रीय अभ्यास आणि विश्लेषणातून प्रभावी निर्णयक्षमता वाढते.",
        },
        {
          kicker: "संशोधन व विश्लेषण",
          title: "राजकीय सर्वेक्षणे व जनमत अंतर्दृष्टी",
          desc: "जनमताची दिशा, स्थानिक समस्या आणि सामाजिक-राजकीय प्रवाह समजून घेण्यासाठी आम्ही शास्त्रशुद्ध सर्वेक्षणे करतो. या निष्कर्षांमुळे निर्णय प्रक्रिया, धोरण निर्मिती आणि रणनीती अधिक अचूक होते.",
        },
        {
          kicker: "प्रचार व अंमलबजावणी",
          title: "प्रचार रणनीती व निवडणूक अंमलबजावणी",
          desc: "आम्ही प्रचार नियोजन, धोरणात्मक समन्वय, संवाद व्यवस्थापन आणि क्षेत्रीय अंमलबजावणी सहाय्य पुरवतो. संशोधन, डेटा आणि ग्राउंड इंटेलिजन्सच्या समन्वयातून संघटनात्मक कार्यक्षमता वाढते.",
        },
        {
          kicker: "नेतृत्व व संघटना",
          title: "नेतृत्व व संघटनात्मक विकास",
          desc: "धोरणात्मक नियोजन, क्षमता बांधणी, टीम व्यवस्थापन आणि संस्थात्मक बळकटीकरणाद्वारे आम्ही नेतृत्व व संघटनेचा विकास साधतो. यामुळे कार्यक्षमता आणि अचूक निर्णय घेण्याची क्षमता सुधारते.",
        },
        {
          kicker: "तळागाळातील संपर्क",
          title: "मतदारसंघ संपर्क व लोकसहभाग",
          desc: "स्थानिक प्राधान्यक्रम, प्रश्न आणि नागरिकांच्या अपेक्षा समजून घेण्यासाठी आम्ही नेतृत्व आणि मतदारांमध्ये सुसंवाद घडवून आणतो. क्षेत्रीय अभ्यास व अभिप्राय यंत्रणेतून लोककेंद्री नेतृत्वासाठी उपयुक्त माहिती मिळते.",
        },
        {
          kicker: "प्रशासन व धोरण",
          title: "धोरण, प्रशासन व विधिमंडळ मार्गदर्शन",
          desc: "प्रभावी धोरणनिर्मिती व संस्थात्मक कार्यक्षमतेसाठी आम्ही धोरणात्मक संशोधन, कायदेविषयक अभ्यास आणि प्रशासन सल्ला देतो. सरकारी योजना व प्रशासकीय रचनेच्या अभ्यासातून तथ्यपूर्ण मार्गदर्शन केले जाते.",
        },
        {
          kicker: "कामगिरी मूल्यमापन",
          title: "राजकीय मूल्यमापन व सुधारणा प्रणाली",
          desc: "राजकीय कामगिरी, संघटनात्मक परिणामकारकता आणि अंमलबजावणी प्रक्रियेचे मूल्यांकन करण्यासाठी आम्ही संरचित प्रणाली देतो. मोजमाप व अभिप्राय विश्लेषणातून उणिवा शोधून व्यावहारिक सुधारणा सुचवल्या जातात.",
        },
        {
          kicker: "मीडिया व संवाद",
          title: "मीडिया, संवाद व ब्रँडिंग",
          desc: "राजकीय नेते आणि संस्थांसाठी आम्ही धोरणात्मक संवाद रचना, मीडिया समन्वय आणि डिजिटल ब्रँडिंग उपक्रम राबवतो. सुसंगत संदेशाद्वारे स्पष्ट आणि विश्वासार्ह सार्वजनिक प्रतिमा उभारण्यावर आमचा भर असतो.",
        },
      ],
    },
    projects: {
      eyebrow: "प्रकल्प व केस स्टडीज",
      titleBefore: "प्रमुख प्रकल्प आणि ",
      titleAccent: "मोहिमांचे केस स्टडीज",
      items: [
        {
          stat: "06",
          statLabel: "लोकसभा मोहिमा",
          title: "लोकसभा निवडणूक रणनीती व प्रचार विजय",
          desc: "सहा प्रमुख शहरी व ग्रामीण लोकसभा मतदारसंघांमध्ये बूथ विश्लेषण, जनमत मापन आणि प्रभावी प्रचार रणनीती.",
          result: "मतदान टक्केवारीच्या अंदाजात ९०% अचूकता",
        },
        {
          stat: "21",
          statLabel: "विधानसभा विजय",
          title: "विधानसभा उमेदवार प्रतिमा व कार्यकर्ता समन्वय",
          desc: "६३ शास्त्रशुद्ध सर्वेक्षणे, बूथ समित्यांचे बळकटीकरण आणि स्थानिक प्रश्नांवर आधारित संदेश रचना.",
          result: "२१ विधानसभा मतदारसंघांमध्ये विजय",
        },
        {
          stat: "72",
          statLabel: "स्थानिक प्रतिनिधी सहाय्य",
          title: "महानगरपालिका व जिल्हा परिषद माहिती जाळे",
          desc: "सर्व ३६ जिल्ह्यांतील ४० नगरसेवक आणि ३२ जिल्हा परिषद सदस्यांसाठी डिजिटल अभिप्राय व क्षेत्रीय माहिती संकलन.",
          result: "संपूर्ण महाराष्ट्रातील ३६ जिल्ह्यांमध्ये सक्रिय",
        },
      ],
      clientsEyebrow: "क्लायंट्स व राजकीय भागीदारी",
      clientsTitle: "०७ राजकीय पक्ष व विविध स्तरांवरील नेतृत्वासह कार्य",
      clientsNote:
        "निवडणूक गोपनीयतेचे रक्षण करण्यासाठी वैयक्तिक क्लायंट्स आणि पक्षांची नावे सार्वजनिक केली जात नाहीत.",
      clients: [
        { num: "06", label: "लोकसभा उमेदवार" },
        { num: "21", label: "विधानसभा उमेदवार" },
        { num: "40", label: "नगरसेवक" },
        { num: "32", label: "जिल्हा परिषद सदस्य" },
        { num: "48", label: "इतर लोकप्रतिनिधी" },
      ],
    },
    contact: {
      eyebrow: "संपर्क · सोशल मीडिया · वेबसाइट",
      title: "द महाराष्ट्र ॲनालिटिकाशी संपर्क साधा",
      desc: "राजकीय सल्ला, मतदारसंघ सर्वेक्षण किंवा धोरणात्मक चर्चेसाठी आमच्या पुणे कार्यालयाशी थेट संपर्क साधा.",
      siteBtn: "maharashtraanalytica.com ↗",
      waBtn: "WhatsApp वर संपर्क",
      socialTitle: "अधिकृत सोशल मीडिया लिंक्स",
      lblPhone: "दूरध्वनी / फोन",
      lblEmail: "ई-मेल",
      lblAddr: "कार्यालयाचा पत्ता · डेक्कन, पुणे",
      addr: "ऑफिस क्र., सीटीएस, श्री साई टॉवर, २७३, १५, एन. सी. केळकर रोड, नारायण पेठ, पुणे, महाराष्ट्र ४११०३०",
      lblWeb: "मुख्य वेबसाइट",
      copy: "कॉपी",
      copied: "कॉपी झाले",
      mapBtn: "नकाशा ↗",
    },
    footer: {
      rights: "द महाराष्ट्र ॲनालिटिका. सर्व हक्क राखीव.",
    },
  },
} as const;
