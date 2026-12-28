import { BookHeart, BriefcaseBusiness, Camera, Check, ChevronDown, Copy, Heart, HeartHandshake, HelpCircle, Mail, MapPin, Phone, Shield, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ComingSoon from './ComingSoon';
import LegalPage from './LegalPage';
import logo from './assets/logo.webp';
import { sendEmail } from './emailService';

const SEOConfig = {
  '/': {
    title: 'Counselling and Clinical Psychology WA — Celeste Labaronnie & Matias De Ambrosio | Psychologist Stirling WA',
    description: 'Expert clinical psychology and counselling by Dr. Celeste Labaronnie and Matias De Ambrosio in Stirling, Western Australia. Individual therapy, couples counselling, NDIS, Medicare. English & Spanish.',
  },
  '/privacy': {
    title: 'Privacy Policy — Counselling and Clinical Psychology WA',
    description: 'Privacy Policy for Counselling and Clinical Psychology WA. Learn how we collect, use, and protect your personal information in accordance with the Privacy Act 1988.',
  },
  '/terms': {
    title: 'Terms and Conditions — Counselling and Clinical Psychology WA',
    description: 'Terms and Conditions for Counselling and Clinical Psychology WA. Read our service terms, fees, cancellation policy, and legal disclosures.',
  },
  '/soon': {
    title: 'Coming Soon — Counselling and Clinical Psychology WA',
    description: 'Counselling and Clinical Psychology WA — Coming Soon. Expert psychological services by Dr. Celeste Labaronnie and Matias De Ambrosio in Stirling, WA.',
  },
};

const useSEO = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const config = SEOConfig[pathname] || SEOConfig['/'];
    document.title = config.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', config.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', config.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', config.description);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', config.title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', config.description);
  }, [pathname]);
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  useSEO();
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<MainSite />} />
      <Route path="/soon" element={<ComingSoon />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsConditions />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
};

const PrivacyPolicy = () => {
  const { t } = useTranslation();
  return (
    <LegalPage
      title={t('privacy.title')}
      lastUpdated={t('privacy.lastUpdated')}
      intro={t('privacy.intro')}
      sections={[
        { heading: t('privacy.s1Title'), paragraphs: [t('privacy.s1Text')] },
        { heading: t('privacy.s2Title'), paragraphs: [t('privacy.s2Text')] },
        { heading: t('privacy.s3Title'), paragraphs: [t('privacy.s3Text')] },
        { heading: t('privacy.s4Title'), paragraphs: [t('privacy.s4Text')] },
        { heading: t('privacy.s5Title'), paragraphs: [t('privacy.s5Text')] },
        { heading: t('privacy.s6Title'), paragraphs: [t('privacy.s6Text')] },
        { heading: t('privacy.s7Title'), paragraphs: [t('privacy.s7Text')] },
        { heading: t('privacy.s8Title'), paragraphs: [t('privacy.s8Text')] },
        { heading: t('privacy.s9Title'), paragraphs: [t('privacy.s9Text')] }
      ]}
    />
  );
};

const TermsConditions = () => {
  const { t } = useTranslation();
  return (
    <LegalPage
      title={t('terms.title')}
      lastUpdated={t('terms.lastUpdated')}
      intro={t('terms.intro')}
      sections={[
        { heading: t('terms.s1Title'), paragraphs: [t('terms.s1Text')] },
        { heading: t('terms.s2Title'), paragraphs: [t('terms.s2Text')] },
        { heading: t('terms.s3Title'), paragraphs: [t('terms.s3Text')] },
        { heading: t('terms.s4Title'), paragraphs: [t('terms.s4Text')] },
        { heading: t('terms.s5Title'), paragraphs: [t('terms.s5Text')] },
        { heading: t('terms.s6Title'), paragraphs: [t('terms.s6Text')] },
        { heading: t('terms.s7Title'), paragraphs: [t('terms.s7Text')] },
        { heading: t('terms.s8Title'), paragraphs: [t('terms.s8Text')] },
        { heading: t('terms.s9Title'), paragraphs: [t('terms.s9Text')] },
        { heading: t('terms.s10Title'), paragraphs: [t('terms.s10Text')] },
        { heading: t('terms.s11Title'), paragraphs: [t('terms.s11Text')] },
        { heading: t('terms.s12Title'), paragraphs: [t('terms.s12Text')] },
        { heading: t('terms.s13Title'), paragraphs: [t('terms.s13Text')] }
      ]}
    />
  );
};

