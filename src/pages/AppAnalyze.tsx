import { useState } from "react";
import { Navbar } from "@/components/app/Navbar";
import { ImageDropzone } from "@/components/app/ImageDropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart3, AlertCircle } from "lucide-react";
import { loadImageFromFile, imageToCanvas, calculatePSNR } from "@/lib/steganography";

const AppAnalyze = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [stegoFile, setStegoFile] = useState<File | null>(null);
  const [psnr, setPsnr] = useState<number | null>(null);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);
  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!originalFile || !stegoFile) return;
    setStatus("processing");
    setError("");
    try {
      const origImg = await loadImageFromFile(originalFile);
      const stegoImg = await loadImageFromFile(stegoFile);

      if (
        origImg.naturalWidth !== stegoImg.naturalWidth ||
        origImg.naturalHeight !== stegoImg.naturalHeight
      ) {
        throw new Error("Images must have the same dimensions.");
      }

      const { canvas: c1, ctx: ctx1 } = imageToCanvas(origImg);
      const { canvas: c2, ctx: ctx2 } = imageToCanvas(stegoImg);
      const origData = ctx1.getImageData(0, 0, c1.width, c1.height);
      const stegoData = ctx2.getImageData(0, 0, c2.width, c2.height);

      const value = calculatePSNR(origData, stegoData);
      setPsnr(value);
      setDimensions({ w: origImg.naturalWidth, h: origImg.naturalHeight });
      setStatus("done");
    } catch (err: any) {
      setError(err.message || "Analysis failed.");
      setStatus("error");
    }
  };

  const getQualityLabel = (val: number) => {
    if (val === Infinity) return { label: "Identical", color: "text-primary" };
    if (val >= 50) return { label: "Excellent", color: "text-primary" };
    if (val >= 40) return { label: "Very Good", color: "text-primary" };
    if (val >= 30) return { label: "Good", color: "text-muted-foreground" };
    return { label: "Poor", color: "text-destructive" };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">Quality Analysis</h1>
          <p className="text-muted-foreground mt-1">
            Compare original and stego images to measure visual distortion (PSNR).
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 animate-fade-in">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Original Image</CardTitle>
              <CardDescription>The unmodified cover image</CardDescription>
            </CardHeader>
            <CardContent>
              <ImageDropzone
                onImageSelect={(f) => { setOriginalFile(f); setStatus("idle"); }}
                label="Drop original image"
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Stego Image</CardTitle>
              <CardDescription>The image with hidden data</CardDescription>
            </CardHeader>
            <CardContent>
              <ImageDropzone
                onImageSelect={(f) => { setStegoFile(f); setStatus("idle"); }}
                label="Drop stego image"
              />
            </CardContent>
          </Card>
        </div>

        <Button
          onClick={handleAnalyze}
          disabled={!originalFile || !stegoFile || status === "processing"}
          className="w-full h-11 text-sm font-semibold gap-2 mt-5"
        >
          <BarChart3 className="w-4 h-4" />
          {status === "processing" ? "Analyzing…" : "Analyze Quality"}
        </Button>

        {status === "done" && psnr !== null && (
          <Card className="mt-5 animate-fade-in">
            <CardContent className="py-6">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">PSNR</p>
                  <p className="text-2xl font-bold text-foreground">
                    {psnr === Infinity ? "∞" : psnr.toFixed(2)}
                    <span className="text-sm font-normal text-muted-foreground ml-1">dB</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Quality</p>
                  <p className={`text-2xl font-bold ${getQualityLabel(psnr).color}`}>
                    {getQualityLabel(psnr).label}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Resolution</p>
                  <p className="text-2xl font-bold text-foreground">
                    {dimensions ? `${dimensions.w}×${dimensions.h}` : "—"}
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">
                PSNR above 40 dB indicates the stego image is visually indistinguishable from the original.
              </p>
            </CardContent>
          </Card>
        )}

        {status === "error" && (
          <Card className="mt-5 border-destructive/50 animate-fade-in">
            <CardContent className="flex items-center gap-3 py-4">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default AppAnalyze;
