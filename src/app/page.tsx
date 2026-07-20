import { ArrowDown, ArrowDownToLine, ArrowUpRight, Code2, GitFork, Mail, MapPin, Network } from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { ScrollStory } from "@/components/layout/scroll-story";
import { Contact } from "@/components/sections/contact";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ContributionLab } from "@/components/ui/contribution-lab";
import { aiTools, codingProfiles, person, programmingLanguages, projects, resumePath, tools } from "@/data/portfolio";

function ProjectVisual({ primary = false }: { primary?: boolean }) {
  return (
    <div className={`project-window ${primary ? "project-window-primary" : ""}`} aria-label={primary ? "NoteVault live homepage preview" : "Interactive website contribution preview"}>
      <div className="window-bar"><span/><span/><span/><b>{primary ? "notes-f-five.vercel.app" : "official-site / experience"}</b></div>
      {primary ? (
        <div className="notevault-shot">
          <Image
            src="/images/notevault-home.webp"
            alt="NoteVault homepage showing its college notes library, search, and download features"
            fill
            unoptimized
            sizes="(max-width: 700px) 90vw, (max-width: 980px) 80vw, 52vw"
          />
        </div>
      ) : (
        <ContributionLab />
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollStory />
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-grid-mark" aria-hidden />
          <div className="hero-copy">
            <div className="hero-meta"><span><i /> {person.availability}</span><span>Chennai / India</span></div>
            <p className="hero-code" aria-hidden><span>const</span> developer = &#123;</p>
            <h1 className="hero-wordmark"><span>Mohamed</span><span>Fadhil M</span></h1>
            <p className="hero-role">CSE Student <em>&amp;</em> Developer <b aria-hidden>&#125;</b></p>
            <p className="hero-tagline">{person.tagline}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDown /></a>
              <a className="button button-outline" href={resumePath} download="Mohamed-Fadhil-M-Resume.pdf">Download resume <ArrowDownToLine /></a>
            </div>
          </div>
          <div className="hero-scene"><HeroCanvas /><span className="scene-caption">01 / Interfaces assembling</span></div>
          <a className="scroll-cue" href="#about"><span>Scroll to compile</span><i /></a>
        </section>

        <section className="about section-light" id="about">
          <div className="section-shell">
            <div className="section-rule" data-rule />
            <p className="eyebrow" data-reveal>01 / About</p>
            <div className="about-layout">
              <h2 data-reveal>I turn <span>curiosity</span> into<br/>working software.</h2>
              <div className="about-copy" data-reveal>
                <p>I’m a second-year Computer Science and Engineering student at St. Joseph’s College of Engineering. I’m passionate about coding, problem-solving, and creating meaningful digital experiences.</p>
                <p>I enjoy experimenting with software, modern development tools, and creative interfaces while continuously improving my technical skills.</p>
                <div className="about-meta"><span><MapPin /> Chennai, Tamil Nadu</span><span><i /> Open to internships</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="work section-paper" id="work">
          <div className="section-shell">
            <div className="section-rule" data-rule />
            <div className="section-title-row" data-reveal><div><p className="eyebrow">02 / Featured work</p><h2>Selected builds,<br/><em>carefully made.</em></h2></div><p>Real work. Clear context.<br/>No inflated claims.</p></div>
            <article className="project project-primary">
              <div className="project-info" data-reveal>
                <p className="project-kicker">{projects[0].kicker}</p><h3>{projects[0].title}</h3><p>{projects[0].description}</p>
                <div className="tech-list">{projects[0].technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-bottom"><span className="status"><i /> {projects[0].status}</span><a className="round-link" href={projects[0].href} target="_blank" rel="noreferrer" aria-label="Visit NoteVault live website"><ArrowUpRight /></a></div>
              </div>
              <div className="project-visual-wrap" data-reveal><ProjectVisual primary /></div>
            </article>
            <article className="project project-secondary">
              <div className="project-info" data-reveal>
                <p className="project-kicker">{projects[1].kicker}</p><h3>{projects[1].title}</h3><p>{projects[1].description}</p>
                <div className="tech-list">{projects[1].technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-bottom"><span className="status blue"><i /> {projects[1].status}</span><span className="no-link">Private company work</span></div>
              </div>
              <div className="project-visual-wrap" data-reveal><ProjectVisual /></div>
            </article>
          </div>
        </section>

        <section className="internship section-red" id="experience">
          <div className="section-shell">
            <p className="eyebrow light" data-reveal>03 / Internship experience</p>
            <div className="internship-layout">
              <div data-reveal><p className="intern-index">EIT / 15D</p><h2>Software<br/>Developer Intern</h2><p className="org">Ethical Intelligent Technologies</p></div>
              <div className="experience-details" data-reveal>
                <div className="experience-meta"><span>15-day internship</span><span>On-site</span><span>Chennai</span></div>
                <ul><li>Gained practical experience with software and web development.</li><li>Worked with React-based website components.</li><li>Added interactive 3D transitions to parts of the company’s official website.</li><li>Gained exposure to databases, backend integration, and professional workflows.</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-light" id="skills">
          <div className="section-shell">
            <div className="section-rule" data-rule/><p className="eyebrow" data-reveal>04 / Skills &amp; tools</p>
            <div className="skills-grid">
              <div className="skills-intro" data-reveal><h2>A growing<br/>technical <em>toolkit.</em></h2><p>Focused on strong programming fundamentals, practical building, and learning by doing.</p></div>
              <div className="language-list" data-reveal>
                <p className="list-label">Programming languages</p>
                {programmingLanguages.map((language, index) => <div className={index === 0 ? "primary-language" : ""} key={language}><span>0{index + 1}</span><strong>{language}</strong>{index === 0 && <small>Primary</small>}<Code2 /></div>)}
              </div>
            </div>
            <div className="tool-bands" data-reveal><div><p className="list-label">Tools I work with</p>{tools.map((tool) => <span key={tool}>{tool}</span>)}</div><div className="ai-band"><p className="list-label">AI-assisted development</p>{aiTools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          </div>
        </section>

        <section className="journey section-black" id="journey">
          <div className="journey-grid" aria-hidden />
          <div className="section-shell">
            <p className="eyebrow light" data-reveal>05 / Coding journey</p>
            <div className="journey-heading" data-reveal><h2>Practice.<br/>Think.<br/><em>Solve.</em></h2><div className="code-block"><span><b>while</b> (curious) &#123;</span><span>&nbsp;&nbsp;practice(CPP);</span><span>&nbsp;&nbsp;solve(problem);</span><span>&nbsp;&nbsp;learn();</span><span>&#125;</span></div></div>
            <p className="journey-copy" data-reveal>C++ is my primary language for developing problem-solving instincts. These profiles are where I practice consistently—without turning the work into a scoreboard.</p>
            <div className="profile-list" data-reveal>{codingProfiles.map((profile, index) => <a key={profile.label} href={profile.href} target="_blank" rel="noreferrer"><span>0{index + 1}</span><strong>{profile.label}</strong><small>{profile.short}</small><ArrowUpRight /></a>)}</div>
          </div>
        </section>

        <section className="education section-blue" id="education">
          <div className="section-shell">
            <p className="eyebrow" data-reveal>06 / Education</p>
            <div className="education-layout">
              <div data-reveal><p className="degree-mark">B.E.</p><h2>Computer Science<br/>&amp; Engineering</h2><p className="college">St. Joseph’s College of Engineering</p></div>
              <div className="education-score" data-reveal><p>Current CGPA</p><strong>9.64</strong><span>Second year</span></div>
            </div>
            <div className="school-notes" data-reveal><span>Class XII <b>90.16%</b></span><span>Class X <b>96%</b></span><small>Academic background</small></div>
          </div>
        </section>

        <section className="resume-section section-paper" id="resume">
          <div className="section-shell">
            <div className="resume-card" data-reveal>
              <div><p className="eyebrow">07 / Resume</p><h2>The concise version,<br/>ready to download.</h2><p>Education, projects, technical work, and contact details in one document.</p></div>
              <a className="resume-download" href={resumePath} download="Mohamed-Fadhil-M-Resume.pdf"><span>PDF</span><strong>Download resume</strong><ArrowDownToLine /></a>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="footer section-dark">
        <div className="footer-top"><a href="#top" className="footer-brand">MF<span>.</span></a><p>Designed &amp; developed with intention<br/>in Chennai, India.</p><div><a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Network /></a><a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitFork /></a><a href={`mailto:${person.email}`} aria-label="Email"><Mail /></a></div></div>
        <div className="footer-bottom"><span>© 2026 Mohamed Fadhil M</span><span>Built with Next.js / Three.js</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </>
  );
}
