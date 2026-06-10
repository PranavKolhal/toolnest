import ToolCard from "../components/ToolCard";

function Home() {
  return (
    <>
      <div className="hero">
        <h1>Smart Tools for Students</h1>
        <p>Free calculators, AI tools and productivity tools</p>
      </div>

      <div className="tools-section">
        <h2>🎓 Student Tools</h2>

        <div className="tools-grid">
          <ToolCard
            title="CGPA Calculator"
            description="Convert CGPA to Percentage"
            link="/cgpa-calculator"
          />

          <ToolCard
  title="Attendance Calculator"
  description="Calculate your attendance percentage"
  link="/attendance-calculator"
/>

        </div>
      </div>
    </>
  );
}

export default Home;