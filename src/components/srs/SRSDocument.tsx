 import { useState, useEffect } from "react";
 import { SRSNavigation } from "./SRSNavigation";
 import { SRSHeader } from "./SRSHeader";
 import { Introduction } from "./sections/Introduction";
 import { OverallDescription } from "./sections/OverallDescription";
 import { SpecificRequirements } from "./sections/SpecificRequirements";
 import { DataStructures } from "./sections/DataStructures";
 import { SupportingInfo } from "./sections/SupportingInfo";
 
 export const SRSDocument = () => {
   const [activeSection, setActiveSection] = useState("purpose");
 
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
       let currentSection = "purpose";
 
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
       <SRSNavigation activeSection={activeSection} onNavigate={handleNavigate} />
       
       <main className="flex-1 ml-72">
         <SRSHeader />
         
         <div className="max-w-4xl mx-auto px-8 py-8">
           <Introduction />
           <OverallDescription />
           <SpecificRequirements />
           <DataStructures />
           <SupportingInfo />
           
           {/* Footer */}
           <footer className="mt-16 pt-8 border-t border-border text-center">
             <p className="text-sm text-muted-foreground">
               Software Requirements Specification • Digital Steganography System
             </p>
             <p className="text-xs text-muted-foreground/60 mt-2">
               Prepared in accordance with IEEE Std 830-1998
             </p>
           </footer>
         </div>
       </main>
     </div>
   );
 };