const MainSite = () => {
  const { t, i18n } = useTranslation();
  
  // Modal states
  const [activeModal, setActiveModal] = useState(null); // 'couplesForm', 'individualIntake'
  
  // Mobile tab state for Services
  const [activeServiceTab, setActiveServiceTab] = useState('individual');

  // Any professional card expanded
  const [profExpanded, setProfExpanded] = useState(false);

  // Copied email feedback
  const [copiedEmail, setCopiedEmail] = useState(null);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language.startsWith('en') ? 'es' : 'en');
  };

  const copyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    }
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  useEffect(() => {
    if (activeModal) {
      const prevOverflow = document.body.style.overflow;
      const prevHeight = document.body.style.height;
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100dvh';
      return () => {
        document.body.style.overflow = prevOverflow;
        document.body.style.height = prevHeight;
      };
    }
  }, [activeModal]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      setPractitionerTipOpen(prev => {
        if (prev && !e.target.closest('.tooltip-wrapper')) return false;
        return prev;
      });
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container flex justify-between items-center">
          <div className="logo-wrap">
            <img src={logo} alt="Counselling and Clinical Psychology WA" className="logo" />
            <div className="logo-text">
              <span>Counselling and Clinical</span>
              <span>Psychology WA</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="btn btn-ghost" onClick={toggleLanguage}>
              {i18n.language.startsWith('en') ? 'Español' : 'English'}
            </button>
            <button className="btn btn-primary" onClick={() => setActiveModal('individualIntake')}>
              {t('bookAppointmentBtn')}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
            <h1 className="hero-title">
              {i18n.language.startsWith('en') ? 'Counselling and Clinical Psychology WA' : 'Counselling and Clinical Psychology WA'}
            </h1>
            <p className="hero-subtitle">
              {i18n.language.startsWith('en') ? 
                'We provide expert clinical psychology and counselling for individuals and couples, tailored to your unique needs.' : 
                'Brindamos psicología clínica y counselling experto para individuos y parejas, adaptado a tus necesidades únicas.'}
            </p>    
            <div className="hero-contact">
              <a href="https://maps.app.goo.gl/DVjm97YrNkYzbk2M6" target="_blank" rel="noopener noreferrer" className="badge hero-location btn-secondary">
                <MapPin className="mr-2 hero-location-icon" size={18} />49 Cedric Street, Stirling, WA 6021
              </a>
              <a href="mailto:admin@counsellingandclinicalpsychologywa.com.au" target="_blank" rel="noopener noreferrer" className="badge hero-location btn-secondary" >
                <Mail size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />admin@counsellingandclinicalpsychologywa.com.au
              </a>
            </div>
            
            
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-light">
        <div className="container">
          <h2 className="section-title">{t('servicesTitle')}</h2>
          
          {/* Mobile Tabs */}
          <div className="md:hidden mobile-tabs-container">
            <button 
              className={`mobile-tab ${activeServiceTab === 'individual' ? 'active' : ''}`} 
              onClick={() => setActiveServiceTab('individual')}
            >
              {t('individualTherapyBtn')}
            </button>
            <button 
              className={`mobile-tab ${activeServiceTab === 'couples' ? 'active' : ''}`} 
              onClick={() => setActiveServiceTab('couples')}
            >
              {t('couplesTherapyBtn')}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Individual Therapy Card */}
            <div className={`card mobile-connected-card ${activeServiceTab !== 'individual' ? 'hidden md:flex' : ''}`}>
              <div className="card-header">
                <div className="card-icon"><User size={32} /></div>
                <h3 className="card-title">{t('individualTherapyBtn')}</h3>
              </div>
              <p className="mb-8 text-muted" style={{ flexGrow: 1 }}>
                {t('indivTherapySubtitle')} {t('indivTherapyIntro')}
              </p>
              <button className="btn btn-primary w-full" onClick={() => setActiveModal('individualIntake')}>
                {t('bookAppointmentBtn')}
              </button>
            </div>

            {/* Couples Therapy Card */}
            <div className={`card mobile-connected-card ${activeServiceTab !== 'couples' ? 'hidden md:flex' : ''}`}>
              <div className="card-header">
                <div className="card-icon">
                  <div style={{ display: 'flex' }}>
                    <User size={28} />
                    <User size={28} style={{ marginLeft: '-8px' }} />
                  </div>
                </div>
                <h3 className="card-title">{t('couplesTherapyTitle')}</h3>
              </div>
              <p className="mb-4" style={{ fontWeight: 600, color: 'var(--primary)' }}>{t('couplesTherapyCost')}</p>
              <p className="mb-8 text-muted" style={{ flexGrow: 1 }}>
                {t('couplesTherapyIntro')}
              </p>
              <button className="btn btn-primary w-full" onClick={() => setActiveModal('couplesForm')}>
                {t('bookAppointmentBtn')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Professionals Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="section-title">{t('ourProfessionals')}</h2>
          <div className={`grid lg:grid-cols-2 gap-12 mt-12${profExpanded ? ' grid-align-start' : ''}`}>
            
            {/* Celeste */}
            <div className="card">
              <div className="prof-header">
                <img src="/Celeste2.jpeg" alt="Dr. Celeste Labaronnie - Clinical Psychologist at Counselling and Clinical Psychology WA, Stirling" className="prof-image" />
                <div style={{marginBottom: '1rem' }}>
                  <h3 className="professionals-card-title" style={{ color: 'var(--primary)', marginBottom: '0' }}>Dr. Celeste Labaronnie</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', color: 'var(--primary-light)' }}>Provider number 3152333X</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <a href="tel:+61499614613" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}><Phone size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />0499 614 613</a>
                  <span className="hidden md:inline-flex" style={{ alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                    <Mail size={14} style={{ verticalAlign: 'middle' }} />
                    <span style={{ fontSize: '0.85rem' }}>celeste@counsellingandclinicalpsychologywa.com.au</span>
                    <button
                      onClick={() => copyEmail('celeste@counsellingandclinicalpsychologywa.com.au')}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '2px',
                        cursor: 'pointer',
                        color: copiedEmail === 'celeste@counsellingandclinicalpsychologywa.com.au' ? '#16a34a' : 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'color 0.2s'
                      }}
                      title={copiedEmail === 'celeste@counsellingandclinicalpsychologywa.com.au' ? 'Copiado' : 'Copiar email'}
                    >
                      {copiedEmail === 'celeste@counsellingandclinicalpsychologywa.com.au' ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </span>
                  <a href="mailto:celeste@counsellingandclinicalpsychologywa.com.au" className="md:hidden" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}><Mail size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />Email</a>
                </div>
                <span className="badge mb-4">{t('celesteTitle')}</span>
              </div>
              <p className="mb-4">{t('celesteBio1')}</p>
              <Collapsible
                moreText={t('seeMore')}
                lessText={t('seeLess')}
                onExpandChange={setProfExpanded}
                extra={
                  <>
                    <p className="mb-4 text-muted text-sm">{t('celesteBio2')}</p>
                    <p className="mb-4 text-muted text-sm">{t('celesteBio3')}</p>
                  </>
                }
              />
            </div>

            {/* Matias */}
            <div className="card">
              <div className="prof-header">
                <img src="/Matias.jpg" alt="Matias De Ambrosio - Senior Counsellor at Counselling and Clinical Psychology WA, Stirling" className="prof-image" />
                <h3 className="professionals-card-title" style={{ color: 'var(--primary)' }}>Matías de Ambrosio</h3>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <a href="tel:+61499341962" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}><Phone size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />0499 341 962</a>
                  <span className="hidden md:inline-flex" style={{ alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                    <Mail size={14} style={{ verticalAlign: 'middle' }} />
                    <span style={{ fontSize: '0.85rem' }}>matias@counsellingandclinicalpsychologywa.com.au</span>
                    <button
                      onClick={() => copyEmail('matias@counsellingandclinicalpsychologywa.com.au')}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '2px',
                        cursor: 'pointer',
                        color: copiedEmail === 'matias@counsellingandclinicalpsychologywa.com.au' ? '#16a34a' : 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'color 0.2s'
                      }}
                      title={copiedEmail === 'matias@counsellingandclinicalpsychologywa.com.au' ? 'Copiado' : 'Copiar email'}
                    >
                      {copiedEmail === 'matias@counsellingandclinicalpsychologywa.com.au' ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </span>
                  <a href="mailto:matias@counsellingandclinicalpsychologywa.com.au" className="md:hidden" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}><Mail size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />Email</a>
                </div>
                <span className="badge mb-4">{t('matiasTitle')}</span>
              </div>
              <p className="mb-4">{t('matiasBio1')}</p>
              <Collapsible
                moreText={t('seeMore')}
                lessText={t('seeLess')}
                onExpandChange={setProfExpanded}
                extra={
                  <>
                    <div className="mb-4">
                      <strong className="block mb-2">{t('matiasHospitalTitle')}</strong>
                      <p className="text-muted text-sm">{t('matiasHospitalBio')}</p>
                    </div>
                    <div className="mb-4">
                      <strong className="block mb-2">{t('matiasAcademicTitle')}</strong>
                      <p className="text-muted text-sm">{t('matiasAcademicBio')}</p>
                    </div>
                    <div className="mb-4">
                      <strong className="block mb-2">{t('matiasCulturalTitle')}</strong>
                      <p className="text-muted text-sm">{t('matiasCulturalBio')}</p>
                    </div>
                  </>
                }
              />
            </div>

          </div>
        </div>
      </section>

      {/* Fees and Policies */}
      <section className="py-20 bg-light">
        <div className="container">
          <h2 className="section-title">{t('feesRebates')}</h2>
          <Accordion
            items={[
              {
                icon: <Shield size={24} />,
                title: t('medicare'),
                content: (
                  <>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('medicareText1')}</p>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('medicareText2')}</p>
                  </>
                )
              },
              {
                icon: <Heart size={24} />,
                title: t('couplesTherapyFees'),
                content: (
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('couplesTherapyFeesText')}</p>
                )
              },
              {
                icon: <HeartHandshake size={24} />,
                title: t('ndisFunding'),
                content: (
                  <>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('ndisFundingText1')}</p>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('ndisFundingText2')}</p>
                  </>
                )
              },
              {
                icon: <BriefcaseBusiness size={24} />,
                title: t('workCover'),
                content: (
                  <>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('workCoverText1')}</p>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('workCoverText2')}</p>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('workCoverText3')}</p>
                  </>
                )
              },
              {
                icon: <BookHeart size={24} />,
                title: t('privateHealth'),
                content: (
                  <>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('privateHealthText1')}</p>
                    <ul className="card-list">
                      <li>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('privateHealthText2')}</p>
                      </li>
                      <li>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('privateHealthText3')}</p>
                      </li>
                    </ul>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{t('privateHealthText4')}</p>
                  </>
                )
              }
            ]}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t" style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="container text-center text-muted">
          <div className="footer-inner">
            <img src={logo} alt="Logo" className="footer-logo" />
            <p>&copy; {new Date().getFullYear()} Counselling and Clinical Psychology WA. All rights reserved.</p>
          </div>
          <div className="legal-links">
            <Link to="/privacy">{t('privacyPolicy')}</Link>
            <Link to="/terms">{t('termsConditions')}</Link>
            <a href="https://www.instagram.com/counsandclinpsychwa" target="_blank" rel="noopener noreferrer"><Camera size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} />Instagram</a>
          </div>
        </div>
      </footer>

      {/* Modals Rendering */}
      {activeModal && (
        <IntakeForm onClose={closeModal} initialTherapyType={activeModal === 'couplesForm' ? 'couples' : 'individual'} />
      )}

      
    </div>
  );
};

