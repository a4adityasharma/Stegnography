import { useState, useEffect } from "react";
import { ClassDiagramNavigation } from "./ClassDiagramNavigation";
import { ClassDiagramHeader } from "./ClassDiagramHeader";
import { ClassTheory } from "./sections/ClassTheory";
import { ClassDiagramOutput } from "./sections/ClassDiagramOutput";
import { ClassClassification } from "./sections/ClassClassification";
import { ClassConclusion } from "./sections/ClassConclusion";

export const ClassDiagramDocument = () => {
  const [activeSection, setActiveSection] = useState("theory-intro");

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("[id]");
      let currentSection = "theory-intro";
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <ClassDiagramNavigation activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main className="flex-1 ml-72">
        <ClassDiagramHeader />
        
        <div className="max-w-4xl mx-auto px-8 py-10">
          {/* Aim section */}
          <div className="mb-8 p-5 bg-card border border-border rounded-lg">
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider mb-2">Aim of Experiment</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To identify the classes in the <strong>Digital Steganography System</strong>, classify them as 
              strong and weak classes, and draw the class diagram representing the static structure of the system 
              including attributes, operations, and relationships between classes.
            </p>
          </div>

          <ClassTheory />
          <ClassDiagramOutput />
          <ClassClassification />
          <ClassConclusion />
          
          <footer className="mt-16 pt-6 border-t border-border">
            <div className="text-center space-y-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Experiment 04: Class Diagrams
              </p>
              <p className="text-xs text-muted-foreground/60">
                Digital Steganography: Hiding Data in Images • Software Engineering Laboratory
              </p>
              <p className="text-[10px] text-muted-foreground/40 mt-2">
                Department of Computer Science & Engineering • Academic Year 2025–26
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};
