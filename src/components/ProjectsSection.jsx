import React, { useState } from "react";

const projects = [
  {
    title: "Renee Katz Photography",
    duration: "August 2025 – Present",
    role: "Squarespace portfolio site, Acuity booking integration",
    tags: ["Squarespace", "UI/UX"],
    expanded: false,
  },
  {
    title: "OLR Fitness (trainwithjr)",
    duration: "March 2025 – Present",
    role: "Ongoing site updates, Acuity scheduling setup",
    tags: ["Squarespace", "Booking"],
    expanded: false,
  },
  {
    title: "Meet Me At The Well",
    duration: "January 2025 – April 2025",
    role: "Community platform design and build",
    tags: ["Web Design", "Squarespace"],
    expanded: false,
  },
  {
    title: "Ikigai Kokoro — ILPC",
    duration: "June 2025 – Present",
    role: "Custom FAQ accordion with structured data (JSON-LD)",
    tags: ["Custom Code", "SEO"],
    expanded: true, // eta default e expanded thakbe, screenshot-er moto
    images: [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80",
    ],
    description:
      "From custom code blocks to full site builds, each project has sharpened my eye for clean design and my skill at turning client ideas into working, responsive websites.",
  },
  {
    title: "Proper Detail Auto Detailing",
    duration: "October 2024 – December 2024",
    role: "Mobile detailing service website",
    tags: ["Squarespace", "Local Business"],
    expanded: false,
  },
];

const ProjectsSection = () => {
  const [openIndex, setOpenIndex] = useState(
    projects.findIndex((p) => p.expanded)
  );

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? -1 : i);
  };

  return (
    <>
      <style>{`
        .proj-section{
          background: linear-gradient(135deg, #000000 60%, #002b5b 100%);
          padding: 5rem 6vw;
          color:#fff;
        }
        .proj-header{
          display:grid;
          grid-template-columns: 1fr 1fr;
          gap:3rem;
          max-width:1300px;
          margin: 0 auto 3rem auto;
          align-items:start;
        }
        .proj-label{
          display:flex;
          align-items:center;
          gap:0.5rem;
          color:#4da8ff;
          font-size:0.85rem;
          font-weight:600;
          letter-spacing:0.1em;
          text-transform:uppercase;
          margin-bottom:1rem;
        }
        .proj-label::before{
          content:"";
          width:8px;
          height:8px;
          border-radius:50%;
          background:#4da8ff;
          display:inline-block;
        }
        .proj-heading{
          font-size:2.6rem;
          font-weight:800;
          line-height:1.2;
        }
        .proj-desc{
          color:#a9b6cc;
          line-height:1.8;
          margin-bottom:1.2rem;
        }
        .proj-call{
          color:#fff;
          font-weight:600;
          text-decoration:underline;
          text-underline-offset:4px;
          cursor:pointer;
          display:inline-flex;
          align-items:center;
          gap:0.4rem;
        }
        .proj-list{
          max-width:1300px;
          margin:0 auto;
        }
        .proj-row{
          border-top:1px solid rgba(255,255,255,0.1);
          padding:1.6rem 0;
          cursor:pointer;
        }
        .proj-row:last-child{
          border-bottom:1px solid rgba(255,255,255,0.1);
        }
        .proj-row-top{
          display:grid;
          grid-template-columns: 1.3fr 1.3fr auto;
          gap:2rem;
          align-items:center;
        }
        .proj-title{
          font-size:1.3rem;
          font-weight:700;
          margin-bottom:0.3rem;
        }
        .proj-duration{
          color:#8b98af;
          font-size:0.85rem;
          display:flex;
          align-items:center;
          gap:0.4rem;
        }
        .proj-duration::before{
          content:"•";
          color:#4da8ff;
        }
        .proj-role{
          color:#c3ccdb;
          font-size:0.95rem;
          line-height:1.5;
        }
        .proj-tags{
          display:flex;
          gap:0.6rem;
          justify-self:end;
        }
        .proj-tag{
          padding:0.4rem 0.9rem;
          border-radius:2rem;
          font-size:0.8rem;
          font-weight:600;
          background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.15);
          white-space:nowrap;
        }
        .proj-tag.filled{
          background:#4da8ff;
          color:#00152e;
          border-color:#4da8ff;
        }
        .proj-expand{
          display:grid;
          grid-template-columns: repeat(3, 1fr) 1.4fr auto;
          gap:1.2rem;
          align-items:center;
          margin-top:1.6rem;
        }
        .proj-expand img{
          width:100%;
          height:130px;
          object-fit:cover;
          border-radius:0.8rem;
          border:1px solid rgba(255,255,255,0.1);
        }
        .proj-expand-desc{
          color:#c3ccdb;
          font-size:0.9rem;
          line-height:1.6;
        }
        .proj-arrow-btn{
          width:56px;
          height:56px;
          border-radius:50%;
          background:#4da8ff;
          display:grid;
          place-items:center;
          color:#00152e;
          justify-self:center;
          transition: transform 0.3s ease;
        }
        .proj-row:hover .proj-arrow-btn{
          transform: rotate(45deg);
        }
        .proj-arrow-btn svg{
          width:20px;
          height:20px;
        }

        @media (max-width: 900px){
          .proj-header{ grid-template-columns:1fr; }
          .proj-row-top{ grid-template-columns:1fr; gap:0.8rem; }
          .proj-tags{ justify-self:start; }
          .proj-expand{ grid-template-columns: repeat(3, 1fr); }
          .proj-expand-desc, .proj-arrow-btn{ grid-column: span 3; }
        }
      `}</style>

      <section className="proj-section">
        <div className="proj-header">
          <div>
            <div className="proj-label">Projects</div>
            <h2 className="proj-heading">Explore My Design Journey</h2>
          </div>
          <div>
            <p className="proj-desc">
              Over the past few years, I've had the opportunity to work on a
              wide range of Squarespace and web design projects,
              collaborating with diverse clients to bring their ideas to
              life.
            </p>
            <span className="proj-call">
              View All Projects <span>↗</span>
            </span>
          </div>
        </div>

        <div className="proj-list">
          {projects.map((proj, i) => (
            <div
              className="proj-row"
              key={i}
              onClick={() => toggle(i)}
            >
              <div className="proj-row-top">
                <div>
                  <div className="proj-title">{proj.title}</div>
                  <div className="proj-duration">{proj.duration}</div>
                </div>
                <div className="proj-role">{proj.role}</div>
                <div className="proj-tags">
                  {proj.tags.map((tag, ti) => (
                    <span
                      className={`proj-tag ${ti === 0 && openIndex === i ? "filled" : ""}`}
                      key={ti}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {openIndex === i && proj.images && (
                <div className="proj-expand">
                  {proj.images.map((img, imgI) => (
                    <img src={img} alt={`${proj.title} ${imgI}`} key={imgI} />
                  ))}
                  <div className="proj-expand-desc">{proj.description}</div>
                  <div className="proj-arrow-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ProjectsSection;