import { FileText, Printer, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
 
 export const SRSHeader = () => {
  const navigate = useNavigate();
  const handlePrint = () => {
    window.print();
  };
 
   return (
     <header className="bg-card border-b border-border sticky top-0 z-10">
       <div className="max-w-4xl mx-auto px-8 py-6">
         <div className="flex items-start justify-between">
           <div className="animate-fade-in">
             <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
               <FileText className="w-4 h-4" />
               SOFTWARE REQUIREMENTS SPECIFICATION
             </div>
             <h1 className="text-3xl font-bold text-foreground mb-2">
               Digital Steganography: Hiding Data in Images
             </h1>
             <p className="text-muted-foreground">
               A comprehensive system for embedding and extracting hidden information within digital images
             </p>
           </div>
           <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button size="sm" onClick={() => navigate("/experiment-02")}>
                Experiment 02
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
           </div>
         </div>
 
         <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
           <div>
             <p className="text-xs text-muted-foreground uppercase tracking-wide">Version</p>
             <p className="font-semibold text-foreground">1.0</p>
           </div>
           <div>
             <p className="text-xs text-muted-foreground uppercase tracking-wide">Prepared By</p>
             <p className="font-semibold text-foreground">Development Team</p>
           </div>
           <div>
             <p className="text-xs text-muted-foreground uppercase tracking-wide">Institution</p>
             <p className="font-semibold text-foreground">Engineering College</p>
           </div>
           <div>
             <p className="text-xs text-muted-foreground uppercase tracking-wide">Academic Year</p>
             <p className="font-semibold text-foreground">2025–26</p>
           </div>
         </div>
       </div>
     </header>
   );
 };