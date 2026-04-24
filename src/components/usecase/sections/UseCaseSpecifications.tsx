import { ClipboardList, Hash } from "lucide-react";

interface UseCaseSpec {
  id: string;
  sectionId: string;
  name: string;
  actors: string;
  preconditions: string[];
  postconditions: string[];
  functionality: string;
  mainFlow: string[];
  alternateFlow?: string[];
  priority: string;
}

const useCases: UseCaseSpec[] = [
  {
    id: "UC-02",
    sectionId: "uc-encoding",
    name: "Message Encoding",
    actors: "User",
    preconditions: [
      "User has a valid cover image in PNG, BMP, or JPEG format",
      "User has a secret text message to embed",
      "The message size does not exceed the embedding capacity of the cover image",
      "The application is loaded and functional in the browser",
    ],
    postconditions: [
      "A stego image is generated containing the hidden message",
      "The stego image is available for download in PNG format",
      "The original cover image remains unmodified",
      "PSNR value is optionally calculated and displayed",
    ],
    functionality:
      "The system embeds the user's secret text message into the least significant bits (LSBs) of the cover image's pixel data. The message is first converted to binary, then sequentially embedded into the RGB channels of each pixel. A delimiter sequence is appended to mark the end of the message.",
    mainFlow: [
      "User uploads a cover image (triggers UC-01: Upload Cover Image)",
      "System validates the image format and dimensions (triggers UC-07: Validate Image)",
      "User enters the secret text message in the input area",
      "System calculates and displays the maximum message capacity",
      "User clicks the 'Encode' button",
      "System converts the message to binary representation",
      "System embeds the binary data into the LSBs of the cover image pixels",
      "System appends a delimiter sequence to mark message end",
      "System generates the stego image in PNG format",
      "System displays success notification with PSNR value",
    ],
    alternateFlow: [
      "3a. User enables encryption toggle → System encrypts message using AES-256 before embedding (UC-05: Encryption Support)",
      "4a. Message exceeds capacity → System displays error message and prevents encoding",
      "7a. Image processing fails → System displays error notification and suggests retry",
    ],
    priority: "High",
  },
  {
    id: "UC-04",
    sectionId: "uc-decoding",
    name: "Message Decoding",
    actors: "User",
    preconditions: [
      "User has a valid stego image containing a hidden message",
      "The stego image has not been modified or compressed after encoding",
      "The application is loaded and functional in the browser",
    ],
    postconditions: [
      "The hidden message is extracted and displayed to the user",
      "If encrypted, the decrypted plaintext is displayed upon correct key entry",
      "The stego image remains unmodified",
    ],
    functionality:
      "The system extracts the hidden message from the stego image by reading the least significant bits of the pixel data. It reconstructs the binary message by reading LSBs sequentially until the delimiter sequence is detected, then converts the binary data back to text.",
    mainFlow: [
      "User uploads a stego image (triggers UC-01: Upload Cover Image)",
      "System validates the image format (triggers UC-07: Validate Image)",
      "User clicks the 'Decode' button",
      "System reads the LSBs of the image pixel data sequentially",
      "System detects the delimiter sequence marking the end of the message",
      "System converts binary data back to text",
      "System displays the extracted message to the user",
    ],
    alternateFlow: [
      "3a. User indicates message was encrypted → System prompts for decryption key",
      "5a. No delimiter found → System displays error: 'No hidden message detected'",
      "6a. Decryption fails (wrong key) → System displays error notification",
    ],
    priority: "High",
  },
  {
    id: "UC-06",
    sectionId: "uc-quality",
    name: "Quality Analysis",
    actors: "User",
    preconditions: [
      "A successful encoding operation has been completed",
      "Both original cover image and stego image are available in memory",
    ],
    postconditions: [
      "PSNR value is calculated and displayed",
      "Side-by-side visual comparison is rendered",
      "Quality assessment status (Excellent/Good/Acceptable) is indicated",
    ],
    functionality:
      "The system calculates the Peak Signal-to-Noise Ratio (PSNR) between the original cover image and the generated stego image. It provides a numerical quality metric and a side-by-side visual comparison to demonstrate imperceptibility of changes.",
    mainFlow: [
      "System retrieves pixel data from both original and stego images",
      "System calculates Mean Squared Error (MSE) between the two images",
      "System computes PSNR using the formula: PSNR = 10 × log₁₀(MAX² / MSE)",
      "System categorizes quality: >50 dB = Excellent, 40–50 dB = Good, <40 dB = Acceptable",
      "System renders side-by-side comparison view",
      "System displays PSNR value with quality badge",
    ],
    priority: "Medium",
  },
  {
    id: "UC-05",
    sectionId: "uc-encryption",
    name: "Encryption Support",
    actors: "User, Crypto API",
    preconditions: [
      "User has opted to enable encryption during encoding",
      "Web Crypto API is available in the browser",
      "User has provided an encryption key/passphrase",
    ],
    postconditions: [
      "Message payload is encrypted using AES-256 before embedding",
      "Encryption metadata is stored in the stego image header",
      "Decryption requires the correct key to retrieve the original message",
    ],
    functionality:
      "The system encrypts the secret message using AES-256 encryption via the Web Crypto API before embedding it into the cover image. This adds an additional layer of security — even if the stego image is detected, the message cannot be read without the correct decryption key.",
    mainFlow: [
      "User enables the encryption toggle in the encoding interface",
      "User enters an encryption key/passphrase",
      "System derives a 256-bit AES key from the passphrase using PBKDF2",
      "System encrypts the message payload using AES-256-CBC",
      "System passes the encrypted payload to the LSB embedding process",
      "System stores an encryption flag in the payload header",
    ],
    priority: "Medium",
  },
  {
    id: "UC-01",
    sectionId: "uc-upload",
    name: "Upload Cover Image",
    actors: "User",
    preconditions: [
      "User has an image file in PNG, BMP, or JPEG format",
      "Image file size does not exceed 25MB",
      "Application is loaded in a supported browser",
    ],
    postconditions: [
      "Image is loaded into the application canvas",
      "Image metadata (dimensions, format, size) is displayed",
      "Image is ready for encoding or decoding operations",
    ],
    functionality:
      "The system allows users to upload cover images via drag-and-drop or file browser dialog. The uploaded image is loaded into the HTML5 Canvas for pixel-level manipulation. The system displays a preview and relevant metadata.",
    mainFlow: [
      "User clicks the upload button or drags an image file into the drop zone",
      "System reads the file using the File API",
      "System validates the file format (PNG, BMP, JPEG) and size (<25MB)",
      "System loads the image into an HTML5 Canvas element",
      "System displays the image preview with metadata (dimensions, format, file size)",
      "System calculates and displays the maximum embedding capacity",
    ],
    alternateFlow: [
      "3a. Invalid format → System displays error: 'Unsupported image format. Please use PNG, BMP, or JPEG'",
      "3b. File too large → System displays error: 'Image exceeds maximum size of 25MB'",
    ],
    priority: "High",
  },
  {
    id: "UC-03",
    sectionId: "uc-download",
    name: "Download Stego Image",
    actors: "User",
    preconditions: [
      "A successful encoding operation has been completed",
      "The stego image has been generated in PNG format",
    ],
    postconditions: [
      "The stego image is downloaded to the user's device",
      "The downloaded file is in lossless PNG format to preserve embedded data",
    ],
    functionality:
      "The system generates a downloadable PNG file from the canvas containing the stego image. The image is exported in lossless PNG format to ensure the embedded LSB data is preserved without compression artifacts.",
    mainFlow: [
      "System confirms encoding is complete",
      "User clicks the 'Download' button",
      "System exports the canvas content as a PNG blob",
      "System creates a temporary download link",
      "Browser initiates file download with appropriate filename",
    ],
    priority: "High",
  },
];

