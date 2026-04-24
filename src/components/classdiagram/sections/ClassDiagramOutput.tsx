import { LayoutGrid } from "lucide-react";

const ClassBox = ({
  name,
  stereotype,
  attributes,
  methods,
  color = "primary",
}: {
  name: string;
  stereotype?: string;
  attributes: string[];
  methods: string[];
  color?: "primary" | "muted" | "accent";
}) => {
  const borderColor = color === "primary" ? "border-primary/40" : color === "accent" ? "border-accent/40" : "border-border";
  const headerBg = color === "primary" ? "bg-primary/10" : color === "accent" ? "bg-accent/10" : "bg-foreground/5";
  
  return (
    <div className={`border-2 ${borderColor} rounded-lg overflow-hidden bg-card`}>
      <div className={`${headerBg} px-4 py-2.5 text-center border-b ${borderColor}`}>
        {stereotype && (
          <p className="text-[10px] font-mono text-primary italic mb-0.5">«{stereotype}»</p>
        )}
        <p className="font-bold text-sm text-foreground">{name}</p>
      </div>
      <div className={`px-4 py-2.5 border-b ${borderColor}`}>
        {attributes.map((attr, i) => (
          <p key={i} className="text-xs font-mono text-muted-foreground leading-relaxed">{attr}</p>
        ))}
      </div>
      <div className="px-4 py-2.5">
        {methods.map((method, i) => (
          <p key={i} className="text-xs font-mono text-muted-foreground leading-relaxed">{method}</p>
        ))}
      </div>
    </div>
  );
};

