import { Link } from "react-router-dom";

export default function Home() {

  return (

    <div className="container">

      {/* Navbar */}

      <nav className="navbar">

        <h2>PlantMind AI</h2>

        <div className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/upload">Upload</Link>

          <Link to="/chat">Chat</Link>

          <Link to="/dashboard">Dashboard</Link>

        </div>

      </nav>



      {/* Hero Section */}

      <section className="hero">

        <h1>

          The Unified Brain for

          <span> Industrial Operations</span>

        </h1>


        <p>

          AI powered Industrial Knowledge Intelligence Platform

          for Documents, Maintenance, SOPs,

          Knowledge Graphs and Predictive Insights.

        </p>



        <div className="buttons">

          <Link to="/upload">

            <button className="primary">

              Upload Documents

            </button>

          </Link>


          <Link to="/chat">

            <button className="secondary">

              Chat with AI

            </button>

          </Link>

        </div>

      </section>



      {/* Feature Cards */}

      <section className="cards">

        <div className="card">

          <h3>OCR + Document AI</h3>

          <p>

            Extract text from PDFs,

            Images and Engineering Documents.

          </p>

        </div>


        <div className="card">

          <h3>RAG Intelligence</h3>

          <p>

            Ask questions from SOPs,

            Maintenance Logs and Reports.

          </p>

        </div>


        <div className="card">

          <h3>Knowledge Graph</h3>

          <p>

            Visualize Equipment,

            Failures and Relationships.

          </p>

        </div>

      </section>

    </div>

  );

}