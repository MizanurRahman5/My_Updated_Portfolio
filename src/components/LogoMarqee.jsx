import React, { useEffect, useRef } from "react";

const row1Icons = [
  { cls: "devicon-html5-plain colored" },
  { cls: "devicon-css3-plain colored" },
  { cls: "devicon-javascript-plain colored" },
  { cls: "devicon-react-original colored" },
  { cls: "devicon-nodejs-plain colored" },
  { cls: "devicon-git-plain colored" },
  
  { cls: "devicon-bootstrap-plain colored" },
  { cls: "devicon-tailwindcss-plain colored" },
  { cls: "devicon-sass-original colored" },
  { cls: "devicon-npm-original-wordmark colored" },
  { cls: "devicon-vscode-plain colored" },
  { cls: "devicon-figma-plain colored" },
];

const row2Icons = [
  { cls: "devicon-react-original colored" },
  { cls: "devicon-nodejs-plain colored" },
  { cls: "devicon-mongodb-plain colored" },
  { cls: "devicon-express-original colored" },
  { cls: "devicon-git-plain colored" },
  
  { cls: "devicon-html5-plain colored" },
  { cls: "devicon-css3-plain colored" },
  { cls: "devicon-javascript-plain colored" },
];

const LogoMarquee = () => {
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);

  useEffect(() => {
    const duplicateIfNeeded = (trackEl) => {
      if (!trackEl) return;
      const marqueeEl = trackEl.parentElement;
      const marqueeWidth = marqueeEl.offsetWidth;
      let trackWidth = trackEl.scrollWidth;
      let safety = 0;
      while (trackWidth < marqueeWidth * 2 && safety < 10) {
        trackEl.innerHTML += trackEl.innerHTML;
        trackWidth = trackEl.scrollWidth;
        safety++;
      }
    };

    duplicateIfNeeded(track1Ref.current);
    duplicateIfNeeded(track2Ref.current);
  }, []);

  return (
    <>
      <style>{`
        .logo-wrapper{
          --logo-bg: rgba(0, 20, 50, 0.6);
          --logo-border: rgba(0, 139, 207, 0.35);
          --logo-size: clamp(3.5rem, 2rem + 8vmin, 7rem);
          --logo-gap:1.2rem;
          --logo-duration:60s;
          position:relative;
          display:flex;
          flex-direction:column;
          gap:var(--logo-gap);
          padding:3rem 0;
          overflow:hidden;
          background: linear-gradient(135deg, #000000 70%, #002b5b 100%);
        }
        .logo-wrapper::before,
        .logo-wrapper::after{
          content:"";
          position:absolute;
          top:0;
          bottom:0;
          width:10%;
          z-index:2;
          pointer-events:none;
        }
        .logo-wrapper::before{
          left:0;
          background:linear-gradient(to right,#000000,transparent);
        }
        .logo-wrapper::after{
          right:0;
          background:linear-gradient(to left,#002b5b,transparent);
        }
        .logo-marquee{
          overflow:hidden;
          position:relative;
        }
        .logo-marquee-track{
          display:flex;
          gap:var(--logo-gap);
          width:max-content;
          animation:logoScroll var(--logo-duration) linear infinite;
        }
        .logo-marquee-reverse .logo-marquee-track{
          animation-direction:reverse;
        }
        @keyframes logoScroll{
          from{transform:translateX(0);}
          to{transform:translateX(-50%);}
        }
        .logo{
          display:grid;
          place-items:center;
          width:var(--logo-size);
          aspect-ratio:19/9;
          background:var(--logo-bg);
          border:1px solid var(--logo-border);
          border-radius:.6rem;
          font-size:1.8rem;
          padding:5px;
          backdrop-filter: blur(4px);
          box-shadow: 0 0 20px rgba(0, 139, 207, 0.15);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .logo:hover{
          box-shadow: 0 0 30px rgba(0, 139, 207, 0.4);
          transform: translateY(-4px);
        }
        .logo-white-icon{
          filter: brightness(0) invert(1);
        }
      `}</style>

      <article className="logo-wrapper">
        {/* ROW 1 */}
        <div className="logo-marquee">
          <div className="logo-marquee-track" ref={track1Ref}>
            {row1Icons.map((icon, i) => (
              <i
                key={`r1-${i}`}
                className={`logo ${icon.cls} ${icon.white ? "logo-white-icon" : ""}`}
              ></i>
            ))}
          </div>
        </div>

        {/* ROW 2 (reverse) */}
        <div className="logo-marquee logo-marquee-reverse">
          <div className="logo-marquee-track" ref={track2Ref}>
            {row2Icons.map((icon, i) => (
              <i
                key={`r2-${i}`}
                className={`logo ${icon.cls} ${icon.white ? "logo-white-icon" : ""}`}
              ></i>
            ))}
          </div>
        </div>
      </article>
    </>
  );
};

export default LogoMarquee;