export const ClassDiagramOutput = () => {
  return (
    <div className="space-y-10">
      {/* Class Definitions */}
      <section id="output-classes" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <LayoutGrid className="w-5 h-5 text-primary" />
          2.1 Class Definitions
        </h2>
        <p className="srs-text mb-6">
          The following classes have been identified for the Digital Steganography System. Each class is defined 
          with its attributes and operations following UML conventions.
        </p>

        {/* Abstract User */}
        <h3 className="srs-subheading">Abstract Base Class</h3>
        <div className="max-w-sm mb-8">
          <ClassBox
            name="User"
            stereotype="abstract"
            attributes={[
              "- userId: int",
              "- username: String",
              "- password: String",
              "- role: String",
            ]}
            methods={[
              "+ login(): boolean",
              "+ logout(): void",
              "+ changePassword(newPwd: String): void",
            ]}
            color="primary"
          />
        </div>

        {/* Concrete User classes */}
        <h3 className="srs-subheading">Concrete User Classes (Generalization)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ClassBox
            name="StandardUser"
            attributes={[
              "- name: String",
              "- email: String",
              "- sessionCount: int",
            ]}
            methods={[
              "+ uploadImage(file: File): CoverImage",
              "+ encodeMessage(msg: String, img: CoverImage): StegoImage",
              "+ decodeMessage(img: StegoImage): String",
              "+ downloadImage(img: StegoImage): void",
            ]}
          />
          <ClassBox
            name="Administrator"
            attributes={[
              "- adminId: int",
              "- name: String",
              "- email: String",
            ]}
            methods={[
              "+ manageEncryptionLibrary(): void",
              "+ viewSystemAnalytics(): AnalyticsReport",
              "+ configureMaxCapacity(size: int): void",
              "+ manageUsers(): void",
            ]}
          />
        </div>

        {/* Core System Classes */}
        <h3 className="srs-subheading">Core System Classes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ClassBox
            name="CoverImage"
            attributes={[
              "- imageId: int",
              "- fileName: String",
              "- format: String",
              "- width: int",
              "- height: int",
              "- pixelData: ImageData",
            ]}
            methods={[
              "+ loadFromFile(file: File): void",
              "+ getMaxCapacity(): int",
              "+ validate(): boolean",
              "+ toCanvas(): Canvas",
            ]}
            color="primary"
          />
          <ClassBox
            name="SteganographyEngine"
            attributes={[
              "- delimiter: String",
              "- bitsPerChannel: int",
            ]}
            methods={[
              "+ encode(img: CoverImage, msg: String): StegoImage",
              "+ decode(img: StegoImage): String",
              "+ textToBinary(text: String): String",
              "+ binaryToText(bin: String): String",
            ]}
            color="primary"
          />
        </div>

        {/* Dependent Classes */}
        <h3 className="srs-subheading">Dependent / Weak Classes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ClassBox
            name="StegoImage"
            attributes={[
              "- stegoId: int",
              "- encodedData: ImageData",
              "- sourceImageId: int",
              "- messageLength: int",
              "- createdAt: Date",
            ]}
            methods={[
              "+ download(): void",
              "+ getPixelData(): ImageData",
              "+ compareWith(original: CoverImage): QualityReport",
            ]}
            color="muted"
          />
          <ClassBox
            name="EmbeddedMessage"
            attributes={[
              "- messageId: int",
              "- content: String",
              "- binaryRepresentation: String",
              "- isEncrypted: boolean",
              "- charCount: int",
            ]}
            methods={[
              "+ toBinary(): String",
              "+ fromBinary(bin: String): String",
              "+ appendDelimiter(): String",
            ]}
            color="muted"
          />
          <ClassBox
            name="QualityReport"
            attributes={[
              "- reportId: int",
              "- psnrValue: double",
              "- mseValue: double",
              "- qualityLabel: String",
              "- generatedAt: Date",
            ]}
            methods={[
              "+ calculatePSNR(orig: ImageData, mod: ImageData): double",
              "+ calculateMSE(orig: ImageData, mod: ImageData): double",
              "+ getQualityLabel(): String",
            ]}
            color="muted"
          />
          <ClassBox
            name="EncryptionService"
            attributes={[
              "- algorithm: String",
              "- keySize: int",
            ]}
            methods={[
              "+ encrypt(plaintext: String, key: String): String",
              "+ decrypt(ciphertext: String, key: String): String",
              "+ generateKey(): String",
            ]}
            color="muted"
          />
        </div>

        <ClassBox
          name="EncodingSession"
          attributes={[
            "- sessionId: int",
            "- userId: int",
            "- coverImageId: int",
            "- stegoImageId: int",
            "- timestamp: Date",
            "- encryptionUsed: boolean",
          ]}
          methods={[
            "+ startSession(): void",
            "+ endSession(): void",
            "+ getReport(): QualityReport",
          ]}
          color="muted"
        />
      </section>

      {/* Visual Diagram */}
      <section id="output-diagram" className="srs-section animate-fade-in">
        <h2 className="srs-heading">
          <LayoutGrid className="w-5 h-5 text-primary" />
          2.2 Visual Class Diagram
        </h2>
        <p className="srs-text mb-6">
          The following diagram illustrates the complete class structure of the Digital Steganography System, 
          showing all identified classes with their relationships.
        </p>

        <div className="border border-border rounded-lg bg-card p-6 overflow-x-auto">
          <svg viewBox="0 0 1000 720" className="w-full h-auto" style={{ minWidth: "700px" }}>
            {/* Background */}
            <rect width="1000" height="720" fill="hsl(220, 20%, 97%)" rx="8" />

            {/* Title */}
            <text x="500" y="30" textAnchor="middle" className="fill-foreground" fontSize="14" fontWeight="bold">
              Digital Steganography System — Class Diagram
            </text>

            {/* ===== User (Abstract) ===== */}
            <rect x="380" y="50" width="240" height="130" rx="6" fill="hsl(199, 89%, 95%)" stroke="hsl(199, 89%, 48%)" strokeWidth="2" />
            <rect x="380" y="50" width="240" height="30" rx="6" fill="hsl(199, 89%, 48%)" />
            <rect x="380" y="74" width="240" height="6" fill="hsl(199, 89%, 48%)" />
            <text x="500" y="70" textAnchor="middle" fill="white" fontSize="10" fontStyle="italic">«abstract»</text>
            <text x="500" y="68" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" dy="4">User</text>
            <line x1="380" y1="80" x2="620" y2="80" stroke="hsl(199, 89%, 48%)" strokeWidth="0.5" />
            <text x="390" y="95" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- userId: int</text>
            <text x="390" y="108" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- username: String</text>
            <text x="390" y="121" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- password: String</text>
            <line x1="380" y1="130" x2="620" y2="130" stroke="hsl(199, 89%, 48%)" strokeWidth="0.5" />
            <text x="390" y="145" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ login(): boolean</text>
            <text x="390" y="158" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ logout(): void</text>
            <text x="390" y="171" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ changePassword(): void</text>

            {/* ===== StandardUser ===== */}
            <rect x="180" y="240" width="220" height="140" rx="6" fill="hsl(199, 89%, 95%)" stroke="hsl(199, 89%, 48%)" strokeWidth="1.5" />
            <rect x="180" y="240" width="220" height="28" rx="6" fill="hsl(199, 89%, 48%)" />
            <rect x="180" y="262" width="220" height="6" fill="hsl(199, 89%, 48%)" />
            <text x="290" y="259" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">StandardUser</text>
            <text x="190" y="282" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- name: String</text>
            <text x="190" y="295" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- email: String</text>
            <line x1="180" y1="305" x2="400" y2="305" stroke="hsl(199, 89%, 48%)" strokeWidth="0.5" />
            <text x="190" y="320" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ uploadImage(): CoverImage</text>
            <text x="190" y="333" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ encodeMessage(): StegoImage</text>
            <text x="190" y="346" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ decodeMessage(): String</text>
            <text x="190" y="359" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ downloadImage(): void</text>

            {/* ===== Administrator ===== */}
            <rect x="600" y="240" width="220" height="130" rx="6" fill="hsl(199, 89%, 95%)" stroke="hsl(199, 89%, 48%)" strokeWidth="1.5" />
            <rect x="600" y="240" width="220" height="28" rx="6" fill="hsl(199, 89%, 48%)" />
            <rect x="600" y="262" width="220" height="6" fill="hsl(199, 89%, 48%)" />
            <text x="710" y="259" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">Administrator</text>
            <text x="610" y="282" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- adminId: int</text>
            <text x="610" y="295" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- name: String</text>
            <line x1="600" y1="305" x2="820" y2="305" stroke="hsl(199, 89%, 48%)" strokeWidth="0.5" />
            <text x="610" y="320" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ manageEncryption(): void</text>
            <text x="610" y="333" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ viewAnalytics(): Report</text>
            <text x="610" y="346" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ manageUsers(): void</text>

            {/* Generalization arrows (User → StandardUser, User → Admin) */}
            <line x1="400" y1="180" x2="290" y2="240" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />
            <polygon points="400,180 392,192 408,192" fill="white" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />
            <line x1="600" y1="180" x2="710" y2="240" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />
            <polygon points="600,180 592,192 608,192" fill="white" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />

            {/* ===== CoverImage ===== */}
            <rect x="30" y="440" width="200" height="130" rx="6" fill="hsl(220, 14%, 96%)" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />
            <rect x="30" y="440" width="200" height="28" rx="6" fill="hsl(222, 47%, 11%)" />
            <rect x="30" y="462" width="200" height="6" fill="hsl(222, 47%, 11%)" />
            <text x="130" y="459" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">CoverImage</text>
            <text x="40" y="482" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- imageId: int</text>
            <text x="40" y="495" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- format: String</text>
            <text x="40" y="508" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- width: int, height: int</text>
            <line x1="30" y1="518" x2="230" y2="518" stroke="hsl(222, 47%, 11%)" strokeWidth="0.5" />
            <text x="40" y="533" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ loadFromFile(): void</text>
            <text x="40" y="546" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ getMaxCapacity(): int</text>
            <text x="40" y="559" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ validate(): boolean</text>

            {/* ===== SteganographyEngine ===== */}
            <rect x="280" y="440" width="220" height="120" rx="6" fill="hsl(220, 14%, 96%)" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />
            <rect x="280" y="440" width="220" height="28" rx="6" fill="hsl(222, 47%, 11%)" />
            <rect x="280" y="462" width="220" height="6" fill="hsl(222, 47%, 11%)" />
            <text x="390" y="459" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">SteganographyEngine</text>
            <text x="290" y="482" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- delimiter: String</text>
            <text x="290" y="495" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- bitsPerChannel: int</text>
            <line x1="280" y1="505" x2="500" y2="505" stroke="hsl(222, 47%, 11%)" strokeWidth="0.5" />
            <text x="290" y="520" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ encode(): StegoImage</text>
            <text x="290" y="533" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ decode(): String</text>
            <text x="290" y="546" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ textToBinary(): String</text>

            {/* ===== StegoImage (Weak) ===== */}
            <rect x="550" y="440" width="200" height="120" rx="6" fill="hsl(220, 14%, 98%)" stroke="hsl(220, 9%, 46%)" strokeWidth="1.5" strokeDasharray="4 2" />
            <rect x="550" y="440" width="200" height="28" rx="6" fill="hsl(220, 9%, 46%)" />
            <rect x="550" y="462" width="200" height="6" fill="hsl(220, 9%, 46%)" />
            <text x="650" y="459" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">StegoImage</text>
            <text x="560" y="482" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- stegoId: int</text>
            <text x="560" y="495" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- encodedData: ImageData</text>
            <line x1="550" y1="505" x2="750" y2="505" stroke="hsl(220, 9%, 46%)" strokeWidth="0.5" />
            <text x="560" y="520" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ download(): void</text>
            <text x="560" y="533" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ getPixelData(): ImageData</text>
            <text x="560" y="546" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ compareWith(): Report</text>

            {/* ===== QualityReport (Weak) ===== */}
            <rect x="800" y="440" width="180" height="110" rx="6" fill="hsl(220, 14%, 98%)" stroke="hsl(220, 9%, 46%)" strokeWidth="1.5" strokeDasharray="4 2" />
            <rect x="800" y="440" width="180" height="28" rx="6" fill="hsl(220, 9%, 46%)" />
            <rect x="800" y="462" width="180" height="6" fill="hsl(220, 9%, 46%)" />
            <text x="890" y="459" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">QualityReport</text>
            <text x="810" y="482" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- psnrValue: double</text>
            <text x="810" y="495" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- qualityLabel: String</text>
            <line x1="800" y1="505" x2="980" y2="505" stroke="hsl(220, 9%, 46%)" strokeWidth="0.5" />
            <text x="810" y="520" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ calculatePSNR(): double</text>
            <text x="810" y="533" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ getQualityLabel(): String</text>

            {/* ===== EncryptionService (Weak) ===== */}
            <rect x="100" y="620" width="200" height="90" rx="6" fill="hsl(220, 14%, 98%)" stroke="hsl(220, 9%, 46%)" strokeWidth="1.5" strokeDasharray="4 2" />
            <rect x="100" y="620" width="200" height="28" rx="6" fill="hsl(220, 9%, 46%)" />
            <rect x="100" y="642" width="200" height="6" fill="hsl(220, 9%, 46%)" />
            <text x="200" y="639" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">EncryptionService</text>
            <text x="110" y="662" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">- algorithm: String</text>
            <line x1="100" y1="672" x2="300" y2="672" stroke="hsl(220, 9%, 46%)" strokeWidth="0.5" />
            <text x="110" y="687" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ encrypt(): String</text>
            <text x="110" y="700" fontSize="9" fill="hsl(220, 9%, 46%)" fontFamily="monospace">+ decrypt(): String</text>

            {/* ===== Relationship Lines ===== */}
            {/* StandardUser --> CoverImage (Association) */}
            <line x1="290" y1="380" x2="130" y2="440" stroke="hsl(222, 47%, 11%)" strokeWidth="1.2" />
            <text x="190" y="405" fontSize="8" fill="hsl(199, 89%, 48%)" fontWeight="bold">uploads ▸</text>

            {/* StandardUser --> SteganographyEngine (Association) */}
            <line x1="310" y1="380" x2="370" y2="440" stroke="hsl(222, 47%, 11%)" strokeWidth="1.2" />
            <text x="325" y="415" fontSize="8" fill="hsl(199, 89%, 48%)" fontWeight="bold">uses ▸</text>

            {/* SteganographyEngine --> StegoImage (Composition - filled diamond) */}
            <line x1="500" y1="500" x2="550" y2="500" stroke="hsl(222, 47%, 11%)" strokeWidth="1.2" />
            <polygon points="500,500 508,495 516,500 508,505" fill="hsl(222, 47%, 11%)" />
            <text x="510" y="490" fontSize="8" fill="hsl(199, 89%, 48%)" fontWeight="bold">creates ▸</text>

            {/* StegoImage --> QualityReport (Composition) */}
            <line x1="750" y1="500" x2="800" y2="500" stroke="hsl(222, 47%, 11%)" strokeWidth="1.2" />
            <polygon points="750,500 758,495 766,500 758,505" fill="hsl(222, 47%, 11%)" />

            {/* SteganographyEngine --> EncryptionService (Dependency) */}
            <line x1="390" y1="560" x2="250" y2="620" stroke="hsl(220, 9%, 46%)" strokeWidth="1" strokeDasharray="6 3" />
            <polygon points="250,620 258,612 262,622" fill="hsl(220, 9%, 46%)" />
            <text x="290" y="595" fontSize="8" fill="hsl(220, 9%, 46%)" fontStyle="italic">«dependency»</text>

            {/* SteganographyEngine --> CoverImage (Association) */}
            <line x1="280" y1="500" x2="230" y2="500" stroke="hsl(222, 47%, 11%)" strokeWidth="1.2" />
            <text x="240" y="515" fontSize="8" fill="hsl(199, 89%, 48%)" fontWeight="bold">◂ processes</text>

            {/* Legend */}
            <rect x="20" y="50" width="140" height="130" rx="6" fill="hsl(0, 0%, 100%)" stroke="hsl(220, 13%, 91%)" strokeWidth="1" />
            <text x="30" y="68" fontSize="9" fontWeight="bold" fill="hsl(222, 47%, 11%)">Legend</text>
            <line x1="30" y1="80" x2="80" y2="80" stroke="hsl(222, 47%, 11%)" strokeWidth="1.5" />
            <text x="85" y="84" fontSize="8" fill="hsl(220, 9%, 46%)">Association</text>
            <line x1="30" y1="100" x2="80" y2="100" stroke="hsl(220, 9%, 46%)" strokeWidth="1" strokeDasharray="6 3" />
            <text x="85" y="104" fontSize="8" fill="hsl(220, 9%, 46%)">Dependency</text>
            <polygon points="30,120 38,115 46,120 38,125" fill="hsl(222, 47%, 11%)" />
            <text x="55" y="124" fontSize="8" fill="hsl(220, 9%, 46%)">Composition</text>
            <polygon points="30,140 38,135 46,140 38,145" fill="white" stroke="hsl(222, 47%, 11%)" strokeWidth="1" />
            <text x="55" y="144" fontSize="8" fill="hsl(220, 9%, 46%)">Aggregation</text>
            <polygon points="30,158 24,166 36,166" fill="white" stroke="hsl(222, 47%, 11%)" strokeWidth="1" />
            <text x="55" y="164" fontSize="8" fill="hsl(220, 9%, 46%)">Generalization</text>
          </svg>

          <p className="text-center text-xs text-muted-foreground mt-4 italic">
            Figure 1: Class Diagram — Digital Steganography System (Strong classes in solid borders, weak classes in dashed borders)
          </p>
        </div>
      </section>
    </div>
  );
};
