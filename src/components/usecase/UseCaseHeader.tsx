import { Printer, ArrowLeft, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const UseCaseHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-card border-b border-border sticky top-0 z-10">
      {/* Top bar */}
      <div className="bg-foreground text-background px-8 py-2 flex items-center justify-between text-xs">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
        >
          <ArrowLeft className="w-3 h-3" />
          ← Back to Experiment 01 (SRS)
        </button>
        <button
          onClick={() => navigate("/experiment-04")}
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
        >
          Experiment 04 (Class Diagram) →
        </button>
        <span className="opacity-70">Software Engineering Laboratory</span>
      </div>

      {/* Main header */}
      <div className="max-w-4xl mx-auto px-8 py-6">
        <div className="flex items-start justify-between">
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 text-primary text-xs font-semibold tracking-widest uppercase mb-3">
              <GraduationCap className="w-4 h-4" />
              Department of Computer Science &amp; Engineering
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-1">
              Experiment 02: Use Case Diagrams
            </h1>
            <p className="text-base text-muted-foreground font-medium">
              Digital Steganography: Hiding Data in Images
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.print()} className="mt-2">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-5 border-t border-border">
          {[
            { label: "Subject", value: "Software Engineering" },
            { label: "Experiment No.", value: "02" },
            { label: "Prepared By", value: "Development Team" },
            { label: "Institution", value: "Engineering College" },
            { label: "Academic Year", value: "2025–26" },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">{item.label}</p>
              <p className="font-semibold text-foreground text-sm mt-0.5">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};
