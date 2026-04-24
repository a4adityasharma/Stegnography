import { CheckCircle, Info } from "lucide-react";

export const ClassConclusion = () => {
  return (
    <section id="conclusion-summary" className="srs-section animate-fade-in">
      <h2 className="srs-heading">
        <CheckCircle className="w-5 h-5 text-primary" />
        4.1 Conclusion
      </h2>

      <p className="srs-text mb-6">
        In this experiment, we successfully identified and modeled the classes for the <strong>Digital 
        Steganography System</strong> using UML Class Diagrams. The following key outcomes were achieved:
      </p>

      <div className="space-y-4 mb-8">
        {[
          {
            title: "Class Identification",
            desc: "Ten distinct classes were identified covering user management, image processing, steganography operations, encryption, quality analysis, and session tracking.",
          },
          {
            title: "Strong & Weak Classification",
            desc: "Five strong classes (User, StandardUser, Administrator, CoverImage, SteganographyEngine) and five weak classes (StegoImage, EmbeddedMessage, QualityReport, EncryptionService, EncodingSession) were classified based on their dependency relationships.",
          },
          {
            title: "Relationship Mapping",
            desc: "All major UML relationships — Association, Composition, Aggregation, Generalization, and Dependency — were applied to accurately represent the system's static structure.",
          },
          {
            title: "SRS Alignment",
            desc: "The class diagram aligns with the product functions defined in Experiment 01 (SRS): Image Upload, Message Encoding, Stego Image Download, Message Decoding, Encryption Support, and Quality Analysis.",
          },
        ].map((item) => (
          <div key={item.title} className="flex items-start gap-3 p-4 bg-card border border-border rounded-lg">
            <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-sm text-foreground/80">
            The class diagram serves as the foundation for object-oriented implementation. Each class can be 
            directly mapped to TypeScript/JavaScript classes in the codebase, as demonstrated in the working 
            <span className="font-mono text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded mx-1">steganography.ts</span> 
            module of the application.
          </p>
        </div>
      </div>
    </section>
  );
};
