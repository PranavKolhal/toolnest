import { useState } from "react";
import ToolCard from "../components/ToolCard";

function Home() {
  const [search, setSearch] = useState("");

  const studentTools = [
    {
      title: "CGPA Calculator",
      description: "Convert CGPA to Percentage",
      link: "/cgpa-calculator",
    },
    {
      title: "🔥 Attendance Calculator",
      description: "Track attendance and bunks",
      link: "/attendance-calculator",
    },
    {
      title: "Percentage Calculator",
      description: "Calculate percentages instantly",
      link: "/percentage-calculator",
    },

    {
  title: "SGPA Calculator",
  description: "Calculate semester GPA",
  link: "/sgpa-calculator",
},


  ];

  const aiTools = [
    {
      title: "Resume Generator",
      description: "Coming Soon",
      link: "/",
    },
    {
      title: "Project Idea Generator",
      description: "Coming Soon",
      link: "/",
    },
  ];

  const utilityTools = [
    {
      title: "QR Generator",
      description: "Coming Soon",
      link: "/",
    },
    {
      title: "Password Generator",
      description: "Coming Soon",
      link: "/",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <h1>ToolNest</h1>

        <p>
          Free Student Tools for CGPA, Attendance,
          Percentages and Productivity.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="hero-btn">
          Explore Tools
        </button>
      </div>

      {/* Stats */}
      <div className="stats">
        <div>🚀 50+ Tools</div>
        <div>💯 Free Forever</div>
        <div>🎓 Student Friendly</div>
      </div>

      {/* Student Tools */}
      <div className="tools-section">
        <h2>🎓 Student Tools</h2>

        <div className="tools-grid">
          {studentTools
            .filter((tool) =>
              tool.title
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((tool) => (
              <ToolCard
                key={tool.title}
                title={tool.title}
                description={tool.description}
                link={tool.link}
              />
            ))}
        </div>

        {/* AI Tools */}
        <h2 style={{ marginTop: "60px" }}>
          🤖 AI Tools
        </h2>

        <div className="tools-grid">
          {aiTools.map((tool) => (
            <ToolCard
              key={tool.title}
              title={tool.title}
              description={tool.description}
              link={tool.link}
            />
          ))}
        </div>

        {/* Utility Tools */}
        <h2 style={{ marginTop: "60px" }}>
          🛠 Utility Tools
        </h2>

        <div className="tools-grid">
          {utilityTools.map((tool) => (
            <ToolCard
              key={tool.title}
              title={tool.title}
              description={tool.description}
              link={tool.link}
            />
          ))}
        </div>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "50px 0",
            marginTop: "80px",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <p>© 2026 ToolNest. Built for Students.</p>
        </footer>
      </div>
    </>
  );
}

export default Home;