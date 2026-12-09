import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaShieldAlt, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import styles from './PrivacyPolicy.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}

export default function PrivacyPolicy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Read the Privacy Policy for Xclusive Talent Solutions LLP explaining how candidate, client, hiring, and website visitor data is handled under the Digital Personal Data Protection Act, 2023 (DPDPA)."
        path="/privacy-policy"
      />

      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div
            className={styles.headerContent}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className={styles.breadcrumb}>
              <FaShieldAlt size={12} /> Legal &amp; Data Protection
            </span>
            <h1>
              Privacy <em>Policy</em>
            </h1>
            <p>
              How Xclusive Talent Solutions LLP collects, uses, protects, and respects your
              personal and business information in compliance with Indian data protection laws,
              including the Digital Personal Data Protection Act, 2023 (DPDPA).
            </p>
            <span className={styles.updatedBadge}>Last Updated: December 9, 2026</span>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className={styles.policyCard}>
            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>01</span>
                <h2>Overview</h2>
              </div>
              <p>
                <strong>Xclusive Talent Solutions LLP</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo;
                or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the
                personal and business information you share when visiting{' '}
                <strong>https://xclusivetalentsolutions.com</strong>, applying for roles, or
                submitting a hiring, capability-building, or service inquiry through our website,
                advertisements, lead forms, or direct communications. This Privacy Policy explains
                how we collect, use, store, and safeguard data in accordance with applicable Indian
                data protection laws, including the{' '}
                <strong>Digital Personal Data Protection Act, 2023 (DPDPA)</strong>.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>02</span>
                <h2>Information We Collect</h2>
              </div>
              <div className={styles.twoCol}>
                <div className={styles.subBox}>
                  <h3>For Job Applicants &amp; Candidates</h3>
                  <ul>
                    <li>Full name</li>
                    <li>Phone number and WhatsApp number</li>
                    <li>Email address</li>
                    <li>Current city or location</li>
                    <li>Work experience, skills, current or expected compensation</li>
                    <li>LinkedIn / portfolio URLs, work preferences, and resume/CV details</li>
                  </ul>
                </div>
                <div className={styles.subBox}>
                  <h3>For Client, Hiring &amp; Training Inquiries</h3>
                  <ul>
                    <li>Contact name and job title</li>
                    <li>Company name and business details</li>
                    <li>Work email, phone number, and WhatsApp number</li>
                    <li>Hiring mandates, target Indian locations, urgency, and headcount scope</li>
                    <li>Engagement model or corporate capability-building training notes</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>03</span>
                <h2>How We Use Your Information</h2>
              </div>
              <div className={styles.twoCol}>
                <div className={styles.subBox}>
                  <h3>Job Applicant Data</h3>
                  <ul>
                    <li>Evaluating qualifications and fit for active or upcoming openings</li>
                    <li>Contacting you by phone call, WhatsApp, or email regarding roles and interview scheduling</li>
                    <li>Sharing candidate profiles with prospective hiring organizations strictly for relevant placement evaluation</li>
                  </ul>
                </div>
                <div className={styles.subBox}>
                  <h3>Client &amp; Service Inquiry Data</h3>
                  <ul>
                    <li>Responding to executive search, contingency hiring, contract staffing, Remote &amp; EOR, or training requests</li>
                    <li>Preparing hiring proposals, scoping mandates, and coordinating advisory calls or onboarding</li>
                    <li>Managing ongoing client communications, billing, and contractual records</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>04</span>
                <h2>Consent &amp; Legal Basis</h2>
              </div>
              <p>
                By submitting your details through our website forms, candidate intake links, or
                direct business channels, you provide voluntary consent for us to process your
                information for the recruitment, advisory, or communication purposes described in
                this policy. You may withdraw your consent for future outreach at any time using
                the contact details in Section 9.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>05</span>
                <h2>Website Visitors, Cookies &amp; Meta Pixel</h2>
              </div>
              <p>
                When you browse our website, standard server and hosting logs may record technical
                details such as browser type, device type, IP address, and pages visited for
                security and performance. We also use <strong>Meta Pixel</strong> (and related
                cookies/pixels) to understand website visits, measure advertising effectiveness, and
                track inquiry or form conversions on our campaigns. You can disable or clear
                cookies at any time in your browser settings or manage ad preferences in your Meta
                account settings.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>06</span>
                <h2>Third-Party Links, Forms &amp; Platforms</h2>
              </div>
              <p>
                Our website and campaigns may link to external platforms and tools, including{' '}
                <strong>Google Forms</strong> (for candidate registration), <strong>WhatsApp</strong>,{' '}
                <strong>LinkedIn</strong>, <strong>Instagram</strong>, and partner job boards. Once
                you leave our website or submit information on an external platform, that data is
                also subject to the respective platform&rsquo;s own privacy policy.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>07</span>
                <h2>Data Sharing &amp; Confidentiality</h2>
              </div>
              <p>
                We do <strong>not</strong> sell, rent, or trade personal or client information to
                third-party marketers. Applicant details are shared only with authorized internal
                talent advisors, verified service infrastructure providers required to operate our
                website, forms, database, and email alerts, and prospective hiring companies
                evaluating a candidate. Client inquiry details remain within our internal team and
                essential operational workflows (secure database storage, email delivery, and
                internal CRM or tracking tools) and are never disclosed to unrelated businesses.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>08</span>
                <h2>Data Retention &amp; Security</h2>
              </div>
              <p>
                We retain applicant records only as long as necessary for active recruitment,
                matching with relevant future opportunities, or legal compliance. Client inquiry and
                project records are retained for active engagements, service delivery, and statutory
                or accounting requirements. We apply reasonable technical and administrative
                safeguards (including encrypted HTTPS transport and access-controlled cloud storage)
                to protect records against unauthorized access, loss, or misuse, though no online
                transmission can be guaranteed 100% risk-free.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>09</span>
                <h2>Your Rights, Grievance Desk &amp; Contact Us</h2>
              </div>
              <p>
                Under applicable Indian law (including the DPDPA, 2023), you may request access to,
                correction or updating of, or deletion/erasure of your personal data, or withdraw
                consent for outreach at any time by reaching us at:
              </p>
              <div className={styles.contactBox}>
                <div className={styles.contactRow}>
                  <FaShieldAlt className={styles.cIcon} />
                  <div>
                    <strong>Legal Entity</strong>
                    <span>Xclusive Talent Solutions LLP</span>
                  </div>
                </div>
                <div className={styles.contactRow}>
                  <FaEnvelope className={styles.cIcon} />
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:contact@xclusivetalentsolutions.com">
                      contact@xclusivetalentsolutions.com
                    </a>
                  </div>
                </div>
                <div className={styles.contactRow}>
                  <FaPhone className={styles.cIcon} />
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <a href="tel:+918105974986">+91 81059 74986</a>
                  </div>
                </div>
                <div className={styles.contactRow}>
                  <FaMapMarkerAlt className={styles.cIcon} />
                  <div>
                    <strong>Registered Office</strong>
                    <span>608, Centrum Bhatagaon, Raipur, Chhattisgarh, India 492013</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.secHead}>
                <span className={styles.secNum}>10</span>
                <h2>Updates to This Policy</h2>
              </div>
              <p>
                We may update this Privacy Policy from time to time as our operations, tools, or
                regulatory requirements evolve. Any revisions will be posted on this page with an
                updated &ldquo;Last Updated&rdquo; date.
              </p>
            </div>

            <div className={styles.bottomCta}>
              <Link to="/contact" className="btn btn-primary">
                Contact Privacy &amp; Advisory Desk <FaArrowRight size={13} />
              </Link>
              <Link to="/" className="btn btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
