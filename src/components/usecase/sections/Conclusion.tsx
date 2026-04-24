import { CheckCircle, CheckCheck } from "lucide-react";

export const Conclusion = () => {
  return (
    <div className="space-y-8">
      <section id="conclusion-summary" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <CheckCircle className="w-5 h-5 text-primary" />
          5.1 Summary
        </h2>
        <p className="srs-text mb-4">
          This experiment presented a comprehensive Use Case Diagram and specifications for the
          <strong> Digital Steganography: Hiding Data in Images</strong> system. The diagram models the 
          interaction between three actors — <strong>User</strong>, <strong>Admin</strong>, and
          <strong> Crypto API</strong> — with eight distinct use cases that capture the full scope of 
          the system's functionality.
        </p>

        <h3 className="srs-subheading">Key Observations</h3>
        <div className="space-y-3 mb-6">
          {[
            {
              label: "«include»",
              text: "relationships correctly model mandatory dependencies — both Message Encoding and Message Decoding require Image Upload and Image Validation as prerequisite steps",
            },
            {
              label: "«extend»",
              text: "relationships accurately represent optional features — Encryption Support, Quality Analysis, and Stego Image Download extend the base encoding functionality without being mandatory",
            },
            {
              label: "Generalization",
              text: "relationship between Admin and User follows the inheritance principle, allowing the Admin to access all user-level functionalities along with administrative capabilities",
            },
            {
              label: "SRS Alignment",
              text: "All use cases are consistent with the Product Functions defined in the SRS (Experiment 01): Image Upload, Message Encoding, Stego Image Download, Message Decoding, Encryption Support, and Quality Analysis",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
              <CheckCheck className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                The <strong className="text-foreground">{item.label}</strong> {item.text}
              </p>
            </div>
          ))}
        </div>

        <h3 className="srs-subheading">Alignment with SRS (Experiment 01)</h3>
        <div className="border border-border rounded-lg overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-foreground text-background">
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">SRS Product Function</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">Use Case Mapping</th>
                <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider w-24">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { func: "Image Upload", uc: "UC-01 Upload Cover Image" },
                { func: "Message Encoding", uc: "UC-02 Message Encoding" },
                { func: "Stego Image Download", uc: "UC-03 Download Stego Image" },
                { func: "Message Decoding", uc: "UC-04 Message Decoding" },
                { func: "Encryption Support", uc: "UC-05 Encryption Support" },
                { func: "Quality Analysis", uc: "UC-06 Quality Analysis" },
              ].map((item, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                  <td className="px-5 py-3 font-semibold text-foreground">{item.func}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    <span className="font-mono text-xs font-semibold text-primary mr-2">
                      {item.uc.split(" ")[0]}
                    </span>
                    {item.uc.split(" ").slice(1).join(" ")}
                  </td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-primary/10 text-primary border border-primary/20">
                      <CheckCheck className="w-3 h-3" />
                      Covered
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="srs-text">
          The use case model provides a solid foundation for the next phase of development — designing 
          class diagrams, sequence diagrams, and ultimately implementing the system. Each use case 
          specification includes sufficient detail regarding preconditions, postconditions, main flows, 
          and alternate flows to guide the development team.
        </p>
      </section>
    </div>
  );
};
