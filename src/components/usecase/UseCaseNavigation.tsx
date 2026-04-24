import { useState } from "react";
import { ChevronDown, ChevronRight, BookOpen, Eye, ClipboardList, Users, CheckCircle, Shield, FileText } from "lucide-react";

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
      { id: "theory-things", label: "1.2 Things in UCD" },
      { id: "theory-relationships", label: "1.3 Relationships" },
    ],
  },
  {
    id: "use-case-diagram",
    label: "2. Use Case Diagram",
    icon: <Eye className="w-4 h-4" />,
    children: [
      { id: "ucd-description", label: "2.1 Diagram Description" },
      { id: "ucd-diagram", label: "2.2 Visual Diagram" },
    ],
  },
  {
    id: "specifications",
    label: "3. Use Case Specifications",
    icon: <ClipboardList className="w-4 h-4" />,
    children: [
      { id: "uc-encoding", label: "3.1 Message Encoding" },
      { id: "uc-decoding", label: "3.2 Message Decoding" },
      { id: "uc-quality", label: "3.3 Quality Analysis" },
      { id: "uc-encryption", label: "3.4 Encryption Support" },
      { id: "uc-upload", label: "3.5 Image Upload" },
      { id: "uc-download", label: "3.6 Stego Image Download" },
    ],
  },
  {
    id: "actors",
    label: "4. Actor Responsibilities",
    icon: <Users className="w-4 h-4" />,
    children: [
      { id: "actor-user", label: "4.1 User" },
      { id: "actor-admin", label: "4.2 Admin" },
    ],
  },
  {
    id: "conclusion",
    label: "5. Conclusion",
    icon: <CheckCircle className="w-4 h-4" />,
    children: [
      { id: "conclusion-summary", label: "5.1 Summary" },
    ],
  },
];

interface Props {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const UseCaseNavigation = ({ activeSection, onNavigate }: Props) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    theory: true,
    "use-case-diagram": true,
    specifications: true,
    actors: true,
    conclusion: true,
  });

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <nav className="w-72 bg-sidebar text-sidebar-foreground h-screen overflow-y-auto fixed left-0 top-0 border-r border-sidebar-border">
      {/* Branding */}
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/15 border border-primary/30 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight">Experiment 02</h1>
            <p className="text-[10px] text-sidebar-foreground/50 uppercase tracking-wider">Use Case Diagrams</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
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

      {/* Footer */}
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
