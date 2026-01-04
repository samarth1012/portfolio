import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Download, Menu, X, ExternalLink, Award, Briefcase, GraduationCap, Code, ChevronRight, Sparkles, Brain, Database, Cpu, Zap, TrendingUp, Target, Users, CheckCircle, Star, Rocket, Box, Globe, FileText, BarChart3, DollarSign, Home } from 'lucide-react';

const ResumeWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    "GenAI & LLMs": {
      icon: Brain,
      color: "from-purple-500 to-pink-500",
      items: ["Large Language Models (LLMs)", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "LangChain", "LangGraph", "CrewAI", "Ollama", "Context Window Management"]
    },
    "Backend & APIs": {
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      items: ["Python", "FastAPI", "REST APIs", "Pydantic", "SQLAlchemy", "Aider-style AI Coding"]
    },
    "Data Science & ML": {
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-500",
      items: ["Data Preprocessing", "EDA", "Feature Engineering", "Model Evaluation", "Linear Regression", "NLP Basics", "Pandas", "NumPy", "scikit-learn"]
    },
    "Databases & DevOps": {
      icon: Database,
      color: "from-orange-500 to-red-500",
      items: ["SQL", "PostgreSQL", "SQLAlchemy", "Docker", "Docker Compose", "Git", "GitHub", "GitLab"]
    },
    "Visualization & Tools": {
      icon: BarChart3,
      color: "from-indigo-500 to-purple-500",
      items: ["Power BI", "Streamlit", "Data Visualization", "Architecture Diagrams (Kroki)"]
    }
  };

  const experience = [
    {
      company: "Rishabh Software",
      role: "Data Science Trainee",
      duration: "Jul 2025 - Present",
      location: "Vadodara, India",
      icon: Rocket,
      color: "from-purple-500 to-pink-500",
      achievements: [
        "Developed enterprise Generative AI systems using Large Language Models (LLMs) for code generation and review",
        "Implemented Retrieval-Augmented Generation (RAG) pipelines enabling context-aware responses from internal documentation",
        "Designed agent workflows and orchestration logic for multi-step GenAI tasks using LangChain and CrewAI",
        "Built backend APIs with FastAPI to support GenAI and ML workflows with structured Pydantic outputs",
        "Created programmatic architecture and workflow diagrams (Kroki) for system design documentation",
        "Managed version control using Git/GitLab with feature branching, merge requests, and automated workflows"
      ]
    },
    {
      company: "Rishabh Software",
      role: "Data Science Intern",
      duration: "Jan 2025 - Jul 2025",
      location: "Vadodara, India",
      icon: Zap,
      color: "from-blue-500 to-cyan-500",
      achievements: [
        "Applied core ML concepts including data preprocessing, feature engineering, and model evaluation",
        "Worked on real-world datasets using Python, Pandas, NumPy, and scikit-learn for predictive modeling",
        "Performed exploratory data analysis (EDA) to identify patterns and improve model performance",
        "Contributed to financial data analysis projects with SQL-based data extraction and analytical queries",
        "Created visualizations and reports using Power BI to communicate insights effectively"
      ]
    }
  ];

  const projects = [
    {
      title: "Finance Analyzer",
      description: "Web application processing bank statements (PDF/CSV) with ML-powered expense categorization and LLM-based financial insights using FastAPI backend and Streamlit UI",
      tech: ["Python", "FastAPI", "Streamlit", "Pandas", "scikit-learn", "NLP", "Ollama", "PDF Processing"],
      icon: DollarSign,
      gradient: "from-purple-500 via-pink-500 to-red-500",
      highlight: true
    },
    {
      title: "LLM-Powered Coding Agent",
      description: "Enterprise internal agent for code generation, modification, and review workflows with RAG pipelines for context-aware responses from documentation",
      tech: ["LangChain", "LangGraph", "CrewAI", "RAG", "FastAPI", "Pydantic"],
      icon: Brain,
      gradient: "from-blue-500 via-indigo-500 to-purple-500",
      highlight: true
    },
    {
      title: "Real Estate Price Prediction",
      description: "ML model predicting house prices using Linear Regression with comprehensive data cleaning, feature engineering, and EDA",
      tech: ["Python", "Pandas", "NumPy", "scikit-learn", "Linear Regression"],
      icon: Home,
      gradient: "from-emerald-500 via-teal-500 to-cyan-500",
      highlight: false
    },
    {
      title: "Electronics Sales Analysis",
      description: "Interactive Power BI dashboards analyzing sales data to identify trends and product performance for data-driven decision making",
      tech: ["Power BI", "SQL", "Data Visualization"],
      icon: BarChart3,
      gradient: "from-orange-500 via-red-500 to-pink-500",
      highlight: false
    }
  ];

  const stats = [
    { label: "Months Experience", value: "12+", icon: Briefcase, color: "from-purple-500 to-pink-500" },
    { label: "CGPA", value: "8.49", icon: GraduationCap, color: "from-blue-500 to-cyan-500" },
    { label: "Technologies", value: "30+", icon: Code, color: "from-emerald-500 to-teal-500" },
    { label: "Projects", value: "4+", icon: Rocket, color: "from-orange-500 to-red-500" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-2xl border-b border-purple-500/20' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-purple-500/50">
                SP
              </div>
              <span className="text-xl font-bold hidden sm:block">Samarth Patel</span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.toLowerCase()
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-2">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-3 text-gray-300 hover:bg-slate-800 hover:text-white rounded-lg transition-all"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f46e520_1px,transparent_1px),linear-gradient(to_bottom,#4f46e520_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Brain className="absolute top-20 left-10 text-purple-500 opacity-20 animate-bounce" size={40} />
            <Database className="absolute top-40 right-20 text-cyan-500 opacity-20 animate-pulse" size={40} />
            <Cpu className="absolute bottom-40 left-20 text-pink-500 opacity-20 animate-spin" style={{animationDuration: '3s'}} size={40} />
            <Sparkles className="absolute bottom-20 right-10 text-orange-500 opacity-20 animate-bounce" size={40} />
          </div>

          <div className="space-y-8">
            <div className="inline-block">
              <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm font-semibold text-purple-300 backdrop-blur-sm">
                👋 Welcome to my portfolio
              </span>
            </div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                Samarth Patel
              </span>
            </h1>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Sparkles className="text-yellow-400 animate-pulse" size={24} />
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Data Science & GenAI Professional
              </p>
              <Brain className="text-purple-400 animate-pulse" size={24} />
            </div>

            <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Building enterprise <span className="text-purple-400 font-semibold">GenAI systems</span> with 
              <span className="text-cyan-400 font-semibold"> LLMs</span>, 
              <span className="text-pink-400 font-semibold"> RAG pipelines</span>, and 
              <span className="text-emerald-400 font-semibold"> ML workflows</span>
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12">
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <div key={idx} className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-2xl p-6 hover:scale-105 transition-transform">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 mx-auto`}>
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-12">
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 flex items-center gap-2"
              >
                <Mail size={20} />
                Get In Touch
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-slate-800 border-2 border-purple-500/50 rounded-full font-semibold hover:bg-slate-700 hover:border-purple-500 transition-all transform hover:scale-105 flex items-center gap-2"
              >
                <Rocket size={20} />
                View Projects
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight size={32} className="rotate-90 text-purple-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Who I Am</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">About Me</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 opacity-20 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute inset-8 rounded-full bg-slate-800 border-4 border-purple-500/30 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center">
                    <div className="text-9xl font-bold text-white">SP</div>
                  </div>
                </div>
                
                <div className="absolute -top-4 -right-4 p-4 bg-slate-800 rounded-2xl border border-purple-500/30 shadow-2xl animate-bounce">
                  <Brain size={32} className="text-purple-400" />
                </div>
                <div className="absolute -bottom-4 -left-4 p-4 bg-slate-800 rounded-2xl border border-cyan-500/30 shadow-2xl animate-bounce" style={{animationDelay: '0.5s'}}>
                  <Database size={32} className="text-cyan-400" />
                </div>
                <div className="absolute top-1/2 -right-8 p-4 bg-slate-800 rounded-2xl border border-pink-500/30 shadow-2xl animate-pulse">
                  <Cpu size={32} className="text-pink-400" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-lg text-gray-300 leading-relaxed">
                  I'm a <span className="font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">Data Science and Generative AI professional</span> with strong foundations in machine learning, data analysis, and backend development.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Currently at <span className="font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">Rishabh Software</span>, I build enterprise-grade GenAI systems including LLM-powered agents, RAG pipelines, and AI-assisted coding workflows with FastAPI backends.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  My expertise spans from ML fundamentals to implementing real-world GenAI systems, with hands-on experience in prompt engineering, structured LLM outputs, and programmatic architecture documentation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
                  <MapPin size={24} className="text-purple-400 mb-2" />
                  <div className="text-sm text-gray-400">Location</div>
                  <div className="font-semibold">Vadodara, India</div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/50 transition-all">
                  <Award size={24} className="text-cyan-400 mb-2" />
                  <div className="text-sm text-gray-400">Certification</div>
                  <div className="font-semibold">IBM Data Science</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">My Expertise</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Technical Skills</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, data], idx) => {
              const IconComponent = data.icon;
              return (
                <div
                  key={idx}
                  className="group bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${data.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <IconComponent size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.items.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm border border-slate-700 hover:border-purple-500/50 hover:text-white transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-32 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-pink-400 font-semibold text-sm uppercase tracking-wider">My Journey</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">Work Experience</h2>
          </div>

          <div className="space-y-8">
            {experience.map((exp, idx) => {
              const IconComponent = exp.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-500/20"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`}></div>
                  
                  <div className="relative flex flex-col md:flex-row gap-6">
                    <div className={`w-20 h-20 bg-gradient-to-br ${exp.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                      <IconComponent size={40} className="text-white" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                        <div>
                          <h3 className="text-3xl font-bold text-white mb-2">{exp.role}</h3>
                          <p className="text-xl text-purple-400 font-semibold mb-2">{exp.company}</p>
                          <p className="text-gray-400 flex items-center gap-2">
                            <MapPin size={16} />
                            {exp.location}
                          </p>
                        </div>
                        <div className="mt-4 md:mt-0">
                          <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            {exp.duration}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-300">
                            <CheckCircle size={20} className="text-emerald-400 flex-shrink-0 mt-1" />
                            <span className="leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">What I've Built</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => {
              const IconComponent = project.icon;
              return (
                <div
                  key={idx}
                  className={`group relative bg-slate-900/50 backdrop-blur border rounded-3xl overflow-hidden hover:scale-105 transition-all hover:shadow-2xl ${
                    project.highlight ? 'border-purple-500/50 shadow-lg shadow-purple-500/20' : 'border-slate-800'
                  }`}
                >
                  <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                  
                  <div className="p-8">
                    {project.highlight && (
                      <div className="flex items-center gap-2 mb-4">
                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">Featured Project</span>
                      </div>
                    )}

                    <div className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                      <IconComponent size={32} className="text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm font-mono border border-slate-700 hover:border-purple-500/50 transition-all"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="relative py-32 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">Academic Background</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Education</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <GraduationCap size={40} className="text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">Bachelor of Engineering - Information Technology</h3>
                      <p className="text-xl text-purple-400 font-semibold mb-2">Madhuben and Bhanubhai Institute of Technology</p>
                      <p className="text-gray-400">2021 - 2025</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <div className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-lg">
                        <div className="text-3xl font-bold text-white">8.49</div>
                        <div className="text-xs text-emerald-100">CGPA</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="relative py-32 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-yellow-400 font-semibold text-sm uppercase tracking-wider">Achievements</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Certifications</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="group bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-8 hover:border-yellow-500/50 transition-all hover:shadow-2xl hover:shadow-yellow-500/20 hover:scale-105">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <Award size={48} className="text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start gap-2 mb-3">
                    <h3 className="text-3xl font-bold text-white">IBM Data Science Professional Certificate</h3>
                    <CheckCircle size={24} className="text-emerald-400 flex-shrink-0 mt-1" />
                  </div>
                  <p className="text-xl text-yellow-400 font-semibold mb-3">IBM - 12 Course Program</p>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    Comprehensive program covering Python, SQL, data analysis, visualization, and machine learning with hands-on ML workflows including data preprocessing, EDA, feature engineering, and model evaluation.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm border border-slate-700">Python</span>
                    <span className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm border border-slate-700">SQL</span>
                    <span className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm border border-slate-700">Data Analysis</span>
                    <span className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm border border-slate-700">Machine Learning</span>
                    <span className="px-3 py-1.5 bg-slate-800 text-gray-300 rounded-lg text-sm border border-slate-700">Data Visualization</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 bg-gradient-to-br from-purple-900 via-slate-900 to-cyan-900">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
            <h2 className="text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Let's Connect</h2>
            <p className="text-xl text-gray-300 mt-4 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, collaborations, or innovative AI/ML projects.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="mailto:Samarth17181012@gmail.com"
              className="group bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 hover:border-purple-500/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Mail size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-400 text-sm break-all">Samarth17181012@gmail.com</p>
            </a>

            <a
              href="https://www.linkedin.com/in/samarth-patel-3b53b01b1"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Linkedin size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">LinkedIn</h3>
              <p className="text-gray-400 text-sm">Connect with me</p>
            </a>

            <a
              href="tel:+918200516487"
              className="group bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 hover:border-emerald-500/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/20 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Phone size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
              <p className="text-gray-400 text-sm">+91 8200516487</p>
            </a>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur border border-slate-700 rounded-full">
              <MapPin size={20} className="text-purple-400" />
              <span className="text-gray-300">Based in Vadodara, Gujarat, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-slate-950 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg">
                SP
              </div>
              <div>
                <div className="font-bold text-white">Samarth Patel</div>
                <div className="text-sm text-gray-400">Data Science & GenAI Professional</div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/samarth-patel-3b53b01b1" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                <Linkedin size={20} className="text-gray-400 hover:text-white" />
              </a>
              <a href="https://github.com/samarthpatel17" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                <Github size={20} className="text-gray-400 hover:text-white" />
              </a>
              <a href="mailto:Samarth17181012@gmail.com" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                <Mail size={20} className="text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <p className="text-gray-400 text-sm">© 2025 Samarth Patel. All rights reserved.</p>
            <p className="text-gray-500 text-xs mt-2">Built with React & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ResumeWebsite;