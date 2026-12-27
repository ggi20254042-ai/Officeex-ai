import React from "react";
import "./style.css";

function App() {
const tools = [
{
icon: "📄",
name: "Word Editor",
desc: "Create, write and edit professional documents.",
color: "blue"
},
{
icon: "📊",
name: "Excel Sheets",
desc: "Manage spreadsheets and calculate data.",
color: "green"
},
{
icon: "📽️",
name: "PowerPoint",
desc: "Create beautiful presentations easily.",
color: "orange"
},
{
icon: "📕",
name: "PDF Editor",
desc: "Read, edit and convert PDF documents.",
color: "red"
},
{
icon: "🤖",
name: "AI Assistant",
desc: "Write, summarize and generate ideas with AI.",
color: "purple"
},
{
icon: "☁️",
name: "Cloud Storage",
desc: "Organize and access your files.",
color: "cyan"
}
];

return (
<div className="app">

  {/* Navigation */}

  <nav className="navbar">
    <div className="logo">
      Officeex<span> AI</span>
    </div>

    <div className="nav-links">
      <a href="#home">Home</a>
      <a href="#tools">Tools</a>
      <a href="#about">About</a>
      <button className="login-btn">
        Get Started
      </button>
    </div>
  </nav>

  {/* Hero Section */}

  <section className="hero" id="home">

    <div className="badge">
      ✨ ALL YOUR OFFICE TOOLS IN ONE PLACE
    </div>

    <h1>
      Work Smarter.
      <br />
      <span>Create More.</span>
    </h1>

    <p>
      Everything you need to create documents,
      manage spreadsheets, build presentations
      and boost productivity with AI.
    </p>

    <div className="hero-buttons">
      <a href="#tools" className="start-btn">
        Explore Tools →
      </a>
    </div>

    <div className="hero-preview">

      <div className="preview-header">
        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p>Officeex AI Workspace</p>
      </div>

      <div className="preview-content">
        <div className="preview-icon">📄</div>
        <div className="preview-icon">📊</div>
        <div className="preview-icon">📽️</div>
        <div className="preview-icon">📕</div>
      </div>

      <h3>Your productivity starts here.</h3>

    </div>

  </section>

  {/* Tools Section */}

  <section className="tools-section" id="tools">

    <div className="section-title">
      <span>OUR OFFICE TOOLS</span>

      <h2>
        Everything in <span>One Place.</span>
      </h2>

      <p>
        Powerful tools designed to make your work easier.
      </p>
    </div>

    <div className="tool-grid">

      {tools.map((tool, index) => (

        <div className="tool-card" key={index}>

          <div className={`tool-icon ${tool.color}`}>
            {tool.icon}
          </div>

          <h3>{tool.name}</h3>

          <p>{tool.desc}</p>

          <button className="explore-btn">
            Explore Tool →
          </button>

        </div>

      ))}

    </div>

  </section>

  {/* About Section */}

  <section className="about-section" id="about">

    <div className="about-content">

      <span>WHY OFFICEEX AI?</span>

      <h2>
        One Workspace.
        <br />
        <span>Unlimited Possibilities.</span>
      </h2>

      <p>
        Officeex AI brings your everyday productivity
        tools together in one simple workspace.
        Create, manage and organize your work
        without switching between multiple platforms.
      </p>

      <a href="#tools" className="start-btn">
        Discover More →
      </a>

    </div>

  </section>

  {/* Footer */}

  <footer className="footer">

    <div className="logo">
      Officeex<span> AI</span>
    </div>

    <p>
      Your work. Your ideas. One workspace.
    </p>

    <div className="footer-bottom">
      © 2026 Officeex AI. All rights reserved.
    </div>

  </footer>

</div>

);
}

export default App;
