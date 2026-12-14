import depinX402 from "../../assets/projects/depin-x402.png";
import solagram from "../../assets/projects/solagram.png";
import peerlink from "../../assets/projects/peerlink.png";
import a17 from "../../assets/projects/a17.png";
import codeBuddy from "../../assets/projects/code_buddy.png";

const ProjectData = [
    {
        title: "PeerLink",
        description:
        "A video meeting app for up to 6 people, with screen sharing and in-browser 1080p recording. Calls run peer-to-peer over WebRTC, recordings stay on your device, and you can join with an account or as a guest.",
        tech: ["Next.js", "TypeScript", "WebRTC", "WebSockets", "Node.js", "Clerk"],
        image: peerlink,
        githubLink: "https://github.com/amitsaini144/peer-link",
        liveLink: "https://peerlink.amit144.com/",
        categories: ["Web"],
    },
    {
        title: "A17",
        description:
        "A full-stack online store with cart, checkout and order history. Includes Razorpay payments (test mode), secure login with JWT cookies, and a FastAPI backend with 80+ tests.",
        tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "AWS", "Docker"],
        image: a17,
        githubLink: "https://github.com/amitsaini144/a17",
        liveLink: "https://a17.amit144.com/",
        categories: ["Web"],
    },
    {
        title: "Solagram",
        description:
        "A Solana-based social app with an Anchor/Rust on-chain program managing user profiles, posts, comments, reactions and follows, paired with a Next.js frontend. Users create on-chain profiles, post media and content, react and comment, and follow/unfollow — all stored directly on-chain.",
        tech: ["Solana", "Anchor", "Rust", "Next.js"],
        image: solagram,
        githubLink: "https://github.com/amitsaini144/solagram",
        liveLink: "https://solagram.amit144.com/",
        categories: ["Blockchain", "Web"],
    },
    {
        title: "DePIN x402",
        description:
        "HTTP 402 micropayments on Solana with staked operators that get slashed if idle. Any HTTP API can charge per-call USDC, settled on-chain in one transaction — no accounts, no API keys, no subscriptions. Operators stake USDC to run resources, earn fees on every request they settle, and lose 10% of their vault if they sit idle for a full epoch.",
        tech: ["Solana", "Anchor", "Next.js", "Express", "TypeScript", "x402"],
        image: depinX402,
        githubLink: "https://github.com/amitsaini144/depin-x402",
        liveLink: "https://x402.amit144.com/",
        categories: ["Blockchain", "Web"],
    },
     {
        title: "Code Buddy",
        description:
        "A Supermaven/Copilot-style inline autocomplete extension for VS Code that runs entirely on a model you control — no subscription, no telemetry, no vendor lock-in. Point it at a local Ollama server or any OpenAI-compatible / Mistral FIM endpoint. Watches your cursor, sends fill-in-the-middle context to the model, and renders the suggestion as inline ghost text.",
        tech: ["TypeScript", "VS Code Extension API", "Ollama", "FIM"],
        image: null,
        iconImage: codeBuddy,
        githubLink: "https://github.com/amitsaini144/code-buddy",
        categories: ["AI"],
    },
]

export default ProjectData;
