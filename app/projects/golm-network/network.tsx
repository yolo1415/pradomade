"use client";

import { useState } from "react";

type NodeGroup = "hub" | "section" | "journey" | "page" | "external";
type Node = { id: string; label: string; name: string; group: NodeGroup; summary: string; x: number; y: number };

const nodes: Node[] = [
  {id:"welcome",label:"GoLM Wiki",name:"Welcome to the GoLM Wiki!",group:"hub",summary:"The main entry point connecting the Roadmap, practical resources, guild information, and help.",x:480,y:350},
  {id:"roadmap",label:"Roadmap",name:"Makerspace Roadmap",group:"section",summary:"A six-page journey from foundational questions to long-term operation.",x:480,y:125},
  {id:"tools",label:"Tools & Software",name:"Tools & Software",group:"section",summary:"Documentation for using, teaching, and maintaining makerspace tools and software.",x:275,y:195},
  {id:"programming",label:"Programming",name:"Makerspace Programming",group:"section",summary:"Sustainable program design, facilitation, staffing, and improvement.",x:175,y:350},
  {id:"equipment",label:"Purchasing",name:"Equipment Purchasing Guide",group:"section",summary:"Experience-based equipment recommendations and budget tiers.",x:275,y:520},
  {id:"policy",label:"Policies",name:"Policy Repository",group:"section",summary:"Real library makerspace policies organized for adaptation and reuse.",x:480,y:585},
  {id:"about",label:"About GoLM",name:"About GoLM",group:"section",summary:"GoLM’s mission, values, membership, and organizational documents.",x:685,y:520},
  {id:"faq",label:"FAQ",name:"FAQ",group:"section",summary:"Common questions about GoLM, the wiki, and library makerspaces.",x:785,y:350},
  {id:"patron",label:"Patron Usage",name:"Patron Usage",group:"page",summary:"How patrons access and use makerspaces.",x:350,y:55},
  {id:"toolkit",label:"Library Toolkit ↗",name:"Makers in the Library Toolkit",group:"external",summary:"A free, library-tested companion to the Roadmap.",x:610,y:55},
  {id:"road1",label:"1 · What is it?",name:"What is a library Makerspace?",group:"journey",summary:"Defines library makerspaces and the many forms they can take.",x:670,y:125},
  {id:"road2",label:"2 · Why & who?",name:"Why start one, and who is it for?",group:"journey",summary:"Clarifies purpose and community before tools and programs.",x:840,y:115},
  {id:"road3",label:"3 · Focus",name:"What do we want to make, and what do we already have?",group:"journey",summary:"Chooses a focus and assesses existing resources.",x:910,y:230},
  {id:"road4",label:"4 · Start small",name:"How do we start without overcommitting?",group:"journey",summary:"Protects capacity while creating room to grow.",x:910,y:480},
  {id:"road5",label:"5 · Fund",name:"How do we fund and sustain it?",group:"journey",summary:"Covers funding, advocacy, and ongoing costs.",x:840,y:600},
  {id:"road6",label:"6 · Keep running",name:"How do we keep it running?",group:"journey",summary:"Covers staffing, training, documentation, and policies.",x:670,y:660},
  {id:"documented",label:"Documented Tools",name:"Documented Tools",group:"page",summary:"GoLM SOPs, software guides, and file-preparation resources.",x:90,y:95},
  {id:"tooltype",label:"Browse Tool Type",name:"Browse by Tool Type",group:"page",summary:"A category-based route into documented tools.",x:90,y:210},
  {id:"typesprograms",label:"Program Types",name:"Types of programs",group:"page",summary:"Open lab, workshop, drop-in, and multi-week formats.",x:50,y:310},
  {id:"designprogram",label:"Design Program",name:"Designing a program",group:"page",summary:"Starts planning with purpose rather than only a fun idea.",x:50,y:415},
  {id:"facilitate",label:"Facilitation",name:"Facilitating a program",group:"page",summary:"What happens when patrons arrive and the program begins.",x:80,y:530},
  {id:"staffprograms",label:"Staffing",name:"Staffing programs",group:"page",summary:"Realistic staffing numbers and required knowledge.",x:155,y:625},
  {id:"iterate",label:"Iterate",name:"Iterating and improving",group:"page",summary:"Improves programs without burning out staff.",x:300,y:680},
  {id:"fullpolicies",label:"Full Policy Sets",name:"Full Library Makerspace Policies",group:"page",summary:"Complete policy sets from member libraries.",x:400,y:740},
  {id:"librarylist",label:"Library List",name:"Library List",group:"page",summary:"Member libraries with detailed wiki profiles.",x:540,y:750},
  {id:"age",label:"Age Rules",name:"Age Requirements",group:"page",summary:"Policy examples for makerspace age requirements.",x:620,y:565},
  {id:"residency",label:"Residency",name:"Residency and Cardholder Requirements",group:"page",summary:"Policy examples for eligibility.",x:620,y:500},
  {id:"approved",label:"Approved Uses",name:"Approved and Prohibited Uses",group:"page",summary:"Defines allowed and prohibited equipment uses.",x:610,y:435},
  {id:"reservations",label:"Reservations",name:"Equipment Reservation and Scheduling",group:"page",summary:"Examples for reserving and scheduling equipment.",x:600,y:370},
  {id:"training",label:"Certification",name:"Training and Certification Requirements",group:"page",summary:"Examples for required training and certification.",x:600,y:300},
  {id:"behavior",label:"Behavior",name:"Behavior Expectations",group:"page",summary:"Examples for patron conduct.",x:605,y:235},
  {id:"ppe",label:"PPE",name:"Personal Protective Equipment (PPE)",group:"page",summary:"Examples for required protective equipment.",x:610,y:175},
  {id:"emergency",label:"Emergencies",name:"Emergency Procedures",group:"page",summary:"Examples for makerspace emergency procedures.",x:700,y:250},
  {id:"liability",label:"Liability",name:"Liability and Waivers",group:"page",summary:"Examples for liability language and waivers.",x:720,y:310},
  {id:"programschedule",label:"Scheduling",name:"Programs and Scheduling",group:"page",summary:"Examples governing programs and scheduling.",x:700,y:385},
  {id:"branding",label:"Branding",name:"Branding",group:"page",summary:"GoLM logos and brand assets.",x:785,y:675},
  {id:"bylaws",label:"ByLaws",name:"ByLaws",group:"page",summary:"The organizational rules governing GoLM.",x:920,y:695}
];

