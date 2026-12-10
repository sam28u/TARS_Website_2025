"use client";

import React, { useRef, useEffect, useState } from "react";

// In Next.js, files in the `public` folder are served from the root.
// These paths assume your images are in `public/team/` and `public/`.
const teamimg = "/img(t).svg"; // fallback image

// Authorities
const dkrout = "/team/dkrout.webp";
const akd = "/team/arunkumardasari.webp";
// Secretaries
const sec = "/team/Abhay Pratap Singh.webp";
const jsec1 = "/team/Pratyusha Satapathy.webp";
const jsec2 = "/team/SnehalSubudhi.webp";
const harshYadav = "/team/Harsh Yadav.webp";
const sambhu = "/team/sambhu.webp";
const ac = "/team/ac.webp";
const swayam = "/team/swayam.webp";
const prateekshya = "/team/prateekshya.webp";
const ayushGupta = "/team/Ayush Gupta.webp";
const ranjani = "/team/ranjani.webp";
const rishal = "/team/RishalSwain.webp";
const omPrakash = "/team/OmmPrakashSahoo.webp";

// Team data divided into sections
const teamData = {
  authorities: [
    {
      id: "1",
      name: "Dr. Deepak Kumar Rout",
      role: "MENTOR",
      image: dkrout,
      about: "mentor",
    },
    {
      id: "2",
      name: "Dr. Dasari Arun Kumar",
      role: "MENTOR",
      image: akd,
      about: "mentor",
    },
  ],
  secretaries: [
    { id: "4", name: "ABHAY PRATAP SINGH", role: "SECRETARY", image: sec },
    {
      id: "5",
      name: "PRATYUSHA SATAPATHY",
      role: "JOINT-SECRETARY",
      image: jsec1,
    },
    {
      id: "6",
      name: "SNEHAL KUMAR SUBUDHI",
      role: "JOINT-SECRETARY",
      image: jsec2,
    },
  ],
  leads: [
    {
      id: "7",
      name: "SAMBHU PRASAD VERMA",
      role: "TECHNICAL LEAD",
      image: sambhu,
    },
    { id: "8", name: "ACHYUTA SHRIMATE", role: "TECHNICAL LEAD", image: ac },
    { id: "9", name: "AYUSH GUPTA", role: "TREASURER", image: ayushGupta },
    {
      id: "10",
      name: "RISHAL SWAIN",
      role: "CONTENT AND RESEARCH LEAD",
      image: rishal,
    },
    {
      id: "11",
      name: "PRATEEKSHYA SENAPATI",
      role: "SPONSORSHIP LEAD",
      image: prateekshya,
    },
    {
      id: "12",
      name: "RANJANI MARAPPU",
      role: "MARKETING AND OUTREACH LEAD",
      image: ranjani,
    },
    {
      id: "13",
      name: "SWAYAM PRAGYAN MALLICK",
      role: "GRAPHICS LEAD",
      image: swayam,
    },
    {
      id: "14",
      name: "OM PRAKASH SAHU",
      role: "MANAGEMENT LEAD",
      image: omPrakash,
    },
    {
      id: "15",
      name: "HARSH YADAV",
      role: "MANAGEMENT LEAD",
      image: harshYadav,
    },
  ],
  members: [
    {
      id: "1",
      name: "ADITYA MAURYA",
      role: "MEMBER",
      image: "/team/Aditya Maurya.webp",
    },
    {
      id: "2",
      name: "ASHISH SINGH",
      role: "MEMBER",
      image: "/team/Ashish Singh.webp",
    },
    {
      id: "3",
      name: "AYUSH KUMAR ROUT",
      role: "MEMBER",
      image: "/team/Ayush Kumar Rout.webp",
    },
    {
      id: "4",
      name: "PAWAN SHARMA",
      role: "MEMBER",
      image: "/team/Pawan Sharma.webp",
    },
    { id: "5", name: "PRAKASH", role: "MEMBER", image: "/team/Prakash.webp" },
    { id: "6", name: "PRATYUSH", role: "MEMBER", image: "/team/Pratyush.webp" },
    { id: "7", name: "PREYAM", role: "MEMBER", image: "/team/Preyam.webp" },
    {
      id: "8",
      name: "SAHIL SAMEEP",
      role: "MEMBER",
      image: "/team/SAHIL SAMEEP.webp",
    },
    {
      id: "9",
      name: "SAI SHRUTI JOSHI",
      role: "MEMBER",
      image: "/team/Sai Shruti Joshi.webp",
    },
    { id: "10", name: "SAJID", role: "MEMBER", image: "/team/Sajid.webp" },
    {
      id: "11",
      name: "SATYAM SUBHAM MOHANTY",
      role: "MEMBER",
      image: "/team/Satyam Subham Mohanty.webp",
    },
    {
      id: "12",
      name: "SHRESTH GARG",
      role: "MEMBER",
      image: "/team/Shresth Garg.webp",
    },
    { id: "13", name: "SMRITI", role: "MEMBER", image: "/team/Smriti.webp" },
    {
      id: "14",
      name: "SUHAN CHOUDHARY",
      role: "MEMBER",
      image: "/team/Suhan Choudhary.webp",
    },
    {
      id: "15",
      name: "SUMAN ROY",
      role: "MEMBER",
      image: "/team/Suman Roy.webp",
    },
    {
      id: "16",
      name: "YUBRAJ SETH",
      role: "MEMBER",
      image: "/team/yubraj seth.webp",
    },
    {
      id: "17",
      name: "OJAS RAJ",
      role: "MEMBER",
      image: "/team/Ojas Raj.webp",
    },
  ],
};

