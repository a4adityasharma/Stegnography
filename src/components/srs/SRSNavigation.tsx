 import { useState } from "react";
 import { ChevronDown, ChevronRight, FileText, BookOpen, Settings, Database, Shield, Info } from "lucide-react";
 
 interface NavItem {
   id: string;
   label: string;
   icon?: React.ReactNode;
   children?: { id: string; label: string }[];
 }
 
 const navItems: NavItem[] = [
   {
     id: "introduction",
     label: "1. Introduction",
     icon: <BookOpen className="w-4 h-4" />,
     children: [
       { id: "purpose", label: "1.1 Purpose" },
       { id: "scope", label: "1.2 Scope" },
       { id: "definitions", label: "1.3 Definitions" },
       { id: "references", label: "1.4 References" },
       { id: "overview", label: "1.5 Overview" },
     ],
   },
   {
     id: "overall-description",
     label: "2. Overall Description",
     icon: <FileText className="w-4 h-4" />,
     children: [
       { id: "product-perspective", label: "2.1 Product Perspective" },
       { id: "product-functions", label: "2.2 Product Functions" },
       { id: "user-characteristics", label: "2.3 User Characteristics" },
       { id: "constraints", label: "2.4 Constraints" },
       { id: "assumptions", label: "2.5 Assumptions" },
     ],
   },
   {
     id: "specific-requirements",
     label: "3. Specific Requirements",
     icon: <Settings className="w-4 h-4" />,
     children: [
       { id: "external-interfaces", label: "3.1 External Interfaces" },
       { id: "functional-requirements", label: "3.2 Functional Requirements" },
       { id: "performance", label: "3.3 Performance" },
       { id: "design-constraints", label: "3.4 Design Constraints" },
       { id: "system-attributes", label: "3.5 System Attributes" },
     ],
   },
   {
     id: "data-structures",
     label: "4. Data Structures",
     icon: <Database className="w-4 h-4" />,
     children: [
       { id: "database-design", label: "4.1 Database Design" },
       { id: "data-flow", label: "4.2 Data Flow" },
     ],
   },
   {
     id: "supporting-info",
     label: "5. Supporting Information",
     icon: <Info className="w-4 h-4" />,
     children: [
       { id: "glossary", label: "5.1 Glossary" },
       { id: "appendix", label: "5.2 Appendix" },
     ],
   },
 ];
 
 interface Props {
   activeSection: string;
   onNavigate: (sectionId: string) => void;
 }
 
 export const SRSNavigation = ({ activeSection, onNavigate }: Props) => {
   const [expanded, setExpanded] = useState<Record<string, boolean>>({
     introduction: true,
     "overall-description": true,
     "specific-requirements": true,
     "data-structures": true,
     "supporting-info": true,
   });
 
   const toggleExpand = (id: string) => {
     setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
   };
 
   return (
     <nav className="w-72 bg-sidebar text-sidebar-foreground h-screen overflow-y-auto fixed left-0 top-0 border-r border-sidebar-border">
       <div className="p-6 border-b border-sidebar-border">
         <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
             <Shield className="w-5 h-5 text-primary-foreground" />
           </div>
           <div>
             <h1 className="font-bold text-sm">SRS Document</h1>
             <p className="text-xs text-sidebar-foreground/60">Digital Steganography</p>
           </div>
         </div>
       </div>
 
       <div className="py-4">
         <p className="nav-section">Table of Contents</p>
         
         {navItems.map((item) => (
           <div key={item.id} className="animate-slide-in">
             <button
               onClick={() => toggleExpand(item.id)}
               className="w-full flex items-center justify-between px-4 py-2 hover:bg-sidebar-accent rounded-md transition-colors"
             >
               <span className="flex items-center gap-2 text-sm font-medium">
                 {item.icon}
                 {item.label}
               </span>
               {expanded[item.id] ? (
                 <ChevronDown className="w-4 h-4" />
               ) : (
                 <ChevronRight className="w-4 h-4" />
               )}
             </button>
 
             {expanded[item.id] && item.children && (
               <div className="ml-6 border-l border-sidebar-border pl-2">
                 {item.children.map((child) => (
                   <button
                     key={child.id}
                     onClick={() => onNavigate(child.id)}
                     className={`nav-item w-full text-left ${
                       activeSection === child.id ? "active" : ""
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
 
       <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border bg-sidebar">
         <p className="text-xs text-sidebar-foreground/50 text-center">
           Version 1.0 • IEEE 830-1998
         </p>
       </div>
     </nav>
   );
 };