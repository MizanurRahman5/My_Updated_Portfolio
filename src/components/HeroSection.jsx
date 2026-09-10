import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

function hexToRgba(hex, alpha = 1) {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
  const num = parseInt(hex, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const Particles = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null });

  const options = useRef({
    dotRadius: 4,
    speed: 0.4,
    lineThreshold: 200,
    dotColor: "rgba(0, 0, 139, 0.6)",
    lineColor: "#008BCF",
    background: "#000814",
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const width = canvas.width;
      const height = canvas.height;
      const count = Math.max((width * height) / 8000, 130);
      const arr = [];
      for (let i = 0; i < count; i++) {
        arr.push({
          id: i,
          x: Math.random() * width,
          y: Math.random() * height,
          angle: Math.random() * 360,
          speed: options.current.speed,
          connections: [],
        });
      }
      particlesRef.current = arr;
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const loop = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = options.current.dotColor;

      particlesRef.current.forEach((p) => {
        p.connections = [];
        particlesRef.current.forEach((n) => {
          if (n.id === p.id || p.connections.includes(n.id)) return;
          const dist = Math.hypot(p.x - n.x, p.y - n.y);
          if (dist < options.current.lineThreshold) {
            const alpha = (1 - dist / options.current.lineThreshold) * 0.4;
            ctx.strokeStyle = hexToRgba(options.current.lineColor, alpha);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
            p.connections.push(n.id);
          }
        });

        ctx.beginPath();
        ctx.arc(p.x, p.y, options.current.dotRadius, 0, 2 * Math.PI);
        ctx.fill();

        const rad = (p.angle * Math.PI) / 180;
        p.x += Math.cos(rad) * p.speed;
        p.y += Math.sin(rad) * p.speed;

        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 100) {
            const force = (100 - dist) / 350;
            p.x -= (dx / dist) * force * 50;
            p.y -= (dy / dist) * force * 50;
          }
        }

        if (p.x < 0 || p.x > width) p.angle = 180 - p.angle;
        if (p.y < 0 || p.y > height) p.angle = -p.angle;
      });

      requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);

    requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <section
      className="relative w-full h-screen overflow-hidden flex items-center"
      style={{
        background: "linear-gradient(135deg, #000000 70%, #002b5b 100%)",
      }}
    >
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
      />

      {/* Hero Content */}
      {/* Hero Section */}
<div className="container mx-auto relative z-10 flex items-center justify-between text-white ml-16">
  {/* Left Content */}
  <div>
    <motion.h1
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-7xl font-bold mb-4"
    >
      Hi, I’m <span className="text-blue-600">Mizanur <br/>Rahma</span>
    </motion.h1>

    <motion.h2
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 1 }}
      className="text-2xl text-gray-300 mb-6"
    >
      <Typewriter
        words={[
          "Front-End Developer 💻",
          "React Enthusiast ⚛️",
          "Creative UI Designer 🎨",
          "Problem Solver 🧠",
        ]}
        loop={true}
        cursor
        cursorStyle="|"
        typeSpeed={70}
        deleteSpeed={50}
        delaySpeed={1500}
      />
    </motion.h2>

    <p className="mb-4">
      Hello My Brother, How are you what are you doing kindly you tell me about your concern, Hello My Brother, <br />
      How are you what are you doing kindly you tell me about your concern
    </p>

    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
      className="bg-gradient-to-r from-[#0007e0] to-[#000] text-white hover:bg-sky-600 px-6 py-3 rounded-md font-semibold transition"
    >
      View My Work
    </motion.button>
  </div>

  {/* Right Lottie Animation */}
<div className="ml-10 relative flex justify-center items-center">
  {/* Blue Background Behind Icon */}
  <div className="absolute w-96 h-96 bg-blue-600 rounded-full opacity-40 blur-3xl"></div>


    <motion.img
    src="https://i.postimg.cc/mkDD77MF/portfolio-image.png"
    alt="Mizanur Rahman"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.5, duration: 1 }}
    className="relative z-10 w-[600px] h-[600px] object-cover rounded-full border-1 border-blue-400 shadow-2xl"
  />

  {/* <dotlottie-wc
    src="https://lottie.host/416a162f-2cb5-4cd7-9ae6-6fb4e4f88766/Do5pt0bSDh.lottie"
    style={{ width: "800px", height: "800px" }}
    autoplay
    loop
  ></dotlottie-wc> */}
</div>


</div>

    </section>
  );
};

export default Particles;
