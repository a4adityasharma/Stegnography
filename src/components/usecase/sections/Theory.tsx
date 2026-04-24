import { BookOpen, Box, ArrowRightLeft, Info } from "lucide-react";

export const Theory = () => {
  return (
    <div className="space-y-10">
      {/* Introduction to Use Case Diagrams */}
      <section id="theory-intro" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <BookOpen className="w-5 h-5 text-primary" />
          1.1 Introduction to Use Case Diagrams
        </h2>
        <p className="srs-text mb-4">
          A <strong>Use Case Diagram</strong> is a behavioral UML (Unified Modeling Language) diagram that 
          captures the functional requirements of a system. It represents the interaction between external 
          entities (actors) and the system under consideration, illustrating <em>what</em> the system does 
          from the user's perspective without specifying <em>how</em> it accomplishes it.
        </p>
        <p className="srs-text mb-4">
          Use Case Diagrams are essential during the requirements analysis phase of software development. 
          They provide a high-level view of the system's functionality, helping stakeholders, developers, 
          and testers understand the scope and boundaries of the system. For our <strong>Digital 
          Steganography System</strong>, the use case diagram defines all major operations such as message 
          encoding, decoding, encryption support, and quality analysis.
        </p>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-4">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground/80">
              The primary components of a use case diagram are categorized into two groups: 
              <strong> Things</strong> (structural elements) and <strong> Relationships</strong> (connections 
              between elements).
            </p>
          </div>
        </div>
      </section>

      {/* Things in Use Case Diagrams */}
      <section id="theory-things" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <Box className="w-5 h-5 text-primary" />
          1.2 Things in Use Case Diagrams
        </h2>

        <h3 className="srs-subheading">1.2.1 Actors</h3>
        <p className="srs-text mb-4">
          An <strong>Actor</strong> represents an external entity that interacts with the system. Actors 
          can be human users, other systems, or hardware devices. They are depicted as stick figures in 
          the diagram and are placed outside the system boundary.
        </p>
        <div className="overflow-x-auto mb-8">
          <table className="srs-table">
            <thead>
              <tr>
                <th>Actor</th>
                <th>Description</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">User</td>
                <td>Primary actor who uploads images, encodes/decodes messages, and downloads stego images</td>
                <td><span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-primary/10 text-primary border border-primary/20">Primary</span></td>
              </tr>
              <tr>
                <td className="font-semibold">Admin</td>
                <td>System administrator responsible for managing encryption libraries, server configuration, and analytics</td>
                <td><span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-muted text-muted-foreground border border-border">Secondary</span></td>
              </tr>
              <tr>
                <td className="font-semibold">Crypto API</td>
                <td>External Web Crypto API used for AES-256 encryption/decryption operations</td>
                <td><span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-accent/10 text-accent border border-accent/20">External System</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="srs-subheading">1.2.2 Use Cases</h3>
        <p className="srs-text mb-4">
          A <strong>Use Case</strong> describes a specific functionality or service that the system provides 
          to its actors. Each use case represents a discrete unit of interaction and is depicted as an 
          ellipse (oval) with the use case name inside it, placed within the system boundary rectangle.
        </p>
        <div className="overflow-x-auto">
          <table className="srs-table">
            <thead>
              <tr>
                <th className="w-24">Use Case ID</th>
                <th className="w-44">Use Case Name</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "UC-01", name: "Upload Cover Image", desc: "User uploads a cover image in PNG, BMP, or JPEG format for steganographic operations" },
                { id: "UC-02", name: "Message Encoding", desc: "System embeds secret text into the cover image using LSB steganography technique" },
                { id: "UC-03", name: "Download Stego Image", desc: "User downloads the generated stego image containing the hidden message" },
                { id: "UC-04", name: "Message Decoding", desc: "System extracts the hidden message from an uploaded stego image" },
                { id: "UC-05", name: "Encryption Support", desc: "Optional AES-256 encryption of message payload before embedding" },
                { id: "UC-06", name: "Quality Analysis", desc: "Display PSNR value and visual comparison between original and stego images" },
                { id: "UC-07", name: "Validate Image", desc: "System validates uploaded image for supported format, size, and integrity" },
                { id: "UC-08", name: "Manage Encryption Libraries", desc: "Admin manages and updates encryption algorithms and key management policies" },
              ].map((uc) => (
                <tr key={uc.id}>
                  <td><span className="font-mono text-xs font-semibold text-primary">{uc.id}</span></td>
                  <td className="font-semibold">{uc.name}</td>
                  <td>{uc.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Relationships */}
      <section id="theory-relationships" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <ArrowRightLeft className="w-5 h-5 text-primary" />
          1.3 Relationships in Use Case Diagrams
        </h2>
        <p className="srs-text mb-6">
          Relationships define how actors and use cases are connected. There are four primary types of 
          relationships in use case diagrams:
        </p>

        {/* Relationship cards */}
        <div className="space-y-6">
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.1 Association</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                An <strong>Association</strong> is the most basic relationship, represented by a solid line 
                connecting an actor to a use case. It indicates that the actor participates in or triggers the 
                use case.
              </p>
              <ul className="srs-list">
                <li><strong>User ── Message Encoding:</strong> The User initiates the encoding process</li>
                <li><strong>User ── Message Decoding:</strong> The User initiates the decoding process</li>
                <li><strong>User ── Upload Cover Image:</strong> The User uploads images for processing</li>
                <li><strong>Admin ── Manage Encryption Libraries:</strong> The Admin manages system encryption configuration</li>
              </ul>
            </div>
          </div>

          <div className="border border-primary/30 rounded-lg overflow-hidden">
            <div className="bg-primary/5 px-5 py-3 border-b border-primary/20">
              <h3 className="text-sm font-bold text-foreground">1.3.2 Include Relationship (<span className="font-mono text-primary">«include»</span>)</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                An <strong>Include</strong> relationship indicates that a base use case <em>always</em> incorporates 
                the behavior of another use case. It is mandatory — the included use case must execute for the 
                base use case to complete. Represented by a dashed arrow with the stereotype 
                <span className="font-mono text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded mx-1">«include»</span>.
              </p>
              <ul className="srs-list">
                <li><strong>Message Encoding → «include» → Upload Cover Image:</strong> Encoding always requires an uploaded cover image</li>
                <li><strong>Message Encoding → «include» → Validate Image:</strong> The system must validate the image before embedding</li>
                <li><strong>Message Decoding → «include» → Upload Cover Image:</strong> Decoding requires uploading a stego image</li>
                <li><strong>Message Decoding → «include» → Validate Image:</strong> The uploaded stego image must be validated</li>
              </ul>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.3 Extend Relationship (<span className="font-mono text-muted-foreground">«extend»</span>)</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                An <strong>Extend</strong> relationship indicates that a use case <em>optionally</em> adds 
                behavior to a base use case under certain conditions. Represented by a dashed arrow with the 
                stereotype <span className="font-mono text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded mx-1">«extend»</span>.
              </p>
              <ul className="srs-list">
                <li><strong>Encryption Support → «extend» → Message Encoding:</strong> User may optionally choose to encrypt the message before embedding</li>
                <li><strong>Quality Analysis → «extend» → Message Encoding:</strong> After encoding, the system may optionally display PSNR and quality comparison</li>
                <li><strong>Download Stego Image → «extend» → Message Encoding:</strong> After successful encoding, the user may download the stego image</li>
              </ul>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.4 Generalization</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                A <strong>Generalization</strong> relationship represents an inheritance hierarchy between actors 
                or between use cases. A child actor inherits all associations of the parent actor and may have 
                additional ones.
              </p>
              <ul className="srs-list">
                <li><strong>Admin generalizes User:</strong> The Admin actor inherits all User capabilities (encoding, decoding, uploading) and additionally has access to system management functions such as managing encryption libraries and viewing server analytics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
