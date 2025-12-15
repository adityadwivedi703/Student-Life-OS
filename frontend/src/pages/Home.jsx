import React from 'react';
import { Brain, Target, BookOpen, Heart, TrendingUp, Shield, Zap, Focus } from 'lucide-react';
import { SocialMediaChart, ProcrastinationChart, DistractionLevelsChart } from '../components/ChartComponents';

const Home = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="App">
      {/* Hero Section */}
      <section style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '64px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Abstract background image */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.08,
          zIndex: 0
        }}></div>
        
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="animate-fade-in">
            <h1 className="display-lg" style={{ marginBottom: '24px', maxWidth: '900px', margin: '0 auto' }}>
              A smarter system for students overwhelmed by studies, stress, and uncertainty.
            </h1>
            <p className="body-lg" style={{ marginTop: '24px', maxWidth: '700px', margin: '24px auto 0', color: 'var(--text-secondary)' }}>
              Student Life OS helps students regain focus, reduce mental overload, and gain clarity about what to do next — academically and personally.
            </p>
            
            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '48px', flexWrap: 'wrap' }}>
              <button 
                className="btn-primary" 
                onClick={() => scrollToSection('what-is-section')}
              >
                Explore the System
              </button>
              <a 
                href="https://forms.gle/3RAdujs4n3sMh4xp7"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Join Early Access
              </a>
            </div>
            
            <p className="body-sm" style={{ marginTop: '24px', color: 'var(--text-muted)', maxWidth: '600px', margin: '24px auto 0' }}>
              Student Life OS is in early development. Student feedback helps shape future versions.
            </p>
          </div>
        </div>
      </section>

      {/* The Student Problem */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="display-sm" style={{ textAlign: 'center', marginBottom: '48px' }}>The Student Reality</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="feature-card">
              <div style={{ width: '48px', height: '48px', background: 'var(--accent-bg)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Zap size={24} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Constant Distraction</h3>
              <p className="body-md">Students struggle to maintain focus due to endless digital distractions, making it difficult to engage deeply with academic work.</p>
            </div>
            
            <div className="feature-card">
              <div style={{ width: '48px', height: '48px', background: 'var(--accent-bg)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Target size={24} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Career Confusion</h3>
              <p className="body-md">Many students feel uncertain about their academic and career direction, unsure of what steps to take next.</p>
            </div>
            
            <div className="feature-card">
              <div style={{ width: '48px', height: '48px', background: 'var(--accent-bg)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Heart size={24} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Exam Anxiety</h3>
              <p className="body-md">Exam pressure leads to stress, overthinking, and mental overload, affecting both performance and well-being.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Research-Backed Reality Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 className="display-sm" style={{ textAlign: 'center', marginBottom: '16px' }}>Research-Backed Student Reality</h2>
          <p className="body-md" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 64px', color: 'var(--text-muted)' }}>
            Understanding the challenges students face through academic research and global surveys.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', marginBottom: '48px' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
              <SocialMediaChart />
            </div>
            
            <div style={{ background: 'var(--bg-secondary)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
              <ProcrastinationChart />
            </div>
            
            <div style={{ background: 'var(--bg-secondary)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
              <DistractionLevelsChart />
            </div>
          </div>
          
          {/* Data Transparency Note */}
          <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-subtle)', maxWidth: '900px', margin: '0 auto' }}>
            <p className="body-sm" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              <strong>Data Transparency:</strong> These visualizations are based on insights from academic research and global student surveys on digital distraction, procrastination, and academic stress. The graphs are designed to communicate trends clearly, not to claim exact numerical measurements.
            </p>
          </div>
          
          {/* CTA to explore solution */}
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button 
              className="btn-primary"
              onClick={() => scrollToSection('what-is-section')}
            >
              Discover the Solution
            </button>
          </div>
        </div>
      </section>

      {/* What is Student Life OS */}
      <section id="what-is-section" style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="display-sm" style={{ marginBottom: '24px' }}>What is Student Life OS?</h2>
            <p className="body-lg" style={{ marginBottom: '32px' }}>
              Student Life OS is a clarity-first system designed specifically for students who feel overwhelmed.
            </p>
            <div style={{ textAlign: 'left', marginTop: '48px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--accent-bg)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Brain size={20} color="var(--accent-primary)" />
                </div>
                <div>
                  <h3 className="h3" style={{ marginBottom: '8px' }}>Clarity-First Approach</h3>
                  <p className="body-md">Not another productivity app. This system helps students think better, not just do more.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--accent-bg)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Shield size={20} color="var(--accent-primary)" />
                </div>
                <div>
                  <h3 className="h3" style={{ marginBottom: '8px' }}>Structure Without Pressure</h3>
                  <p className="body-md">Provides calm structure and guidance without overwhelming students with more tasks.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--accent-bg)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Focus size={20} color="var(--accent-primary)" />
                </div>
                <div>
                  <h3 className="h3" style={{ marginBottom: '8px' }}>Real-World Usefulness</h3>
                  <p className="body-md">Designed for practical application in daily student life, not theoretical concepts.</p>
                </div>
              </div>
            </div>
            
            {/* CTA to modules */}
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <button 
                className="btn-primary"
                onClick={() => scrollToSection('focus-section')}
              >
                Explore System Modules
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Focus & Productivity Module */}
      <section id="focus-section" style={{ padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        {/* Abstract background */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40%',
          height: '100%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1504548840739-580b10ae7715)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.05,
          zIndex: 0
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '56px', height: '56px', background: 'var(--accent-bg)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={28} color="var(--accent-primary)" />
              </div>
              <h2 className="display-sm">Focus & Productivity</h2>
            </div>
            <p className="body-lg" style={{ marginBottom: '32px' }}>Breaking procrastination cycles and building sustainable study routines.</p>
            
            <div style={{ display: 'grid', gap: '24px' }}>
              <div 
                className="feature-card"
                style={{ cursor: 'pointer' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Break Procrastination Cycles</h3>
                <p className="body-md">Learn practical techniques to overcome procrastination patterns and start taking action on important tasks.</p>
              </div>
              
              <div 
                className="feature-card"
                style={{ cursor: 'pointer' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Improve Daily Focus</h3>
                <p className="body-md">Develop consistent habits that enhance concentration and minimize digital distractions during study sessions.</p>
              </div>
              
              <div 
                className="feature-card"
                style={{ cursor: 'pointer' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Build Sustainable Routines</h3>
                <p className="body-md">Create realistic study schedules that work with your energy levels and lifestyle, not against them.</p>
              </div>
            </div>
            
            {/* Module CTA */}
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <button 
                className="btn-primary"
                onClick={() => scrollToSection('career-section')}
              >
                Explore Career Clarity Module
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Career Clarity Module */}
      <section id="career-section" style={{ padding: '80px 0', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
        {/* Abstract background */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40%',
          height: '100%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1678719295944-66a262451fed)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.04,
          zIndex: 0
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '56px', height: '56px', background: 'var(--accent-bg)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Target size={28} color="var(--accent-primary)" />
              </div>
              <h2 className="display-sm">Career Clarity</h2>
            </div>
            <p className="body-lg" style={{ marginBottom: '32px' }}>Reducing confusion about academic and career decisions through guided thinking.</p>
            
            <div style={{ display: 'grid', gap: '24px' }}>
              <div 
                className="feature-card"
                style={{ cursor: 'pointer', background: 'var(--bg-primary)' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Understand Your Current Stage</h3>
                <p className="body-md">Gain perspective on where you are in your academic journey and what naturally comes next.</p>
              </div>
              
              <div 
                className="feature-card"
                style={{ cursor: 'pointer', background: 'var(--bg-primary)' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Think Clearly About Future Paths</h3>
                <p className="body-md">Explore different options and possibilities without pressure, making informed decisions at your own pace.</p>
              </div>
              
              <div 
                className="feature-card"
                style={{ cursor: 'pointer', background: 'var(--bg-primary)' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Guided Decision-Making</h3>
                <p className="body-md">Receive structured guidance that helps clarify thoughts, not forced recommendations or rigid paths.</p>
              </div>
            </div>
            
            {/* Module CTA */}
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <button 
                className="btn-primary"
                onClick={() => scrollToSection('stress-section')}
              >
                Explore Stress & Mental Well-being Module
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stress & Mental Load Module */}
      <section id="stress-section" style={{ padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        {/* Abstract background */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40%',
          height: '100%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1587784587244-46deb679f499)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.05,
          zIndex: 0
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ width: '56px', height: '56px', background: 'var(--accent-bg)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Heart size={28} color="var(--accent-primary)" />
              </div>
              <h2 className="display-sm">Stress & Mental Well-being</h2>
            </div>
            <p className="body-lg" style={{ marginBottom: '32px' }}>Supporting students through exam stress, anxiety, and mental overload.</p>
            
            <div style={{ display: 'grid', gap: '24px' }}>
              <div 
                className="feature-card"
                style={{ cursor: 'pointer' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Manage Exam Stress</h3>
                <p className="body-md">Learn techniques to reduce anxiety during exam periods and maintain emotional balance under pressure.</p>
              </div>
              
              <div 
                className="feature-card"
                style={{ cursor: 'pointer' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Reduce Mental Overload</h3>
                <p className="body-md">Develop strategies to organize thoughts, prioritize effectively, and prevent overwhelm from multiple responsibilities.</p>
              </div>
              
              <div 
                className="feature-card"
                style={{ cursor: 'pointer' }}
                onClick={() => scrollToSection('what-is-section')}
              >
                <h3 className="h3" style={{ marginBottom: '12px' }}>Build Emotional Clarity</h3>
                <p className="body-md">Create calm structure that helps process emotions and maintain a healthier academic mindset.</p>
              </div>
            </div>
            
            {/* Module CTA */}
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <button 
                className="btn-primary"
                onClick={() => scrollToSection('impact-section')}
              >
                See Real-World Impact
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Impact */}
      <section id="impact-section" style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="display-sm" style={{ textAlign: 'center', marginBottom: '48px' }}>Why This Matters</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <TrendingUp size={32} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Better Focus</h3>
              <p className="body-md">Improved concentration and reduced distraction in daily academic work.</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Heart size={32} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Reduced Stress</h3>
              <p className="body-md">Lower anxiety levels and improved emotional well-being during exams.</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Brain size={32} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Clear Direction</h3>
              <p className="body-md">Greater clarity in academic and career decision-making processes.</p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', background: 'var(--accent-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <BookOpen size={32} color="var(--accent-primary)" />
              </div>
              <h3 className="h3" style={{ marginBottom: '12px' }}>Healthier Mindset</h3>
              <p className="body-md">A more balanced and sustainable approach to academic life.</p>
            </div>
          </div>
          
          {/* Early Access CTA Section */}
          <div style={{ 
            maxWidth: '700px', 
            margin: '80px auto 0', 
            textAlign: 'center',
            background: 'var(--bg-primary)',
            padding: '48px 32px',
            borderRadius: '16px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h3 className="h2" style={{ marginBottom: '16px' }}>Be Part of the Journey</h3>
            <p className="body-md" style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>
              Student Life OS is in early development. Student feedback helps shape future versions.
            </p>
            <a 
              href="https://forms.gle/3RAdujs4n3sMh4xp7"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              Join Early Access
            </a>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto', background: 'var(--bg-secondary)', padding: '48px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
            <h2 className="h2" style={{ marginBottom: '8px' }}>Aditya Dwivedi</h2>
            <p className="body-sm" style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Founder, Student Life OS</p>
            
            <div className="body-md" style={{ lineHeight: '1.8' }}>
              <p style={{ marginBottom: '16px' }}>
                As a student myself, I observed how many students struggle daily with focus, procrastination, and anxiety — often amplified by constant digital distractions and academic pressure. Research consistently shows a strong relationship between excessive digital engagement, reduced concentration, and increased academic stress among students.
              </p>
              <p style={{ marginBottom: '16px' }}>
                Student Life OS was created to address these challenges through structure, clarity, and thoughtful guidance. This platform is not about doing more — it is about thinking better, reducing mental overload, and helping students move forward with confidence.
              </p>
              <p>
                The goal is simple: to support students with a system designed for clarity, not chaos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="display-sm" style={{ textAlign: 'center', marginBottom: '48px' }}>Get in Touch</h2>
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ background: 'var(--bg-primary)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-subtle)', marginBottom: '24px' }}>
              <p className="body-sm" style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Email</p>
              <a href="mailto:adityadwivedi0581@gmail.com" className="body-lg" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>adityadwivedi0581@gmail.com</a>
            </div>
            
            <div style={{ background: 'var(--bg-primary)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
              <p className="body-sm" style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Phone</p>
              <a href="tel:+919326351137" className="body-lg" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>+91 9326351137</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '48px 0', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <p className="body-md" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            Student Life OS — Designed for clarity, not chaos.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;