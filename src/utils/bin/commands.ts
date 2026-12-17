// List of commands that do not require API calls

import * as bin from './index';
import config from '../../../config.json';
import { getProjects, getWeather, getQuote, getQuoteByAuthor } from '../api';
import { getStoredTheme, getStoredMode, getThemeNames, setTheme, setMode } from '../theme';

// Help
export const help = async (args: string[]): Promise<string> => {
  const sortedCommands = Object.keys(bin).sort();
  const columns = 7;
  const colWidth = 16; // adjust width to fit your longest command comfortably
  let output = '';

  for (let i = 0; i < sortedCommands.length; i++) {
    // pad command to fixed width
    output += sortedCommands[i].padEnd(colWidth, ' ');

    // newline after every 'columns' commands
    if ((i + 1) % columns === 0) {
      output += '\n';
    }
  }

  // add newline if last line incomplete
  if (sortedCommands.length % columns !== 0) {
    output += '\n';
  }

  return `Welcome! Here are all the available commands:

${output}

[tab]: trigger completion.
[ctrl+l]/clear: clear terminal.

Type 'sumfetch' to display summary.
Type 'game' to explore the 3D career journey.
`;
};

export const game = async (args: string[]): Promise<string> => {
  return '<span data-launch-game="true">Opening the 3D career journey... Click milestones to explore roles and projects. Drag to orbit, scroll to zoom, or use ← → to browse. Press Escape to return.</span>';
};

// Redirection
export const repo = async (args: string[]): Promise<string> => {
  window.open(`${config.repo}`);
  return 'Opening Github repository...';
};

// About
export const about = async (args: string[]): Promise<string> => {
  return `Hi, I'm ${config.name}, a Java Backend Engineer with 4+ years of experience building backend applications and APIs for banking, enterprise, and business platforms.

I work with Java, Spring Boot, REST APIs, Redis, and SQL/NoSQL databases. My focus is reliable integrations, transaction integrity, performance, and maintainable systems.

📋 Selected work:
- Agency Banking: core banking integration, transaction integrity, and concurrency in high-traffic services.
- Dispute & Chargeback: centralized case management with document workflows, escalations, notifications, and reporting.
- Loyalty & Rewards: integrated APIs across G&G, Capital, and Panamax, partnering with QA, product, and finance on data accuracy.
- Edible Oil E-Governance: quota tracking and integrations with Taw Win Akariz, CTZ Pay, and Panamax.
- Merchant Portal: backend development with Java, Spring Boot, and Redis.

💼 Experience:
- Sep 2025–Present | Java Backend Engineer, KBZ Bank
- Dec 2023–Sep 2025 | Junior Java Engineer, Capital Diamond Star Group
- Jul 2022–Dec 2023 | Java Developer Intern & OJT, Startin Point / Global Wave

I also mentor interns and trainees and work closely with cross-functional teams.

More about me:
  'sumfetch' - short summary.
  'cv' - my latest CV.
  'resume' - my latest resume.
  'readme' - my GitHub readme.
`;
};

export const readme = async (args: string[]): Promise<string> => {
  window.open(`https://github.com/${config.social.github}`);
  return `Opening GitHub README...`;
};


export const cv = async (args: string[]): Promise<string> => {
  window.open(`${config.cv_url}`);
  return 'Opening cv...';
};

export const resume = async (args: string[]): Promise<string> => {
  window.open(`${config.resume_url}`);
  return 'Opening resume...';
};

// Donate
// export const donate = async (args: string[]): Promise<string> => {
//   return `thank you for your interest.
// here are the ways you can support my work:
// - <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.donate_urls.paypal}" target="_blank">paypal</a></u>
// - <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.donate_urls.patreon}" target="_blank">patreon</a></u>
// `;
// };

// Contact
export const email = async (args: string[]): Promise<string> => {
  return `Contact ${config.name}

Email: <a class="text-themed-blue underline" href="mailto:${config.email}">${config.email}</a>
GitHub: <a class="text-themed-blue underline" href="https://github.com/${config.social.github}" target="_blank" rel="noopener noreferrer">github.com/${config.social.github}</a>
LinkedIn: <a class="text-themed-blue underline" href="https://www.linkedin.com/in/${config.social.linkedin}/" target="_blank" rel="noopener noreferrer">linkedin.com/in/${config.social.linkedin}</a>
CV: <a class="text-themed-blue underline" href="${config.cv_url}" target="_blank" rel="noopener noreferrer">View CV</a>

Use 'email' to start an email, or 'cv' to open the full CV.`;
};

export const contact = email;

