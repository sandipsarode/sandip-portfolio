import { site } from "@/content/site";

// Privacy policy (/privacy) and terms of use (/terms), rendered by
// components/legal/LegalPage.tsx. Keep them true to what the site does: if you
// add analytics, ads or a new service that handles visitors' data, update the
// privacy policy (and the date) first.

export type LegalDoc = {
  title: string;
  description: string; // meta description
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const privacy: LegalDoc = {
  title: "Privacy policy",
  description: `What ${site.name}'s portfolio collects when you visit or write, who handles it, and how to have it deleted.`,
  updated: "14 December 2026",
  intro: `This is my personal portfolio. I collect as little as possible: only what you choose to send me, the basic logs every website keeps, and anonymous visit and page-speed statistics. No ads, no tracking cookies.`,
  sections: [
    {
      heading: "Who I am",
      paragraphs: [
        `This site is run by ${site.name}, ${site.location}. For anything about your data, email ${site.email}.`,
      ],
    },
    {
      heading: "What I collect",
      paragraphs: [
        "When you use the contact form: your name, your email address, the topic you pick and your message.",
        `When you email ${site.email} directly: your email address and whatever you write.`,
        "When you visit any page: the hosting provider records standard technical logs, such as your IP address, browser type and the pages requested. These are used to run and protect the site.",
        "Anonymous visit statistics: which pages are viewed, the referring site, and the rough country, browser and device type. They use no cookies and can't identify you, and they only tell me how the site is used overall.",
        "Anonymous page-speed measurements: how quickly each page loads and responds in your browser, with the device type. They use no cookies either.",
      ],
    },
    {
      heading: "Why I use it",
      paragraphs: [
        "Only to read your message, reply to you and follow up on what we discuss. I don't add you to a mailing list, and I never sell or share your details for marketing.",
      ],
    },
    {
      heading: "Who handles it for me",
      paragraphs: [
        "Vercel hosts the site, keeps its request logs, counts visits (Vercel Web Analytics) and measures page speed (Vercel Speed Insights).",
        "Resend delivers contact-form messages to my inbox.",
        `ImprovMX forwards email sent to ${site.email} to my inbox.`,
        "Google (Gmail) is where those messages are stored.",
        "Figma shows the design files embedded in some case studies. It loads only when you scroll to one, and it may set its own cookies under Figma's privacy policy.",
        "Each of these services handles data under its own privacy policy, and some of them may process it outside India.",
      ],
    },
    {
      heading: "How long I keep it",
      paragraphs: [
        "Messages stay in my inbox only as long as I need them to reply and follow up. Ask me and I'll delete yours. Hosting logs are kept by Vercel for a short period and then removed automatically.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "This site doesn't set any cookies of its own. Its visit and page-speed statistics (Vercel Web Analytics and Speed Insights) work without cookies, and there are no advertising trackers. The only exception is the embedded Figma files described above.",
      ],
    },
    {
      heading: "Your choices and rights",
      paragraphs: [
        `You can ask me what I hold about you, ask me to correct it, or ask me to delete it. Email ${site.email} and I'll reply within one working day. If you're unhappy with my answer, you can complain to the data protection authority where you live.`,
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "The whole site runs over HTTPS. To stop spam, the contact form briefly remembers the sender's IP address (for at most 24 hours) to limit how many messages can be sent. No method of sending data over the internet is perfectly secure, but I keep what you send to the services listed above.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "This site isn't meant for children under 18, and I don't knowingly collect their details. If you think a child has written to me, let me know and I'll delete the message.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "If what the site collects changes, I'll update this page and the date at the top.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms of use",
  description: `The terms for using ${site.name}'s portfolio site and its content.`,
  updated: "14 December 2026",
  intro:
    "By using this site you agree to these terms. They're short, and written in plain English.",
  sections: [
    {
      heading: "Using this site",
      paragraphs: [
        "This is a personal portfolio showing my work and how to get in touch. Please don't misuse it: no attempts to break or overload it, and no spam through the contact form.",
      ],
    },
    {
      heading: "Content and copyright",
      paragraphs: [
        `The text, design and code of this site are © 2026 ${site.name}, unless noted otherwise.`,
        "The client projects in the case studies are shown with permission to illustrate my work. Their screens, names and logos belong to their owners. Please don't copy, reuse or republish them.",
        "You're welcome to link to any page or to share a case study with credit.",
      ],
    },
    {
      heading: "Links to other sites",
      paragraphs: [
        "Some pages link to or embed other sites, such as live projects, Figma, LinkedIn and GitHub. I'm not responsible for their content or how they handle your data.",
      ],
    },
    {
      heading: "No warranty",
      paragraphs: [
        "I keep the information here accurate, but it's provided as-is, without guarantees. Nothing on this site is a binding offer: any work we do together is agreed separately, in writing.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of India, and the courts of Pune have jurisdiction.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions about these terms? Email ${site.email}.`],
    },
  ],
};