const PriorityBadge = ({ priority }: { priority: string }) => {
  const styles = priority === "High"
    ? "bg-destructive/10 text-destructive border-destructive/20"
    : "bg-primary/10 text-primary border-primary/20";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase border ${styles}`}>
      {priority}
    </span>
  );
};

export const UseCaseSpecifications = () => {
  return (
    <div className="space-y-10">
      {useCases.map((uc, index) => (
        <section key={uc.id} id={uc.sectionId} className="srs-section animate-fade-in">
          <h2 className="srs-heading">
            <ClipboardList className="w-5 h-5 text-primary" />
            3.{index + 1} Use Case: {uc.name}
          </h2>

          {/* Card-style spec table */}
          <div className="border border-border rounded-lg overflow-hidden">
            {/* Header row */}
            <div className="bg-foreground text-background px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold opacity-80">{uc.id}</span>
                <span className="font-semibold text-sm">{uc.name}</span>
              </div>
              <PriorityBadge priority={uc.priority} />
            </div>

            <div className="divide-y divide-border">
              {/* Actor */}
              <div className="grid grid-cols-[140px_1fr] text-sm">
                <div className="px-5 py-3 font-semibold text-foreground bg-muted/30">Actor(s)</div>
                <div className="px-5 py-3 text-muted-foreground">{uc.actors}</div>
              </div>

              {/* Preconditions */}
              <div className="grid grid-cols-[140px_1fr] text-sm">
                <div className="px-5 py-3 font-semibold text-foreground bg-muted/30">Preconditions</div>
                <div className="px-5 py-3">
                  <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                    {uc.preconditions.map((p, i) => <li key={i}>{p}</li>)}
                  </ol>
                </div>
              </div>

              {/* Postconditions */}
              <div className="grid grid-cols-[140px_1fr] text-sm">
                <div className="px-5 py-3 font-semibold text-foreground bg-muted/30">Postconditions</div>
                <div className="px-5 py-3">
                  <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                    {uc.postconditions.map((p, i) => <li key={i}>{p}</li>)}
                  </ol>
                </div>
              </div>

              {/* Functionality */}
              <div className="grid grid-cols-[140px_1fr] text-sm">
                <div className="px-5 py-3 font-semibold text-foreground bg-muted/30">Functionality</div>
                <div className="px-5 py-3 text-muted-foreground leading-relaxed">{uc.functionality}</div>
              </div>

              {/* Main Flow */}
              <div className="grid grid-cols-[140px_1fr] text-sm">
                <div className="px-5 py-3 font-semibold text-foreground bg-muted/30">Main Flow</div>
                <div className="px-5 py-3">
                  <ol className="space-y-1.5">
                    {uc.mainFlow.map((step, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground">
                        <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Alternate Flow */}
              {uc.alternateFlow && (
                <div className="grid grid-cols-[140px_1fr] text-sm">
                  <div className="px-5 py-3 font-semibold text-foreground bg-muted/30">Alternate Flow</div>
                  <div className="px-5 py-3">
                    <ul className="space-y-1.5 text-muted-foreground">
                      {uc.alternateFlow.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-destructive/70 font-mono text-xs mt-0.5">⤷</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};