// Reusable Modal Wrapper
const Modal = ({ title, onClose, children }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content" onClick={e => e.stopPropagation()}>
      <button className="close-btn" onClick={onClose}><X size={20} /></button>
      {title && <h2 className="mb-6">{title}</h2>}
      {children}
    </div>
  </div>
);


const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div className={`accordion-item ${openIndex === index ? 'open' : ''}`} key={index}>
          <button
            type="button"
            className="accordion-header"
            aria-expanded={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <div className="accordion-icon">{item.icon}</div>
            <h3 className="accordion-title">{item.title}</h3>
            <ChevronDown size={20} className="accordion-chevron" />
          </button>
          <div className="accordion-body">
            <div className="accordion-content">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Collapsible = ({ extra, moreText, lessText, onExpandChange }) => {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    setExpanded((prev) => {
      if (onExpandChange) onExpandChange(!prev);
      return !prev;
    });
  };

  return (
    <div className="collapsible-wrapper">
      <div className={`collapsible ${expanded ? 'expanded' : ''}`}>
        {extra}
      </div>
      <button
        type="button"
        className="collapsible-toggle"
        onClick={toggle}
      >
        <span>{expanded ? lessText : moreText}</span>
        <ChevronDown size={16} className={expanded ? 'chevron-open' : ''} />
      </button>
    </div>
  );
};

