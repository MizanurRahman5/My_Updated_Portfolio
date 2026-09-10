import React from "react";
import { MapPin, GraduationCap, Briefcase, Zap } from "lucide-react";


const CONTENT = {
  eyebrow: "About me",
  headingLine1: "A Passionate Frontend",
  headingLine2: "Developer",
  paragraph:
    "I'm Mizanur Rahman, a Computer Science & Engineering diploma graduate. I love building modern web applications using React and related technologies. I'm always eager to learn new things and turn ideas into real-world solutions.",
  stats: [
    { icon: MapPin, label: "Location", value: "Dhaka, Bangladesh" },
    { icon: GraduationCap, label: "Education", value: "Diploma in CSE" },
    { icon: Briefcase, label: "Experience", value: "Fresher" },
  ],
  signatureName: "Mizanur Rahman",
  badgeText: "Always Learning",
  photoSrc: "https://placehold.co/500x600/1a2540/6b8cff?text=Your+Photo", // replace with your own image
};

export default function AboutSection() {
  return (
    <section className="w-full bg-[#060b18] py-40 px-6 md:px-16 relative overflow-hidden">
      {/* subtle background glow */}
      <div className="pointer-events-none absolute -top-40 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />

      <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT: text content */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-[2px] bg-blue-500" />
            <span className="text-blue-400 text-xs font-semibold tracking-[0.2em] uppercase">
              {CONTENT.eyebrow}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            {CONTENT.headingLine1}
            <br />
            {CONTENT.headingLine2}
          </h2>

          <p className="text-slate-400 text-base leading-relaxed max-w-md mb-10">
            {CONTENT.paragraph}
          </p>

          <div className="flex flex-wrap gap-8 mb-12">
            {CONTENT.stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-blue-900/40 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold leading-none mb-1">
                    {label}
                  </p>
                  <p className="text-slate-400 text-sm leading-none">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <p
            className="text-blue-400 text-3xl"
            style={{ fontFamily: "'Brush Script MT', cursive" }}
          >
            {CONTENT.signatureName}
          </p>
        </div>

        {/* RIGHT: image with glowing frame + floating badge */}
        <div className="relative flex justify-center md:justify-end">
          {/* offset glowing frame behind the photo */}
          <div className="absolute inset-0 translate-x-6 translate-y-6 rounded-2xl border-2 border-blue-500/60 shadow-[0_0_40px_rgba(37,99,255,0.35)]" />

          {/* photo card */}
          <div className="relative w-72 md:w-80 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-blue-500/40 shadow-[0_0_60px_rgba(37,99,255,0.25)]">
            <img
              src={CONTENT.photoSrc}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* floating "Always Learning" badge */}
          <div className="absolute top-8 -right-4 md:-right-8 bg-[#0b1330] border border-blue-500/30 rounded-xl px-4 py-3 flex items-center gap-3 shadow-[0_0_30px_rgba(37,99,255,0.3)]">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Zap size={16} className="text-blue-400 fill-blue-400" />
            </div>
            <span className="text-white text-sm font-semibold leading-tight">
              {CONTENT.badgeText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}