export const impact = async (args: string[]): Promise<string> => {
  return `Selected impact

🏦 Banking reliability
Integrated core banking services with a focus on transaction integrity during failures; resolved concurrency issues in high-traffic services to improve throughput.

⚖️ Workflow automation
Delivered a centralized Dispute & Chargeback platform covering document workflows, case escalation, notifications, and reporting.

🔗 Cross-platform delivery
Integrated Loyalty & Rewards APIs across G&G, Capital, and Panamax; connected Edible Oil E-Governance with Taw Win Akariz, CTZ Pay, and Panamax.

🧑‍🏫 Team contribution
Mentored interns and trainees and worked with QA, product, and finance teams to improve data accuracy.

Impact is described qualitatively because no verified numeric metrics were provided.`;
};

export const github = async (args: string[]): Promise<string> => {
  window.open(`https://github.com/${config.social.github}/`);

  return 'Opening github...';
};

export const linkedin = async (args: string[]): Promise<string> => {
  window.open(`https://www.linkedin.com/in/${config.social.linkedin}/`);

  return 'Opening linkedin...';
};

// Search
export const google = async (args: string[]): Promise<string> => {
  window.open(`https://google.com/search?q=${args.join(' ')}`);
  return `Searching google for ${args.join(' ')}...`;
};

export const duckduckgo = async (args: string[]): Promise<string> => {
  window.open(`https://duckduckgo.com/?q=${args.join(' ')}`);
  return `Searching duckduckgo for ${args.join(' ')}...`;
};

export const bing = async (args: string[]): Promise<string> => {
  window.open(`https://bing.com/search?q=${args.join(' ')}`);
  return `Wow, really? You are using bing for ${args.join(' ')}?`;
};

export const reddit = async (args: string[]): Promise<string> => {
  window.open(`https://www.reddit.com/search/?q=${args.join(' ')}`);
  return `Searching reddit for ${args.join(' ')}...`;
};

// Typical linux commands
export const echo = async (args: string[]): Promise<string> => {
  return args.join(' ');
};

export const whoami = async (args: string[]): Promise<string> => {
  return `${config.ps1_username}`;
};

export const ls = async (args: string[]): Promise<string> => {
  return `about      experience   jobprojects   impact       skills       cv
contact    github       linkedin      sumfetch      email        resume
theme      quote        weather       readme        repo         help`;
};

// export const cd = async (args: string[]): Promise<string> => {
//   return `unfortunately, I cannot afford more directories.
// if you want to help, you can type 'donate'.`;
// };

export const date = async (args: string[]): Promise<string> => {
  return new Date().toString();
};

export const vi = async (args: string[]): Promise<string> => {
  return `woah, you still use 'vi'? just try 'vim'.`;
};

export const vim = async (args: string[]): Promise<string> => {
  return `'vim' is so outdated. how about 'nvim'?`;
};

export const nvim = async (args: string[]): Promise<string> => {
  return `'nvim'? too fancy. why not 'emacs'?`;
};

export const emacs = async (args?: string[]): Promise<string> => {
  return `you know what? just use vscode.`;
};

export const sudo = async (args?: string[]): Promise<string> => {
  window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank'); // ...I'm sorry
  return `Permission denied: with little power comes... no responsibility? `;
};

