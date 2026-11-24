import React from 'react';
import { Phone, ShieldAlert, AlertTriangle, ExternalLink, HeartHandshake, CheckCircle2, Info } from 'lucide-react';

const emergencyContacts = [
  {
    name: 'National Emergency Response Support System (ERSS)',
    number: '112',
    alternate: 'Police: 100 | Ambulance: 108 | Fire: 101',
    category: 'Immediate Life Rescue & Emergency',
    hours: '24/7 (All 365 Days)',
    tollFree: true,
    description: 'Single unified emergency helpline for immediate police dispatch, medical ambulance rescue, and life-threatening crises across India.',
    whenToCall: 'Call 112 when there is imminent danger to life, acute medical emergency, physical violence, or immediate threat of suicide or self-harm.',
    sourceUrl: 'https://112.gov.in',
    sourceName: 'Official Ministry of Home Affairs Portal'
  },
  {
    name: 'Tele-MANAS (Govt of India MoHFW)',
    number: '14416',
    alternate: '1800-891-4416',
    category: 'National Mental Health Crisis Helpline',
    hours: '24/7 (All Days)',
    tollFree: true,
    description: 'Flagship national tele-mental health programme providing free, confidential psychiatric first-aid, crisis de-escalation, and counseling in over 20 Indian languages.',
    whenToCall: 'Call 14416 when experiencing extreme emotional distress, severe panic, thoughts of self-harm, or needing immediate counseling from clinical mental health professionals.',
    sourceUrl: 'https://telemanas.mohfw.gov.in',
    sourceName: 'Ministry of Health & Family Welfare'
  },
  {
    name: 'KIRAN 24/7 Mental Health Helpline',
    number: '1800-599-0019',
    alternate: '',
    category: 'Psychological First-Aid & Distress Helpline',
    hours: '24/7 (All Days)',
    tollFree: true,
    description: 'Department of Empowerment of Persons with Disabilities (DEPwD) toll-free helpline for psychological first aid, anxiety management, and depression support in 13 languages.',
    whenToCall: 'Call KIRAN when feeling overwhelmed, anxious, depressed, or needing guidance on mental wellness and panic de-escalation.',
    sourceUrl: 'https://depwd.gov.in',
    sourceName: 'Department of Empowerment of Persons with Disabilities'
  },
  {
    name: 'AASRA Suicide Prevention & Crisis Helpline',
    number: '+91-9820466726',
    alternate: '',
    category: 'Suicide Prevention & Emotional Crisis',
    hours: '24/7 (All Days)',
    tollFree: false,
    description: 'Confidential crisis intervention center offering compassionate, non-judgmental active listening to people feeling depressed, lonely, or suicidal.',
    whenToCall: 'Call AASRA when you need someone to listen without judgment during an acute personal or emotional breakdown.',
    sourceUrl: 'http://www.aasra.info',
    sourceName: 'AASRA Foundation (NGO)'
  },
  {
    name: 'Vandrevala Foundation Mental Health Helpline',
    number: '9999 666 555',
    alternate: '022-25706000',
    category: 'Free Mental Health Crisis Counseling',
    hours: '24/7 (All Days)',
    tollFree: false,
    description: 'Staffed by qualified clinical psychologists offering 24/7 free counseling and crisis intervention for acute depression and anxiety.',
    whenToCall: 'Call when dealing with acute anxiety, panic attacks, relationship distress, or persistent depressive feelings.',
    sourceUrl: 'https://www.vandrevalafoundation.com',
    sourceName: 'Vandrevala Foundation Portal'
  },
  {
    name: 'Women in Distress National Helpline',
    number: '1091',
    alternate: 'Domestic Violence: 181',
    category: 'Women Safety & Domestic Abuse',
    hours: '24/7 (All Days)',
    tollFree: true,
    description: 'National Commission for Women emergency service providing police response, crisis intervention, legal advice, and shelter assistance.',
    whenToCall: 'Call when facing domestic abuse, sexual harassment, stalking, or imminent physical threat.',
    sourceUrl: 'http://ncw.nic.in',
    sourceName: 'National Commission for Women (NCW)'
  },
  {
    name: 'Childline India Foundation',
    number: '1098',
    alternate: '',
    category: 'Children & Adolescents in Need of Care',
    hours: '24/7 (All Days)',
    tollFree: true,
    description: 'Emergency 24-hour toll-free service for children in need of care, protection, psychological support, and distress alleviation.',
    whenToCall: 'Call when a child or teenager is in physical danger, facing abuse, severe neglect, or acute emotional trauma.',
    sourceUrl: 'https://childlineindia.org',
    sourceName: 'Ministry of Women and Child Development'
  }
];

