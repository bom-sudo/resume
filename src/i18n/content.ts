export type Lang = "en" | "th";

interface JourneyEntryText {
  title: string;
  description: string;
  highlights: string[];
}

interface EducationEntryText {
  degree: string;
  description: string;
  highlights: [string, string];
}

interface FocusCategoryText {
  label: string;
  eyebrow: string;
}

interface ServiceText {
  name: string;
  desc: string;
}

interface ProjectText {
  label: string;
  desc: string;
  images: [string, string, string];
  buttonLabel?: string;
}

export interface Content {
  ui: {
    contactMe: string;
    liveProject: string;
    comingSoon: string;
    livePath: string;
  };
  meta: {
    profileRole: string;
    profileLocation: string;
    profileCompany: string;
    profileBackground: string;
  };
  nav: {
    about: string;
    journey: string;
    skills: string;
    projects: string;
    certificates: string;
    contact: string;
  };
  hero: {
    heading: string;
    subtitle: string;
  };
  about: {
    heading: string;
    paragraph: string;
  };
  education: {
    heading: string;
    intro: string;
    entries: [EducationEntryText, EducationEntryText];
  };
  certificates: {
    heading: string;
    intro: string;
    internalHeading: string;
    showAll: string;
    hide: string;
    viewPdf: string;
  };
  journey: {
    heading: string;
    intro: string;
    tickerItems: [string, string, string];
    entries: JourneyEntryText[];
  };
  focus: {
    heading: string;
    intro: string;
    categories: [FocusCategoryText, FocusCategoryText, FocusCategoryText];
    goals: {
      infrastructure: [string, string, string];
      development: [string, string, string];
      automation: [string, string, string];
    };
  };
  services: {
    heading: string;
    items: [ServiceText, ServiceText, ServiceText, ServiceText];
  };
  techStack: {
    heading: string;
    intro: string;
    categories: {
      infra: string;
      enterprise: string;
      dev: string;
      ai: string;
    };
    featuredRepos: {
      heading: string;
      intro: string;
      viewGithub: string;
      items: [
        {
          title: string;
          desc: string;
          tag: string;
          tags: string[];
        },
        {
          title: string;
          desc: string;
          tag: string;
          tags: string[];
        }
      ];
    };
  };
  projects: {
    heading: string;
    items: ProjectText[];
  };
  footer: {
    eyebrow: string;
    heading: string;
    askMeAboutLabel: string;
    askMeAbout: [string, string, string, string, string];
    tagline: string;
    builtWith: string;
  };
}