export const jobprojects = async (args: string[]): Promise<string> => {
  if (args.length > 0) {
    const query = args.join(' ').toLowerCase();
    const projects = {
      'agency-banking': `🏦 Agency Banking | KBZ Bank

Focus: reliable core banking integration and transaction integrity.
My contribution: addressed concurrency issues in simultaneous transactions, resolved structural bottlenecks, designed database architecture for transaction tracking, and implemented secure authentication and external notifications.
Engineering themes: failure handling, consistency, concurrency, throughput, and large-scale operations.

Sensitive implementation details are intentionally kept private.`,
      'dispute-chargeback': `⚖️ Dispute & Chargeback | KBZ Bank

Focus: centralize dispute case management for banking support and compliance workflows.
My contribution: delivered document processing, case escalation, status notifications, reporting, and integrations with enterprise systems.
Engineering themes: workflow automation, integration, traceability, and data integrity.

Sensitive implementation details are intentionally kept private.`,
      'loyalty-rewards': `🏆 Loyalty & Rewards | Capital Diamond Star Group

Focus: connect rewards APIs across G&G, Capital, and Panamax.
My contribution: built and integrated APIs, partnered with QA, product, and finance to resolve data discrepancies, delivered on schedule, and mentored interns and trainees.
Engineering themes: API integration, cross-team delivery, and reporting accuracy.`,
      'edible-oil': `🛢️ Edible Oil E-Governance | Capital Diamond Star Group

Focus: accurate quota tracking and timely merchant data.
My contribution: designed the quota-tracking system, standardized data across platforms, and integrated Taw Win Akariz, CTZ Pay, and Panamax.
Engineering themes: data consistency, system integration, and reporting.`,
      'merchant-portal': `🛒 Merchant Portal | Capital Diamond Star Group

Focus: backend services for a merchant-facing portal.
My contribution: developed the backend using Java, Spring Boot, and Redis and mentored interns and trainees.
Engineering themes: backend APIs, caching, and maintainable services.`,
    };
    const project = projects[query as keyof typeof projects];
    if (project) return `${project}\n\nTry: jobprojects, impact, or experience.`;
    return `Project not found: ${query}

Available projects: agency-banking, dispute-chargeback, loyalty-rewards, edible-oil, merchant-portal
Example: jobprojects agency-banking`;
  }

  return `Here are the projects I've worked on:

For a detailed case study, run 'jobprojects <name>'. For example: jobprojects agency-banking


1. 🏦 Agency Banking Project
   Detail: 'jobprojects agency-banking'
   - Integrated core banking services with an emphasis on reliability and protecting transaction integrity during failures.
   - Resolved structural bottlenecks and concurrency issues in high-traffic services to improve throughput.
   - Designed database structures for transaction tracking and large-scale operations.
   - Implemented secure authentication and external notifications.

2. ⚖️ Dispute & Chargeback Project
   Detail: 'jobprojects dispute-chargeback'
   - Delivered centralized case management for banking support and compliance workflows.
   - Automated document workflows, case escalations, status notifications, and reporting.
   - Integrated enterprise systems to provide a consolidated source of truth for disputes.

3. 🏆 Loyalty & Rewards Point Project
   Detail: 'jobprojects loyalty-rewards'
   - Developed and integrated APIs for the Loyalty and Rewards Point system across G&G, Capital, and Panamax.
   - Ensured data accuracy and resolved discrepancies with QA, product, data, and finance teams.
   - Mentored interns and trainees, sharing technical knowledge and project insights.
   - Delivered a fully functional, integrated system on schedule.
   - Worked with QA, product, and finance teams to resolve data discrepancies and improve reporting accuracy.

4. 🛢️ Edible Oil E-Governance Platform
   Detail: 'jobprojects edible-oil'
   - Developed and integrated APIs to support core system functionality and ensure smooth operations.
   - Designed and managed a robust quota tracking system, improving accuracy and timeliness for merchants.
   - Standardized data across platforms and integrated with Taw Win Akariz, CTZ Pay, and Panamax.
   - Ensured accurate reporting and data analysis for merchants, retailers, and households to support decision-making.
   - Mentored management trainees and interns, sharing technical knowledge and delivering the project on schedule.

5. 🛒 Merchant Portal Project
   Detail: 'jobprojects merchant-portal'
   - Developed Merchant Portal backend services using Java, Spring Boot, and Redis.

Type 'about' to learn more about my experience.
`;
};

export const experience = async (args: string[]): Promise<string> => {
  return `Professional experience:

KBZ Bank | Java Backend Engineer | Sep 2025–Present
- Core banking integration for Agency Banking, focused on service reliability and transaction integrity.
- Centralized Dispute & Chargeback platform with automated documents, escalations, and notifications.
- Resolved bottlenecks and concurrency issues in high-traffic services.

Capital Diamond Star Group | Junior Java Engineer | Dec 2023–Sep 2025
- Loyalty & Rewards APIs integrated across G&G, Capital, and Panamax.
- Quota tracking for Edible Oil E-Governance with Taw Win Akariz, CTZ Pay, and Panamax integrations.
- Merchant Portal backend using Java, Spring Boot, and Redis; mentored interns and trainees.

Startin Point / Global Wave | Java Developer Intern & OJT | Jul 2022–Dec 2023
- Built web applications with Spring Framework and Thymeleaf; completed Spring Boot training.
`;
};

export const skills = async (args: string[]): Promise<string> => {
  return `Here are some of my key technical skills:

💻 Languages:
- Java, JavaScript, SQL

🚀 Frameworks & Libraries:
- Spring Boot, React, Thymeleaf

🗄️ Data:
- SQL, NoSQL, Redis

⚡ Cache & Data:
- Redis

🛠️ Tools:
- Docker, Git

☁️ Cloud:
- AWS

Type 'cv' to open my resume or 'sumfetch' for a quick summary.
`;
};