const links = [
  ["welcome","roadmap"],["welcome","tools"],["welcome","programming"],["welcome","equipment"],["welcome","policy"],["welcome","about"],["welcome","faq"],
  ["roadmap","patron"],["roadmap","toolkit"],["roadmap","road1"],["road1","road2"],["road2","road3"],["road3","road4"],["road4","road5"],["road5","road6"],
  ["tools","documented"],["tools","tooltype"],["tools","equipment"],["equipment","documented"],["equipment","tooltype"],["equipment","road3"],
  ["programming","typesprograms"],["programming","designprogram"],["programming","facilitate"],["programming","staffprograms"],["programming","iterate"],["programming","patron"],["programming","tools"],
  ["policy","fullpolicies"],["policy","librarylist"],["policy","age"],["policy","residency"],["policy","approved"],["policy","reservations"],["policy","training"],["policy","behavior"],["policy","ppe"],["policy","emergency"],["policy","liability"],["policy","programschedule"],
  ["about","branding"],["about","bylaws"],["about","faq"],["about","librarylist"],["faq","roadmap"],["faq","policy"],["faq","tools"],["faq","programming"],["faq","road1"],["faq","road4"],["faq","fullpolicies"]
];

export function GolmNetwork() {
  const [selected, setSelected] = useState(nodes[0]);
  const byId = Object.fromEntries(nodes.map(node => [node.id, node]));
  return (
    <section className="network-shell" aria-label="Interactive GoLM wiki network">
      <div className="network-legend" aria-label="Page types">
        <span className="hub">Hub</span><span className="section">Main section</span>
        <span className="journey">Roadmap page</span><span className="page">Linked page</span>
        <span className="external">External companion</span>
      </div>
      <svg className="network-svg" viewBox="0 0 970 790" role="img" aria-label="Connected GoLM wiki pages">
        <g className="network-lines">
          {links.map(([a,b], index) => <line key={index} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} />)}
        </g>
        <g>
          {nodes.map(node => (
            <g className={`network-node ${node.group} ${selected.id === node.id ? "selected" : ""}`} key={node.id}
              transform={`translate(${node.x} ${node.y})`} onClick={() => setSelected(node)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelected(node);
                }
              }}
              role="button" tabIndex={0} aria-label={node.name}>
              <circle r={node.group === "hub" ? 46 : node.group === "section" ? 36 : 28} />
              <text textAnchor="middle">{node.label.length > 18 ? `${node.label.slice(0,17)}…` : node.label}</text>
            </g>
          ))}
        </g>
      </svg>
      <div className="network-detail">
        <span>{selected.group === "hub" ? "Hub" : selected.group === "section" ? "Main section" : selected.group === "journey" ? "Roadmap page" : selected.group === "external" ? "External companion" : "Wiki page"}</span>
        <strong>{selected.name}</strong>
        <p>{selected.summary}</p>
      </div>
    </section>
  );
}

