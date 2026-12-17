import config from '../../../config.json';

const sumfetch = async (args: string[]): Promise<string> => {
  const catImage = `
    <div class="cat-banner-container" role="img" aria-label="Cat Developer">
      <img
        src="/cat_dev.jpg"
        alt="Cat Developer"
        class="cat-banner-img"
        loading="lazy"
        decoding="async"
      />
    </div>
  `;

  const aboutText = `
    <div class="sumfetch-container" role="region" aria-labelledby="about-title">
      <p id="about-title"><strong>Java Backend Engineer</strong> at KBZ Bank</p>
      <p>4+ years building backend applications and APIs for banking and business platforms</p>
      <p>Focused on reliable integrations, transaction integrity, concurrency, and maintainable services</p>

      <p><strong>📋 Key Projects:</strong></p>
      <p>🏦 Agency Banking · ⚖️ Dispute & Chargeback · 🏆 Loyalty & Rewards</p>
      <p>🛢️ E-Governance · 🛒 Merchant Portal</p>

      <p><strong>🛠️ Tech Stack:</strong></p>
      <p>Java, Spring, Spring Boot, REST APIs, MVC</p>
      <p>SQL, NoSQL, Redis · JavaScript, React</p>
      <p>Docker, AWS, Git, Jasper</p>

      <p>📄 <u><a href="${config.cv_url}" target="_blank" rel="noopener noreferrer">Download CV</a></u></p>
      <p>📁 <u><a href="${config.repo}" target="_blank" rel="noopener noreferrer">Terminal Portfolio Repo</a></u></p>

      <br />
      <p>📞 <strong>CONTACT</strong></p>
      <p>✉️ <u><a href="mailto:${config.email}" target="_blank" rel="noopener noreferrer">${config.email}</a></u></p>
      <p>🐱 <u><a href="https://github.com/${config.social.github}" target="_blank" rel="noopener noreferrer">github.com/${config.social.github}</a></u></p>
      <p>💼 <u><a href="https://linkedin.com/in/${config.social.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/${config.social.linkedin}</a></u></p>
    </div>
  `;

  return `
    <div class="sumfetch-wrapper banner-container">
      ${catImage}
      ${aboutText}
    </div>
  `;
};

export default sumfetch;