// Theme
export const theme = async (args: string[]): Promise<string> => {
  if (args.length === 0) {
    const currentTheme = getStoredTheme();
    const currentMode = getStoredMode();
    const names = getThemeNames();
    return `Current theme: ${currentTheme} (${currentMode})

Usage:
  theme <name>    Switch to a named color scheme
  theme light     Switch to light mode
  theme dark      Switch to dark mode

Available themes:
  ${names.join(', ')}

Type 'theme <name>' to preview a theme.`;
  }

  const arg = args[0].toLowerCase();

  // Toggle light/dark mode
  if (arg === 'light' || arg === 'dark') {
    setMode(arg);
    return `🌗 Switched to ${arg} mode`;
  }

  // Switch named theme
  const names = getThemeNames();
  const match = names.find((n) => n.toLowerCase() === arg);
  if (match) {
    setTheme(match);
    return `🎨 Theme switched to ${match}`;
  }

  return `Unknown theme: "${arg}".
Available themes: ${names.join(', ')}`;
};

//weather
export const weather = async (args: string[]): Promise<string> => {
  const city = args.join('+');
  if (!city) {
    return 'Usage: weather [city]. Example: weather casablanca';
  }
  const weather = await getWeather(city);
  return weather;
};

interface GitHubRepo {
  name: string;
  html_url: string;
  [key: string]: unknown;
}

export const myprojects = async (args: string[]): Promise<string> => {
  const projects: GitHubRepo[] = await getProjects();
  return projects
    .map(
      (repo: GitHubRepo) =>
        `${repo.name} - <a class="text-themed-blue underline" href="${repo.html_url}" target="_blank">${repo.html_url}</a>`,
    )
    .join('\n');
};

export const quote = async (args: string[]): Promise<string> => {
  // Check for --author or -a flag
  const authorIdx = args.indexOf('--author');
  const shortAuthorIdx = args.indexOf('-a');
  const flagIdx = authorIdx !== -1 ? authorIdx : shortAuthorIdx;

  if (flagIdx !== -1) {
    const authorName = args.slice(flagIdx + 1).join(' ').trim();
    if (!authorName) {
      return 'Usage: quote --author <name> or quote -a <name>\nExample: quote --author Einstein';
    }
    try {
      const data = await getQuoteByAuthor(authorName);
      if (data) {
        return data.quote;
      }
      return `No quotes found for author "${authorName}". Try a different name or just type 'quote' for a random quote.`;
    } catch {
      return 'Failed to fetch quotes. Try again later.';
    }
  }

  try {
    const data = await getQuote();
    return data.quote;
  } catch {
    return 'Failed to fetch a quote. Try again later.';
  }
};

// Banner
export const banner = (args?: string[]): string => {
  const headshotUrl = '/han-lynn-aung.jpg';

  return `
<div class="banner-container">
  <img 
    src="${headshotUrl}" 
    alt="Headshot" 
    class="banner-image"
  />
  <pre class="banner-text">
██╗░░██╗░█████╗░███╗░░██╗  ██╗░░░░░██╗░░░██╗███╗░░██╗███╗░░██╗  ░█████╗░██╗░░░██╗███╗░░██╗░██████╗░
██║░░██║██╔══██╗████╗░██║  ██║░░░░░╚██╗░██╔╝████╗░██║████╗░██║  ██╔══██╗██║░░░██║████╗░██║██╔════╝░
███████║███████║██╔██╗██║  ██║░░░░░░╚████╔╝░██╔██╗██║██╔██╗██║  ███████║██║░░░██║██╔██╗██║██║░░██╗░
██╔══██║██╔══██║██║╚████║  ██║░░░░░░░╚██╔╝░░██║╚████║██║╚████║  ██╔══██║██║░░░██║██║╚████║██║░░╚██╗
██║░░██║██║░░██║██║░╚███║  ███████╗░░░██║░░░██║░╚███║██║░╚███║  ██║░░██║╚██████╔╝██║░╚███║╚██████╔╝
╚═╝░░╚═╝╚═╝░░╚═╝╚═╝░░╚══╝  ╚══════╝░░░╚═╝░░░╚═╝░░╚══╝╚═╝░░╚══╝  ╚═╝░░╚═╝░╚═════╝░╚═╝░░╚══╝░╚═════╝░
  </pre>
</div>

Type 'help' to see the list of available commands.
Type 'sumfetch' to display summary.
Type 'repo' or click <u><a href="${config.repo}" target="_blank">here</a></u> for the Terminal Portfolio Github repository.
`;
};
