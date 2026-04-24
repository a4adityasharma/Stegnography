 import { BookMarked, FileText } from "lucide-react";
 
 export const SupportingInfo = () => {
   return (
     <div className="space-y-8">
       {/* Glossary */}
       <section id="glossary" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <BookMarked className="w-5 h-5 text-primary" />
           5.1 Glossary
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
                 <td className="font-medium">Steganography</td>
                 <td>The practice of hiding secret information within ordinary, non-secret data to avoid detection</td>
               </tr>
               <tr>
                 <td className="font-medium">LSB (Least Significant Bit)</td>
                 <td>A technique that embeds data in the least significant bits of image pixels, causing minimal visual change</td>
               </tr>
               <tr>
                 <td className="font-medium">Cover Image</td>
                 <td>The original carrier image used to hide the secret message</td>
               </tr>
               <tr>
                 <td className="font-medium">Stego Image</td>
                 <td>The output image that contains the embedded hidden message</td>
               </tr>
               <tr>
                 <td className="font-medium">Payload</td>
                 <td>The secret data or message that is to be hidden within the cover image</td>
               </tr>
               <tr>
                 <td className="font-medium">PSNR</td>
                 <td>Peak Signal-to-Noise Ratio - a metric to measure the quality difference between original and modified images</td>
               </tr>
               <tr>
                 <td className="font-medium">Capacity</td>
                 <td>The maximum amount of data that can be hidden in a cover image without detection</td>
               </tr>
               <tr>
                 <td className="font-medium">Steganalysis</td>
                 <td>The study of detecting hidden information in steganographic media</td>
               </tr>
               <tr>
                 <td className="font-medium">AES</td>
                 <td>Advanced Encryption Standard - a symmetric encryption algorithm used for securing data</td>
               </tr>
               <tr>
                 <td className="font-medium">Lossless Compression</td>
                 <td>Data compression technique where no information is lost (e.g., PNG format)</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
 
       {/* Appendix */}
       <section id="appendix" className="srs-section animate-fade-in">
         <h2 className="srs-heading">
           <FileText className="w-5 h-5 text-primary" />
           5.2 Appendix
         </h2>
 
         <h3 className="srs-subheading">A. LSB Embedding Algorithm</h3>
         <div className="bg-foreground text-background rounded-lg p-4 mb-6 font-mono text-sm overflow-x-auto">
           <pre>{`function embedMessage(imageData, message):
     binaryMessage = textToBinary(message)
     messageLength = length(binaryMessage)
     
     // Embed message length first (32 bits)
     for i = 0 to 31:
         pixel = imageData[i]
         pixel.red = (pixel.red & 0xFE) | bit(messageLength, i)
     
     // Embed message data
     for i = 0 to messageLength - 1:
         pixelIndex = 32 + i
         pixel = imageData[pixelIndex]
         pixel.red = (pixel.red & 0xFE) | binaryMessage[i]
     
     return modifiedImageData`}</pre>
         </div>
 
         <h3 className="srs-subheading">B. Future Enhancements</h3>
         <ul className="srs-list mb-6">
           <li>Support for audio and video steganography</li>
           <li>Advanced techniques: DCT-based, DWT-based steganography</li>
           <li>Mobile application development (iOS/Android)</li>
           <li>Batch processing for multiple images</li>
           <li>Integration with cloud storage services</li>
           <li>Steganalysis detection module</li>
           <li>API for third-party integration</li>
         </ul>
 
         <h3 className="srs-subheading">C. Document Information</h3>
         <div className="overflow-x-auto">
           <table className="srs-table">
             <tbody>
               <tr>
                 <td className="font-medium w-48">Document Version</td>
                 <td>1.0</td>
               </tr>
               <tr>
                 <td className="font-medium">Standard</td>
                 <td>IEEE Std 830-1998</td>
               </tr>
               <tr>
                 <td className="font-medium">Last Updated</td>
                 <td>February 2025</td>
               </tr>
               <tr>
                 <td className="font-medium">Status</td>
                 <td>Final Draft</td>
               </tr>
             </tbody>
           </table>
         </div>
       </section>
     </div>
   );
 };