import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import axios from "axios"
import { FaMapMarkerAlt, FaBriefcase, FaClock, FaArrowRight, FaFilter } from "react-icons/fa"
import styles from "./JobOpenings.module.css"

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }
const CATEGORIES = ["All","Leadership","Technology","Design","Data","Product","Other"]
const TYPES = ["All","Full-Time","Contract","Retained","Remote"]
const SAMPLE = [
  { _id:"1", title:"VP / Head of Engineering or Product", location:"Bengaluru / Hybrid or Remote (APAC / North America)", experience:"12+ years", salaryRange:"Competitive / Confidential", type:"Retained", category:"Leadership", tags:["VP Engineering","Leadership","APAC","North America"], description:"Senior leadership role for a visionary engineering or product leader to drive technical strategy and cross-border team growth." },
  { _id:"2", title:"Full-Stack / Cloud Web Developer", location:"Remote / Bengaluru", experience:"4-7 years", salaryRange:"Market / Role-Dependent", type:"Contract", category:"Technology", tags:["Full-Stack","Cloud","React","Node.js"], description:"Build and scale cloud-native web architectures for high-growth product companies." },
  { _id:"3", title:"AI / ML or Data Specialist", location:"Hybrid / Remote", experience:"4-8 years", salaryRange:"Market / Role-Dependent", type:"Full-Time", category:"Data", tags:["AI","Machine Learning","Data Science","Python"], description:"Join cutting-edge teams building AI/ML models and data pipelines across APAC and North America." },
  { _id:"4", title:"UX / UI Designer", location:"Remote / Mumbai or Bengaluru", experience:"3-6 years", salaryRange:"Market / Role-Dependent", type:"Full-Time", category:"Design", tags:["UX","UI","Figma","Product Design"], description:"Design intuitive product interfaces and conduct user research for digital-first companies." },
  { _id:"5", title:"Agile Project Manager / Scrum Lead", location:"Hybrid / Remote", experience:"6-10 years", salaryRange:"Market / Role-Dependent", type:"Full-Time", category:"Product", tags:["Agile","Scrum","Project Management","SAFe"], description:"Lead agile delivery across global distributed teams with a strong track record in scrum methodology." },
]

export default function JobOpenings() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [catFilter, setCatFilter] = useState("All")
  const [typeFilter, setTypeFilter] = useState("All")

  useEffect(() => {
    axios.get("/api/jobs").then(r => setJobs(r.data)).catch(() => setJobs(SAMPLE)).finally(() => setLoading(false))
  }, [])

  const filtered = jobs.filter(j => (catFilter === "All" || j.category === catFilter) && (typeFilter === "All" || j.type === typeFilter))

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div className={styles.headerContent} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.span variants={fadeUp} className={styles.breadcrumb}>Careers</motion.span>
            <motion.h1 variants={fadeUp}>Active Job Openings</motion.h1>
            <motion.p variants={fadeUp}>Explore current open mandates across leadership, technology, design, and product. All roles are actively hiring.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className={styles.filters} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className={styles.filterGroup}>
              <FaFilter size={14} /> <span>Category:</span>
              {CATEGORIES.map(c => <button key={c} className={`${styles.filterBtn} ${catFilter === c ? styles.active : ""}`} onClick={() => setCatFilter(c)}>{c}</button>)}
            </div>
            <div className={styles.filterGroup}>
              <span>Type:</span>
              {TYPES.map(t => <button key={t} className={`${styles.filterBtn} ${typeFilter === t ? styles.active : ""}`} onClick={() => setTypeFilter(t)}>{t}</button>)}
            </div>
          </motion.div>

          <p className={styles.resultCount}>{loading ? "Loading roles..." : `${filtered.length} role${filtered.length !== 1 ? "s" : ""} found`}</p>

          {loading ? (
            <div className={styles.loadingGrid}>{[1,2,3].map(i => <div key={i} className={styles.skeleton} />)}</div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div className={styles.jobGrid} key={catFilter + typeFilter} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
                {filtered.length === 0 ? (
                  <div className={styles.empty}><p>No roles match your filters. <button onClick={() => { setCatFilter("All"); setTypeFilter("All") }}>Clear filters</button></p></div>
                ) : filtered.map(job => (
                  <motion.div key={job._id} className={styles.jobCard} variants={fadeUp} layout>
                    <div className={styles.jobCardTop}>
                      <div>
                        <span className={`${styles.typeBadge} ${styles[`type_${(job.type || "").replace(/[\s\/]/g,"_")}`]}`}>{job.type}</span>
                        <span className={styles.catBadge}>{job.category}</span>
                      </div>
                      <h3 className={styles.jobTitle}>{job.title}</h3>
                      <div className={styles.jobMeta}>
                        <span><FaMapMarkerAlt size={12} /> {job.location}</span>
                        <span><FaClock size={12} /> {job.experience}</span>
                        <span><FaBriefcase size={12} /> {job.salaryRange}</span>
                      </div>
                    </div>
                    <p className={styles.jobDesc}>{job.description}</p>
                    <div className={styles.jobTags}>{(job.tags || []).slice(0,4).map((t,i) => <span key={i} className={styles.tag}>{t}</span>)}</div>
                    <div className={styles.jobActions}>
                      <Link to="/candidates" className="btn btn-primary">Apply Now <FaArrowRight size={12} /></Link>
                      <Link to="/contact" className="btn btn-outline">Enquire</Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          <motion.div className={styles.jobsCta} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p>Do not see the right role? Submit your profile and we will match you to relevant mandates.</p>
            <Link to="/candidates" className="btn btn-primary">Submit My Profile <FaArrowRight size={12} /></Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}