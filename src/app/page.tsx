
import {
    ArrowUpRight,
    Braces,
    Code2,
    Github,
    GraduationCap,
    Mail,
    MapPin,
    Microscope,
    Smartphone,
    Brain,
    Eye,
    BookOpen,
    Sparkles,
  } from "lucide-react";
  
  const projects = [
    {
      n: "01",
      title: "AppointNow",
      sub: "Medical Appointment Management System",
      date: "2025 — PRESENT",
      desc: "A cross-platform healthcare application concept designed to make appointment booking and healthcare services more accessible.",
      points: [
        "Multi-user authentication and role-based features",
        "Healthcare appointment and database management",
        "Exploring payment and AI-assisted integrations",
      ],
      stack: ["Dart", "Flutter", "Firebase"],
      icon: Smartphone,
      tone: "mint",
      github: "https://github.com/Arnab1056/appointnow.git",
    },
    {
      n: "02",
      title: "University Courses & Result Management System",
      sub: "Web-based academic management system",
      date: "2025",
      desc: "A web application designed to simplify academic course, student, and result management.",
      points: [
        "Student and teacher information management",
        "Course organization and academic records",
      ],
      stack: ["PHP", "Laravel", "MySQL", "Bootstrap"],
      icon: Code2,
      tone: "lilac",
      github: "https://github.com/TitlyBhattacharjee23/uniVersity.git",
    },
    {
      n: "03",
      title: "Chittagonian to Standard Bangla",
      sub: "NLP-based text conversion system",
      date: "2025",
      desc: "An NLP project exploring the conversion of Chittagonian dialect sentences into Standard Bangla.",
      points: [
        "Text preprocessing and sequence preparation",
        "SimpleRNN-based sequence-to-sequence model",
      ],
      stack: ["Python", "TensorFlow", "Keras", "NumPy"],
      icon: Braces,
      tone: "peach",
      github: "https://github.com/SourinaDutta/Chittagonian_Dialect-to-Standard_Bangla.git",
    },
  ];
  
  const skills = [
    {
      title: "Development",
      items: ["Python", "JavaScript", "Dart", "PHP", "Flutter", "Laravel"],
    },
    {
      title: "AI & Data",
      items: ["TensorFlow", "OpenCV", "NumPy", "Pandas", "Matplotlib"],
    },
    {
      title: "Databases",
      items: ["Firebase", "MySQL", "SQLite"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "CVAT", "VIA", "Roboflow"],
    },
  ];
  
  const explorations = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      desc: "Learning how models discover patterns, learn from data, and solve problems.",
    },
    {
      icon: Eye,
      title: "Computer Vision",
      desc: "Exploring how machines interpret images, videos, and visual environments.",
    },
    {
      icon: BookOpen,
      title: "Research & Ideas",
      desc: "Reading papers, exploring unfamiliar concepts, and asking better questions.",
    },
  ];
  
  export default function Home() {
    return (
      <main>
        {/* NAVIGATION */}
        <header className="header">
          <a className="brand" href="#home">
            <b>s.</b> SOURINA_OISHI
          </a>
  
          <nav>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#projects">Works</a>
            <a href="#exploring">Exploring</a>
            <a href="#skills">Toolbox</a>
            <a className="navbtn" href="#contact">
              Let's talk ↗
            </a>
          </nav>
        </header>
  
        {/* HOME */}
        <section className="hero wrap hero-compact" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">HEY THERE! I'M</p>
  
              <h1>
                Sourina
                <br />
                <em>Dutta Oishi.</em>
              </h1>
  
              <p className="role">
                Computer Science Graduate
                <span className="cursor">|</span>
              </p>
  
              <p className="intro">
                A curious mind in tech, exploring ideas, learning how things work,
                and finding ways to turn them into something meaningful.
              </p>
  
              <div className="hero-tags">
                <span>Software Development</span>
                <span>AI & ML</span>
                <span>Computer Vision</span>
              </div>
  
              <div className="actions">
                <a className="primary" href="#projects">
                  Explore my work <ArrowUpRight size={16} />
                </a>
                <a className="talk" href="#contact">
                  Let's talk <Mail size={14} />
                </a>
              </div>
  
              <div className="location">
                <MapPin size={14} />
                Chattogram, Bangladesh
                <b />
                CURIOUS · CREATIVE · ALWAYS LEARNING
              </div>
            </div>
  
            {/* PORTRAIT */}
            <div className="portrait-stage">
              <div className="portrait-glow"></div>
  
              <div className="portrait-ring">
                <div className="portrait-inner">
                  <img src="/images/profile1.jpeg" alt="Sourina Dutta Oishi" />
                  <div className="portrait-initials"></div>
                  <span></span>
                </div>
              </div>
  
              <div className="code-card">
                <div className="dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
  
                <code>
                  <span>const</span> developer = {"{"}
                  <br />
                  &nbsp; name: <b>"Sourina"</b>,
                  <br />
                  &nbsp; focus: [<b>"AI"</b>, <b>"Software"</b>],
                  <br />
                  &nbsp; mindset: <b>"Keep exploring"</b>
                  <br />
                  {"}"}
                </code>
              </div>
  
              <div className="float-card projects-float">
                <strong>Interest</strong>
                <small>exploring & building practical solutions</small>
              </div>
  
              <div className="float-card degree-float">
                <strong>App</strong>
                <small>Developer</small>
              </div>
  
              <span className="orbit-star star-one">✳</span>
              <span className="orbit-star star-two">✦</span>
            </div>
          </div>
  
          <a className="scroll" href="#about">
            — SCROLL TO EXPLORE ↓
          </a>
        </section>
  
        {/* TICKER */}
        <div className="ticker">
          THINK　✳　BUILD　✳　LEARN　✳　EXPLORE　✳　REPEAT　✳　THINK　✳　BUILD　✳　LEARN　✳　EXPLORE　✳　REPEAT
        </div>


        {/* ABOUT */}
        <section className="section wrap" id="about">
          <div className="label">
            <span>01 / A LITTLE ABOUT ME</span>
            <span>BEYOND THE DEGREE</span>
          </div>

          <div className="two">
            <h2>
              Still curious.
              <br />
              Always <em>becoming.</em>
            </h2>

            <div className="copy">
              <p className="lead">
                I'm a Computer Science and Engineering graduate
                with an interest in software development,
                artificial intelligence, and emerging technologies.
              </p>

              <p>
                Through academic and personal projects, I've explored
                web and mobile application development, machine
                learning, natural language processing, and computer
                vision. I enjoy learning new technologies, solving
                problems, and turning ideas into practical solutions.
              </p>

              <div className="facts">
                <span>
                  <b>01</b>
                  Curiosity is my default setting.
                </span>

                <span>
                  <b>02</b>
                  Logic-led, creativity-powered.
                </span>

                <span>
                  <b>03</b>
                  Always learning. Never on autopilot.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section wrap" id="education">
          <div className="label">
            <span>02 / EDUCATION</span>
            <span>MY ACADEMIC BACKGROUND</span>
          </div>

          <div className="heading">
            <h2>
              Learning,
              <br />
              <em>growing.</em>
            </h2>

            <p>
              Every experience, every challenge, and every new
              concept has been part of my academic journey.
            </p>
          </div>

          <div className="edu">
            <div className="edu-icon">
              <GraduationCap />
            </div>

            <div>
              <small>UNDERGRADUATE DEGREE</small>

              <h3>Computer Science & Engineering</h3>

              <p>Premier University, Chittagong</p>

              <div className="thesis">
                <Microscope size={16} />

                <span>
                  <b>Undergraduate Thesis</b>
                  <br />
                  Understanding Rider Behavior from Egocentric View
                  in Unstructured Environment
                </span>
              </div>
            </div>

            <div className="grade">
              <b>2022 — 2026</b>
              <small>CGPA</small>
              <strong>
                3.90<sup> / 4.00</sup>
              </strong>
            </div>
          </div>
        </section>
  
    
        {/* SELECTED WORKS */}
        <section className="section projects" id="projects">
          <div className="wrap">
            <div className="label">
              <span>03 / SELECTED WORKS</span>
              <span>THINGS I'VE BUILT & EXPLORED</span>
            </div>

            <div className="heading">
              <h2>
                Ideas made
                <br />
                <em>tangible.</em>
              </h2>

              <p>
                A collection of things I've worked on, learned from, and brought to
                life through code and experimentation.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((p) => {
                const Icon = p.icon;

                return (
                  <article className="project-card" key={p.n}>
                    <div className={"project-art " + p.tone}>
                      <span className="num">{p.n}</span>
                      <Icon size={58} strokeWidth={1.1} />
                      <span className="art-flower">✿</span>
                      <small>SELECTED WORK / {p.date}</small>
                    </div>

                    <div className="project-body">
                      <small className="date">{p.date}</small>

                      <h3>{p.title}</h3>

                      <p className="sub">{p.sub}</p>

                      <p>{p.desc}</p>

                      <ul>
                        {p.points.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>

                      <div className="tags">
                        {p.stack.map((x) => (
                          <span key={x}>{x}</span>
                        ))}
                      </div>
                      <div className="actions">
                        <a
                          className="talk"
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={15} />
                          View on GitHub
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="note">
              More experiments, ideas, and projects will find their way here.
            </p>
          </div>
        </section>
  
    {/* CURRENTLY EXPLORING */}
    <section className="section wrap exploring" id="exploring">
      <div className="label">
        <span>04 / CURRENTLY EXPLORING</span>
        <span>WHAT HAS MY CURIOSITY</span>
      </div>
  
      <div className="heading">
        <h2>
          Things I'm
          <br />
          <em>drawn to.</em>
        </h2>
        <p>
          Not everything starts with a project. Some things start with a question,
          a paper, or an idea I can't stop thinking about.
        </p>
      </div>
  
      <div className="exploring-grid">
        {explorations.map((item) => {
          const Icon = item.icon;
          return (
            <article className="exploring-card" key={item.title}>
              <Icon size={24} strokeWidth={1.4} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          );
        })}
      </div>
  
      <div className="research-note">
        <Sparkles size={18} />
        <p>
          Always open to unfamiliar ideas, unexpected questions, and new things
          worth figuring out.
        </p>
      </div>
    </section>
  
        {/* TOOLBOX */}
        <section className="section wrap" id="skills">
          <div className="label">
            <span>05 / MY TOOLBOX</span>
            <span>TECHNOLOGIES & RESEARCH SKILLS</span>
          </div>

          <div className="skills">
            <h2>
              A growing
              <br />
              <em>toolbox.</em>
            </h2>

            <div>
              <div className="skill-group">
                <h3>Programming and Development</h3>
                <div className="tags">
                  {[
                    "C",
                    "Java",
                    "Python",
                    "JavaScript",
                    "Dart",
                    "PHP",
                    "HTML",
                    "CSS",
                    "Flutter",
                    "Laravel",
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="skill-group">
                <h3>Databases</h3>
                <div className="tags">
                  {["Firebase", "SQLite", "MySQL"].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="skill-group">
                <h3>Tools & Practices</h3>
                <div className="tags">
                  {[
                    "Git",
                    "GitHub",
                    "Figma",
                    "VS Code",
                    "Android Studio",
                    "Google Colab",
                    "CVAT",
                    "VGG Image Annotator (VIA)",
                    "Roboflow",
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="skill-group">
                <h3>Machine Learning & Computer Vision</h3>
                <div className="tags">
                  {[
                    "Machine Learning",
                    "Deep Learning",
                    "Computer Vision",
                    "OpenCV",
                    "TensorFlow",
                    "PyTorch",
                    "Scikit-learn",
                    "NumPy",
                    "Pandas",
                    "Matplotlib",
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="skill-group">
                <h3>Research & Scientific Writing</h3>
                <div className="tags">
                  {[
                    "Literature Review",
                    "Research Paper Analysis",
                    "Dataset Exploration",
                    "Statistical Analysis",
                    "Experimental Design",
                    "Scientific Writing",
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="note">Tools change. Curiosity stays.</p>
        </section>

    
        {/* BEYOND THE SCREEN */}
        <section className="section credentials" id="beyond">
          <div className="wrap">
            <div className="label">
              <span>06 / BEYOND THE SCREEN</span>
              <span>A FEW THINGS THAT MAKE ME, ME</span>
            </div>

            <div className="beyond-grid">
              <div className="beyond-intro">
                <p className="eyebrow">
                  A LITTLE OUTSIDE MY WORLD OF CODE
                </p>

                <h2>
                  Some stories
                  <br />
                  are best found
                  <br />
                  <em>between pages.</em>
                </h2>

                <p className="lead">
                  Not every interesting discovery happens behind
                  a screen. Sometimes, all it takes is a good read.
                </p>

                <p className="beyond-description">
                  From storybooks to interesting articles and
                  newspapers, I enjoy reading different kinds of
                  things whenever I get the chance. I like coming
                  across new stories, exploring different topics,
                  and seeing the world through different perspectives.
                </p>

                <span className="beyond-signature">
                  A READER AT HEART, ALWAYS CURIOUS.
                </span>
              </div>

              <div className="beyond-content">


                <article>
                  <small>01 / BETWEEN THE PAGES</small>

                  <div>
                    <h3>A good story always finds its way to me.</h3>
                    <p>
                      I enjoy reading storybooks from different
                      genres whenever I have some free time.
                      There's something special about getting
                      lost in a story and experiencing different
                      worlds through words.
                    </p>
                  </div>
                </article>

                <article>
                  <small>02 / BEYOND THE HEADLINES</small>

                  <div>
                    <h3>Keeping up with stories beyond my own.</h3>
                    <p>
                      I also enjoy reading articles and newspapers,
                      exploring different subjects, and staying
                      connected with what's happening around the
                      world. There's always something interesting
                      waiting to be discovered.
                    </p>
                  </div>
                </article>

                <article>
                  <small>03 / JUST FOR THE FUN OF IT</small>

                  <div>
                    <h3>Sometimes, my free time looks like coding.</h3>
                    <p>
                      I genuinely enjoy spending my free time
                      experimenting with code, learning a new
                      programming language, or trying out a
                      different model just to see how it works.
                      For me, coding isn't just something I study;
                      it's also something I love exploring on my own.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>              

    {/* CONTACT */}
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="label">
          <span>07 / SAY HELLO</span>
          <span>LET'S CONNECT</span>
        </div>
  
        <p className="eyebrow contact-eye">HAVE SOMETHING IN MIND?</p>
  
        <h2>
          Let's make
          <br />
          <em>something matter.</em>
        </h2>
  
        <div className="contact-bottom">
          <p>
            Open to new opportunities, interesting ideas, collaborations, and
            conversations. If something resonates, my inbox is always open.
          </p>
  
          <a className="email" href="mailto:duttasourina007@gmail.com">
            <Mail />
            DUTTASOURINA007@GMAIL.COM ↗
          </a>
        </div>
  
        <div className="social">
          <a href="https://github.com/SourinaDutta" target="_blank" rel="noreferrer">
            <Github size={16} /> GITHUB ↗
          </a>
  
          <a href="mailto:duttasourina007@gmail.com">
            <Mail size={16} /> EMAIL ↗
          </a>
  
          <span>CHATTOGRAM, BANGLADESH · 2026</span>
        </div>
      </div>
    </section>
  
    {/* FOOTER */}
    <footer className="footer wrap">
      <a className="brand" href="#home">
        <b>s.</b> SOURINA DUTTA OISHI
      </a>
  
      <span>MADE WITH CURIOSITY & CODE.</span>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  </main>
    )
  }