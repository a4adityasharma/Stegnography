 import { MonitorSmartphone, CheckCircle, Gauge, Wrench, Shield } from "lucide-react";
 
 export const SpecificRequirements = () => {
   return (
     <div className="space-y-8">
       {/* External Interfaces */}
       <section id="external-interfaces" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <MonitorSmartphone className="w-5 h-5 text-primary" />
           3.1 External Interface Requirements
         </h2>
 
         <h3 className="srs-subheading">3.1.1 User Interfaces</h3>
         <ul className="srs-list">
           <li>Encoding interface with image upload and text input areas</li>
           <li>Decoding interface for extracting hidden messages</li>
           <li>Real-time image preview with side-by-side comparison</li>
           <li>Progress indicators for processing operations</li>
           <li>Notification system for operation status and errors</li>
           <li>Responsive design for mobile and desktop devices</li>
         </ul>
 
         <h3 className="srs-subheading">3.1.2 Hardware Interfaces</h3>
         <ul className="srs-list">
           <li>Standard input devices (keyboard, mouse, touch screen)</li>
           <li>Display devices capable of rendering high-resolution images</li>
           <li>Minimum 4GB RAM recommended for large image processing</li>
         </ul>
 
         <h3 className="srs-subheading">3.1.3 Software Interfaces</h3>
         <ul className="srs-list">
           <li>Canvas API for pixel manipulation</li>
           <li>File API for image upload/download</li>
           <li>Crypto API for optional encryption features</li>
           <li>Web Workers for background processing</li>
         </ul>
 
         <h3 className="srs-subheading">3.1.4 Communication Interfaces</h3>
         <ul className="srs-list">
           <li>HTTPS protocol for all web communications</li>
           <li>RESTful API endpoints for server-side operations</li>
           <li>JSON data format for API responses</li>
         </ul>
       </section>
 
       {/* Functional Requirements */}
       <section id="functional-requirements" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <CheckCircle className="w-5 h-5 text-primary" />
           3.2 Functional Requirements
         </h2>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>ID</th>
                 <th>Requirement</th>
                 <th>Priority</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td><span className="srs-code">FR-01</span></td>
                 <td>System shall allow users to upload cover images in PNG, BMP, and JPEG formats</td>
                <td className="text-primary font-medium">High</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-02</span></td>
                 <td>System shall validate uploaded images for format and size constraints</td>
                <td className="text-primary font-medium">High</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-03</span></td>
                 <td>System shall embed text messages into cover images using LSB steganography</td>
                <td className="text-primary font-medium">High</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-04</span></td>
                 <td>System shall calculate and display maximum message capacity for uploaded images</td>
                <td className="text-muted-foreground font-medium">Medium</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-05</span></td>
                 <td>System shall generate downloadable stego images in PNG format</td>
                <td className="text-primary font-medium">High</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-06</span></td>
                 <td>System shall extract hidden messages from valid stego images</td>
                <td className="text-primary font-medium">High</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-07</span></td>
                 <td>System shall provide optional AES encryption for message payloads</td>
                <td className="text-muted-foreground font-medium">Medium</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-08</span></td>
                 <td>System shall display PSNR value after encoding to indicate image quality</td>
                <td className="text-muted-foreground/60 font-medium">Low</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-09</span></td>
                 <td>System shall provide visual comparison between original and stego images</td>
                <td className="text-muted-foreground font-medium">Medium</td>
               </tr>
               <tr>
                 <td><span className="srs-code">FR-10</span></td>
                 <td>System shall display appropriate error messages for invalid operations</td>
                <td className="text-primary font-medium">High</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* Performance Requirements */}
       <section id="performance" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Gauge className="w-5 h-5 text-primary" />
           3.3 Performance Requirements
         </h2>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>Metric</th>
                 <th>Requirement</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td className="font-medium">Encoding Speed</td>
                 <td>Process a 1920×1080 image in under 3 seconds</td>
               </tr>
               <tr>
                 <td className="font-medium">Decoding Speed</td>
                 <td>Extract message from stego image in under 2 seconds</td>
               </tr>
               <tr>
                 <td className="font-medium">Maximum Image Size</td>
                 <td>Support images up to 25MB file size</td>
               </tr>
               <tr>
                 <td className="font-medium">Concurrent Users</td>
                 <td>Handle up to 100 simultaneous users (server-side)</td>
               </tr>
               <tr>
                 <td className="font-medium">Image Quality (PSNR)</td>
                 <td>Maintain PSNR above 40 dB for stego images</td>
               </tr>
               <tr>
                 <td className="font-medium">Page Load Time</td>
                 <td>Initial page load under 2 seconds</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* Design Constraints */}
       <section id="design-constraints" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Wrench className="w-5 h-5 text-primary" />
           3.4 Design Constraints
         </h2>
         <ul className="srs-list">
           <li>Must use standard web technologies (HTML5, CSS3, JavaScript/TypeScript)</li>
           <li>Must be compatible with all major modern browsers</li>
           <li>Client-side processing preferred to minimize server load and enhance privacy</li>
           <li>Modular and scalable architecture following component-based design</li>
           <li>Must follow responsive design principles for cross-device compatibility</li>
           <li>Code must be maintainable with proper documentation</li>
         </ul>
       </section>
 
       {/* System Attributes */}
       <section id="system-attributes" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Shield className="w-5 h-5 text-primary" />
           3.5 Software System Attributes
         </h2>
 
         <h3 className="srs-subheading">3.5.1 Reliability</h3>
         <p className="srs-text mb-4">
           The system should function correctly without failures. Embedded messages must be 
           recoverable with 100% accuracy from unmodified stego images. The system should 
           gracefully handle corrupted or invalid input files.
         </p>
 
         <h3 className="srs-subheading">3.5.2 Availability</h3>
         <p className="srs-text mb-4">
           The web application should be available 24/7 with 99.5% uptime. Client-side features 
           should work offline once the application is loaded.
         </p>
 
         <h3 className="srs-subheading">3.5.3 Security</h3>
         <ul className="srs-list mb-4">
           <li>All data transmission over HTTPS</li>
           <li>No storage of user-uploaded images on server (client-side processing)</li>
           <li>Optional AES-256 encryption for message payloads</li>
           <li>Secure random number generation for encryption keys</li>
           <li>Input validation to prevent malicious file uploads</li>
         </ul>
 
         <h3 className="srs-subheading">3.5.4 Maintainability</h3>
         <ul className="srs-list">
           <li>Modular codebase with clear separation of concerns</li>
           <li>Comprehensive code documentation</li>
           <li>Unit tests for core steganography algorithms</li>
           <li>Version control using Git</li>
         </ul>
       </section>
     </div>
   );
 };