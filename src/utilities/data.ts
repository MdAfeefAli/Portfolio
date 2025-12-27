export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  live?: string;
  slug: string;
  longDescription?: string;
  features?: string[];
  challenges?: string;
  images?: string[];
}
// Andar
export const projectsData: ProjectItem[] = [
  {
    title: "Ai-Recruiter",
    description:
      "AI-powered voice agent that conducts interviews, helping recruiters save time, reduce bias, and hire smarter.",
    longDescription:
      "AI Recruiter is an advanced AI-powered voice assistant designed to transform the traditional hiring process. Built with Next.js, OpenAI, and Supabase, this tool autonomously conducts candidate interviews through natural voice interactions. Recruiters no longer need to spend hours screening candidates manually — AI Recruiter listens, evaluates, and analyzes responses in real time, providing unbiased insights and recommendations.",
      features: [
      "Automated Voice-Based Interviews",
      "Real-Time Candidate Evaluation",
      "Bias-Free Screening",
      "Detailed Interview Summaries",
      "Recruiter Dashboard",
      "OpenAI-Powered Intelligence",
      "Customizable Interview Questions",
    ],
    challenges:
    "I implemented a natural, voice-based interview system powered by OpenAI that could adapt dynamically to varied candidate responses, ensuring a human-like and engaging experience. To support real-time interaction with minimal latency, I optimized backend performance and introduced asynchronous data handling strategies. A key focus was designing a fair and unbiased evaluation mechanism, for which I developed a transparent scoring framework based on clarity, relevance, and coherence. To make the platform scalable, I implemented an architecture using Supabase that enabled real-time operations and efficient handling of multiple concurrent interviews without performance issues.",  
    image:
      "/images/ai-recruiter3.png",
    images: [
      "/images/ai-recruiter3.png",
      "/images/ai2.png",
         "/images/ai1.png",
    ],
    tech: ["Next.js", "JavaScript", "Tailwind CSS", "Supabase", "OpenAI","Vapi"],
    github: "https://github.com/Zaki-Mohd/ai-recruiter",
    live: "https://ai-recruiter-azure.vercel.app/",
    slug: "ai-recruiter",
  },
  {
    title: "MCP-X-Poster",
    description:
      "A demonstration of Model Context Protocol (MCP) server and client that uses Google Gemini to post tweets (formerly on Twitter, now X) and run dynamic tools." ,
    longDescription:
      "A practical demo of using the Model Context Protocol (MCP) to integrate Google Gemini for generating tweets and posting them to X (formerly Twitter). Built with Node.js, Express, and twitter-api-v2, it showcases real-time AI interaction, secure API usage, and tool execution in an MCP-compliant environment.",
    features: [
      "Interactive CLI chat that uses Google Gemini to understand user prompts",
      "MCP tools dynamically listed and called via Gemini",
      "Posts tweets using Twitter API",
      "Real-time communication with the server via Server-Sent Events (SSE)",
      "Easy to extend: add your own tools quickly.",
      
    ],
    challenges:
      "Designing seamless interactions between the MCP server, Google Gemini, and Twitter’s API posed multiple technical hurdles. Ensuring secure and consistent OAuth authentication for dynamic tweet posting required careful token handling and API rate-limit management. Building a responsive tool execution flow within the Model Context Protocol demanded custom logic for maintaining conversation state and tool outputs. Lastly, real-time communication between the client and Gemini, while keeping latency low, required efficient streaming strategies and backend optimization.",
    image:
      "/images/mcp4.jpg",
    images: [
      "/images/mcp2.jpg",
      "/images/mcp5.jpg",
      "/images/mcp3.jpg",
    ],
    tech: ["Google-Gemini", "Express.js", "Node.js", "X-API","JavaScript"],
    github: "https://github.com/Zaki-Mohd/mcp-x-poster",
    slug: "mcp-x-poster",
  },
   {
    title: "Stall OS",
    description:
      "StallOS is a groundbreaking AI-powered assistant designed for Indian street food vendors. Built with Chaat-GPT, it helps optimize recipes, reduce ingredient waste, and boost daily profits — all through simple voice input. It's not just a helper — it's a smart kitchen partner in their pocket.",
    longDescription:
      "StallOS is an AI-powered assistant designed for Indian street food vendors, built using a custom-trained model called Chaat-GPT. Through simple voice inputs, it helps vendors adjust recipes based on ingredient quality, optimize profit margins using real-time pricing, and reduce daily waste by suggesting new dishes from leftovers. By combining smart cooking, cost analysis, and inventory usage into one tool, StallOS acts as a trusted kitchen companion — helping vendors serve consistent taste, make smarter decisions, and grow their daily profits with ease.",
        features: [
      "AI Sous-Chef – Provides smart recipe adjustments based on ingredient taste and quality to maintain flavor consistency",
      "Profit Optimizer – Calculates real-time profit margins and suggests pricing strategies to maximize daily earnings",
      "Performance Analytics – Displays dynamic sales charts and performance trends to track business growth",
      "Zero-Waste Genius – Suggests new recipes using leftover ingredients to minimize waste and increase profit",
      "Chaat-GPT Voice – Enables voice-driven interaction with the system using natural, local language input",
      "Daily Sales Strategy – Recommends which items to promote based on ingredient prices and potential profit"

      
    ],
    challenges:
      "Building StallOS involved key challenges like enabling accurate voice input in regional languages, translating subjective taste descriptions into precise recipe changes, and dynamically calculating profit margins from daily price fluctuations. Generating usable recipes from leftovers and ensuring all features worked seamlessly and fast required smart AI orchestration and efficient backend design.",
      image:
      "/images/s1.png",
    images: [
      "/images/s2.png",
      "/images/s4.png",
      "/images/s5.png",
    ],
    tech: ["Google-Gemini", "Vapi", "React", "Agents","AI Agents"],
    github: "https://github.com/Zaki-Mohd/StallOs.git",
     live: "https://stall-os.vercel.app/",
    slug: "stall-os",
  },
  
];
