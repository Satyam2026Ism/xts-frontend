import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { FaCheckCircle, FaArrowRight, FaGlobe, FaBriefcase, FaUserTie, FaCode, FaBuilding } from "react-icons/fa"
import styles from "./Services.module.css"

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

const models = [
  { icon: "UserTie", tag: "Zero Risk", title: "Direct Contingency Search", headline: "Rapid access to market-ready specialists — fees only on successful hire.", desc: "Immediate access to pre-vetted specialists with fees payable only upon a successful hire. No retainer, no risk — just results.", bullets: ["Zero upfront cost — pay only on hire","Fast ready-to-interview shortlists","Pre-screened against role, culture & competency","Ideal for mid-level to senior specialist roles"], color: "green" },
  { icon: "Briefcase", tag: "Senior Focus", title: "Leadership & Retained Search", headline: "Dedicated, confidential headhunting for C-Suite and senior leadership.", desc: "Discreet, dedicated headhunting to tap passive executive talent pools and build resilient succession pipelines.", bullets: ["Confidential passive talent outreach","C-Suite, VP & Director level mandates","Deep competency & behavioral assessment","Succession pipeline planning included"], color: "azure" },
  { icon: "Code", tag: "Agile Scaling", title: "Contract Hiring & Staff Augmentation", headline: "On-demand project specialists with day-one impact.", desc: "Deploy on-demand project specialists across tech, digital, product, and functional domains with zero permanent headcount overhead.", bullets: ["Tech, product, creative & functional domains","Day-one onboarding and impact","Zero permanent headcount commitment","Short-term to multi-year engagements"], color: "green" },
  { icon: "Globe", tag: "Cross-Border", title: "Remote Workforce & Employer of Record (EOR)", headline: "Seamless global hiring managed under XTS payroll.", desc: "Hire across India, APAC, and North America under XTS payroll with full onboarding and statutory compliance.", bullets: ["Full payroll, onboarding & statutory compliance","India, APAC & North America coverage","Eliminate local entity setup costs","Effortless short-term workforce expansion"], color: "azure" },
]

const industries = ["Technology & AI","Finance & Banking","Media & Creative","Professional Services","Healthcare & Life Sciences","E-Commerce & Retail","Telecommunications","Education & EdTech"]
const roles = ["AI / ML Engineers","Full-Stack Developers","Cloud Architects","UX / UI Designers","QA Automation Engineers","Data Analysts & Scientists","Product Managers","Scrum Masters & Agile Coaches","C-Suite Leadership","Marketing & Brand Leaders","Finance & Operations Heads","HR & Talent Leaders"]

export default function Services() {
  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div className={styles.headerContent} initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className={styles.breadcrumb}>Services</motion.span>
            <motion.h1 variants={fadeUp}>Tailored Recruitment and Workforce Solutions</motion.h1>
            <motion.p variants={fadeUp}>Flexible engagement models that adapt to your exact workforce strategy.</motion.p>
            <motion.div variants={fadeUp} className={styles.headerCtas}>
              <Link to="/hire" className="btn btn-primary">Hire Talent</Link>
              <Link to="/contact" className="btn btn-outline-white">Talk to Us</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section" id="engagement-models">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="accent-line" />
            <h2>Our Engagement Models</h2>
            <p>Four flexible models designed to match your exact hiring need.</p>
          </motion.div>
          <div className={styles.modelsList}>
            {models.map((m, i) => (
              <motion.div key={i} className={`${styles.modelItem} ${i % 2 === 1 ? styles.reverse : ""}`} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className={`${styles.modelIconBox} ${m.color === "green" ? styles.iconGreen : styles.iconAzure}`}>
                  <FaArrowRight size={32} />
                </div>
                <div className={styles.modelBody}>
                  <span className={`${styles.modelTag} ${m.color === "green" ? styles.tagGreen : styles.tagAzure}`}>{m.tag}</span>
                  <h3>{m.title}</h3>
                  <p className={styles.modelHeadline}>{m.headline}</p>
                  <p>{m.desc}</p>
                  <ul className={styles.bulletList}>
                    {m.bullets.map((b, j) => <li key={j}><FaCheckCircle className={styles.checkIcon} /> {b}</li>)}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="industries">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="accent-line" />
            <h2>Industries We Serve</h2>
          </motion.div>
          <motion.div className={styles.industryGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {industries.map((ind, i) => (
              <motion.div key={i} className={styles.industryCard} variants={fadeUp}>
                <FaBuilding className={styles.industryIcon} />
                <span>{ind}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="accent-line" />
            <h2>Roles We Place</h2>
          </motion.div>
          <motion.div className={styles.rolesGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {roles.map((r, i) => <motion.div key={i} className={styles.roleTag} variants={fadeUp}>{r}</motion.div>)}
          </motion.div>
        </div>
      </section>

      <section className={styles.globalSection}>
        <div className="container">
          <motion.div className={styles.globalInner} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <div className="accent-line" style={{ background: "var(--green-500)" }} />
              <h2>Global Reach. Local Precision.</h2>
              <p>XTS operates across three major talent markets combining deep regional intelligence with rigorous behavioral assessments.</p>
              <div className={styles.regions}>
                <span className={styles.regionBadge}>India</span>
                <span className={styles.regionBadge}>APAC</span>
                <span className={styles.regionBadge}>North America</span>
              </div>
              <Link to="/hire" className="btn btn-primary" style={{ marginTop: "2rem", display: "inline-flex" }}>Start a Search</Link>
            </motion.div>
            <motion.div variants={fadeUp} className={styles.globalStats}>
              {[{v:"20+",l:"Years of Expertise"},{v:"10+",l:"Markets Covered"},{v:"500+",l:"Successful Placements"},{v:"3",l:"Continents"}].map((s, i) => (
                <div key={i} className={styles.globalStat}><strong>{s.v}</strong><span>{s.l}</span></div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}