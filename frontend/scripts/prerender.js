/**
 * scripts/prerender.js
 * Native Node.js postbuild script for Dual-HTML architecture.
 * 1. Copies original build/index.html to build/app.html (clean SPA shell).
 * 2. Injects semantic homepage fallback into build/index.html inside #root.
 * Uses only node:fs and node:path. Fails build if copying or injection fails.
 */

const fs = require('node:fs');
const path = require('node:path');

const buildDir = path.resolve(__dirname, '..', 'build');
const indexHtmlPath = path.join(buildDir, 'index.html');
const appHtmlPath = path.join(buildDir, 'app.html');

console.log('[prerender] Starting Dual-HTML postbuild prerender...');

if (!fs.existsSync(indexHtmlPath)) {
  console.error(`[prerender] Error: ${indexHtmlPath} does not exist. Ensure react-scripts build ran first.`);
  process.exit(1);
}

try {
  const originalHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  // Verify target root div exists in CRA output
  const rootTarget = '<div id="root"></div>';
  if (!originalHtml.includes(rootTarget)) {
    console.error('[prerender] Error: Target <div id="root"></div> not found in build/index.html.');
    process.exit(1);
  }

  // 1. Copy clean SPA shell to app.html for client routes (/login, /register, etc.)
  fs.writeFileSync(appHtmlPath, originalHtml, 'utf8');
  console.log('[prerender] Created build/app.html (clean SPA shell).');

  // 2. Semantic HTML fallback matching HomeContent.jsx, Navbar.jsx, and Footer.jsx
  const semanticHomepage = [
    '<div id="top-anchor">',
    '  <header>',
    '    <nav aria-label="Main Navigation">',
    '      <a href="#top-anchor" aria-label="Interview AI Home">Interview AI</a>',
    '      <ul>',
    '        <li><a href="#top-anchor">Home</a></li>',
    '        <li><a href="#platform">Features</a></li>',
    '        <li><a href="#how-it-works">How It Works</a></li>',
    '        <li><a href="#faq">FAQ</a></li>',
    '      </ul>',
    '      <div>',
    '        <a href="/login">Sign in</a>',
    '        <a href="/login">Get started</a>',
    '      </div>',
    '    </nav>',
    '  </header>',
    '  <main>',
    '    <section aria-label="Hero">',
    '      <div>Introducing Interview AI &middot; Intelligent Automated Hiring</div>',
    '      <h1>The AI hiring platform that thinks before you do.</h1>',
    '      <p>Automate candidate screening, conduct dynamic role-specific interviews, and make confident hiring decisions backed by objective AI evaluation.</p>',
    '      <div>',
    '        <a href="/login">Start for free</a>',
    '        <a href="#platform">See live demo</a>',
    '      </div>',
    '      <div>',
    '        <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&amp;q=80&amp;fit=crop" alt="Professional interview session" />',
    '      </div>',
    '    </section>',
    '    <section id="platform" aria-label="Features">',
    '      <div>Recruitment Automation</div>',
    '      <h2>Built for the whole hiring loop.</h2>',
    '      <p>From candidate screening to final decision &mdash; our AI recruitment software automates the repetitive hiring workflow while keeping evaluations objective, consistent, and explainable.</p>',
    '      <div>',
    '        <article>',
    '          <h3>AI Video &amp; Audio Interview Transcripts</h3>',
    '          <p>AI-generated transcripts with timestamped summaries for video and voice interviews. Every response captured, verified, and surfaced.</p>',
    '        </article>',
    '        <article>',
    '          <h3>Real-Time Processing</h3>',
    '          <p>Scores, flags, and insights delivered the moment an interview ends. No waiting, no manual review.</p>',
    '        </article>',
    '        <article>',
    '          <h3>Smart Interview Links</h3>',
    '          <p>Role-specific question banks, custom branding, and candidate links — all in one streamlined hiring workflow.</p>',
    '        </article>',
    '        <article>',
    '          <h3>Candidate Pipeline</h3>',
    '          <p>Track every applicant from invite to offer. One view. Zero spreadsheets.</p>',
    '        </article>',
    '        <article>',
    '          <h3>AI Candidate Assessment &amp; Analytics</h3>',
    '          <p>Technical depth, coherence, and relevance evaluated by AI models designed for structured candidate assessment.</p>',
    '        </article>',
    '        <article>',
    '          <h3>Enterprise Security</h3>',
    '          <p>Secure, browser-based interview sessions with server-side processing. Candidate data is handled with care and used exclusively for evaluation.</p>',
    '        </article>',
    '      </div>',
    '    </section>',
    '    <section id="how-it-works" aria-label="How It Works">',
    '      <div>Workflow</div>',
    '      <h2>From posting to hire &mdash; four steps, zero friction.</h2>',
    '      <div>',
    '        <article>',
    '          <h3>Create a campaign</h3>',
    '          <p>Define the role, upload a JD, and let AI generate role-specific interview questions automatically.</p>',
    '        </article>',
    '        <article>',
    '          <h3>Share interview link</h3>',
    '          <p>Candidates receive a unique link and complete automated video and voice interview sessions with camera and audio verification.</p>',
    '        </article>',
    '        <article>',
    '          <h3>AI scores &amp; ranks</h3>',
    '          <p>Every response is evaluated on relevance, technical depth, and communication clarity with structured AI scoring.</p>',
    '        </article>',
    '        <article>',
    '          <h3>Make your hire</h3>',
    '          <p>Review ranked candidates, read AI summaries, and extend offers with full confidence.</p>',
    '        </article>',
    '      </div>',
    '    </section>',
    '    <section id="faq" aria-label="Frequently Asked Questions">',
    '      <div>Frequently Asked Questions</div>',
    '      <h2>Everything you need to know about Interview AI</h2>',
    '      <p>Got questions? Here are clear, factual answers about our automated hiring platform.</p>',
    '      <div>',
    '        <article>',
    '          <h3>What is Interview AI?</h3>',
    '          <p>Interview AI is an AI hiring platform that streamlines candidate screening, role-specific video and voice interviews, and automated evaluation reports for hiring teams.</p>',
    '        </article>',
    '        <article>',
    '          <h3>How does Interview AI evaluate candidate responses?</h3>',
    '          <p>Interview AI generates dynamic, role-specific interview questions based on job requirements and resume details. It transcribes spoken candidate answers and evaluates them against structured scoring criteria for technical depth, relevance, and clarity.</p>',
    '        </article>',
    '        <article>',
    '          <h3>How do candidates complete an interview?</h3>',
    '          <p>Recruiters create a campaign and share a unique link with applicants. Candidates open the interview session in their web browser, complete an initial camera and microphone check, and answer AI-guided questions at their own pace.</p>',
    '        </article>',
    '        <article>',
    '          <h3>How does Interview AI streamline high-volume screening?</h3>',
    '          <p>By providing automated, self-administered interview sessions, Interview AI allows talent teams to screen entire candidate pools asynchronously without manual scheduling bottlenecks, delivering consistent scorecard summaries for every applicant.</p>',
    '        </article>',
    '      </div>',
    '    </section>',
    '    <section id="pricing" aria-label="Get Started">',
    '      <div>Get started</div>',
    '      <h2>Ready to hire with actual intelligence?</h2>',
    '      <p>Join hiring teams using Interview AI. Setup takes minutes. Results are immediate.</p>',
    '      <div>',
    '        <a href="/login">Start for free</a>',
    '      </div>',
    '    </section>',
    '  </main>',
    '  <footer>',
    '    <div>',
    '      <a href="/">Interview AI</a>',
    '      <p>Interview AI. AI-powered platform automating HR workflows, candidate screening, and structured interview evaluations at scale.</p>',
    '    </div>',
    '    <div>',
    '      <div>',
    '        <h4>Product</h4>',
    '        <ul>',
    '          <li><a href="#platform">Features</a></li>',
    '          <li><a href="#pricing">Pricing</a></li>',
    '          <li><a href="#how-it-works">How It Works</a></li>',
    '          <li><a href="#faq">FAQ</a></li>',
    '        </ul>',
    '      </div>',
    '      <div>',
    '        <h4>Company</h4>',
    '        <ul>',
    '          <li><a href="#top-anchor">About</a></li>',
    '          <li><a href="/login">Get Started</a></li>',
    '        </ul>',
    '      </div>',
    '    </div>',
    '    <div>',
    '      <p>&copy; 2026 Interview AI. All rights reserved.</p>',
    '    </div>',
    '  </footer>',
    '</div>'
  ].join('');

  // 3. Inject semantic fallback into build/index.html
  const prerenderedHtml = originalHtml.replace(rootTarget, `<div id="root">${semanticHomepage}</div>`);
  fs.writeFileSync(indexHtmlPath, prerenderedHtml, 'utf8');
  console.log('[prerender] Injected semantic fallback into build/index.html.');

  // 4. Strict Verifications
  const appVerify = fs.readFileSync(appHtmlPath, 'utf8');
  const indexVerify = fs.readFileSync(indexHtmlPath, 'utf8');

  if (!appVerify.includes('<div id="root"></div>')) {
    throw new Error('Verification failed: build/app.html does not contain empty root div.');
  }
  if (!indexVerify.includes('<h1') || !indexVerify.includes('<h2') || !indexVerify.includes('alt="Professional interview session"')) {
    throw new Error('Verification failed: build/index.html does not contain expected semantic tags.');
  }

  console.log('[prerender] Dual-HTML prerender complete and verified.');
} catch (err) {
  console.error('[prerender] Fatal error during prerender:', err.message);
  process.exit(1);
}