// TeamMember card component
function TeamMember({ member }) {
  const ref = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.2 },
    );

    let currentRef = ref.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center transform transition duration-700 ease-out 
                  ${
                    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                  }`}
    >
      {/* Circle Image */}
      <div className="w-[20vw] h-[20vw] relative translate-y-3 sm:w-[22vw] sm:h-[22vw] md:w-[16vw] md:h-[16vw] lg:w-[14vw] lg:h-[14vw] max-w-[12rem] max-h-[12rem] mb-4">
        <img src={teamimg} className="h-full w-full" alt="Team member frame" />
        {member.image && (
          <img
            src={member.image}
            className="w-[95%] h-[95%] absolute top-[0.25rem] left-[0.35rem] rounded-full object-cover object-top"
            alt={member.name}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>

      {/* Name */}
      <h2 className="font-bold tracking-wide text-sm sm:text-base md:text-lg text-center">
        {member.name}
      </h2>

      {/* Role */}
      <p className="text-xs sm:text-sm text-gray-400 text-center">
        {member.role}
      </p>
    </div>
  );
}

// Component for a section
function TeamSection({ title, members }) {
  return (
    <div className="w-full mb-12">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 border-b border-gray-600 pb-2 text-center sm:text-left">
        {title}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 w-full">
        {members.map((member) => (
          <TeamMember key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

function TeamSection2({ title, members }) {
  return (
    // <div className="w-full mb-12">
    //   <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 border-b border-gray-600 pb-2 text-center sm:text-left">
    //     {title}
    //   </h2>
    //   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 w-full">
    //     {members.map((member) => (
    //       <TeamMember key={member.id} member={member} />
    //     ))}
    //   </div>
    // </div>
    <div className="w-full mb-12">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 border-b border-gray-600 pb-2 text-center sm:text-left">
        {title}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 w-full">
        {members.map((member) => (
          <TeamMember key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

// The main page component
function TeamPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-[2rem] container mx-auto w-[100%] px-[5vw] md:py-[5rem] bg-transparent text-white flex flex-col items-center justify-center">
      {/* Title and Back Link */}
      <div className="flex w-full mb-8 items-center justify-between">
        <a href="/" className="text-blue-400 hover:underline">
          ← Back
        </a>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
          Our Team
        </h1>
      </div>

      {/* Team Sections */}
      <TeamSection title="Authorities" members={teamData.authorities} />
      <TeamSection title="Secretaries" members={teamData.secretaries} />
      <TeamSection title="Leads" members={teamData.leads} />
      <TeamSection2 title="Members" members={teamData.members} />
    </div>
  );
}

export default TeamPage;
