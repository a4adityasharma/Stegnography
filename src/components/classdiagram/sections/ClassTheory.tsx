import { BookOpen, Layers, ArrowRightLeft, Info, ShieldCheck, ShieldAlert } from "lucide-react";

export const ClassTheory = () => {
  return (
    <div className="space-y-10">
      {/* Introduction */}
      <section id="theory-intro" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <BookOpen className="w-5 h-5 text-primary" />
          1.1 Introduction to Class Diagrams
        </h2>
        <p className="srs-text mb-4">
          The <strong>Class Diagram</strong> is a static diagram in UML (Unified Modeling Language). It represents 
          the static view of an application. Class diagrams are not only used for visualizing, describing, and 
          documenting different aspects of a system but also for constructing executable code of the software application.
        </p>
        <p className="srs-text mb-4">
          The class diagram describes the <strong>attributes</strong> and <strong>operations</strong> of a class 
          and also the constraints imposed on the system. Class diagrams are widely used in the modelling of 
          object-oriented systems because they are the only UML diagrams which can be mapped directly with 
          object-oriented languages.
        </p>
        <p className="srs-text mb-4">
          The class diagram shows a collection of <strong>classes, interfaces, associations, collaborations, and 
          constraints</strong>. It is also known as a <em>structural diagram</em>. For our <strong>Digital 
          Steganography System</strong>, the class diagram captures all entities involved in encoding messages 
          into images, decoding them, performing quality analysis, and managing encryption.
        </p>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-4">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground/80">
              A class diagram models the system's structure by showing classes, their attributes, methods, 
              and the relationships among objects. It is the backbone of object-oriented design.
            </p>
          </div>
        </div>
      </section>

      {/* Elements of Class Diagram */}
      <section id="theory-elements" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <Layers className="w-5 h-5 text-primary" />
          1.2 Elements of a Class Diagram
        </h2>

        <h3 className="srs-subheading">1.2.1 Class</h3>
        <p className="srs-text mb-4">
          A <strong>Class</strong> is a blueprint for an object. It encapsulates data (attributes) and behavior 
          (operations/methods). In UML, a class is represented as a rectangle divided into three compartments:
        </p>
        <ul className="srs-list mb-6">
          <li><strong>Top compartment:</strong> Class name (bold, centered)</li>
          <li><strong>Middle compartment:</strong> Attributes (with visibility modifiers: + public, - private, # protected)</li>
          <li><strong>Bottom compartment:</strong> Operations/Methods (with parameters and return types)</li>
        </ul>

        <h3 className="srs-subheading">1.2.2 Abstract Class</h3>
        <p className="srs-text mb-4">
          An <strong>Abstract Class</strong> cannot be instantiated directly. It serves as a base class that 
          defines common attributes and operations inherited by subclasses. In UML, it is marked with the 
          stereotype <span className="font-mono text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded">«abstract»</span>.
        </p>

        <h3 className="srs-subheading">1.2.3 Interface</h3>
        <p className="srs-text mb-4">
          An <strong>Interface</strong> specifies a contract of methods that implementing classes must provide. 
          It contains only method signatures without implementation.
        </p>

        <h3 className="srs-subheading">1.2.4 Visibility Modifiers</h3>
        <div className="overflow-x-auto">
          <table className="srs-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Modifier</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono font-bold text-primary">+</td>
                <td className="font-semibold">Public</td>
                <td>Accessible from any class</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-primary">-</td>
                <td className="font-semibold">Private</td>
                <td>Accessible only within the class</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-primary">#</td>
                <td className="font-semibold">Protected</td>
                <td>Accessible within the class and its subclasses</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-primary">~</td>
                <td className="font-semibold">Package</td>
                <td>Accessible within the same package</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Relationships */}
      <section id="theory-relationships" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <ArrowRightLeft className="w-5 h-5 text-primary" />
          1.3 Relationships in Class Diagrams
        </h2>
        <p className="srs-text mb-6">
          Relationships define how classes interact with each other. The following are the primary types:
        </p>

        <div className="space-y-6">
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.1 Association</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                A structural relationship that represents a connection between two classes. Shown as a solid line.
              </p>
              <ul className="srs-list">
                <li><strong>User → StegoImage:</strong> A User interacts with StegoImage objects for encoding/decoding</li>
                <li><strong>SteganographyEngine → CoverImage:</strong> The engine processes cover images</li>
              </ul>
            </div>
          </div>

          <div className="border border-primary/30 rounded-lg overflow-hidden">
            <div className="bg-primary/5 px-5 py-3 border-b border-primary/20">
              <h3 className="text-sm font-bold text-foreground">1.3.2 Composition (Strong Aggregation)</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                A "whole-part" relationship where the part <strong>cannot exist</strong> without the whole. 
                Shown as a filled diamond. If the parent is destroyed, the child is also destroyed.
              </p>
              <ul className="srs-list">
                <li><strong>StegoImage ◆── EmbeddedMessage:</strong> The embedded message cannot exist without the stego image</li>
                <li><strong>EncodingSession ◆── QualityReport:</strong> A quality report is part of an encoding session</li>
              </ul>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.3 Aggregation (Weak Aggregation)</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                A "whole-part" relationship where the part <strong>can exist independently</strong>. 
                Shown as an empty diamond.
              </p>
              <ul className="srs-list">
                <li><strong>User ◇── EncodingSession:</strong> Encoding sessions are associated with a user but can exist independently in logs</li>
              </ul>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.4 Generalization (Inheritance)</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                Represents an "is-a" relationship where a child class inherits attributes and operations from a parent.
                Shown as a solid line with an empty triangle arrowhead.
              </p>
              <ul className="srs-list">
                <li><strong>Admin inherits User:</strong> Admin is a specialized User with additional system management capabilities</li>
              </ul>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border">
              <h3 className="text-sm font-bold text-foreground">1.3.5 Dependency</h3>
            </div>
            <div className="px-5 py-4">
              <p className="srs-text mb-3">
                A weaker relationship where one class uses another temporarily. Shown as a dashed arrow.
              </p>
              <ul className="srs-list">
                <li><strong>SteganographyEngine --→ EncryptionService:</strong> The engine optionally depends on the encryption service for AES operations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Strong vs Weak */}
      <section id="theory-strong-weak" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <ShieldCheck className="w-5 h-5 text-primary" />
          1.4 Strong vs Weak Classes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-primary/30 rounded-lg overflow-hidden">
            <div className="bg-primary/5 px-5 py-3 border-b border-primary/20 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">Strong Entity (Class)</h3>
            </div>
            <div className="px-5 py-4">
              <ul className="srs-list">
                <li>Can exist <strong>independently</strong> in the system</li>
                <li>Has its own unique <strong>primary key</strong></li>
                <li>Does not depend on another class for its identity</li>
                <li>Example: <span className="font-mono text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded">User</span>, <span className="font-mono text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded">CoverImage</span></li>
              </ul>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-foreground/5 px-5 py-3 border-b border-border flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-bold text-foreground">Weak Entity (Class)</h3>
            </div>
            <div className="px-5 py-4">
              <ul className="srs-list">
                <li><strong>Cannot exist</strong> without a parent (strong) entity</li>
                <li>Identified through its relationship with the strong entity</li>
                <li>Typically represented by <strong>composition</strong></li>
                <li>Example: <span className="font-mono text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">EmbeddedMessage</span>, <span className="font-mono text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">QualityReport</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
