import { Users, UserCog, AlertTriangle } from "lucide-react";

export const ActorResponsibilities = () => {
  return (
    <div className="space-y-10">
      {/* User Responsibilities */}
      <section id="actor-user" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <Users className="w-5 h-5 text-primary" />
          4.1 User Responsibilities
        </h2>
        <p className="srs-text mb-4">
          The <strong>User</strong> is the primary actor of the Digital Steganography System. The User is 
          responsible for all core steganographic operations and must ensure proper usage of the system 
          to achieve reliable results.
        </p>

        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-foreground text-background">
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Responsibility</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Description</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider w-28">Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { resp: "Provide Valid Cover Image", desc: "Upload images in supported formats (PNG, BMP, JPEG) with appropriate resolution for the intended message size", uc: "UC-01" },
                { resp: "Enter Secret Message", desc: "Input the text message to be hidden, ensuring it does not exceed the embedding capacity of the selected cover image", uc: "UC-02" },
                { resp: "Use Lossless Formats", desc: "Ensure stego images are stored and shared in PNG format to prevent data loss from lossy compression (JPEG)", uc: "UC-03" },
                { resp: "Manage Encryption Keys", desc: "Securely store and remember encryption keys/passphrases used during encoding; the system does not store keys", uc: "UC-05" },
                { resp: "Provide Unmodified Stego Image", desc: "When decoding, ensure the stego image has not been altered, resized, or re-compressed since encoding", uc: "UC-04" },
                { resp: "Review Quality Metrics", desc: "Optionally review PSNR values and visual comparison to assess the imperceptibility of the steganographic changes", uc: "UC-06" },
                { resp: "Use Supported Browser", desc: "Access the application through a modern, supported browser (Chrome, Firefox, Safari, Edge) with JavaScript enabled", uc: "All" },
              ].map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                  <td className="px-5 py-3 font-semibold text-foreground">{item.resp}</td>
                  <td className="px-5 py-3 text-muted-foreground">{item.desc}</td>
                  <td className="px-5 py-3"><span className="font-mono text-xs font-semibold text-primary">{item.uc}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Admin Responsibilities */}
      <section id="actor-admin" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <UserCog className="w-5 h-5 text-primary" />
          4.2 Admin Responsibilities
        </h2>
        <p className="srs-text mb-4">
          The <strong>Admin</strong> is a secondary actor who inherits all User capabilities through 
          generalization. In addition to performing standard steganographic operations, the Admin is 
          responsible for system management, maintenance, and security oversight.
        </p>

        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-foreground text-background">
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Responsibility</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Description</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider w-28">Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { resp: "Manage Encryption Libraries", desc: "Update, configure, and maintain encryption algorithms and libraries used for AES-256 encryption support", uc: "UC-08" },
                { resp: "Server Configuration", desc: "Configure and maintain server-side infrastructure for hosting the web application, ensuring 99.5% uptime", uc: "Admin" },
                { resp: "Monitor Performance", desc: "Track system performance metrics including encoding speed, page load times, and concurrent user handling", uc: "Admin" },
                { resp: "Security Oversight", desc: "Ensure HTTPS configuration, input validation rules, and secure random number generation are properly implemented", uc: "Admin" },
                { resp: "System Updates", desc: "Deploy updates to the steganography algorithms, UI components, and security patches as needed", uc: "Admin" },
                { resp: "Analytics & Reporting", desc: "Access server-side analytics to monitor usage patterns, error rates, and system health", uc: "Admin" },
              ].map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                  <td className="px-5 py-3 font-semibold text-foreground">{item.resp}</td>
                  <td className="px-5 py-3 text-muted-foreground">{item.desc}</td>
                  <td className="px-5 py-3"><span className="font-mono text-xs font-semibold text-primary">{item.uc}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-sm text-foreground/80">
            <strong>Note:</strong> Through generalization, the Admin actor can perform all operations 
            available to the User actor (encoding, decoding, uploading, downloading) in addition to the 
            administrative functions listed above. This inheritance ensures that the Admin can fully test 
            and verify system functionality.
          </p>
        </div>
      </section>
    </div>
  );
};
