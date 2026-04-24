import { useState } from "react";
import { ChevronDown, ChevronRight, BookOpen, LayoutGrid, Table2, CheckCircle, Shield, FileText } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: { id: string; label: string }[];
}

const navItems: NavItem[] = [
  {
    id: "theory",
    label: "1. Theory",
    icon: <BookOpen className="w-4 h-4" />,
    children: [
      { id: "theory-intro", label: "1.1 Introduction" },
      { id: "theory-elements", label: "1.2 Elements of Class Diagram" },
      { id: "theory-relationships", label: "1.3 Relationships" },
      { id: "theory-strong-weak", label: "1.4 Strong vs Weak Classes" },
    ],
  },
  {
    id: "output",
    label: "2. Output (Class Diagram)",
    icon: <LayoutGrid className="w-4 h-4" />,
    children: [
      { id: "output-classes", label: "2.1 Class Definitions" },
      { id: "output-diagram", label: "2.2 Visual Diagram" },
    ],
  },
  {
    id: "classification",
    label: "3. Classification Table",
    icon: <Table2 className="w-4 h-4" />,
    children: [
      { id: "class-table", label: "3.1 Strong & Weak Classes" },
    ],
  },
  {
    id: "conclusion",
    label: "4. Conclusion",
    icon: <CheckCircle className="w-4 h-4" />,
    children: [
      { id: "conclusion-summary", label: "4.1 Summary" },
    ],
  },
];

interface Props {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const ClassDiagramNavigation = ({ activeSection, onNavigate }: Props) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    theory: true,
    output: true,
    classification: true,
    conclusion: true,
  });

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <nav className="w-72 bg-sidebar text-sidebar-foreground h-screen overflow-y-auto fixed left-0 top-0 border-r border-sidebar-border">
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/15 border border-primary/30 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight">Experiment 04</h1>
            <p className="text-[10px] text-sidebar-foreground/50 uppercase tracking-wider">Class Diagrams</p>
          </div>
        </div>
      </div>

      <div className="py-3 px-2">
        <p className="text-[10px] uppercase tracking-[0.15em] text-sidebar-foreground/40 font-semibold px-3 py-2 mb-1">
          Table of Contents
        </p>

        {navItems.map((item) => (
          <div key={item.id} className="mb-0.5">
            <button
              onClick={() => toggleExpand(item.id)}
              className="w-full flex items-center justify-between px-3 py-2 hover:bg-sidebar-accent/60 rounded-md transition-colors text-sidebar-foreground/80 hover:text-sidebar-foreground"
            >
              <span className="flex items-center gap-2 text-[13px] font-medium">
                {item.icon}
                {item.label}
              </span>
              {expanded[item.id] ? (
                <ChevronDown className="w-3.5 h-3.5 opacity-50" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              )}
            </button>

            {expanded[item.id] && item.children && (
              <div className="ml-5 border-l border-sidebar-border/50 pl-1 mb-1">
                {item.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() => onNavigate(child.id)}
                    className={`w-full text-left px-3 py-1.5 text-[12px] rounded-md transition-all duration-150 ${
                      activeSection === child.id
                        ? "text-primary bg-primary/10 font-semibold"
                        : "text-sidebar-foreground/55 hover:text-sidebar-foreground/80 hover:bg-sidebar-accent/40"
                    }`}
                  >
                    {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border/50 bg-sidebar">
        <div className="flex items-center gap-2 justify-center">
          <FileText className="w-3 h-3 text-sidebar-foreground/30" />
          <p className="text-[10px] text-sidebar-foreground/35 tracking-wide">
            SE Lab • AY 2025–26
          </p>
        </div>
      </div>
    </nav>
  );
};
