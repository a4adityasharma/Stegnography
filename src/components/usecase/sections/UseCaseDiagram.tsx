import { Eye, LayoutDashboard } from "lucide-react";

export const UseCaseDiagram = () => {
  return (
    <div className="space-y-10">
      {/* Diagram Description */}
      <section id="ucd-description" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <LayoutDashboard className="w-5 h-5 text-primary" />
          2.1 Use Case Diagram Description
        </h2>
        <p className="srs-text mb-4">
          The Use Case Diagram for the <strong>Digital Steganography System</strong> illustrates the 
          interactions between external actors and the system's core functionalities. The diagram is 
          organized as follows:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {[
            {
              title: "System Boundary",
              desc: 'Represented by a rectangle labeled "Digital Steganography System". All use cases are placed within this boundary, while actors are positioned outside.',
            },
            {
              title: "Actor Placement",
              desc: "User (primary) and Admin (secondary) are placed on the left. Crypto API (external system) is positioned on the right side of the system boundary.",
            },
            {
              title: "Core Use Cases",
              desc: "Message Encoding and Message Decoding are placed centrally as the primary functionalities of the system.",
            },
            {
              title: "Supporting & Optional",
              desc: "Upload and Validate are connected via «include». Encryption, Quality Analysis, and Download are connected via «extend».",
            },
          ].map((card) => (
            <div key={card.title} className="p-4 bg-card border border-border rounded-lg">
              <h4 className="text-sm font-bold text-foreground mb-1">{card.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="srs-subheading">Relationship Summary</h3>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-foreground text-background">
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Type</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">From</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">To</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { type: "Association", from: "User", to: "Message Encoding", desc: "User initiates encoding" },
                { type: "Association", from: "User", to: "Message Decoding", desc: "User initiates decoding" },
                { type: "«include»", from: "Message Encoding", to: "Upload Cover Image", desc: "Encoding requires image upload" },
                { type: "«include»", from: "Message Encoding", to: "Validate Image", desc: "Image must be validated" },
                { type: "«include»", from: "Message Decoding", to: "Upload Cover Image", desc: "Decoding requires stego image upload" },
                { type: "«include»", from: "Message Decoding", to: "Validate Image", desc: "Stego image must be validated" },
                { type: "«extend»", from: "Encryption Support", to: "Message Encoding", desc: "Optional encryption before embedding" },
                { type: "«extend»", from: "Quality Analysis", to: "Message Encoding", desc: "Optional quality metrics display" },
                { type: "«extend»", from: "Download Stego Image", to: "Message Encoding", desc: "Optional download after encoding" },
                { type: "Generalization", from: "Admin", to: "User", desc: "Admin inherits User capabilities" },
                { type: "Association", from: "Crypto API", to: "Encryption Support", desc: "External encryption service" },
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                  <td className="px-5 py-2.5">
                    <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                      row.type === "«include»" ? "bg-primary/10 text-primary" :
                      row.type === "«extend»" ? "bg-muted text-muted-foreground" :
                      row.type === "Generalization" ? "bg-accent/10 text-accent" :
                      "bg-foreground/5 text-foreground"
                    }`}>
                      {row.type}
                    </span>
                  </td>
                  <td className="px-5 py-2.5 font-medium text-foreground">{row.from}</td>
                  <td className="px-5 py-2.5 text-muted-foreground">{row.to}</td>
                  <td className="px-5 py-2.5 text-muted-foreground">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual Diagram */}
      <section id="ucd-diagram" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <Eye className="w-5 h-5 text-primary" />
          2.2 Use Case Diagram
        </h2>
        <p className="srs-text mb-6">
          The following diagram visually represents the complete use case model of the Digital 
          Steganography System:
        </p>

        <div className="bg-card border-2 border-border rounded-xl p-8 overflow-x-auto">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-semibold mb-4 text-center">
            Figure 2.1 — Use Case Diagram: Digital Steganography System
          </p>
          <div className="min-w-[700px]">
            <svg viewBox="0 0 900 650" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              {/* System Boundary */}
              <rect x="200" y="20" width="500" height="580" rx="8" ry="8" 
                className="fill-none stroke-foreground/30" strokeWidth="2" strokeDasharray="10,5" />
              <text x="450" y="50" textAnchor="middle" className="fill-foreground text-sm font-bold">
                Digital Steganography System
              </text>

              {/* Actor: User */}
              <g transform="translate(80, 200)">
                <circle cx="0" cy="0" r="15" className="fill-primary/10 stroke-foreground" strokeWidth="2" />
                <line x1="0" y1="15" x2="0" y2="50" className="stroke-foreground" strokeWidth="2" />
                <line x1="-20" y1="30" x2="20" y2="30" className="stroke-foreground" strokeWidth="2" />
                <line x1="0" y1="50" x2="-15" y2="75" className="stroke-foreground" strokeWidth="2" />
                <line x1="0" y1="50" x2="15" y2="75" className="stroke-foreground" strokeWidth="2" />
                <text x="0" y="95" textAnchor="middle" className="fill-foreground text-xs font-bold">User</text>
                <text x="0" y="107" textAnchor="middle" className="fill-muted-foreground text-[8px]">(Primary)</text>
              </g>

              {/* Actor: Admin */}
              <g transform="translate(80, 450)">
                <circle cx="0" cy="0" r="15" className="fill-primary/10 stroke-foreground" strokeWidth="2" />
                <line x1="0" y1="15" x2="0" y2="50" className="stroke-foreground" strokeWidth="2" />
                <line x1="-20" y1="30" x2="20" y2="30" className="stroke-foreground" strokeWidth="2" />
                <line x1="0" y1="50" x2="-15" y2="75" className="stroke-foreground" strokeWidth="2" />
                <line x1="0" y1="50" x2="15" y2="75" className="stroke-foreground" strokeWidth="2" />
                <text x="0" y="95" textAnchor="middle" className="fill-foreground text-xs font-bold">Admin</text>
                <text x="0" y="107" textAnchor="middle" className="fill-muted-foreground text-[8px]">(Secondary)</text>
              </g>

              {/* Actor: Crypto API */}
              <g transform="translate(820, 300)">
                <rect x="-35" y="-18" width="70" height="36" rx="4" className="fill-primary/5 stroke-foreground" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" className="fill-foreground text-[9px] font-bold">Crypto API</text>
                <text x="0" y="-26" textAnchor="middle" className="fill-muted-foreground text-[8px] italic">«system»</text>
              </g>

              {/* Use Case Ellipses */}
              <ellipse cx="370" cy="100" rx="85" ry="28" className="fill-primary/5 stroke-primary/60" strokeWidth="1.5" />
              <text x="370" y="96" textAnchor="middle" className="fill-foreground text-[10px]">Upload Cover</text>
              <text x="370" y="108" textAnchor="middle" className="fill-foreground text-[10px]">Image</text>

              <ellipse cx="570" cy="100" rx="75" ry="28" className="fill-primary/5 stroke-primary/60" strokeWidth="1.5" />
              <text x="570" y="96" textAnchor="middle" className="fill-foreground text-[10px]">Validate</text>
              <text x="570" y="108" textAnchor="middle" className="fill-foreground text-[10px]">Image</text>

              <ellipse cx="400" cy="230" rx="90" ry="30" className="fill-primary/10 stroke-primary" strokeWidth="2" />
              <text x="400" y="226" textAnchor="middle" className="fill-foreground text-[11px] font-bold">Message</text>
              <text x="400" y="240" textAnchor="middle" className="fill-foreground text-[11px] font-bold">Encoding</text>

              <ellipse cx="400" cy="340" rx="90" ry="30" className="fill-primary/10 stroke-primary" strokeWidth="2" />
              <text x="400" y="336" textAnchor="middle" className="fill-foreground text-[11px] font-bold">Message</text>
              <text x="400" y="350" textAnchor="middle" className="fill-foreground text-[11px] font-bold">Decoding</text>

              <ellipse cx="600" cy="230" rx="80" ry="28" className="fill-primary/5 stroke-primary/60" strokeWidth="1.5" />
              <text x="600" y="226" textAnchor="middle" className="fill-foreground text-[10px]">Encryption</text>
              <text x="600" y="238" textAnchor="middle" className="fill-foreground text-[10px]">Support</text>

              <ellipse cx="600" cy="380" rx="80" ry="28" className="fill-primary/5 stroke-primary/60" strokeWidth="1.5" />
              <text x="600" y="376" textAnchor="middle" className="fill-foreground text-[10px]">Quality</text>
              <text x="600" y="388" textAnchor="middle" className="fill-foreground text-[10px]">Analysis</text>

              <ellipse cx="400" cy="460" rx="85" ry="28" className="fill-primary/5 stroke-primary/60" strokeWidth="1.5" />
              <text x="400" y="456" textAnchor="middle" className="fill-foreground text-[10px]">Download Stego</text>
              <text x="400" y="468" textAnchor="middle" className="fill-foreground text-[10px]">Image</text>

              <ellipse cx="400" cy="550" rx="90" ry="28" className="fill-primary/5 stroke-primary/60" strokeWidth="1.5" />
              <text x="400" y="546" textAnchor="middle" className="fill-foreground text-[10px]">Manage Encryption</text>
              <text x="400" y="558" textAnchor="middle" className="fill-foreground text-[10px]">Libraries</text>

              {/* Association Lines */}
              <line x1="100" y1="230" x2="310" y2="230" className="stroke-foreground/60" strokeWidth="1.5" />
              <line x1="100" y1="250" x2="310" y2="340" className="stroke-foreground/60" strokeWidth="1.5" />
              <line x1="100" y1="200" x2="285" y2="100" className="stroke-foreground/60" strokeWidth="1.5" />
              <line x1="100" y1="260" x2="315" y2="460" className="stroke-foreground/60" strokeWidth="1.5" />
              <line x1="100" y1="480" x2="310" y2="550" className="stroke-foreground/60" strokeWidth="1.5" />

              {/* Generalization: Admin → User */}
              <line x1="80" y1="435" x2="80" y2="310" className="stroke-foreground/60" strokeWidth="1.5" />
              <polygon points="80,300 74,314 86,314" className="fill-none stroke-foreground/60" strokeWidth="1.5" />

              {/* Crypto API → Encryption Support */}
              <line x1="790" y1="300" x2="680" y2="240" className="stroke-foreground/60" strokeWidth="1.5" />

              {/* Include relationships */}
              <line x1="370" y1="200" x2="370" y2="128" className="stroke-primary" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="340" y="168" className="fill-primary text-[8px] font-semibold">«include»</text>

              <line x1="450" y1="205" x2="530" y2="122" className="stroke-primary" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="470" y="155" className="fill-primary text-[8px] font-semibold">«include»</text>

              <line x1="350" y1="312" x2="350" y2="128" className="stroke-primary" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="310" y="220" className="fill-primary text-[8px] font-semibold">«include»</text>

              <line x1="460" y1="318" x2="545" y2="125" className="stroke-primary" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="510" y="230" className="fill-primary text-[8px] font-semibold">«include»</text>

              {/* Extend relationships */}
              <line x1="520" y1="230" x2="490" y2="230" className="stroke-muted-foreground" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="495" y="222" className="fill-muted-foreground text-[8px] font-semibold">«extend»</text>

              <line x1="540" y1="365" x2="465" y2="255" className="stroke-muted-foreground" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="510" y="305" className="fill-muted-foreground text-[8px] font-semibold">«extend»</text>

              <line x1="400" y1="432" x2="400" y2="260" className="stroke-muted-foreground" strokeWidth="1.5" strokeDasharray="6,3" />
              <text x="408" y="360" className="fill-muted-foreground text-[8px] font-semibold">«extend»</text>
            </svg>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-6 justify-center text-xs text-muted-foreground bg-muted/30 rounded-lg py-3 px-4 border border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-0 border-t-2 border-foreground/60"></div>
            <span>Association</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0 border-t-2 border-dashed border-primary"></div>
            <span className="font-mono">«include»</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0 border-t-2 border-dashed border-muted-foreground"></div>
            <span className="font-mono">«extend»</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0 border-t-2 border-foreground/60"></div>
            <div className="w-0 h-0 border-l-[6px] border-l-foreground/60 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent -ml-1"></div>
            <span>Generalization</span>
          </div>
        </div>
      </section>
    </div>
  );
};
