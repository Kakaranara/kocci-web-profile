import Script from "next/script"
import portrait from "../assets/images/fijazah.png"

export default function Home() {
return <>
<a className="skip" href="#work">Skip to work</a>
<div id="progress">
</div>
<canvas id="ambient" aria-hidden="true" >
</canvas>
<header>
<a className="brand" href="#home">wk<span>
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
<path d="M50 10V90" transform="rotate(0 50 50)">
</path>
<path d="M50 10V90" transform="rotate(45 50 50)">
</path>
<path d="M50 10V90" transform="rotate(90 50 50)">
</path>
<path d="M50 10V90" transform="rotate(135 50 50)">
</path>
</svg>
</span>
<small>WAHYU<br/>KOCO</small>
</a>
<nav aria-label="Main navigation">
<a href="#work">Selected work</a>
<a href="#about">About</a>
<a href="#experience">Experience</a>
</nav>
<a className="contact-link" href="#contact">Let's talk <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</a>
<button id="menu" aria-expanded="false" aria-label="Toggle menu">☰</button>
</header>
<main>
<div id="home" className="motion-scene" data-scene="home">
<section className="hero wrap scene-stage">
<div className="hero-copy">
<p className="eyebrow motion-layer">
<i>
</i> ANDROID &amp; CROSS-PLATFORM DEVELOPER</p>
<h1 className="motion-layer">Mobile apps.<br/>Everyday <em>impact.</em>
</h1>
<p className="intro motion-layer">I’m Wahyu Koco. I build mobile apps for learning, healthy habits, and everyday life.</p>
<div className="actions motion-layer">
<a className="button primary" href="#work">Explore my work <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</a>
<a className="textlink" href="/Resume_WahyuKoco.pdf" download="Resume_WahyuKoco.pdf">Download CV <span>↓</span>
</a>
</div>
<div className="location motion-layer">
<span className="pulse">
</span> Mobile development <span>Android</span>
</div>
</div>
<div className="hero-art motion-layer" aria-hidden="true">
<div className="orbital orbital-one">
</div>
<div className="orbital orbital-two">
</div>
<div className="orbital orbital-three">
</div>
<div className="orbital-core">
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
<path d="M50 10V90" transform="rotate(0 50 50)">
</path>
<path d="M50 10V90" transform="rotate(45 50 50)">
</path>
<path d="M50 10V90" transform="rotate(90 50 50)">
</path>
<path d="M50 10V90" transform="rotate(135 50 50)">
</path>
</svg>
</div>
<div className="orbit-label label-one">IDEAS</div>
<div className="orbit-label label-two">EXPERIENCES</div>
<div className="orbit-label label-three">IMPACT</div>
<span className="art-caption">THOUGHTFUL BY DESIGN. <br/>BUILT TO CONNECT.</span>
</div>
<div className="hero-bottom">
<span>DESIGN THAT GOES BEYOND THE SCREEN.</span>
<a href="#work">SCROLL TO EXPLORE <b>↓</b>
</a>
<span>01 — 05</span>
</div>
</section>
</div>
<div className="client-strip">
<span>TECHNOLOGIES</span>
<b>Kotlin</b>
<b>Java</b>
<b>Flutter</b>
<b>DAX<span>®</span>
</b>
<span>NATIVE AND CROSS-PLATFORM</span>
</div>
<section id="work" className="work wrap">
<div className="section-head reveal">
<div>
<p className="eyebrow">
<i>
</i> 01 / SELECTED WORK</p>
<h2>From an idea.<br/>To an <em>experience.</em>
</h2>
</div>
<p>Selected mobile applications.<br/>Explore the latest work, then the archive.</p>
</div>
<div className="feature-list">
<article className="feature latest reveal">
<div className="feature-copy">
<div className="latest-meta">
<span className="project-index">01 / 05</span>
<span className="latest-badge">FEATURED PROJECT</span>
</div>
<div>
<p className="eyebrow">EDUCATION / ANDROID</p>
<h3>Bisa Design Academy</h3>
<p>Bisa Design is an android application that educates users about Design lessons. In here, users can read the syllabus, buy courses, do quizzes, submit assignments, and more! Bisa Design is the result of my first internship.</p>
<div className="tags">
<span>Mobile Development</span>
<span>Android</span>
</div>
<button className="textlink project-open" data-project="0">Explore project <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</button>
</div>
<a className="project-domain" href="https://play.google.com/store/apps/details?id=bisa.ai.bisa_design_mobile&amp;hl=en-ID" target="_blank" rel="noopener">Google Play <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</a>
</div>
<button className="project-image site-preview project-open" data-project="0" aria-label="View Bisa Design Academy project">
<img src="/portofolio-gif/Bisa Design.gif" loading="lazy" alt="Bisa Design Academy app preview"/>
<span className="image-arrow">
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</button>
</article>
<article className="feature latest reveal">
<div className="feature-copy">
<div className="latest-meta">
<span className="project-index">02 / 05</span>
<span className="latest-badge">FEATURED PROJECT</span>
</div>
<div>
<p className="eyebrow">PET COMMUNITY / ANDROID</p>
<h3>Pet Care</h3>
<p>Petcare is an android application that helps you in the world of pets. Users can post just like social media, but with pets! In addition, users can also set schedules for their pets so that they can be reminded through notifications.</p>
<div className="tags">
<span>Mobile Development</span>
<span>Android</span>
</div>
<button className="textlink project-open" data-project="1">Explore project <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</button>
</div>
<a className="project-domain" href="https://github.com/Kakaranara/petCare-CapstoneProject" target="_blank" rel="noopener">GitHub <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</a>
</div>
<button className="project-image site-preview project-open" data-project="1" aria-label="View Pet Care project">
<img src="/portofolio-gif/Pet Care.gif" loading="lazy" alt="Pet Care app preview"/>
<span className="image-arrow">
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</button>
</article>
<article className="feature latest reveal">
<div className="feature-copy">
<div className="latest-meta">
<span className="project-index">03 / 05</span>
<span className="latest-badge">FEATURED PROJECT</span>
</div>
<div>
<p className="eyebrow">HEALTHY HABITS / ANDROID</p>
<h3>Healtikuy</h3>
<p>Healtikuy is an android application that encourages users to have a healthy lifestyle. Healtikuy educates and encourages users to live healthy by implementing Gamification Method. Healtikuy, is also the result of a thesis that I have done.</p>
<div className="tags">
<span>Mobile Development</span>
<span>Android</span>
</div>
<button className="textlink project-open" data-project="2">Explore project <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</button>
</div>
<a className="project-domain" href="https://github.com/Kakaranara/Healtikuy" target="_blank" rel="noopener">GitHub <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</a>
</div>
<button className="project-image site-preview project-open" data-project="2" aria-label="View Healtikuy project">
<img src="/portofolio-gif/Healtikuy.gif" loading="lazy" alt="Healtikuy app preview"/>
<span className="image-arrow">
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</button>
</article>
</div>
<div className="more-work">
<p className="eyebrow">MORE SELECTED PROJECTS</p>
<div className="project-grid" id="more-projects">
</div>
</div>
<a className="textlink dribbble" href="https://github.com/Kakaranara" target="_blank" rel="noopener">More explorations on GitHub <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</a>
</section>
<div id="about" className="motion-scene" data-scene="about">
<section className="about wrap scene-stage">
<div className="portrait-block reveal motion-layer">
<div className="portrait-crop">
<img src={portrait.src} loading="lazy" alt="Wahyu Koco"/>
</div>
<div className="portrait-caption">
<span>THE PERSON BEHIND THE APPS</span>
<b>Wahyu Koco <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</b>
</div>
</div>
<div className="about-copy reveal">
<p className="eyebrow motion-layer">
<i>
</i> 02 / A LITTLE ABOUT ME</p>
<h2 className="motion-layer">Curious mind.<br/>
<em>Careful craft.</em>
</h2>
<p className="motion-layer">I build native Android apps with Kotlin and Java.</p>
<p className="motion-layer">I also build cross-platform apps with Flutter and React Native. I enjoy working through problems with teammates, sharing changes with Git, and planning work with Scrum and Kanban.</p>
<a className="textlink motion-layer" href="https://www.linkedin.com/in/wahyu-koco/">Get to know my background <span>↓</span>
</a>
<div className="skill-list motion-layer">
<span>Android</span>
<span>Flutter</span>
<span>React Native</span>
<span>Git</span>
</div>
</div>
<span className="scene-count" aria-hidden="true">02 / THE DEVELOPER</span>
</section>
</div>
<div id="approach" className="motion-scene" data-scene="approach">
<section className="process wrap scene-stage">
<div className="section-head reveal motion-layer">
<div>
<p className="eyebrow">
<i>
</i> 03 / THE APPROACH</p>
<h2>Think it through.<br/>
<em>Make it work.</em>
</h2>
</div>
<p>Good experiences start with understanding.<br/>And get better with every iteration.</p>
</div>
<div className="steps">
<article className="reveal motion-layer">
<span>01 / DISCOVER</span>
<h3>Understand first.</h3>
<p>Align on the problem, the people, and the business goals before drawing the first screen.</p>
</article>
<article className="reveal motion-layer">
<span>02 / DESIGN</span>
<h3>Make it tangible.</h3>
<p>Build the core app flow, from opening a lesson to submitting a quiz or scheduling a reminder.</p>
</article>
<article className="reveal motion-layer">
<span>03 / DELIVER</span>
<h3>Bring it to life.</h3>
<p>Coordinate changes through Git and track team progress with Scrum or Kanban.</p>
</article>
</div>
<div className="tool-row motion-layer">
<span>TOOLS OF THE TRADE</span>
<b>Android</b>
<b>Flutter</b>
<b>Git</b>
<b>Jira</b>
<b>Trello</b>
</div>
<span className="scene-count" aria-hidden="true">03 / THE PROCESS</span>
</section>
</div>
<section className="experience wrap" id="experience">
<p className="eyebrow">
<i>
</i> 04 / THE JOURNEY</p>
<h2 className="reveal">Built on <em>experience.</em>
</h2>
<div className="job reveal">
<span>GENERASI GIGIH</span>
<div>
<h3>Mobile team lead</h3>
<p>Social Commerce</p>
</div>
<span>Team project <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</div>
<div className="job reveal">
<span>THESIS</span>
<div>
<h3>Android developer</h3>
<p>Healtikuy</p>
</div>
<span>Research <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</div>
<div className="job reveal">
<span>INTERNSHIP</span>
<div>
<h3>Android developer</h3>
<p>Bisa Design Academy</p>
</div>
<span>Internship <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</div>
</section>
<div id="contact" className="motion-scene" data-scene="contact">
<section className="contact wrap scene-stage">
<p className="eyebrow motion-layer">
<i>
</i> 05 / WHAT’S NEXT?</p>
<h2 className="reveal motion-layer">Your next idea.<br/>Let’s make it <em>real.</em>
</h2>
<a className="button primary motion-layer" href="https://wa.me/6285111235420">Start a conversation <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</a>
<a className="email motion-layer" href="mailto:wahyukoco.work@gmail.com">Email me</a>
<div className="socials motion-layer">
<a href="https://www.linkedin.com/in/wahyu-koco/" target="_blank" rel="noopener">LinkedIn <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</a>
<a href="https://github.com/Kakaranara" target="_blank" rel="noopener">GitHub <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</a>
<a href="https://wa.me/6285111235420" target="_blank" rel="noopener">WhatsApp <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</a>
</div>
<span className="scene-count" aria-hidden="true">05 / LET’S CONNECT</span>
</section>
</div>
</main>
<footer className="wrap">
<a className="brand" href="#home">wk<span>
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
<path d="M50 10V90" transform="rotate(0 50 50)">
</path>
<path d="M50 10V90" transform="rotate(45 50 50)">
</path>
<path d="M50 10V90" transform="rotate(90 50 50)">
</path>
<path d="M50 10V90" transform="rotate(135 50 50)">
</path>
</svg>
</span>
</a>
<span>© <span id="year">2026</span> Wahyu Koco</span>
<a href="#home">BACK TO TOP ↑</a>
</footer>
<dialog id="project-dialog" aria-labelledby="dialog-title">
<button className="close" aria-label="Close project">✕</button>
<img id="dialog-image" alt=""/>
<div className="dialog-copy">
<p className="eyebrow" id="dialog-category">
</p>
<h2 id="dialog-title">
</h2>
<p id="dialog-description">
</p>
<a className="button primary" id="dialog-link" target="_blank" rel="noopener">Visit project <span>
<svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
<path d="M5 19 19 5M5 5h14v14">
</path>
</svg>
</span>
</a>
</div>
</dialog>
<Script src="/portfolio.js" /><Script src="/motion.js" />
</>
}