const IntakeForm = ({ onClose, initialTherapyType = 'individual' }) => {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState({
    name: '',
    therapyType: initialTherapyType,
    medicare: 'no',
    ndis: 'no',
    certificates: 'no',
    workCover: 'no',
    none: 'no',
    practitioner: '',
    age: '',
    email: '',
    phone: '',
    preferredLanguage: i18n.language.startsWith('es') ? 'spanish' : 'english'
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [practitionerTipOpen, setPractitionerTipOpen] = useState(false);

  const toggleOption = (key) => {
    if (key === 'none') {
      setForm({
        ...form,
        none: form.none === 'yes' ? 'no' : 'yes',
        medicare: 'no',
        ndis: 'no',
        certificates: 'no',
        workCover: 'no'
      });
    } else {
      setForm({ ...form, [key]: form[key] === 'yes' ? 'no' : 'yes', none: 'no' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (
      form.therapyType === 'individual' &&
      form.medicare === 'no' &&
      form.ndis === 'no' &&
      form.certificates === 'no' &&
      form.workCover === 'no' &&
      form.none === 'no'
    ) {
      setError(t('reimbursementSelectionRequired'));
      return;
    }

    if (form.none === 'yes' && !form.practitioner) {
      setError(t('practitionerRequired'));
      return;
    }

    setLoading(true);

    try {
      const recipientEmail = import.meta.env.VITE_INTAKE_RECIPIENT_EMAIL || 'admin@counsellingandclinicalpsychologywa.com.au';
      await sendEmail(recipientEmail, form);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('There was an error submitting the form. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Modal onClose={onClose}>
        <div className="text-center py-8">
          <div className="card-icon" style={{ margin: '0 auto 1.5rem auto', background: '#dcfce7', color: '#16a34a' }}>
            <Check size={32} />
          </div>
          <h3 className="mb-4">{t('requestSent')}</h3>
          <p className="text-muted">{t('successMessage')}</p>
          <p className="text-muted">{t('successSecondMessage')}</p>
          <button className="btn btn-primary mt-8" onClick={onClose}>{t('returnHome')}</button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={t('intakeFormTitle')} onClose={onClose}>
      <form className="intake-form" onSubmit={handleSubmit}>
        {error && <div style={{ color: 'red', marginBottom: '1rem', padding: '1rem', background: '#fee2e2', borderRadius: '8px' }}>{error}</div>}

        <div className="form-section">
          <h4 className="form-section-title">{t('formSectionTherapyType')}</h4>
          <div className="flex gap-8 mb-3">
            <label className="form-check flex-1">
              <input type="radio" name="therapyType" className="form-check-input" checked={form.therapyType === 'individual'} onChange={() => setForm({...form, therapyType: 'individual'})} />
              <span className="form-check-label font-medium">{t('individualTherapyBtn')}</span>
            </label>
            <label className="form-check flex-1">
              <input type="radio" name="therapyType" className="form-check-input" checked={form.therapyType === 'couples'} onChange={() => setForm({...form, therapyType: 'couples'})} />
              <span className="form-check-label font-medium">{t('couplesTherapyBtn')}</span>
            </label>
          </div>
          <div className="flex gap-8">
            <label className="form-check flex-1">
              <input type="radio" name="preferredLanguage" className="form-check-input" checked={form.preferredLanguage === 'english'} onChange={() => setForm({...form, preferredLanguage: 'english'})} />
              <span className="form-check-label font-medium">{t('englishPreferred')}</span>
            </label>
            <label className="form-check flex-1">
              <input type="radio" name="preferredLanguage" className="form-check-input" checked={form.preferredLanguage === 'spanish'} onChange={() => setForm({...form, preferredLanguage: 'spanish'})} />
              <span className="form-check-label font-medium">{t('spanishPreferred')}</span>
            </label>
          </div>
        </div>

        {form.therapyType === 'individual' && (
          <div className="form-section">
            <h4 className="form-section-title">{t('formSectionReimbursements')}</h4>
            <p className="form-comment mb-2">{t('therapyType')}</p>

            <div className="flex flex-col gap-2">
              <label className="form-check">
                <input type="checkbox" className="form-check-input" checked={form.medicare === 'yes'} onChange={() => toggleOption('medicare')} />
                <span className="form-check-label font-medium">{t('hasMedicare')}</span>
              </label>
              <label className="form-check">
                <input type="checkbox" className="form-check-input" checked={form.ndis === 'yes'} onChange={() => toggleOption('ndis')} />
                <span className="form-check-label font-medium">{t('hasNDIS')}</span>
              </label>
              <label className="form-check">
                <input type="checkbox" className="form-check-input" checked={form.certificates === 'yes'} onChange={() => toggleOption('certificates')} />
                <span className="form-check-label font-medium">{t('needsReports')}</span>
              </label>
              <label className="form-check">
                <input type="checkbox" className="form-check-input" checked={form.workCover === 'yes'} onChange={() => toggleOption('workCover')} />
                <span className="form-check-label font-medium">{t('hasWorkCover')}</span>
              </label>
              <label className="form-check">
                <input type="checkbox" className="form-check-input" checked={form.none === 'yes'} onChange={() => toggleOption('none')} />
                <span className="form-check-label font-medium">{t('noneOfTheAbove')}</span>
              </label>
            </div>
          </div>
        )}

        <div className="form-section">
          <h4 className="form-section-title">{t('formSectionContact')}</h4>
          {form.therapyType === 'couples' && (
            <p className="form-comment mb-2">{t('couplesInfoText')}</p>
          )}
          {form.therapyType === 'individual' && (form.medicare === 'yes' || form.ndis === 'yes' || form.certificates === 'yes' || form.workCover === 'yes') && (
            <p className="form-comment mb-2">{t('individualInfoText')}</p>
          )}
          {form.therapyType === 'individual' && form.none === 'yes' && (
            <div className="practitioner-select">
              <p className="form-comment mb-2">
                {t('choosePractitioner')}{' '}
                <span className="tooltip-wrapper">
                  <button
                    type="button"
                    className="tooltip-trigger"
                    aria-label={t('practitionerTooltip')}
                    onClick={() => setPractitionerTipOpen(prev => !prev)}
                  >
                    <HelpCircle size={16} />
                  </button>
                  <span className={`tooltip ${practitionerTipOpen ? 'open' : ''}`} role="tooltip">
                    {t('practitionerTooltip')}
                  </span>
                </span>
              </p>
              <div className="flex gap-12">
                <label className="form-check">
                  <input type="radio" name="practitioner" className="form-check-input" checked={form.practitioner === 'matias'} onChange={() => setForm({...form, practitioner: 'matias'})} />
                  <span className="form-check-label font-medium">{t('practitionerMatias')}</span>
                </label>
                <label className="form-check">
                  <input type="radio" name="practitioner" className="form-check-input" checked={form.practitioner === 'celeste'} onChange={() => setForm({...form, practitioner: 'celeste'})} />
                  <span className="form-check-label font-medium">{t('practitionerCeleste')}</span>
                </label>
              </div>
            </div>
          )}
          <input className="form-control mb-3" type="text" placeholder={t('yourNamePlaceholder')} value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input className="form-control mb-3" type="text" inputMode="numeric" pattern="[0-9]*" placeholder={t('age')} required value={form.age} onChange={e => setForm({...form, age: e.target.value.replace(/\D/g, '')})} />
          <input className="form-control mb-3" type="email" placeholder={t('emailAddress')} required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input className="form-control mb-3" type="tel" placeholder={t('phoneNumber')} required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>

        <label className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            required
            checked={agreed}
            onChange={e => setAgreed(e.target.checked)}
          />
          <span className="form-check-label font-medium" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {t('consentText1')}{' '}
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="legal-link">{t('termsConditions')}</a>{' '}
            {t('consentText2')}{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="legal-link">{t('privacyPolicy')}</a>
          </span>
        </label>

        <button type="submit" className="btn btn-primary w-full" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Sending...' : t('submit')}
        </button>
      </form>
    </Modal>
  );
};

export default App;
