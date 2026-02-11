import { motion } from "framer-motion";
import { Twitter, Send, MessageCircle, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioFooter } from "@/components/PortfolioFooter";
import { experience, projects, skills, tools } from "@/data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.1 },
  }),
};

const lineVariant = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1, ease: "easeOut" as const },
  },
};

const SectionLine = () => (
  <motion.div
    className="h-px bg-border flex-1 origin-left"
    variants={lineVariant}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.6 }}
  />
);

const Index = () => {
  return (
    <>
      <PortfolioHeader />
      <main id="main" className="relative">
        {/* Hero */}
        <section id="home" className="min-h-[85vh] flex flex-col justify-center px-6 md:px-10 pt-16">
          <div className="max-w-5xl mx-auto w-full space-y-8">
            <Reveal delay={0}>
              <p className="text-[10px] md:text-xs tracking-[0.35em] text-text-muted uppercase">
                Managing communities since — Y:2021
              </p>
            </Reveal>

            {/* WA [image] LE — always horizontal */}
            <div className="flex items-center justify-center w-full gap-0 px-2 md:px-6">
              <motion.span
                className="font-heading font-black tracking-tighter leading-none bg-gradient-to-b from-foreground to-text-secondary bg-clip-text text-transparent"
                style={{ fontSize: "clamp(5.5rem, 22vw, 16rem)" }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              >
                WA
              </motion.span>
              <motion.img
                src="/Wale.PNG"
                alt="Wale"
                className="object-contain shrink-0"
                style={{
                  height: "clamp(4.5rem, 18vw, 13rem)",
                  width: "clamp(4.5rem, 18vw, 13rem)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                whileHover={{ y: -4 }}
              />
              <motion.span
                className="font-heading font-black tracking-tighter leading-none bg-gradient-to-b from-foreground to-text-secondary bg-clip-text text-transparent"
                style={{ fontSize: "clamp(5.5rem, 22vw, 16rem)" }}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              >
                LE
              </motion.span>
            </div>

            <Reveal delay={0.6}>
              <p className="text-base md:text-lg text-text-secondary max-w-xl leading-relaxed">
                Community Lead with 4+ years creating safe, engaging, and
                well-managed online spaces across web3.
              </p>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container-max space-y-12">
            <div className="flex items-center gap-6">
              <h2 className="section-title shrink-0">About</h2>
              <SectionLine />
            </div>
            <Reveal>
              <p className="text-text-secondary text-base md:text-lg leading-[1.85] max-w-3xl">
                I'm a Community Lead with over 4 years of hands-on experience building active, engaged online communities. I've managed teams, hosted events, and kept communities running smoothly across Discord, Telegram, and other platforms.
              </p>
              <p className="text-text-secondary text-base md:text-lg leading-[1.85] max-w-3xl mt-4">
                I value clear communication, strong organization, and creating spaces where members feel welcome, heard, and genuinely enjoy participating.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container-max space-y-12">
            <div className="flex items-center gap-6">
              <h2 className="section-title shrink-0">Projects</h2>
              <SectionLine />
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.title} delay={i * 0.08}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-surfaceAlt block"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-colors duration-300" />
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                      <div className="inline-block bg-background/90 backdrop-blur-sm rounded-md px-3 py-1.5">
                        <p className="text-sm font-heading font-semibold text-foreground">{project.title}</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted mt-0.5">{project.tag}</p>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container-max space-y-12">
            <div className="flex items-center gap-6">
              <h2 className="section-title shrink-0">Experience</h2>
              <SectionLine />
            </div>
            <div className="grid gap-x-8 gap-y-0 md:grid-cols-2">
              {experience.map((item, i) => (
                <Reveal key={`${item.company}-${item.title}`} delay={i * 0.06}>
                  <div className="py-6 border-b border-border">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-text-muted">{item.company}</p>
                      <p className="text-xs text-text-muted font-mono mt-1">{item.duration}</p>
                    </div>
                    <p className="mt-3 text-text-secondary text-sm leading-[1.8]">{item.summary}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="section">
          <div className="container-max">
            <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-0">
              {[
                { label: "Daily active moderation", value: "8+ hrs" },
                { label: "Response time", value: "2 Mins" },
                { label: "Positive feedback rate", value: "100%" },
              ].map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <div className="flex items-center">
                    {i > 0 && (
                      <div className="hidden md:block w-px h-16 bg-border mx-10" />
                    )}
                    {i > 0 && (
                      <div className="block md:hidden h-px w-16 bg-border mx-auto my-4" />
                    )}
                    <div className="text-center">
                      <p className="text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight">{stat.value}</p>
                      <p className="mt-3 text-xs text-text-muted tracking-wide uppercase">{stat.label}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="container-max space-y-12">
            <div className="flex items-center gap-6">
              <h2 className="section-title shrink-0">Skills</h2>
              <SectionLine />
            </div>
            <div className="grid gap-16 md:grid-cols-2">
              <Reveal>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-text-muted mb-6">Capabilities</p>
                  <div className="space-y-0">
                    {skills.reduce<string[][]>((rows, item, index) => {
                      if (index % 2 === 0) rows.push([item]);
                      else rows[rows.length - 1].push(item);
                      return rows;
                    }, []).map((row, idx) => (
                      <div key={`cap-${idx}`} className="grid grid-cols-2 gap-4 py-3 border-b border-border text-sm text-text-secondary">
                        <span>{row[0]}</span>
                        <span>{row[1] ?? ""}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-text-muted mb-6">Tools</p>
                  <div className="space-y-0">
                    {tools.reduce<string[][]>((rows, item, index) => {
                      if (index % 2 === 0) rows.push([item]);
                      else rows[rows.length - 1].push(item);
                      return rows;
                    }, []).map((row, idx) => (
                      <div key={`tool-${idx}`} className="grid grid-cols-2 gap-4 py-3 border-b border-border text-sm text-text-secondary">
                        <span>{row[0]}</span>
                        <span>{row[1] ?? ""}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container-max space-y-12">
            <div className="flex items-center gap-6">
              <h2 className="section-title shrink-0">Contact</h2>
              <SectionLine />
            </div>
            <Reveal>
              <div className="space-y-8">
                <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground leading-tight">
                  Need a Community Lead?<br />Let's talk.
                </h3>
                <div className="flex flex-wrap gap-8 text-sm">
                  <a className="link-underline inline-flex items-center gap-2" href="https://x.com/wale246?s=21" target="_blank" rel="noopener noreferrer">
                    <Twitter size={16} /> X / Twitter
                  </a>
                  <a className="link-underline inline-flex items-center gap-2" href="https://t.me/Wale_351" target="_blank" rel="noopener noreferrer">
                    <Send size={16} /> Telegram
                  </a>
                  <a className="link-underline inline-flex items-center gap-2" href="discord://-/users/956190502607290419">
                    <MessageCircle size={16} /> Discord
                  </a>
                  <a className="link-underline inline-flex items-center gap-2" href="mailto:real0xwale@gmail.com">
                    <Mail size={16} /> Email
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
};

export default Index;
