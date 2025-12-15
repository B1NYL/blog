import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import './index.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const DEFAULT_AFFILIATIONS = [
  {
    id: 'aff-1',
    name: '한국디지털미디어고등학교',
    role: '학생',
    period: '2024 - Present',
    description: '소프트웨어 개발을 공부하며 프로젝트와 글을 기록하고 있습니다.'
  }
];

// 이모지 피커 컴포넌트
function EmojiPicker({ onSelect, onClose }) {
  const emojiCategories = {
    '자주 사용': ['📱', '💻', '🖥️', '⌨️', '🖱️', '🖨️', '📷', '📹', '🎮', '🕹️', '🎯', '🎨'],
    '프로젝트': ['🚀', '⚡', '🔥', '✨', '💡', '🎯', '📊', '📈', '💼', '🏆', '🎓', '📚'],
    '개발': ['💻', '🖥️', '📱', '🌐', '🔧', '⚙️', '🛠️', '🔌', '💾', '📡', '🔐', '🗄️'],
    '디자인': ['🎨', '🖌️', '✏️', '📐', '🖍️', '🎭', '🌈', '💫', '⭐', '🌟', '✨', '💎'],
    '비즈니스': ['💼', '📊', '📈', '💰', '💳', '🏦', '🏢', '📞', '📧', '📋', '📝', '📄'],
    '교육': ['📚', '📖', '📕', '📗', '📘', '📙', '📓', '📔', '📒', '🎓', '✏️', '📝'],
    '아이콘': ['❤️', '💙', '💚', '💛', '🧡', '💜', '🖤', '🤍', '🤎', '💖', '💗', '💓'],
    '기호': ['✅', '❌', '⭕', '🔴', '🟢', '🟡', '🔵', '🟣', '⚪', '⚫', '🟤', '⬛'],
    '날씨': ['☀️', '⛅', '☁️', '🌤️', '🌥️', '🌦️', '🌧️', '⛈️', '🌩️', '❄️', '🌨️', '🌈'],
    '음식': ['🍕', '🍔', '🍟', '🌭', '🍿', '🧋', '☕', '🍰', '🎂', '🍪', '🍩', '🧁'],
    '스포츠': ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥊', '⛳'],
    '동물': ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮']
  };

  const [activeCategory, setActiveCategory] = useState('자주 사용');

  return (
    <div className="emoji-picker-overlay" onClick={onClose}>
      <div className="emoji-picker" onClick={(e) => e.stopPropagation()}>
        <div className="emoji-picker-header">
          <h3>이모지 선택</h3>
          <button className="emoji-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="emoji-categories">
          {Object.keys(emojiCategories).map(category => (
            <button
              key={category}
              className={`emoji-category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="emoji-grid">
          {emojiCategories[activeCategory].map((emoji, index) => (
            <button
              key={index}
              className="emoji-item"
              onClick={() => {
                onSelect(emoji);
                onClose();
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 메인 레이아웃 컴포넌트
function Layout({ children, isDark, setIsDark }) {
  const location = useLocation();
  
  const getActivePage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path.startsWith('/blog')) return 'blog';
    if (path.startsWith('/admin')) return 'admin';
    return path.substring(1);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">BINYL</span>
          </Link>
          
          <div className="nav-menu">
            <Link to="/" className={getActivePage() === 'home' ? 'active' : ''}>
              Home
            </Link>
            <Link to="/about" className={getActivePage() === 'about' ? 'active' : ''}>
              About
            </Link>
            <Link to="/projects" className={getActivePage() === 'projects' ? 'active' : ''}>
              Projects
            </Link>
            <Link to="/blog" className={getActivePage() === 'blog' ? 'active' : ''}>
              Writes
            </Link>
            <Link to="/contact" className={getActivePage() === 'contact' ? 'active' : ''}>
              Contact
            </Link>
          </div>

          <button className="theme-toggle" onClick={() => setIsDark(!isDark)}>
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>

      {children}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>&copy; 2025 BINYL. All rights reserved.</p>
            <div className="social-links">
              <a href="https://github.com/B1NYL" className="social-link" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.instagram.com/jbin_09/" className="social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Home 페이지
function HomePage() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            👋<br />
            <span className="highlight">BINYL</span><br />
            황정빈입니다
          </h1>
          <p className="hero-description">
            열심히 사는 닝겐입니다.
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              프로젝트 보기
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              연락하기
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-avatar">
            <div className="avatar-circle">
              <span className="avatar-emoji">💻</span>
            </div>
            <div className="floating-elements">
              <span className="float-item" style={{top: '10%', left: '10%'}}>⚛️</span>
              <span className="float-item" style={{top: '20%', right: '15%'}}>🎨</span>
              <span className="float-item" style={{bottom: '20%', left: '5%'}}>🚀</span>
              <span className="float-item" style={{bottom: '15%', right: '10%'}}>✨</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// About 페이지
function AboutPage() {
  const [awards, setAwards] = useState([]);
  const [projectsCount, setProjectsCount] = useState(0);
  const [postsCount, setPostsCount] = useState(0);
  const [affiliations, setAffiliations] = useState(DEFAULT_AFFILIATIONS);

  const skills = {
    'Frontend': ['React', 'JavaScript', 'HTML/CSS'],
    'Backend': ['Node.js', 'Express', 'MongoDB'],
    'Tools': ['Git', 'GitHub', 'VS Code', 'Ubuntu']
  };

  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      try {
        const parsed = JSON.parse(savedProjects);
        setProjectsCount(parsed.length);
      } catch (error) {
        console.error('프로젝트 데이터를 불러오지 못했습니다.', error);
      }
    }

    const savedAffiliations = localStorage.getItem('affiliations');
    if (savedAffiliations) {
      try {
        setAffiliations(JSON.parse(savedAffiliations));
      } catch (error) {
        console.error('소속 정보를 불러오지 못했습니다.', error);
      }
    }

    const savedAwards = localStorage.getItem('awards');
    if (savedAwards) {
      setAwards(JSON.parse(savedAwards));
    }

    const fetchPosts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/posts`);
        if (!response.ok) throw new Error('Failed to fetch posts');
        const data = await response.json();
        setPostsCount(data.length);
      } catch (error) {
        console.error('블로그 글을 불러오지 못했습니다.', error);
      }
    };

    fetchPosts();
  }, []);

  return (
    <section id="about" className="section about-section page-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              한국디지털미디어고등학교 학생이구요
            </p>
            <p className="about-description">
              열심히 기술 배우고 있습니다.
            </p>
            
            <div className="stats">
              <div className="stat-item">
                <div className="stat-number">1-</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{projectsCount}</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{postsCount}</div>
                <div className="stat-label">Blog Posts</div>
              </div>
            </div>

            <div className="affiliation-section">
              <h3 className="subsection-title">🏫 소속</h3>
              <div className="affiliation-list">
                {affiliations.map((aff) => (
                  <div key={aff.id} className="affiliation-card">
                    <div className="affiliation-header">
                      <div className="affiliation-name">{aff.name}</div>
                      <span className="affiliation-period">{aff.period}</span>
                    </div>
                    <div className="affiliation-role">{aff.role}</div>
                    <p className="affiliation-desc">{aff.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="skills-section">
            <h3 className="skills-title">Skills</h3>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-category">
                <h4 className="skill-category-name">{category}</h4>
                <div className="skill-items">
                  {items.map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards Section */}
        {awards.length > 0 && (
          <div className="awards-section">
            <h3 className="subsection-title">🏆 Awards & Honors</h3>
            <div className="awards-list">
              {awards.map(award => (
                <div key={award.id} className="award-item">
                  <div className="award-icon">{award.icon || '🏆'}</div>
                  <div className="award-content">
                    <h4 className="award-title">{award.title}</h4>
                    <p className="award-organization">{award.organization}</p>
                    <p className="award-date">{award.date}</p>
                    {award.description && (
                      <p className="award-description">{award.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Projects 페이지
function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  return (
    <section id="projects" className="section projects-section page-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">열심히 한 내 자식들</p>
        
        {projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <h3>아직 프로젝트가 없습니다</h3>
            <p>주인장에게 문의하세요</p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-icon">{project.image}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                  View Project →
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Blog 목록 페이지
function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/posts`);
        if (!response.ok) throw new Error('Failed to fetch posts');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('블로그 글을 불러오지 못했습니다.', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <section id="blog" className="section blog-section page-section">
      <div className="container">
        <h2 className="section-title">Writes</h2>
        <p className="section-subtitle">찌끄립니다</p>
        
        {isLoading ? (
          <div className="empty-state">
            <div className="empty-icon">⏳</div>
            <h3>불러오는 중...</h3>
            <p>잠시만 기다려주세요</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>아직 작성한 글이 없습니다</h3>
            <p>주인장에게 문의하세요</p>
          </div>
        ) : (
          <div className="blog-grid">
            {posts.map(post => (
              <article key={post.id} className="blog-card">
                <div className="blog-header">
                  <div className="blog-categories">
                    {(post.categories || [post.category]).map(cat => (
                      <span key={cat} className="blog-category">{cat}</span>
                    ))}
                  </div>
                  <span className="blog-date">{post.date}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="blog-link">
                  Read More →
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Blog 상세 페이지
function BlogDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/posts/${id}`);
        if (response.status === 404) {
          setPost(null);
          return;
        }
        if (!response.ok) throw new Error('Failed to fetch post');
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.error('포스트를 불러오지 못했습니다.', error);
        setPost(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (isLoading) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon">⏳</div>
            <h3>불러오는 중...</h3>
            <p>잠시만 기다려주세요</p>
          </div>
        </div>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="empty-state">
            <h3>포스트를 찾을 수 없습니다.</h3>
            <Link to="/blog" className="btn btn-primary">목록으로</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section blog-detail-section page-section">
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/blog')}>
          ← 목록으로 돌아가기
        </button>
        <article className="blog-detail">
          <div className="blog-detail-header">
            <div className="blog-categories">
              {(post.categories || [post.category]).map(cat => (
                <span key={cat} className="blog-category">{cat}</span>
              ))}
            </div>
            <h1 className="blog-detail-title">{post.title}</h1>
            <span className="blog-date">{post.date}</span>
          </div>
          <div className="blog-detail-content">
            {post.content.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

// Contact 페이지
function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('메시지가 전송되었습니다! (데모)');
  };

  return (
    <section id="contact" className="section contact-section page-section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">개발자는 친구가 필요해요</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <h4>Email</h4>
                <p>zackal0812@gmail.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🐙</div>
              <div className="contact-details">
                <h4>GitHub</h4>
                <p>github.com/B1NYL</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" placeholder="이름" className="form-input" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="이메일" className="form-input" required />
            </div>
            <div className="form-group">
              <textarea placeholder="메시지" className="form-textarea" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// Test 페이지 - 실력 뽐내기
function TestPage() {
  const [typedText, setTypedText] = useState('');
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [particles, setParticles] = useState([]);
  const [counter, setCounter] = useState(0);
  const [glitchActive, setGlitchActive] = useState(false);

  const fullText = "console.log('Welcome to my playground! 🎮')";
  
  const skills = [
    { name: 'React', level: 90, color: '#61dafb' },
    { name: 'JavaScript', level: 85, color: '#f7df1e' },
    { name: 'TypeScript', level: 80, color: '#3178c6' },
    { name: 'Node.js', level: 75, color: '#68a063' },
    { name: 'CSS/SASS', level: 88, color: '#cc6699' },
    { name: 'Git', level: 82, color: '#f05032' }
  ];


  const features = [
    { icon: '⚡', title: 'Performance', desc: 'Lightning Fast', color: 'from-yellow-500 to-orange-500' },
    { icon: '🔥', title: 'Modern Stack', desc: 'Latest Tech', color: 'from-red-500 to-pink-500' },
    { icon: '🎯', title: 'Focused', desc: 'Detail Oriented', color: 'from-green-500 to-emerald-500' }
  ];

  // 타이핑 효과
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // 파티클 생성
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // 스크롤 감지
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setSkillsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 카운터 애니메이션
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => (prev >= 100 ? 0 : prev + 1));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // 랜덤 글리치 효과
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 5000);
    return () => clearInterval(glitchInterval);
  }, []);

  // 3D 카드 마우스 이벤트 (새로운 방식)
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    
    card.style.setProperty('--rotateX', `${rotateX}deg`);
    card.style.setProperty('--rotateY', `${rotateY}deg`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--rotateX', '0deg');
    card.style.setProperty('--rotateY', '0deg');
  };

  return (
    <section className="test-page">
      {/* Particles Background */}
      <div className="particles-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="gradient-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div className="container test-container">
        {/* Hero Section with Glitch */}
        <div className="test-hero">
          <h1 className={`test-title ${glitchActive ? 'glitch' : ''}`} data-text="PLAYGROUND">
            PLAYGROUND
          </h1>
          <div className="typing-container">
            <code className="typing-text">{typedText}</code>
            <span className="cursor">|</span>
          </div>
          <div className="hero-stats">
            <div className="stat-box">
              <div className="stat-value">{counter}%</div>
              <div className="stat-label">Creativity</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{Math.floor(counter * 0.9)}%</div>
              <div className="stat-label">Innovation</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{Math.floor(counter * 1.1) % 100}%</div>
              <div className="stat-label">Passion</div>
            </div>
          </div>
        </div>

        {/* Interactive 3D Cards */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card-3d"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className={`card-gradient bg-gradient-to-br ${feature.color}`}></div>
              <div className="card-content-3d">
                <div className="card-icon-3d">{feature.icon}</div>
                <h3 className="card-title-3d">{feature.title}</h3>
                <p className="card-desc-3d">{feature.desc}</p>
              </div>
              <div className="card-shine"></div>
            </div>
          ))}
        </div>

        {/* Animated Skills */}
        <div className={`skills-showcase ${skillsVisible ? 'visible' : ''}`}>
          <h2 className="section-title-fancy">
            <span className="title-line"></span>
            SKILLS MATRIX
            <span className="title-line"></span>
          </h2>
          <div className="skills-grid-fancy">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item-fancy" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="skill-header-fancy">
                  <span className="skill-name-fancy">{skill.name}</span>
                  <span className="skill-percent-fancy">{skill.level}%</span>
                </div>
                <div className="skill-bar-container">
                  <div 
                    className="skill-bar-fill"
                    style={{ 
                      width: skillsVisible ? `${skill.level}%` : '0%',
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
                      boxShadow: `0 0 20px ${skill.color}66`
                    }}
                  >
                    <div className="skill-bar-glow" style={{ background: skill.color }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code Editor Style Section */}
        <div className="code-showcase">
          <div className="code-editor">
            <div className="code-header">
              <div className="code-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <span className="code-title">portfolio.js</span>
            </div>
            <div className="code-body">
              <pre className="code-content">
                <code>
{`const developer = {
  name: 'BINYL',
  skills: ['React', 'JavaScript', 'Design'],
  passion: Infinity,
  
  code: function() {
    while (alive) {
      eat();
      sleep();
      code();
      repeat();
    }
  },
  
  motto: "Keep learning, keep building! 🚀"
};

developer.code();`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Interactive Hover Cards */}
        <div className="hover-cards-section">
          <h2 className="section-title-fancy">INTERACTIVE SHOWCASE</h2>
          <div className="hover-cards-grid">
            <div className="hover-card hover-card-1">
              <div className="hover-card-inner">
                <div className="hover-card-front">
                  <div className="hover-icon">🎮</div>
                  <h3>Hover Me!</h3>
                </div>
                <div className="hover-card-back">
                  <h3>Smooth Animations</h3>
                  <p>Built with pure CSS</p>
                </div>
              </div>
            </div>
            <div className="hover-card hover-card-2">
              <div className="hover-card-inner">
                <div className="hover-card-front">
                  <div className="hover-icon">✨</div>
                  <h3>Interactive</h3>
                </div>
                <div className="hover-card-back">
                  <h3>3D Transforms</h3>
                  <p>No libraries needed</p>
                </div>
              </div>
            </div>
            <div className="hover-card hover-card-3">
              <div className="hover-card-inner">
                <div className="hover-card-front">
                  <div className="hover-icon">🔥</div>
                  <h3>Modern</h3>
                </div>
                <div className="hover-card-back">
                  <h3>Latest Tech</h3>
                  <p>Always learning</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Neon Sign */}
        <div className="neon-section">
          <h2 className="neon-text" data-text="BUILT WITH PASSION">
            BUILT WITH PASSION
          </h2>
          <p className="neon-subtitle">Every pixel, every line of code matters 💎</p>
        </div>

      </div>
    </section>
  );
}

// Admin 페이지
function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('projects');
  
  // 프로젝트 상태
  const [projects, setProjects] = useState([]);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectEmoji, setProjectEmoji] = useState('📦');
  const [showProjectEmojiPicker, setShowProjectEmojiPicker] = useState(false);
  const [selectedTechStack, setSelectedTechStack] = useState([]);
  const [customTech, setCustomTech] = useState('');
  const [showCustomTechInput, setShowCustomTechInput] = useState(false);
  
  // 블로그 상태
  const [posts, setPosts] = useState([]);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  
  // 수상 상태
  const [awards, setAwards] = useState([]);
  const [showAwardModal, setShowAwardModal] = useState(false);
  const [editingAward, setEditingAward] = useState(null);
  const [awardEmoji, setAwardEmoji] = useState('🏆');
  const [showAwardEmojiPicker, setShowAwardEmojiPicker] = useState(false);

  // 소속 상태
  const [affiliations, setAffiliations] = useState([]);
  const [showAffiliationModal, setShowAffiliationModal] = useState(false);
  const [editingAffiliation, setEditingAffiliation] = useState(null);

  const ADMIN_PASSWORD = 'admin123';

  // 기술 스택 목록
  const techStackList = [
    // Frontend
    'React', 'Vue', 'Angular', 'Next.js', 'Svelte',
    'JavaScript', 'TypeScript', 'HTML/CSS', 'Tailwind CSS', 'Bootstrap',
    // Backend
    'Node.js', 'Express', 'NestJS', 'Django', 'Flask', 'FastAPI',
    'Spring Boot', 'Ruby on Rails', 'PHP', 'Laravel',
    // Database
    'MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Firebase',
    // Mobile
    'React Native', 'Flutter', 'Swift', 'Kotlin',
    // DevOps & Tools
    'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure',
    'Git', 'GitHub', 'GitLab', 'Jenkins', 'CI/CD',
    // Languages
    'Python', 'Java', 'C++', 'C#', 'Go', 'Rust',
    // Other
    'GraphQL', 'REST API', 'WebSocket', 'Webpack', 'Vite',
    'Other'
  ];

  // 블로그 카테고리 목록
  const techCategories = [
    'React', 'JavaScript', 'HTML/CSS', 'TypeScript', 'CSS',
    'Node.js', 'Express', 'MongoDB', 'Python',
    'Git', 'GitHub', 'VS Code', 'Ubuntu',
    'Algorithm', 'Data Structure', 'DevOps', 'Design', 'Other'
  ];

  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  const fetchBlogPosts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/posts`);
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();
      setPosts(data);
      return data;
    } catch (error) {
      console.error('블로그 글을 불러오지 못했습니다.', error);
      alert('블로그 글을 불러오지 못했습니다. 서버를 확인해주세요.');
      return [];
    }
  };

  const loadData = async () => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) setProjects(JSON.parse(savedProjects));
    
    await fetchBlogPosts();
    
    const savedAwards = localStorage.getItem('awards');
    if (savedAwards) setAwards(JSON.parse(savedAwards));

    const savedAffiliations = localStorage.getItem('affiliations');
    if (savedAffiliations) {
      try {
        setAffiliations(JSON.parse(savedAffiliations));
      } catch (error) {
        console.error('소속 정보를 불러오지 못했습니다.', error);
        setAffiliations(DEFAULT_AFFILIATIONS);
      }
    } else {
      setAffiliations(DEFAULT_AFFILIATIONS);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('adminAuth', 'true');
      await loadData();
    } else {
      alert('비밀번호가 틀렸습니다!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('adminAuth');
    setPassword('');
  };

  // 기술 스택 선택 핸들러
  const handleTechClick = (tech) => {
    if (tech === 'Other') {
      setShowCustomTechInput(!showCustomTechInput);
    } else {
      if (selectedTechStack.includes(tech)) {
        setSelectedTechStack(selectedTechStack.filter(t => t !== tech));
      } else {
        setSelectedTechStack([...selectedTechStack, tech]);
      }
    }
  };

  // 커스텀 기술 추가
  const handleAddCustomTech = () => {
    if (customTech.trim()) {
      const trimmedTech = customTech.trim();
      if (!selectedTechStack.includes(trimmedTech)) {
        setSelectedTechStack([...selectedTechStack, trimmedTech]);
      }
      setCustomTech('');
      setShowCustomTechInput(false);
    }
  };

  // 선택된 기술 제거
  const handleRemoveTech = (tech) => {
    setSelectedTechStack(selectedTechStack.filter(t => t !== tech));
  };

  // 카테고리 선택 핸들러
  const handleCategoryClick = (category) => {
    if (category === 'Other') {
      setShowCustomInput(!showCustomInput);
    } else {
      if (selectedCategories.includes(category)) {
        setSelectedCategories(selectedCategories.filter(c => c !== category));
      } else {
        setSelectedCategories([...selectedCategories, category]);
      }
    }
  };

  // 커스텀 카테고리 추가
  const handleAddCustomCategory = () => {
    if (customCategory.trim()) {
      const trimmedCategory = customCategory.trim();
      if (!selectedCategories.includes(trimmedCategory)) {
        setSelectedCategories([...selectedCategories, trimmedCategory]);
      }
      setCustomCategory('');
      setShowCustomInput(false);
    }
  };

  // 선택된 카테고리 제거
  const handleRemoveCategory = (category) => {
    setSelectedCategories(selectedCategories.filter(c => c !== category));
  };

  // 프로젝트 관리
  const handleAddProject = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    if (selectedTechStack.length === 0) {
      alert('최소 1개 이상의 기술 스택을 선택해주세요!');
      return;
    }
    
    const newProject = {
      id: editingProject ? editingProject.id : Date.now().toString(),
      title: formData.get('title'),
      description: formData.get('description'),
      tech: selectedTechStack,
      image: projectEmoji,
      link: formData.get('link') || '#'
    };

    let updatedProjects;
    if (editingProject) {
      updatedProjects = projects.map(p => p.id === editingProject.id ? newProject : p);
    } else {
      updatedProjects = [...projects, newProject];
    }

    setProjects(updatedProjects);
    localStorage.setItem('projects', JSON.stringify(updatedProjects));
    setShowProjectModal(false);
    setEditingProject(null);
    setProjectEmoji('📦');
    setSelectedTechStack([]);
    setCustomTech('');
    setShowCustomTechInput(false);
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      const updatedProjects = projects.filter(p => p.id !== id);
      setProjects(updatedProjects);
      localStorage.setItem('projects', JSON.stringify(updatedProjects));
    }
  };

  // 블로그 관리
  const handleAddPost = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    if (selectedCategories.length === 0) {
      alert('최소 1개 이상의 카테고리를 선택해주세요!');
      return;
    }
    
    const payload = {
      id: editingPost?.id,
      title: formData.get('title'),
      categories: selectedCategories,
      category: selectedCategories[0],
      excerpt: formData.get('excerpt'),
      content: formData.get('content'),
      date: editingPost?.date || new Date().toISOString().split('T')[0].replace(/-/g, '.')
    };

    try {
      const response = await fetch(
        editingPost ? `${API_BASE_URL}/api/posts/${editingPost.id}` : `${API_BASE_URL}/api/posts`,
        {
          method: editingPost ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) throw new Error('Failed to save post');
      const savedPost = await response.json();

      const updatedPosts = editingPost
        ? posts.map(p => (p.id === savedPost.id ? savedPost : p))
        : [savedPost, ...posts];

      setPosts(updatedPosts);
      setShowBlogModal(false);
      setEditingPost(null);
      setSelectedCategories([]);
      setCustomCategory('');
      setShowCustomInput(false);
    } catch (error) {
      console.error('블로그 글 저장에 실패했습니다.', error);
      alert('블로그 글 저장에 실패했습니다. 서버 상태를 확인해주세요.');
    }
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/posts/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete post');
      setPosts(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('블로그 글 삭제에 실패했습니다.', error);
      alert('블로그 글 삭제에 실패했습니다. 서버 상태를 확인해주세요.');
    }
  };

  // 수상 관리
  const handleAddAward = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const newAward = {
      id: editingAward ? editingAward.id : Date.now().toString(),
      title: formData.get('title'),
      organization: formData.get('organization'),
      date: formData.get('date'),
      description: formData.get('description'),
      icon: awardEmoji
    };

    let updatedAwards;
    if (editingAward) {
      updatedAwards = awards.map(a => a.id === editingAward.id ? newAward : a);
    } else {
      updatedAwards = [...awards, newAward];
    }

    updatedAwards.sort((a, b) => new Date(b.date) - new Date(a.date));

    setAwards(updatedAwards);
    localStorage.setItem('awards', JSON.stringify(updatedAwards));
    setShowAwardModal(false);
    setEditingAward(null);
    setAwardEmoji('🏆');
  };

  const handleDeleteAward = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      const updatedAwards = awards.filter(a => a.id !== id);
      setAwards(updatedAwards);
      localStorage.setItem('awards', JSON.stringify(updatedAwards));
    }
  };

  // 소속 관리
  const handleAddAffiliation = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newAffiliation = {
      id: editingAffiliation ? editingAffiliation.id : Date.now().toString(),
      name: formData.get('name'),
      role: formData.get('role'),
      period: formData.get('period'),
      description: formData.get('description')
    };

    let updatedAffiliations;
    if (editingAffiliation) {
      updatedAffiliations = affiliations.map(a => a.id === editingAffiliation.id ? newAffiliation : a);
    } else {
      updatedAffiliations = [...affiliations, newAffiliation];
    }

    setAffiliations(updatedAffiliations);
    localStorage.setItem('affiliations', JSON.stringify(updatedAffiliations));
    setShowAffiliationModal(false);
    setEditingAffiliation(null);
  };

  const handleDeleteAffiliation = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      const updatedAffiliations = affiliations.filter(a => a.id !== id);
      setAffiliations(updatedAffiliations);
      localStorage.setItem('affiliations', JSON.stringify(updatedAffiliations));
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="section page-section admin-login">
        <div className="container">
          <div className="login-container">
            <h2>🔐 Admin Login</h2>
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <input
                  type="password"
                  placeholder="비밀번호를 입력하세요"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                로그인
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-section admin-page">
      <div className="container">
        <div className="admin-header">
          <h2 className="section-title">⚙️ Admin Dashboard</h2>
          <button className="btn btn-secondary" onClick={handleLogout}>
            로그아웃
          </button>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          <button
            className={`tab ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            📁 프로젝트 ({projects.length})
          </button>
          <button
            className={`tab ${activeTab === 'blog' ? 'active' : ''}`}
            onClick={() => setActiveTab('blog')}
          >
            📝 블로그 ({posts.length})
          </button>
          <button
            className={`tab ${activeTab === 'awards' ? 'active' : ''}`}
            onClick={() => setActiveTab('awards')}
          >
            🏆 수상 ({awards.length})
          </button>
          <button
            className={`tab ${activeTab === 'affiliations' ? 'active' : ''}`}
            onClick={() => setActiveTab('affiliations')}
          >
            🏫 소속 ({affiliations.length})
          </button>
        </div>

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="admin-content">
            <div className="admin-content-header">
              <h3>프로젝트 관리</h3>
              <button className="btn btn-primary" onClick={() => {
                setEditingProject(null);
                setProjectEmoji('📦');
                setSelectedTechStack([]);
                setCustomTech('');
                setShowCustomTechInput(false);
                setShowProjectModal(true);
              }}>
                + 프로젝트 추가
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="empty-state">
                <p>등록된 프로젝트가 없습니다</p>
              </div>
            ) : (
              <div className="admin-table">
                {projects.map(project => (
                  <div key={project.id} className="admin-table-row">
                    <div className="admin-row-content">
                      <span className="row-icon">{project.image}</span>
                      <div className="row-info">
                        <h4>{project.title}</h4>
                        <p>{project.description}</p>
                        <div className="row-tags">
                          {project.tech.map(tech => (
                            <span key={tech} className="mini-tag">{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="admin-row-actions">
                      <button className="btn-icon" onClick={() => {
                        setEditingProject(project);
                        setProjectEmoji(project.image);
                        setSelectedTechStack(project.tech);
                        setShowProjectModal(true);
                      }}>✏️</button>
                      <button className="btn-icon" onClick={() => handleDeleteProject(project.id)}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <div className="admin-content">
            <div className="admin-content-header">
              <h3>블로그 관리</h3>
              <button className="btn btn-primary" onClick={() => {
                setEditingPost(null);
                setSelectedCategories([]);
                setCustomCategory('');
                setShowCustomInput(false);
                setShowBlogModal(true);
              }}>
                + 글 작성
              </button>
            </div>

            {posts.length === 0 ? (
              <div className="empty-state">
                <p>작성된 글이 없습니다</p>
              </div>
            ) : (
              <div className="admin-table">
                {posts.map(post => (
                  <div key={post.id} className="admin-table-row">
                    <div className="admin-row-content">
                      <div className="row-info">
                        <div className="row-header">
                          <h4>{post.title}</h4>
                          <div className="mini-categories">
                            {(post.categories || [post.category]).map(cat => (
                              <span key={cat} className="mini-category">{cat}</span>
                            ))}
                          </div>
                        </div>
                        <p>{post.excerpt}</p>
                        <span className="row-date">{post.date}</span>
                      </div>
                    </div>
                    <div className="admin-row-actions">
                      <button className="btn-icon" onClick={() => {
                        setEditingPost(post);
                        setSelectedCategories(post.categories || [post.category]);
                        setShowBlogModal(true);
                      }}>✏️</button>
                      <button className="btn-icon" onClick={() => handleDeletePost(post.id)}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Awards Tab */}
        {activeTab === 'awards' && (
          <div className="admin-content">
            <div className="admin-content-header">
              <h3>수상 내역 관리</h3>
              <button className="btn btn-primary" onClick={() => {
                setEditingAward(null);
                setAwardEmoji('🏆');
                setShowAwardModal(true);
              }}>
                + 수상 추가
              </button>
            </div>

            {awards.length === 0 ? (
              <div className="empty-state">
                <p>등록된 수상 내역이 없습니다</p>
              </div>
            ) : (
              <div className="admin-table">
                {awards.map(award => (
                  <div key={award.id} className="admin-table-row">
                    <div className="admin-row-content">
                      <span className="row-icon">{award.icon || '🏆'}</span>
                      <div className="row-info">
                        <h4>{award.title}</h4>
                        <p>{award.organization}</p>
                        <span className="row-date">{award.date}</span>
                      </div>
                    </div>
                    <div className="admin-row-actions">
                      <button className="btn-icon" onClick={() => {
                        setEditingAward(award);
                        setAwardEmoji(award.icon || '🏆');
                        setShowAwardModal(true);
                      }}>✏️</button>
                      <button className="btn-icon" onClick={() => handleDeleteAward(award.id)}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Affiliations Tab */}
        {activeTab === 'affiliations' && (
          <div className="admin-content">
            <div className="admin-content-header">
              <h3>소속 관리</h3>
              <button className="btn btn-primary" onClick={() => {
                setEditingAffiliation(null);
                setShowAffiliationModal(true);
              }}>
                + 소속 추가
              </button>
            </div>

            {affiliations.length === 0 ? (
              <div className="empty-state">
                <p>등록된 소속이 없습니다</p>
              </div>
            ) : (
              <div className="admin-table">
                {affiliations.map(aff => (
                  <div key={aff.id} className="admin-table-row">
                    <div className="admin-row-content">
                      <div className="row-info">
                        <div className="row-header">
                          <h4>{aff.name}</h4>
                          <span className="mini-tag">{aff.period}</span>
                        </div>
                        <p className="row-date">{aff.role}</p>
                        {aff.description && <p className="row-description">{aff.description}</p>}
                      </div>
                    </div>
                    <div className="admin-row-actions">
                      <button className="btn-icon" onClick={() => {
                        setEditingAffiliation(aff);
                        setShowAffiliationModal(true);
                      }}>✏️</button>
                      <button className="btn-icon" onClick={() => handleDeleteAffiliation(aff.id)}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Project Modal */}
        {showProjectModal && (
          <div className="modal-overlay" onClick={() => {
            setShowProjectModal(false);
            setEditingProject(null);
            setProjectEmoji('📦');
            setSelectedTechStack([]);
            setCustomTech('');
            setShowCustomTechInput(false);
          }}>
            <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
              <h2>{editingProject ? '프로젝트 수정' : '새 프로젝트 추가'}</h2>
              <form onSubmit={handleAddProject}>
                <div className="form-group">
                  <label>프로젝트 이름</label>
                  <input type="text" name="title" className="form-input" defaultValue={editingProject?.title} required />
                </div>
                <div className="form-group">
                  <label>설명</label>
                  <textarea name="description" className="form-textarea" rows="3" defaultValue={editingProject?.description} required></textarea>
                </div>
                <div className="form-group">
                  <label>기술 스택 (여러 개 선택 가능)</label>
                  <div className="category-selector">
                    {techStackList.map(tech => (
                      <button
                        key={tech}
                        type="button"
                        className={`category-tag ${
                          tech === 'Other' 
                            ? (showCustomTechInput ? 'selected' : '') 
                            : (selectedTechStack.includes(tech) ? 'selected' : '')
                        }`}
                        onClick={() => handleTechClick(tech)}
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                  
                  {/* Custom Tech Input */}
                  {showCustomTechInput && (
                    <div className="custom-category-input">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="커스텀 기술 입력"
                        value={customTech}
                        onChange={(e) => setCustomTech(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomTech();
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-small"
                        onClick={handleAddCustomTech}
                      >
                        추가
                      </button>
                    </div>
                  )}

                  {selectedTechStack.length > 0 && (
                    <div className="selected-categories-preview">
                      <span>선택된 기술: </span>
                      {selectedTechStack.map(tech => (
                        <span key={tech} className="selected-badge">
                          {tech}
                          <button
                            type="button"
                            className="remove-badge"
                            onClick={() => handleRemoveTech(tech)}
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label>아이콘 (이모지)</label>
                  <div className="emoji-input-wrapper">
                    <input 
                      type="text" 
                      className="form-input emoji-display" 
                      value={projectEmoji}
                      readOnly
                    />
                    <button 
                      type="button" 
                      className="btn btn-secondary btn-emoji"
                      onClick={() => setShowProjectEmojiPicker(true)}
                    >
                      이모지 선택
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label>프로젝트 링크</label>
                  <input type="url" name="link" className="form-input" placeholder="https://..." defaultValue={editingProject?.link} />
                </div>
                <div className="modal-buttons">
                  <button type="submit" className="btn btn-primary">{editingProject ? '수정' : '추가'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => {
                    setShowProjectModal(false);
                    setEditingProject(null);
                    setProjectEmoji('📦');
                    setSelectedTechStack([]);
                    setCustomTech('');
                    setShowCustomTechInput(false);
                  }}>취소</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Blog Modal */}
        {showBlogModal && (
          <div className="modal-overlay" onClick={() => {
            setShowBlogModal(false);
            setEditingPost(null);
            setSelectedCategories([]);
            setCustomCategory('');
            setShowCustomInput(false);
          }}>
            <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
              <h2>{editingPost ? '글 수정' : '새 글 작성'}</h2>
              <form onSubmit={handleAddPost}>
                <div className="form-group">
                  <label>제목</label>
                  <input type="text" name="title" className="form-input" defaultValue={editingPost?.title} required />
                </div>
                <div className="form-group">
                  <label>카테고리 (여러 개 선택 가능)</label>
                  <div className="category-selector">
                    {techCategories.map(category => (
                      <button
                        key={category}
                        type="button"
                        className={`category-tag ${
                          category === 'Other' 
                            ? (showCustomInput ? 'selected' : '') 
                            : (selectedCategories.includes(category) ? 'selected' : '')
                        }`}
                        onClick={() => handleCategoryClick(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                  
                  {/* Custom Category Input */}
                  {showCustomInput && (
                    <div className="custom-category-input">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="커스텀 카테고리 입력"
                        value={customCategory}
                        onChange={(e) => setCustomCategory(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomCategory();
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-small"
                        onClick={handleAddCustomCategory}
                      >
                        추가
                      </button>
                    </div>
                  )}

                  {selectedCategories.length > 0 && (
                    <div className="selected-categories-preview">
                      <span>선택된 카테고리: </span>
                      {selectedCategories.map(cat => (
                        <span key={cat} className="selected-badge">
                          {cat}
                          <button
                            type="button"
                            className="remove-badge"
                            onClick={() => handleRemoveCategory(cat)}
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label>요약</label>
                  <textarea name="excerpt" className="form-textarea" rows="2" defaultValue={editingPost?.excerpt} required></textarea>
                </div>
                <div className="form-group">
                  <label>내용</label>
                  <textarea name="content" className="form-textarea" rows="10" defaultValue={editingPost?.content} required></textarea>
                </div>
                <div className="modal-buttons">
                  <button type="submit" className="btn btn-primary">{editingPost ? '수정' : '발행'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => {
                    setShowBlogModal(false);
                    setEditingPost(null);
                    setSelectedCategories([]);
                    setCustomCategory('');
                    setShowCustomInput(false);
                  }}>취소</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Award Modal */}
        {showAwardModal && (
          <div className="modal-overlay" onClick={() => {
            setShowAwardModal(false);
            setEditingAward(null);
            setAwardEmoji('🏆');
          }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{editingAward ? '수상 내역 수정' : '새 수상 내역 추가'}</h2>
              <form onSubmit={handleAddAward}>
                <div className="form-group">
                  <label>상 이름</label>
                  <input type="text" name="title" className="form-input" defaultValue={editingAward?.title} required />
                </div>
                <div className="form-group">
                  <label>주최 기관</label>
                  <input type="text" name="organization" className="form-input" defaultValue={editingAward?.organization} required />
                </div>
                <div className="form-group">
                  <label>수상 날짜</label>
                  <input type="date" name="date" className="form-input" defaultValue={editingAward?.date} required />
                </div>
                <div className="form-group">
                  <label>아이콘 (이모지)</label>
                  <div className="emoji-input-wrapper">
                    <input 
                      type="text" 
                      className="form-input emoji-display" 
                      value={awardEmoji}
                      readOnly
                    />
                    <button 
                      type="button" 
                      className="btn btn-secondary btn-emoji"
                      onClick={() => setShowAwardEmojiPicker(true)}
                    >
                      이모지 선택
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label>설명 (선택사항)</label>
                  <textarea name="description" className="form-textarea" rows="3" defaultValue={editingAward?.description}></textarea>
                </div>
                <div className="modal-buttons">
                  <button type="submit" className="btn btn-primary">{editingAward ? '수정' : '추가'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => {
                    setShowAwardModal(false);
                    setEditingAward(null);
                    setAwardEmoji('🏆');
                  }}>취소</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Affiliation Modal */}
        {showAffiliationModal && (
          <div className="modal-overlay" onClick={() => {
            setShowAffiliationModal(false);
            setEditingAffiliation(null);
          }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{editingAffiliation ? '소속 수정' : '새 소속 추가'}</h2>
              <form onSubmit={handleAddAffiliation}>
                <div className="form-group">
                  <label>기관/학교 이름</label>
                  <input type="text" name="name" className="form-input" defaultValue={editingAffiliation?.name} required />
                </div>
                <div className="form-group">
                  <label>역할/직책</label>
                  <input type="text" name="role" className="form-input" defaultValue={editingAffiliation?.role} required />
                </div>
                <div className="form-group">
                  <label>기간</label>
                  <input type="text" name="period" className="form-input" placeholder="예: 2024 - Present" defaultValue={editingAffiliation?.period} required />
                </div>
                <div className="form-group">
                  <label>설명 (선택사항)</label>
                  <textarea name="description" className="form-textarea" rows="3" defaultValue={editingAffiliation?.description}></textarea>
                </div>
                <div className="modal-buttons">
                  <button type="submit" className="btn btn-primary">{editingAffiliation ? '수정' : '추가'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => {
                    setShowAffiliationModal(false);
                    setEditingAffiliation(null);
                  }}>취소</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Emoji Pickers */}
        {showProjectEmojiPicker && (
          <EmojiPicker 
            onSelect={setProjectEmoji}
            onClose={() => setShowProjectEmojiPicker(false)}
          />
        )}

        {showAwardEmojiPicker && (
          <EmojiPicker 
            onSelect={setAwardEmoji}
            onClose={() => setShowAwardEmojiPicker(false)}
          />
        )}
      </div>
    </section>
  );
}

// 메인 App 컴포넌트
function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <Layout isDark={isDark} setIsDark={setIsDark}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/test" element={<TestPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
