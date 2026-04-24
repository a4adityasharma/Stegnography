import { useState } from "react";
import { Navbar } from "@/components/app/Navbar";
import { ImageDropzone } from "@/components/app/ImageDropzone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Unlock, AlertCircle, Copy, Check, KeyRound, Eye, EyeOff, Lock } from "lucide-react";
import { loadImageFromFile, imageToCanvas, decodeMessage } from "@/lib/steganography";
import { decryptText, isEncryptedPayload } from "@/lib/crypto";

const AppDecode = () => {
  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">("idle");
  const [decoded, setDecoded] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [usePw, setUsePw] = useState(false);
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [wasEncrypted, setWasEncrypted] = useState(false);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    setStatus("idle");
    setDecoded("");
    setError("");
    setWasEncrypted(false);
  };

  const handleDecode = async () => {
    if (!imageFile) return;
    setStatus("processing");
    setError("");
    try {
      const img = await loadImageFromFile(imageFile);
      const { canvas, ctx } = imageToCanvas(img);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const raw = decodeMessage(imageData);

      if (isEncryptedPayload(raw)) {
        setWasEncrypted(true);
        if (!usePw || !password) {
          throw new Error(
            "This message is AES-encrypted. Enable the password option and enter the password."
          );
        }
        const plain = await decryptText(raw, password);
        setDecoded(plain);
      } else {
        setWasEncrypted(false);
        setDecoded(raw);
      }
      setStatus("done");
    } catch (err: any) {
      setError(err.message || "Decoding failed.");
      setStatus("error");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(decoded);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Message Decoding</h1>
          <p className="text-muted-foreground mt-1">
            Extract a hidden message from a stego image.
          </p>
        </div>

        <div className="space-y-5 animate-fade-in">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Upload Stego Image</CardTitle>
              <CardDescription>Select the image containing a hidden message</CardDescription>
            </CardHeader>
            <CardContent>
              <ImageDropzone
                onImageSelect={handleImageSelect}
                label="Drop your stego image here"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-primary" />
                    AES Password (if encrypted)
                  </CardTitle>
                  <CardDescription>
                    Enable only if the message was encrypted during encoding
                  </CardDescription>
                </div>
                <Switch checked={usePw} onCheckedChange={setUsePw} />
              </div>
            </CardHeader>
            {usePw && (
              <CardContent className="space-y-2">
                <Label htmlFor="dec-pw" className="text-xs">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="dec-pw"
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter the encryption password"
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
              </CardContent>
            )}
          </Card>

          <Button
            onClick={handleDecode}
            disabled={!imageFile || status === "processing"}
            className="w-full h-11 text-sm font-semibold gap-2"
          >
            <Unlock className="w-4 h-4" />
            {status === "processing" ? "Decoding…" : "Decode Message"}
          </Button>

          {status === "done" && (
            <Card className="animate-fade-in">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    Extracted Message
                    {wasEncrypted && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        <Lock className="w-3 h-3" /> Decrypted
                      </span>
                    )}
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={handleCopy} className="gap-1.5 text-xs">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-secondary/60 rounded-lg p-4 font-mono text-sm text-foreground whitespace-pre-wrap break-words">
                  {decoded}
                </div>
              </CardContent>
            </Card>
          )}

          {status === "error" && (
            <Card className="border-destructive/50 animate-fade-in">
              <CardContent className="flex items-center gap-3 py-4">
                <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default AppDecode;
