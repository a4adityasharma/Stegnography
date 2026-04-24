 import { Target, Telescope, Book, Link, Eye } from "lucide-react";
 
 export const Introduction = () => {
   return (
     <div className="space-y-8">
       {/* Purpose */}
       <section id="purpose" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Target className="w-5 h-5 text-primary" />
           1.1 Purpose
         </h2>
         <p className="srs-text">
           The purpose of this Software Requirements Specification (SRS) document is to describe the 
           functional and non-functional requirements of the <strong>Digital Steganography System</strong>. 
           This system enables users to securely hide confidential data within digital images without 
           visibly altering the carrier image. This document serves as a reference for developers, 
           testers, instructors, and end users throughout the development lifecycle.
         </p>
       </section>
 
       {/* Scope */}
       <section id="scope" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Telescope className="w-5 h-5 text-primary" />
           1.2 Scope
         </h2>
         <p className="srs-text mb-4">
           The Digital Steganography System is a web-based application designed to embed and extract 
           hidden messages within digital images using advanced steganographic techniques. The system 
           provides the following core functionalities:
         </p>
         <ul className="srs-list">
           <li>Image-based data hiding using LSB (Least Significant Bit) technique</li>
           <li>Secure message embedding with optional encryption</li>
           <li>Message extraction from steganographic images</li>
           <li>Support for multiple image formats (PNG, BMP, JPEG)</li>
           <li>User-friendly interface for encoding and decoding operations</li>
           <li>Image quality preservation during steganographic operations</li>
         </ul>
       </section>
 
       {/* Definitions */}
       <section id="definitions" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Book className="w-5 h-5 text-primary" />
           1.3 Definitions, Acronyms & Abbreviations
         </h2>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <thead>
               <tr>
                 <th>Term</th>
                 <th>Definition</th>
               </tr>
             </thead>
             <tbody>
               <tr>
                 <td><span className="srs-code">SRS</span></td>
                 <td>Software Requirements Specification</td>
               </tr>
               <tr>
                 <td><span className="srs-code">LSB</span></td>
                 <td>Least Significant Bit – the bit position in a binary number that represents the smallest value</td>
               </tr>
               <tr>
                 <td><span className="srs-code">Steganography</span></td>
                 <td>The practice of concealing messages or information within non-secret data or physical objects</td>
               </tr>
               <tr>
                 <td><span className="srs-code">Cover Image</span></td>
                 <td>The original image used to hide the secret message</td>
               </tr>
               <tr>
                 <td><span className="srs-code">Stego Image</span></td>
                 <td>The resulting image that contains the hidden message</td>
               </tr>
               <tr>
                 <td><span className="srs-code">Payload</span></td>
                 <td>The secret data/message to be hidden within the cover image</td>
               </tr>
               <tr>
                 <td><span className="srs-code">UI</span></td>
                 <td>User Interface</td>
               </tr>
               <tr>
                 <td><span className="srs-code">PSNR</span></td>
                 <td>Peak Signal-to-Noise Ratio – metric for measuring image quality</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* References */}
       <section id="references" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Link className="w-5 h-5 text-primary" />
           1.4 References
         </h2>
         <ul className="srs-list">
           <li>IEEE Std 830-1998: Recommended Practice for Software Requirements Specification</li>
           <li>ISO/IEC/IEEE 29148:2018 – Systems and Software Engineering – Life Cycle Processes – Requirements Engineering</li>
           <li>Digital Image Processing – Rafael C. Gonzalez, Richard E. Woods</li>
           <li>Information Hiding: Steganography and Watermarking – Katzenbeisser & Petitcolas</li>
         </ul>
       </section>
 
       {/* Overview */}
       <section id="overview" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <Eye className="w-5 h-5 text-primary" />
           1.5 Overview
         </h2>
         <p className="srs-text">
           This document provides a complete description of the Digital Steganography System, including 
           system interfaces, hardware and software requirements, user characteristics, functional 
           requirements, and system constraints. The SRS is organized into sections covering the overall 
           system description, specific requirements, data structures, and supporting information to 
           ensure comprehensive coverage of all system aspects.
         </p>
       </section>
     </div>
   );
 };