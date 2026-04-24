import { useState, useRef } from "react";
import { Navbar } from "@/components/app/Navbar";
import { ImageDropzone } from "@/components/app/ImageDropzone";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Lock,
  Download,
  AlertCircle,
  CheckCircle2,
  Info,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  loadImageFromFile,
  imageToCanvas,
  encodeMessage,
  getMaxMessageLength,
  calculatePSNR,
} from "@/lib/steganography";
import { encryptText } from "@/lib/crypto";

const AppEncode = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [maxChars, setMaxChars] = useState(0);
  const [psnr, setPsnr] = useState<number | null>(null);
  const [useAes, setUseAes] = useState(false);
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resultCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageSelect = async (file: File) => {
    setImageFile(file);
    setStatus("idle");
    setError("");
    setPsnr(null);
    try {
      const img = await loadImageFromFile(file);
      const max = getMaxMessageLength(img.naturalWidth, img.naturalHeight);
      setMaxChars(max);

      if (canvasRef.current) {
        const canvas = canvasRef.current;
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext("2d")!.drawImage(img, 0, 0);
      }
    } catch {
      setError("Failed to load image.");
    }
  };

  const handleEncode = async () => {
    if (!imageFile || !message.trim()) return;
    if (useAes && password.length < 4) {
      setError("Password must be at least 4 characters.");
      setStatus("error");
      return;
    }
    setStatus("processing");
    setError("");

    try {
      const payload = useAes ? await encryptText(message, password) : message;

      const img = await loadImageFromFile(imageFile);
      const { canvas, ctx } = imageToCanvas(img);
      const originalData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      const capacity = getMaxMessageLength(canvas.width, canvas.height);
      if (payload.length > capacity) {
        throw new Error(
          `Encrypted payload (${payload.length} chars) exceeds image capacity (${capacity}). Use a larger image.`
        );
      }

      const encodedData = encodeMessage(originalData, payload);
      const psnrValue = calculatePSNR(originalData, encodedData);
      setPsnr(psnrValue);

      if (resultCanvasRef.current) {
        const rc = resultCanvasRef.current;
        rc.width = canvas.width;
        rc.height = canvas.height;
        rc.getContext("2d")!.putImageData(encodedData, 0, 0);
      }

      setStatus("done");
    } catch (err: any) {
      setError(err.message || "Encoding failed.");
      setStatus("error");
    }
  };

  const handleDownload = () => {
    if (!resultCanvasRef.current) return;
    const link = document.createElement("a");
    link.download = "stego-image.png";
    link.href = resultCanvasRef.current.toDataURL("image/png");
    link.click();
  };

  const usagePercent = maxChars > 0 ? Math.min((message.length / maxChars) * 100, 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Message Encoding</h1>
          <p className="text-muted-foreground mt-1">
            Hide a secret message inside an image using LSB steganography.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left — Input */}
          <div className="space-y-5 animate-fade-in">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">1. Select Cover Image</CardTitle>
                <CardDescription>Upload a PNG, BMP, or JPEG image</CardDescription>
              </CardHeader>
              <CardContent>
                <ImageDropzone onImageSelect={handleImageSelect} />
                {maxChars > 0 && (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground mt-3">
                    <Info className="w-3.5 h-3.5" />
                    Capacity: {maxChars.toLocaleString()} characters
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">2. Enter Secret Message</CardTitle>
                <CardDescription>Type the text you want to hide</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Textarea
                  placeholder="Enter your secret message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="resize-none"
                />
                {maxChars > 0 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{message.length} / {maxChars.toLocaleString()}</span>
                      <span>{usagePercent.toFixed(1)}%</span>
                    </div>
                    <Progress
                      value={usagePercent}
                      className="h-1.5"
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-base flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-primary" />
                      3. AES Encryption (Optional)
                    </CardTitle>
                    <CardDescription>
                      Encrypt the message with a password before hiding
                    </CardDescription>
                  </div>
                  <Switch checked={useAes} onCheckedChange={setUseAes} />
                </div>
              </CardHeader>
              {useAes && (
                <CardContent className="space-y-2">
                  <Label htmlFor="enc-pw" className="text-xs">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="enc-pw"
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Strong password (min 4 chars)"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label="Toggle password visibility"
                    >
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Uses AES-GCM 256-bit with PBKDF2 (150k iterations).
                  </p>
                </CardContent>
              )}
            </Card>

            <Button
              onClick={handleEncode}
              disabled={!imageFile || !message.trim() || status === "processing"}
              className="w-full h-11 text-sm font-semibold gap-2"
            >
              <Lock className="w-4 h-4" />
              {status === "processing" ? "Encoding…" : useAes ? "Encrypt & Encode" : "Encode Message"}
            </Button>
          </div>

          {/* Right — Output */}
          <div className="space-y-5 animate-fade-in">
            <Card className="min-h-[300px] flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Result</CardTitle>
                <CardDescription>Your stego image will appear below</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col items-center justify-center">
                <canvas ref={resultCanvasRef} className="hidden" />
                {status === "done" && resultCanvasRef.current ? (
                  <div className="w-full space-y-4">
                    <img
                      src={resultCanvasRef.current.toDataURL("image/png")}
                      alt="Stego result"
                      className="w-full max-h-64 object-contain rounded-lg border border-border"
                    />
                    {psnr !== null && (
                      <div className="flex items-center gap-2 text-sm rounded-lg bg-secondary/60 px-4 py-2.5">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="text-foreground font-medium">
                          PSNR: {psnr === Infinity ? "∞" : psnr.toFixed(2)} dB
                        </span>
                        <span className="text-muted-foreground">
                          — {psnr > 40 ? "Excellent quality" : "Acceptable quality"}
                        </span>
                      </div>
                    )}
                    <Button onClick={handleDownload} className="w-full gap-2" variant="outline">
                      <Download className="w-4 h-4" />
                      Download Stego Image
                    </Button>
                  </div>
                ) : status === "error" ? (
                  <div className="flex flex-col items-center gap-2 text-destructive">
                    <AlertCircle className="w-8 h-8" />
                    <p className="text-sm">{error}</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3 text-muted-foreground py-8">
                    <Lock className="w-10 h-10 opacity-30" />
                    <p className="text-sm">Upload an image and enter a message to begin</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Hidden original canvas */}
        <canvas ref={canvasRef} className="hidden" />
      </main>
    </div>
  );
};

export default AppEncode;