type ProposedView = "all" | "launch" | "sustain" | "shared";

const proposedDetails: Record<ProposedView, { title: string; copy: string }> = {
  all: {
    title: "One community, two journeys",
    copy: "Visitors choose a path, move through shared resources when useful, and bring examples and lessons back to GoLM.",
  },
  launch: {
    title: "Advocate for & Launch",
    copy: "The current Roadmap, purchasing guidance, and launch policies become a sequence from purpose to opening.",
  },
  sustain: {
    title: "Run, Grow & Sustain",
    copy: "Programming, staffing, iteration, policy examples, and long-term operations become one continuing practice path.",
  },
  shared: {
    title: "Shared intersections",
    copy: "Tools, training, safety, and library examples support both journeys without duplicating content.",
  },
};

export function ProposedGolmNetwork() {
  const [view, setView] = useState<ProposedView>("all");
  const detail = proposedDetails[view];

  return (
    <section className={`proposed-network view-${view}`} aria-label="Possible future GoLM wiki network">
      <div className="proposed-controls" aria-label="Highlight part of the proposed wiki">
        {([
          ["all", "Whole web"],
          ["launch", "Advocate & launch"],
          ["sustain", "Run, grow & sustain"],
          ["shared", "Shared intersections"],
        ] as [ProposedView, string][]).map(([id, label]) => (
          <button key={id} type="button" className={view === id ? "active" : ""} aria-pressed={view === id}
            onClick={() => setView(id)}>
            {label}
          </button>
        ))}
      </div>

      <svg className="proposed-svg" viewBox="0 0 970 750" role="img"
        aria-label="A journey-based GoLM wiki web with two pathways, shared resources, and a return to GoLM">
        <defs>
          <marker id="return-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0 L8 4 L0 8 Z" />
          </marker>
        </defs>
        <g className="proposed-lines">
          <path d="M485 92 V145" />
          <path className="launch" d="M445 212 C365 235 290 260 220 300" />
          <path className="sustain" d="M525 212 C605 235 680 260 750 300" />
          <path className="launch" d="M220 365 L95 435 M220 365 L220 435 M220 365 L345 435" />
          <path className="launch" d="M95 485 L90 570 M220 485 V570 M345 485 L350 570" />
          <path className="sustain" d="M750 365 L625 435 M750 365 L750 435 M750 365 L875 435" />
          <path className="sustain" d="M625 485 L620 570 M750 485 V570 M875 485 L880 570" />
          <path className="shared" d="M345 460 C410 420 430 380 455 340 M625 460 C560 420 540 380 515 340" />
          <path className="shared" d="M350 590 C420 555 440 510 455 470 M620 590 C550 555 530 510 515 470" />
          <path className="launch return" d="M90 600 C145 675 305 690 430 660" />
          <path className="sustain return" d="M880 600 C825 675 665 690 540 660" />
          <path className="shared return" d="M485 510 V625" />
          <path className="return-loop" d="M485 704 C925 720 930 50 555 55" markerEnd="url(#return-arrow)" />
        </g>

        <g className="proposed-node identity">
          <circle cx="485" cy="58" r="48" />
          <text x="485" y="54" textAnchor="middle">GoLM</text>
          <text className="small" x="485" y="74" textAnchor="middle">Mission · Vision · Goals</text>
        </g>
        <g className="proposed-node question">
          <rect x="315" y="145" width="340" height="70" rx="20" />
          <text x="485" y="174" textAnchor="middle">Where are you in your</text>
          <text x="485" y="197" textAnchor="middle">makerspace journey?</text>
        </g>
        <g className="proposed-node branch launch">
          <rect x="80" y="300" width="280" height="65" rx="18" />
          <text x="220" y="328" textAnchor="middle">Advocate for & Launch</text>
          <text x="220" y="350" textAnchor="middle">a Makerspace</text>
        </g>
        <g className="proposed-node branch sustain">
          <rect x="610" y="300" width="280" height="65" rx="18" />
          <text x="750" y="328" textAnchor="middle">Run, Grow & Sustain</text>
          <text x="750" y="350" textAnchor="middle">a Makerspace</text>
        </g>

        <g className="launch">
          <ProposedNode x={95} y={460} lines={["Why &", "Who?"]} />
          <ProposedNode x={220} y={460} lines={["Choose", "Focus"]} />
          <ProposedNode x={345} y={460} lines={["Start", "Small"]} />
          <ProposedNode x={90} y={595} lines={["Fund &", "Advocate"]} />
          <ProposedNode x={220} y={595} lines={["Equipment", "Purchasing"]} />
          <ProposedNode x={350} y={595} lines={["Launch", "Policies"]} />
        </g>
        <g className="sustain">
          <ProposedNode x={625} y={460} lines={["Program", "Types"]} />
          <ProposedNode x={750} y={460} lines={["Design &", "Facilitate"]} />
          <ProposedNode x={875} y={460} lines={["Staffing", "Programs"]} />
          <ProposedNode x={620} y={595} lines={["Iterate &", "Improve"]} />
          <ProposedNode x={750} y={595} lines={["Full Policy", "Sets"]} />
          <ProposedNode x={880} y={595} lines={["Keep It", "Running"]} />
        </g>
        <g className="shared">
          <SharedNode y={315} label="Tools & Software" />
          <SharedNode y={410} label="Training & Safety" />
          <SharedNode y={505} label="Library Examples" />
        </g>
        <g className="proposed-node identity return-node">
          <rect x="425" y="625" width="120" height="79" rx="22" />
          <text x="485" y="658" textAnchor="middle">Share back</text>
          <text x="485" y="681" textAnchor="middle">with GoLM</text>
        </g>
      </svg>

      <div className="network-detail proposed-detail" aria-live="polite">
        <span>Proposed view</span>
        <strong>{detail.title}</strong>
        <p>{detail.copy}</p>
      </div>
    </section>
  );
}

function ProposedNode({ x, y, lines }: { x: number; y: number; lines: [string, string] }) {
  return (
    <g className="proposed-node page">
      <circle cx={x} cy={y} r="34" />
      <text x={x} y={y - 3} textAnchor="middle">{lines[0]}</text>
      <text x={x} y={y + 15} textAnchor="middle">{lines[1]}</text>
    </g>
  );
}

function SharedNode({ y, label }: { y: number; label: string }) {
  return (
    <g className="proposed-node shared-node">
      <rect x="420" y={y - 22} width="130" height="44" rx="22" />
      <text x="485" y={y + 5} textAnchor="middle">{label}</text>
    </g>
  );
}
