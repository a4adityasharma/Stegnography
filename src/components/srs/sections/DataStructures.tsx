 import { Database, GitBranch } from "lucide-react";
 
 export const DataStructures = () => {
   return (
     <div className="space-y-8">
       {/* Database Design */}
       <section id="database-design" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Database className="w-5 h-5 text-primary" />
           4.1 Data Structures
         </h2>
 
         <p className="srs-text mb-6">
           The Digital Steganography System primarily operates on client-side, but may optionally 
           store session data and usage analytics. The following data structures are used:
         </p>
 
         <h3 className="srs-subheading">4.1.1 Image Data Structure</h3>
         <div className="overflow-x-auto mb-6">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>Field</th>
                 <th>Type</th>
                 <th>Description</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td><span className="srs-code">imageData</span></td>
                 <td>ImageData</td>
                 <td>Raw pixel data from Canvas API</td>
               </tr>
               <tr>
                 <td><span className="srs-code">width</span></td>
                 <td>number</td>
                 <td>Image width in pixels</td>
               </tr>
               <tr>
                 <td><span className="srs-code">height</span></td>
                 <td>number</td>
                 <td>Image height in pixels</td>
               </tr>
               <tr>
                 <td><span className="srs-code">capacity</span></td>
                 <td>number</td>
                 <td>Maximum message size in bytes</td>
               </tr>
               <tr>
                 <td><span className="srs-code">format</span></td>
                 <td>string</td>
                 <td>Original image format (PNG/BMP/JPEG)</td>
               </tr>
             </tbody>
           </table>
         </div>
 
         <h3 className="srs-subheading">4.1.2 Message Payload Structure</h3>
         <div className="overflow-x-auto mb-6">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>Field</th>
                 <th>Type</th>
                 <th>Description</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td><span className="srs-code">header</span></td>
                 <td>binary</td>
                 <td>32-bit length indicator</td>
               </tr>
               <tr>
                 <td><span className="srs-code">isEncrypted</span></td>
                 <td>boolean</td>
                 <td>Flag indicating if message is encrypted</td>
               </tr>
               <tr>
                 <td><span className="srs-code">messageLength</span></td>
                 <td>number</td>
                 <td>Length of the hidden message in bytes</td>
               </tr>
               <tr>
                 <td><span className="srs-code">messageData</span></td>
                 <td>Uint8Array</td>
                 <td>Binary representation of the message</td>
               </tr>
             </tbody>
           </table>
         </div>
 
         <h3 className="srs-subheading">4.1.3 System Requirements Overview</h3>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>Category</th>
                 <th>Requirement</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td className="font-medium">Functional</td>
                 <td>Image upload, message encoding/decoding, encryption support, quality analysis</td>
               </tr>
               <tr>
                 <td className="font-medium">Performance</td>
                 <td>Process 1920×1080 images in under 3 seconds, PSNR &gt; 40 dB</td>
               </tr>
               <tr>
                 <td className="font-medium">Security</td>
                 <td>HTTPS, optional AES encryption, client-side processing</td>
               </tr>
               <tr>
                 <td className="font-medium">Reliability</td>
                 <td>99.5% uptime, 100% message recovery accuracy</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* Data Flow */}
       <section id="data-flow" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <GitBranch className="w-5 h-5 text-primary" />
           4.2 Data Flow
         </h2>
 
         <h3 className="srs-subheading">Encoding Process Flow</h3>
         <div className="bg-secondary/50 rounded-lg p-6 mb-6 font-mono text-sm">
           <div className="space-y-2">
             <p>1. User uploads cover image</p>
             <p className="text-primary">   ↓</p>
             <p>2. System validates image format and calculates capacity</p>
             <p className="text-primary">   ↓</p>
             <p>3. User enters secret message</p>
             <p className="text-primary">   ↓</p>
             <p>4. (Optional) Message encrypted with user-provided key</p>
             <p className="text-primary">   ↓</p>
             <p>5. Message converted to binary and embedded using LSB</p>
             <p className="text-primary">   ↓</p>
             <p>6. Stego image generated and available for download</p>
           </div>
         </div>
 
         <h3 className="srs-subheading">Decoding Process Flow</h3>
         <div className="bg-secondary/50 rounded-lg p-6 font-mono text-sm">
           <div className="space-y-2">
             <p>1. User uploads stego image</p>
             <p className="text-primary">   ↓</p>
             <p>2. System extracts LSB data from image pixels</p>
             <p className="text-primary">   ↓</p>
             <p>3. Message length and encryption flag read from header</p>
             <p className="text-primary">   ↓</p>
             <p>4. Binary data converted to text</p>
             <p className="text-primary">   ↓</p>
             <p>5. (If encrypted) User provides decryption key</p>
             <p className="text-primary">   ↓</p>
             <p>6. Hidden message displayed to user</p>
           </div>
         </div>
       </section>
     </div>
   );
 };