export default function Emergency() {
  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* High-Visibility Emergency Header */}
      <div style={{
        background: 'linear-gradient(135deg, #FFF5F5, #FED7D7)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        border: '2px solid #FEB2B2',
        marginBottom: '2.5rem',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#C53030', fontWeight: 800, fontSize: '1rem', marginBottom: '0.5rem' }}>
          <ShieldAlert size={24} /> IMMEDIATE CRISIS SUPPORT DIRECTORY
        </div>
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#9B2C2C', marginBottom: '0.75rem' }}>
          If You or Someone You Know is in Immediate Danger
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#742A2A', maxWidth: '800px', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          Please do not wait. You do not have to carry this alone. If there is immediate danger to life or physical safety, call emergency rescue services immediately. All numbers below are officially verified across India.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="tel:112" className="btn btn-emergency btn-lg" style={{ textDecoration: 'none' }}>
            <Phone size={20} /> Call 112 (National Emergency)
          </a>
          <a href="tel:14416" className="btn btn-call btn-lg" style={{ textDecoration: 'none' }}>
            <Phone size={20} /> Call 14416 (Tele-MANAS)
          </a>
        </div>
      </div>

      {/* Critical Triage Guidance: Emergency vs General Mental Health */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ borderLeft: '5px solid #E53E3E', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#C53030', fontWeight: 700, marginBottom: '0.6rem' }}>
            <AlertTriangle size={20} />
            <h2 style={{ fontSize: '1.15rem', color: '#9B2C2C' }}>When to Call 112 / Emergency</h2>
          </div>
          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: '#4A5568', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <li>Immediate physical danger, violence, or life-threatening crisis</li>
            <li>Someone has already taken pills or inflicted physical harm</li>
            <li>Severe alcohol or chemical poisoning / overdose</li>
            <li>Immediate requirement of an ambulance or police intervention</li>
          </ul>
        </div>

        <div className="card" style={{ borderLeft: '5px solid #2B6CB0', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#2B6CB0', fontWeight: 700, marginBottom: '0.6rem' }}>
            <HeartHandshake size={20} />
            <h2 style={{ fontSize: '1.15rem', color: '#2B6CB0' }}>When to Call Mental Health Helplines (14416)</h2>
          </div>
          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: '#4A5568', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <li>Extreme feelings of loneliness, anxiety, despair, or panic attacks</li>
            <li>Struggling with intense thoughts of self-harm and needing to talk</li>
            <li>Academic, exam, or career stress breakdown</li>
            <li>Needing emotional support and compassionate listening</li>
          </ul>
        </div>
      </div>

      {/* Verified Official Emergency Numbers List */}
      <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: '#1A202C' }}>
        Verified Official Emergency Support Numbers
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3.5rem' }}>
        {emergencyContacts.map((contact, idx) => (
          <div key={idx} className="card" style={{ padding: '1.75rem', border: '1.5px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <div>
                <span className="badge badge-emergency" style={{ marginBottom: '0.4rem' }}>
                  {contact.category}
                </span>
                <h3 style={{ fontSize: '1.35rem', color: '#1A202C' }}>
                  {contact.name}
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {contact.tollFree && (
                  <span className="badge badge-tollfree">Toll-Free</span>
                )}
                <span className="badge badge-verified">
                  <CheckCircle2 size={13} /> {contact.hours}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.94rem', color: '#4A5568', marginBottom: '1rem', lineHeight: 1.6 }}>
              {contact.description}
            </p>

            <div style={{ background: '#F7FAFC', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-primary-light)', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
              <strong>When to call:</strong> {contact.whenToCall}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={`tel:${contact.number.replace(/[^0-9+]/g, '')}`}
                  className="btn btn-call"
                  style={{ textDecoration: 'none', fontSize: '1.1rem', fontWeight: 700 }}
                >
                  <Phone size={18} /> Dial {contact.number}
                </a>
                {contact.alternate && (
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Alternate: {contact.alternate}
                  </span>
                )}
              </div>

              <a
                href={contact.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.82rem', color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
              >
                Source: {contact.sourceName} <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Immediate Safety Plan Steps */}
      <div className="card" style={{ background: '#F8FAFC', padding: '2rem' }}>
        <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
          Steps to Keep Yourself Safe Right Now
        </h3>
        <ol style={{ paddingLeft: '1.25rem', fontSize: '0.95rem', color: '#2D3748', display: 'flex', flexDirection: 'column', gap: '0.75rem', lineHeight: 1.6 }}>
          <li>
            <strong>Get to a safe physical space:</strong> Step away from dangerous items, roads, heights, or sharp objects. Move into a room with gentle light.
          </li>
          <li>
            <strong>Reach out to one person:</strong> Dial one of the helplines above (Tele-MANAS 14416 is free, toll-free, and confidential) or tell a trusted family member or friend: <em>"I am having a crisis and need you to stay with me right now."</em>
          </li>
          <li>
            <strong>Delay any decisions:</strong> Tell yourself: <em>"I do not need to solve everything today. I just need to get through the next 15 minutes safely."</em>
          </li>
          <li>
            <strong>Breathe slowly:</strong> Use our 4-7-8 relaxing breath guide on the home page or sip cool water slowly to help your nervous system regain equilibrium.
          </li>
        </ol>
      </div>
    </div>
  );
}
