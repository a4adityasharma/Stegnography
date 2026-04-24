 import { Layers, Cpu, Users, AlertTriangle, Lightbulb } from "lucide-react";
 
 export const OverallDescription = () => {
   return (
     <div className="space-y-8">
       {/* Product Perspective */}
       <section id="product-perspective" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Layers className="w-5 h-5 text-primary" />
           2.1 Product Perspective
         </h2>
         <p className="srs-text mb-4">
           The Digital Steganography System is a standalone web application that provides secure 
           data hiding capabilities. It may integrate with third-party services for enhanced 
           encryption and cloud storage options.
         </p>
 
         <h3 className="srs-subheading">2.1.1 System Interfaces</h3>
         <ul className="srs-list">
           <li>File system for image upload and download operations</li>
           <li>Optional cloud storage integration (AWS S3, Google Cloud Storage)</li>
           <li>Encryption libraries for message security</li>
         </ul>
 
         <h3 className="srs-subheading">2.1.2 User Interfaces</h3>
         <p className="srs-text mb-2">
           Web-based responsive interface accessible through modern browsers featuring:
         </p>
         <ul className="srs-list">
           <li>Drag-and-drop image upload functionality</li>
           <li>Text input area for secret messages</li>
           <li>Real-time image preview with quality comparison</li>
           <li>Download functionality for stego images</li>
           <li>Extraction interface for decoding hidden messages</li>
         </ul>
 
         <h3 className="srs-subheading">2.1.3 Hardware Interfaces</h3>
         <ul className="srs-list">
           <li>Server hosting environment (cloud or on-premise)</li>
           <li>Client devices: desktops, laptops, tablets, smartphones</li>
           <li>Sufficient storage for image processing operations</li>
         </ul>
 
         <h3 className="srs-subheading">2.1.4 Software Interfaces</h3>
         <ul className="srs-list">
           <li>Web browsers: Chrome, Firefox, Safari, Edge</li>
           <li>Frontend: React.js with TypeScript</li>
           <li>Image Processing: Canvas API / WebAssembly modules</li>
           <li>Backend (optional): Node.js / Python Flask for advanced operations</li>
         </ul>
 
         <h3 className="srs-subheading">2.1.5 Communications Interfaces</h3>
         <ul className="srs-list">
           <li>HTTPS for secure data transmission</li>
           <li>REST APIs for backend communication (if applicable)</li>
           <li>WebSocket for real-time progress updates</li>
         </ul>
 
         <h3 className="srs-subheading">2.1.6 Memory Constraints</h3>
         <p className="srs-text">
           The system should efficiently manage memory usage to handle large image files 
           (up to 25MB) without performance degradation. Client-side processing should 
           utilize Web Workers to prevent UI blocking.
         </p>
 
         <h3 className="srs-subheading">2.1.7 Operations</h3>
         <ul className="srs-list">
           <li>Message encoding into cover images</li>
           <li>Message decoding from stego images</li>
           <li>Image format conversion and validation</li>
           <li>Quality analysis and PSNR calculation</li>
           <li>Optional encryption/decryption of payloads</li>
         </ul>
       </section>
 
       {/* Product Functions */}
       <section id="product-functions" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Cpu className="w-5 h-5 text-primary" />
           2.2 Product Functions
         </h2>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>Function</th>
                 <th>Description</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td className="font-medium">Image Upload</td>
                 <td>Allow users to upload cover images in supported formats</td>
               </tr>
               <tr>
                 <td className="font-medium">Message Encoding</td>
                 <td>Embed secret text messages into the cover image using LSB technique</td>
               </tr>
               <tr>
                 <td className="font-medium">Stego Image Download</td>
                 <td>Generate and download the image containing hidden data</td>
               </tr>
               <tr>
                 <td className="font-medium">Message Decoding</td>
                 <td>Extract hidden messages from uploaded stego images</td>
               </tr>
               <tr>
                 <td className="font-medium">Encryption Support</td>
                 <td>Optional AES encryption for message payload before embedding</td>
               </tr>
               <tr>
                 <td className="font-medium">Quality Analysis</td>
                 <td>Display PSNR and visual comparison between original and stego images</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* User Characteristics */}
       <section id="user-characteristics" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Users className="w-5 h-5 text-primary" />
           2.3 User Characteristics
         </h2>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>User Type</th>
                 <th>Characteristics</th>
                 <th>Technical Proficiency</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td className="font-medium">General User</td>
                 <td>Individuals seeking to hide private messages in images</td>
                 <td>Basic computer literacy</td>
               </tr>
               <tr>
                 <td className="font-medium">Security Researcher</td>
                 <td>Professionals analyzing steganographic techniques</td>
                 <td>Advanced technical knowledge</td>
               </tr>
               <tr>
                 <td className="font-medium">Student/Academic</td>
                 <td>Learners studying information hiding concepts</td>
                 <td>Intermediate technical knowledge</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* Constraints */}
       <section id="constraints" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <AlertTriangle className="w-5 h-5 text-primary" />
           2.4 Constraints
         </h2>
         <ul className="srs-list">
           <li>Message size is limited by the capacity of the cover image (approximately 3 bits per pixel)</li>
           <li>JPEG format may cause data loss during compression – PNG/BMP recommended for lossless operations</li>
           <li>Browser-based processing may have performance limitations for very large images</li>
           <li>The system must comply with data protection regulations</li>
           <li>Client-side encryption requires secure key management by the user</li>
         </ul>
       </section>
 
       {/* Assumptions */}
       <section id="assumptions" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Lightbulb className="w-5 h-5 text-primary" />
           2.5 Assumptions and Dependencies
         </h2>
         <ul className="srs-list">
           <li>Users have access to modern web browsers with JavaScript enabled</li>
           <li>Cover images provided by users are in supported formats (PNG, BMP, JPEG)</li>
           <li>Users understand basic steganography concepts or will read provided documentation</li>
           <li>For server-side features, reliable hosting infrastructure is available</li>
           <li>Third-party encryption libraries remain maintained and secure</li>
         </ul>
       </section>
     </div>
   );
 };