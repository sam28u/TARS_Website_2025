"use client";

import React, { useRef, useEffect, useState } from "react";

// In Next.js, files in the `public` folder are served from the root.
// These paths assume your images are in `public/team/` and `public/`.
const teamimg = "/img(t).svg"; // fallback image

// Authorities
const dkrout = "/team/dkrout.webp";
const sridhar = "/team/sridhar.webp";
// Secretaries
const sec = "/team/Abhay Pratap Singh.webp";
const jsec1 = "/team/Pratyusha Satapathy.webp";
const jsec2 = "/team/SnehalSubudhi.webp";
// Leads
const sambhuPrasadVerma = "/team/sambhu.webp";
const achyutShrimate = "/team/ac.webp";
const ayushGupta = "/team/Ayush Gupta.webp";
const rishalSwain = "/team/RishalSwain.webp";
const prateekshyaSenapati = "/team/prateekshya.webp";
const ranjaniMarappu = "/team/ranjani.webp";
const swayamPragyanMallick = "/team/swayam.webp";
const omPrakashSahu = "/team/OmmPrakashSahoo.webp";
const harshYadav = "/team/Harsh Yadav.webp";
// Members
const adityaMaurya = "/team/Aditya Maurya.webp";
const asishAsok = "/team/Asish Asok.webp";
const ayushKumarRout = "/team/Ayush Kumar Rout.webp";
const pawanSharma = "/team/Pawan Sharma.webp";
const prakash = "/team/Prakash.webp";
const pratyush = "/team/Pratyush.webp";
const preyam = "/team/Preyam.webp";
const sahilSameep = "/team/SAHIL SAMEEP.webp";
const saiShrutiJoshi = "/team/Sai Shruti Joshi.webp";
const sajid = "/team/Sajid.webp";
const satyamSubhamMohanty = "/team/Satyam Subham Mohanty.webp";
const shresthGarg = "/team/Shresth Garg.webp";
const smriti = "/team/Smriti.webp";
const suhanChoudhary = "/team/Suhan Choudhary.webp";
const sumanRoy = "/team/Suman Roy.webp";
const yubrajSeth = "/team/yubraj seth.webp";

// Team data divided into sections
const teamData = {
  authorities: [
    {
      id: "1",
      name: "DEEPAK KUMAR ROUT",
      role: "MENTOR",
      image: dkrout,
      about: "UI/UX lover.",
    },
    {
      id: "2",
      name: "VENKATA SRIDHAR THATIPARTHI",
      role: "MENTOR",
      image: sridhar,
      about: "Deployment pro.",
    },
  ],
  secretaries: [
    { id: "3", name: "ABHAY PRATAP SINGH", role: "SECRETARY", image: sec },
    { id: "4", name: "PRATYUSHA SATAPATHY", role: "JOINT-SECRETARY", image: jsec1 },
    {
      id: "5",
      name: "SNEHAL KUMAR SUBUDHI",
      role: "JOINT-SECRETARY",
      image: jsec2,
    },
  ],
  leads: [
    { id: "6", name: "SAMBHU PRASAD VERMA", role: "TECHNICAL LEAD", image: sambhuPrasadVerma },
    { id: "7", name: "ACHYUT SHRIMATE", role: "TECHNICAL LEAD", image: achyutShrimate },
    { id: "8", name: "AYUSH GUPTA", role: "TREASURER", image: ayushGupta },
    { id: "9", name: "RISHAL SWAIN", role: "CONTENT AND RESEARCH LEAD", image: rishalSwain },
    { id: "10", name: "PRATEEKSHYA SENAPATI", role: "SPONSORSHIP LEAD", image: prateekshyaSenapati },
    { id: "11", name: "RANJANI MARAPPU", role: "MARKETING AND OUTREACH LEAD", image: ranjaniMarappu },
    { id: "12", name: "SWAYAM PRAGYAN MALLICK", role: "GRAPHICS LEAD", image: swayamPragyanMallick },
    { id: "13", name: "OM PRAKASH SAHU", role: "MANAGEMENT LEAD", image: omPrakashSahu },
    { id: "14", name: "HARSH YADAV", role: "MANAGEMENT LEAD", image: harshYadav },
  ],
  members: [
    { id: "15", name: "ADITYA MAURYA", role: "MEMBER", image: adityaMaurya },
    { id: "16", name: "ASISH ASOK", role: "MEMBER", image: asishAsok },
    { id: "17", name: "AYUSH KUMAR ROUT", role: "MEMBER", image: ayushKumarRout },
    { id: "18", name: "PAWAN SHARMA", role: "MEMBER", image: pawanSharma },
    { id: "19", name: "PRAKASH", role: "MEMBER", image: prakash },
    { id: "20", name: "PRATYUSH", role: "MEMBER", image: pratyush },
    { id: "21", name: "PREYAM", role: "MEMBER", image: preyam },
    { id: "22", name: "SAHIL SAMEEP", role: "MEMBER", image: sahilSameep },
    { id: "23", name: "SAI SHRUTI JOSHI", role: "MEMBER", image: saiShrutiJoshi },
    { id: "24", name: "SAJID", role: "MEMBER", image: sajid },
    { id: "25", name: "SATYAM SUBHAM MOHANTY", role: "MEMBER", image: satyamSubhamMohanty },
    { id: "26", name: "SHRESTH GARG", role: "MEMBER", image: shresthGarg },
    { id: "27", name: "SMRITI", role: "MEMBER", image: smriti },
    { id: "28", name: "SUHAN CHOUDHARY", role: "MEMBER", image: suhanChoudhary },
    { id: "29", name: "SUMAN ROY", role: "MEMBER", image: sumanRoy },
    { id: "30", name: "YUBRAJ SETH", role: "MEMBER", image: yubrajSeth },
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
      { threshold: 0.2 }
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
      <div className="w-[20vw] h-[20vw] relative sm:w-[22vw] sm:h-[22vw] md:w-[16vw] md:h-[16vw] lg:w-[14vw] lg:h-[14vw] max-w-[12rem] max-h-[12rem] mb-4">
        <img src={teamimg} className="h-full w-full" alt="Team member frame" />
        {member.image && (
          <img
            src={member.image}
            className="w-[95%] h-[95%] absolute top-[0.25rem] left-[0.35rem] rounded-full object-cover object-top"
            alt={member.name}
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
  const [orderedMembers, setOrderedMembers] = useState(members);

  useEffect(() => {
    setOrderedMembers([...members].sort(() => 0.5 - Math.random()));
  }, [members]);

  return (
    <div className="w-full mb-12">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 border-b border-gray-600 pb-2 text-center sm:text-left">
        {title}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 w-full">
        {orderedMembers.map((member) => (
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