export const content: Record<Lang, Content> = {
  en: {
    ui: {
      contactMe: "Contact Me",
      liveProject: "Live Project",
      comingSoon: "Coming Soon",
      livePath: "Live path",
    },
    meta: {
      profileRole: "Infrastructure & Datacenter",
      profileLocation: "Bangkok, Thailand",
      profileCompany: "Provincial Waterworks Authority",
      profileBackground: "Software QA → Infrastructure & Datacenter",
    },
    nav: {
      about: "About",
      journey: "Journey",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
    },
    hero: {
      heading: "Hi, I'm Bom",
      subtitle: "Infrastructure & Datacenter professional working across systems and software development",
    },
    about: {
      heading: "About me",
      paragraph:
        "I'm Natiphong, but everyone calls me Bom. My path into tech didn't start in a data center; it started testing games and troubleshooting hardware, learning to stay calm when something breaks and dig until I find out why. That instinct carried me into enterprise QA at Thailand's biggest telecom, and eventually into my current role in Infrastructure & Datacenter at the Provincial Waterworks Authority, where I keep SAP Basis, Kubernetes clusters, and data center operations running for a national utility. I'm most interested in where infrastructure meets software. Most nights you'll find me exploring React, Next.js, or building small AI-driven automation tools just to see how far an idea can go. If it involves systems, curiosity, or a good problem worth untangling, I'm in.",
    },
    education: {
      heading: "Education",
      intro: "Where my curiosity about systems started.",
      entries: [
        {
          degree: "Science-Math Program, Huai Thap Than Witthayakhom School",
          description:
            "Long before 'infrastructure' was even in my vocabulary, I was the kid taking apart every gadget I could get my hands on, then trying (and sometimes failing) to put it back together. The Science-Math track gave that curiosity a home, and turned 'why does this work?' into an actual habit.",
          highlights: ["Science-Math Track", "Built (and broke) things"],
        },
        {
          degree: "B.Sc. Computer Science, Ubon Ratchathani University",
          description:
            "Four years of Computer Science later, I'd traded broken gadgets for broken code. Same curiosity, bigger systems. Somewhere between data structures and networking labs, 'infrastructure' stopped sounding like a buzzword and started sounding like a career.",
          highlights: ["Computer Science", "Systems & Networks"],
        },
      ],
    },
    certificates: {
      heading: "Certificates",
      intro: "Courses and certifications from outside organizations, plus internal training at the Provincial Waterworks Authority.",
      internalHeading: "Internal training at PWA",
      showAll: "Show all",
      hide: "Hide",
      viewPdf: "View PDF",
    },
    journey: {
      heading: "Journey",
      intro:
        "From testing game systems to safeguarding enterprise software, now building and maintaining the critical infrastructure behind a national utility.",
      tickerItems: ["Data Center Optimization", "SAP Basis", "Kubernetes"],
      entries: [
        {
          title: "Tester and Game Specialist",
          description:
            "Testing games and supporting hardware taught me to read a system by its symptoms: a crash log, a lag spike, a support ticket. I learned that long before I knew the word 'infrastructure.' That hands-on, break-it-then-fix-it mindset still shapes how I approach every outage today.",
          highlights: ["Technical Support", "System Diagnostics", "Customer-Facing Ops"],
        },
        {
          title: "Software Tester",
          description:
            "Stepped up to enterprise scale at Thailand's largest telecom, testing systems that millions of people rely on every day. Automation stopped being a nice-to-have and became the only way to keep pace, and I started thinking like the engineers on the other side of every bug report.",
          highlights: ["Test Automation", "Enterprise QA", "Release Validation"],
        },
        {
          title: "Infrastructure & Datacenter",
          description:
            "I now run SAP Basis, Kubernetes clusters, and data center operations for a national utility serving millions of households. Most days I optimize what's already there and automate the parts that used to eat a whole afternoon.",
          highlights: ["SAP Basis", "Kubernetes", "Data Center Ops"],
        },
      ],
    },
    focus: {
      heading: "2026 Focus",
      intro:
        "Currently digging into React.js, Next.js, and advanced Kubernetes patterns, pushing toward full-stack capability while deepening infrastructure expertise.",
      categories: [
        { label: "Infrastructure", eyebrow: "Cloud / K8s / Security" },
        { label: "Development", eyebrow: "React / Next.js / OSS" },
        { label: "Automation", eyebrow: "CI/CD / GitOps / Python" },
      ],
      goals: {
        infrastructure: [
          "Advanced Kubernetes patterns & service mesh",
          "Multi-cloud architecture (AWS, GCP, Azure)",
          "Infrastructure security hardening",
        ],
        development: [
          "Master React.js & Next.js ecosystem",
          "Build full-stack applications",
          "Contribute to open-source projects",
        ],
        automation: [
          "CI/CD pipeline optimization",
          "GitOps workflows with ArgoCD",
          "Python automation scripts",
        ],
      },
    },
    services: {
      heading: "SKILLS",
      items: [
        {
          name: "Enterprise Architecture",
          desc: "Designing and scaling high-availability systems with SAP Basis, Kubernetes, and cloud-native patterns for enterprise resilience.",
        },
        {
          name: "AI Automation Pipelines",
          desc: "Designing Claude Code-driven workflows that chain transcript extraction, FFmpeg processing, and TTS/dubbing into fast, repeatable production pipelines.",
        },
        {
          name: "Infrastructure Security",
          desc: "Mapping ISO/IEC 27001 controls to real infrastructure, closing forensic and compliance gaps across cloud and on-prem systems.",
        },
        {
          name: "Interactive Web Apps & 3D Games",
          desc: "Building systems like ISAN OF EMPIRES (3D WebGPU RTS on Cloudflare Durable Objects), NexaTerm (Tauri/Rust SSH workstation), AURA-Hunter (Electron AI usage HUD & desktop pet), and Dipbomber.",
        },
      ],
    },
    techStack: {
      heading: "Tech Stack",
      intro:
        "Tools I reach for across infrastructure, enterprise systems, everyday development, and AI-assisted workflows.",
      categories: {
        infra: "Infrastructure & DevOps",
        enterprise: "Enterprise & Databases",
        dev: "Development & Scripting",
        ai: "AI & Machine Learning",
      },
      featuredRepos: {
        heading: "Featured Repositories",
        intro: "Open-source tools, autonomous agent systems, and AI pipelines I've built and shared.",
        viewGithub: "View Repository",
        items: [
          {
            title: "swarm-web",
            desc: "Autonomous multi-agent cursor swarm that rebuilds web pages piece by piece as you scroll.",
            tag: "Agentic UI / Web",
            tags: ["TypeScript", "Multi-Agent", "Web Animation", "Vite"],
          },
          {
            title: "txt-ai-thai-ocr",
            desc: "AI-powered Thai OCR pipeline for document text extraction, font recognition, and intelligent text parsing.",
            tag: "AI / Thai OCR",
            tags: ["Python", "OCR", "Thai NLP", "Computer Vision"],
          },
        ],
      },
    },
    projects: {
      heading: "Project",
      items: [
        {
          label: "Personal",
          desc: "3D Browser RTS Game (Three.js WebGPU + Cloudflare Durable Objects)",
          images: ["Gameplay & HUD", "Mun River Map", "Isan of Empires"],
        },
        {
          label: "Client",
          desc: "Premium Cookware Store",
          images: ["Product Display", "Kitchen Detail", "Store Visual"],
        },
        {
          label: "Personal",
          desc: "Claude Code + FFmpeg + ElevenLabs pipeline",
          images: ["Automation Code", "Quality Metrics", "Pipeline Dashboard"],
          buttonLabel: "View on GitHub",
        },
        {
          label: "Client",
          desc: "Premium Shirt Store",
          images: ["Product Focus", "Collection", "Store Experience"],
        },
        {
          label: "Personal",
          desc: "Interactive Web Application on Cloudflare Pages",
          images: ["App Interface", "Core Features", "Live Application"],
        },
        {
          label: "Open Source",
          desc: "Windows SSH, SFTP & Multi-Exec Workstation (Tauri 2 + Rust)",
          images: ["SFTP File Manager", "Multi-Execution", "Split Terminal & SSH"],
        },
        {
          label: "Open Source",
          desc: "Windows AI Usage Monitor & Desktop Nen Pet (Electron · Live Telemetry + TPS)",
          images: ["Quota & 7-Day Stats", "AI Chat & Desktop Pet", "Hunter Field Journal"],
        },
      ],
    },
    footer: {
      eyebrow: "Get in touch",
      heading: "Let's Connect",
      askMeAboutLabel: "Ask me about",
      askMeAbout: ["Infrastructure", "SAP Basis", "Kubernetes", "Testing Automation", "DevOps Best Practices"],
      tagline:
        "I work across infrastructure and modern software development. Open to collaboration.",
      builtWith: "Designed & built by Bom",
    },
  },
  th: {
    ui: {
      contactMe: "ติดต่อผม",
      liveProject: "ดูโปรเจกต์",
      comingSoon: "เร็ว ๆ นี้",
      livePath: "เส้นทางล่าสุด",
    },
    meta: {
      profileRole: "Infrastructure & Datacenter",
      profileLocation: "กรุงเทพมหานคร, ประเทศไทย",
      profileCompany: "การประปาส่วนภูมิภาค",
      profileBackground: "จาก Software QA สู่งาน Infrastructure & Datacenter",
    },
    nav: {
      about: "เกี่ยวกับ",
      journey: "เส้นทาง",
      skills: "ทักษะ",
      projects: "โปรเจกต์",
      certificates: "เกียรติบัตร",
      contact: "ติดต่อ",
    },
    hero: {
      heading: "สวัสดี ผม 'บอม'",
      subtitle: "วิศวกร Infrastructure & Datacenter ผู้เชื่อมต่อระบบที่แข็งแกร่งเข้ากับการพัฒนาซอฟต์แวร์ยุคใหม่",
    },
    about: {
      heading: "เกี่ยวกับฉัน",
      paragraph:
        "ผมชื่อเนติพงษ์ แต่ทุกคนเรียกผมว่า 'บอม' เส้นทางสายเทคโนโลยีของผมไม่ได้เริ่มต้นที่ Data Center แต่เริ่มจากการเทสต์เกมและซ่อมฮาร์ดแวร์ ซึ่งสอนให้ผมใจเย็นเมื่อระบบล่ม และไม่ยอมแพ้จนกว่าจะเจอต้นตอของปัญหา สัญชาตญาณนั้นพาผมเข้าสู่งาน QA ระดับองค์กรในบริษัทโทรคมนาคมที่ใหญ่ที่สุดของไทย และพาผมมาสู่บทบาทปัจจุบันในสายงาน Infrastructure & Datacenter ที่การประปาส่วนภูมิภาค ที่นี่ผมดูแลทั้ง SAP Basis, Kubernetes clusters และ Data Center ให้กับองค์กรรัฐวิสาหกิจระดับประเทศ สิ่งที่ผมสนุกกับมันจริง ๆ คือจุดตัดระหว่าง Infrastructure กับ Software ในหลาย ๆ คืน คุณอาจจะเห็นผมกำลังนั่งเขียน React, Next.js หรือสร้างเครื่องมือ Automation เล็ก ๆ ด้วย AI แค่เพราะอยากรู้ว่าไอเดียพวกนั้นจะไปได้ไกลแค่ไหน ถ้าเป็นเรื่องของระบบ ความท้าทาย หรือปัญหาที่รอการแก้ ผมพร้อมลุยเสมอ",
    },
    education: {
      heading: "การศึกษา",
      intro: "รากฐานก่อนจะมาถึงสายงานจริง จุดที่ความอยากรู้เรื่องระบบเริ่มก่อตัวขึ้น",
      entries: [
        {
          degree: "สายวิทยาศาสตร์-คณิตศาสตร์ โรงเรียนห้วยทับทันวิทยาคม",
          description:
            "ก่อนจะรู้จักคำว่า \"Infrastructure\" ผมคือเด็กที่ชอบแกะของเล่นทุกอย่างที่จับได้ แล้วก็พยายาม (บางทีก็ล้มเหลว) ประกอบมันกลับคืน แผนการเรียนวิทย์-คณิตให้พื้นที่กับความอยากรู้แบบนี้ และทำให้ \"ทำไมมันถึงทำงานแบบนี้\" กลายเป็นนิสัยติดตัวไปเลย",
          highlights: ["สายวิทย์-คณิต", "แกะ (และพัง) ของเล่น"],
        },
        {
          degree: "วท.บ. วิทยาการคอมพิวเตอร์ มหาวิทยาลัยอุบลราชธานี",
          description:
            "สี่ปีในสาขาวิทยาการคอมพิวเตอร์ เปลี่ยนจากแกะของเล่นพังมาเป็นแกะโค้ดพัง ความอยากรู้เหมือนเดิม แต่ระบบใหญ่ขึ้นเยอะ ระหว่างวิชาโครงสร้างข้อมูลกับแล็บเน็ตเวิร์ก คำว่า \"Infrastructure\" ก็เริ่มไม่ใช่แค่ศัพท์เท่ ๆ แต่กลายเป็นเส้นทางอาชีพจริง ๆ",
          highlights: ["วิทยาการคอมพิวเตอร์", "ระบบและเครือข่าย"],
        },
      ],
    },
    certificates: {
      heading: "เกียรติบัตร",
      intro: "หลักสูตรและเกียรติบัตรจากหน่วยงานภายนอก รวมถึงการอบรมภายในของการประปาส่วนภูมิภาค",
      internalHeading: "การอบรมภายใน กปภ.",
      showAll: "แสดงทั้งหมด",
      hide: "ซ่อน",
      viewPdf: "ดู PDF",
    },
    journey: {
      heading: "เส้นทาง",
      intro:
        "จากการทดสอบระบบเกม สู่การดูแลซอฟต์แวร์ระดับองค์กร และตอนนี้คือการสร้างและดูแลโครงสร้างพื้นฐานที่สำคัญให้กับองค์กรรัฐวิสาหกิจระดับประเทศ",
      tickerItems: ["Data Center Optimization", "SAP Basis", "Kubernetes"],
      entries: [
        {
          title: "Tester และ Game Specialist",
          description:
            "จุดเริ่มต้นของทุกอย่าง การเทสต์เกมและซัพพอร์ตฮาร์ดแวร์สอนให้ผมวิเคราะห์ปัญหาระบบจากอาการที่มันแสดงออก ไม่ว่าจะเป็น crash log, อาการหน่วง หรือทิกเก็ตจากผู้ใช้ ตั้งแต่ก่อนที่ผมจะรู้จักคำว่า 'Infrastructure' เสียอีก แนวคิดแบบลงมือทำ พังแล้วซ่อมนี้ ยังคงเป็นวิธีที่ผมใช้รับมือกับทุกเหตุการณ์ขัดข้องจนถึงทุกวันนี้",
          highlights: ["Technical Support", "System Diagnostics", "Customer-Facing Ops"],
        },
        {
          title: "Software Tester",
          description:
            "ก้าวสู่การเทสต์ซอฟต์แวร์ระดับองค์กรที่บริษัทโทรคมนาคมอันดับหนึ่งของไทย ทดสอบระบบที่คนนับล้านใช้งานทุกวัน ช่วงนี้เองที่ผมเริ่มมองว่า Automation ไม่ใช่แค่ตัวเลือก แต่เป็นวิธีเดียวที่จะทำงานให้ทัน และเป็นจุดที่ผมเริ่มคิดแบบวิศวกรฝั่ง Production มากกว่าแค่ QA",
          highlights: ["Test Automation", "Enterprise QA", "Release Validation"],
        },
        {
          title: "Infrastructure & Datacenter",
          description:
            "ปัจจุบันผมดูแลระบบเบื้องหลังที่สำคัญ ทั้ง SAP Basis, Kubernetes clusters และ Data Center ให้กับองค์กรรัฐวิสาหกิจที่ให้บริการคนนับล้าน งานส่วนใหญ่คือการปรับปรุงระบบที่มีอยู่ให้มีประสิทธิภาพสูงสุด พร้อมกับหาวิธี Automate งานที่เคยกินเวลาครึ่งวันให้เสร็จได้ในไม่กี่นาที",
          highlights: ["SAP Basis", "Kubernetes", "Data Center Ops"],
        },
      ],
    },
    focus: {
      heading: "โฟกัสปี 2026",
      intro:
        "ตอนนี้กำลังศึกษา React.js, Next.js และเทคนิค Kubernetes ระดับสูง เพื่อผลักตัวเองไปสู่การเป็น Full-stack Developer ควบคู่กับการต่อยอดความเชี่ยวชาญด้าน Infrastructure ให้ลึกยิ่งขึ้น",
      categories: [
        { label: "โครงสร้างพื้นฐาน", eyebrow: "Cloud / K8s / Security" },
        { label: "การพัฒนาซอฟต์แวร์", eyebrow: "React / Next.js / OSS" },
        { label: "ระบบอัตโนมัติ", eyebrow: "CI/CD / GitOps / Python" },
      ],
      goals: {
        infrastructure: [
          "เทคนิค Kubernetes ระดับสูง & Service Mesh",
          "สถาปัตยกรรม Multi-cloud (AWS, GCP, Azure)",
          "เสริมความปลอดภัยของ Infrastructure",
        ],
        development: [
          "เชี่ยวชาญ React.js & Next.js อย่างเต็มรูปแบบ",
          "สร้างแอปพลิเคชันแบบ Full-stack",
          "ร่วมพัฒนาโปรเจกต์ Open-source",
        ],
        automation: [
          "ปรับปรุง CI/CD pipeline ให้มีประสิทธิภาพ",
          "ระบบ GitOps ด้วย ArgoCD",
          "สคริปต์ Automation ด้วย Python",
        ],
      },
    },
    services: {
      heading: "ทักษะ",
      items: [
        {
          name: "Enterprise Architecture",
          desc: "ออกแบบและขยายระบบ High-availability ด้วย SAP Basis, Kubernetes และแนวทาง Cloud-native เพื่อความมั่นคงขององค์กร",
        },
        {
          name: "AI Automation Pipelines",
          desc: "ออกแบบเวิร์กโฟลว์ที่ขับเคลื่อนด้วย Claude Code เชื่อมต่อการดึง Transcript, การประมวลผลด้วย FFmpeg และ TTS/Dubbing เข้าเป็น Pipeline การผลิตที่รวดเร็วและทำซ้ำได้",
        },
        {
          name: "Infrastructure Security",
          desc: "แม็ปมาตรฐาน ISO/IEC 27001 เข้ากับระบบจริง ปิดช่องว่างด้าน Forensic และ Compliance ทั้งบน Cloud และ On-premise",
        },
        {
          name: "เว็บแอป & เกม 3 มิติ",
          desc: "พัฒนาระบบอย่างเกมวางแผน 3 มิติ ISAN OF EMPIRES บน Cloudflare Durable Objects, โปรแกรม NexaTerm (Tauri + Rust), AURA-Hunter และ Dipbomber",
        },
      ],
    },
    techStack: {
      heading: "เครื่องมือที่ใช้งาน",
      intro:
        "เครื่องมือที่ผมเลือกใช้ครอบคลุมตั้งแต่งาน Infrastructure, ระบบ Enterprise, การพัฒนาซอฟต์แวร์ ไปจนถึงเวิร์กโฟลว์ AI",
      categories: {
        infra: "โครงสร้างพื้นฐาน & DevOps",
        enterprise: "ระบบ Enterprise & ฐานข้อมูล",
        dev: "การพัฒนา & Scripting",
        ai: "AI & Machine Learning",
      },
      featuredRepos: {
        heading: "คลังโค้ดที่น่าสนใจ (Featured Repos)",
        intro: "โปรเจกต์ Open Source, เครื่องมือ AI และระบบจำลอง Agent บนเว็บที่ผมพัฒนาขึ้น",
        viewGithub: "ดูบน GitHub",
        items: [
          {
            title: "swarm-web",
            desc: "ระบบจำลองฝูงเคอร์เซอร์ AI Multi-Agent ที่ประกอบและสร้างหน้าเว็บอัตโนมัติตามการเลื่อนหน้าจอ",
            tag: "Agentic UI / Web",
            tags: ["TypeScript", "Multi-Agent", "Web Animation", "Vite"],
          },
          {
            title: "txt-ai-thai-ocr",
            desc: "ระบบ AI OCR สกัดและแปลงข้อความภาษาไทยจากรูปภาพและเอกสาร พร้อมประมวลผลข้อความความแม่นยำสูง",
            tag: "AI / Thai OCR",
            tags: ["Python", "OCR", "Thai NLP", "Computer Vision"],
          },
        ],
      },
    },
    projects: {
      heading: "โปรเจกต์",
      items: [
        {
          label: "ส่วนตัว",
          desc: "เกมวางแผนการรบ 3 มิติ (RTS) บนเว็บ ด้วย Three.js WebGPU + Cloudflare Durable Objects",
          images: ["หน้าจอเกมและ HUD", "แผนที่ลำน้ำมูล", "มหาสงครามอีสาน"],
        },
        {
          label: "ลูกค้า",
          desc: "ร้านเครื่องครัวพรีเมียม",
          images: ["จัดแสดงสินค้า", "มุมครัว", "ภาพหน้าร้าน"],
        },
        {
          label: "ส่วนตัว",
          desc: "Pipeline จาก Claude Code + FFmpeg + ElevenLabs",
          images: ["โค้ด Automation", "ตัวชี้วัดคุณภาพ", "แดชบอร์ด Pipeline"],
          buttonLabel: "ดูบน GitHub",
        },
        {
          label: "ลูกค้า",
          desc: "ร้านเสื้อเชิ้ตพรีเมียม",
          images: ["โฟกัสสินค้า", "คอลเลกชัน", "ภาพประสบการณ์หน้าร้าน"],
        },
        {
          label: "ส่วนตัว",
          desc: "เว็บแอปพลิเคชัน พัฒนาบน Cloudflare Pages",
          images: ["หน้าจอแอป", "ฟีเจอร์หลัก", "การแสดงผลจริง"],
        },
        {
          label: "โอเพนซอร์ส",
          desc: "โปรแกรมเทอร์มินัล SSH, SFTP และสั่งงานหลายเซิร์ฟเวอร์สำหรับ Windows (Tauri 2 + Rust)",
          images: ["จัดการไฟล์ SFTP", "สั่งงานหลายเซิร์ฟเวอร์", "เทอร์มินัลและ SSH"],
        },
        {
          label: "โอเพนซอร์ส",
          desc: "วิดเจ็ตเช็คโควตา AI (Gemini/Claude), กราฟ TPS และมาสคอตบน Taskbar (Electron)",
          images: ["โควตาและสถิติ 7 วัน", "แชทออร่าและมาสคอต", "AURA-Hunter HUD"],
        },
      ],
    },
    footer: {
      eyebrow: "ติดต่อผม",
      heading: "มาคุยกัน",
      askMeAboutLabel: "ถามผมได้เรื่อง",
      askMeAbout: ["Infrastructure", "SAP Basis", "Kubernetes", "ทดสอบอัตโนมัติ", "แนวทาง DevOps ที่ดี"],
      tagline:
        "เชื่อมโยงช่องว่างระหว่างโครงสร้างพื้นฐานที่แข็งแกร่งกับการพัฒนาซอฟต์แวร์ยุคใหม่ เปิดรับโอกาสร่วมงาน เรียนรู้ และสร้างสิ่งดี ๆ ไปด้วยกัน",
      builtWith: "ออกแบบและพัฒนาด้วยความตั้งใจ",
    },
  },
};
