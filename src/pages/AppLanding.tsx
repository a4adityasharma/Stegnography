import { Link } from "react-router-dom";
import { Navbar } from "@/components/app/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Lock,
  Unlock,
  BarChart3,
  Shield,
  Eye,
  Zap,
  ArrowRight,
  KeyRound,
  Image as ImageIcon,
  FileCode2,
  Cpu,
  Layers,
  CheckCircle2,
  Github,
} from "lucide-react";
import heroImage from "@/assets/stego-hero.jpg";

const features = [
  {
    icon: Lock,
    title: "LSB Encoding",
    desc: "Hide secret text inside any image by modifying only the least significant bit of each color channel — visually imperceptible.",
    link: "/app",
    cta: "Start Encoding",
  },
  {
    icon: KeyRound,
    title: "AES-256 Encryption",
    desc: "Optionally encrypt your message with a password using AES-GCM and PBKDF2 before embedding — defense in depth.",
    link: "/app",
    cta: "Try Secure Mode",
  },
  {
    icon: Unlock,
    title: "Instant Decoding",
    desc: "Recover hidden messages from any stego image in milliseconds, with automatic detection of encrypted payloads.",
    link: "/app/decode",
    cta: "Start Decoding",
  },
  {
    icon: BarChart3,
    title: "PSNR Analysis",
    desc: "Quantify image quality and imperceptibility using Peak Signal-to-Noise Ratio metrics for academic-grade evaluation.",
    link: "/app/analyze",
    cta: "Analyze Quality",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Convert Message to Binary",
    desc: "Each character is converted to its 8-bit ASCII representation, then concatenated into a single binary stream with a unique end-of-message delimiter.",
  },
  {
    step: "02",
    title: "Modify Least Significant Bits",
    desc: "For every pixel's R, G, and B channels, the lowest-order bit is replaced with the next bit of the binary message. This shifts each value by ±1 — invisible to the human eye.",
  },
  {
    step: "03",
    title: "Render the Stego Image",
    desc: "The modified pixel buffer is rendered back to a lossless PNG via the HTML5 Canvas API. JPEG is avoided because lossy compression destroys hidden bits.",
  },
  {
    step: "04",
    title: "Reverse for Extraction",
    desc: "During decoding, the LSBs are read in order and reassembled into bytes until the delimiter is detected. If AES-encrypted, the payload is decrypted with the password.",
  },
];

const techStack = [
  { name: "React 18", desc: "UI framework", icon: Layers },
  { name: "TypeScript", desc: "Type-safe logic", icon: FileCode2 },
  { name: "Vite 5", desc: "Build tooling", icon: Zap },
  { name: "Tailwind CSS", desc: "Design system", icon: ImageIcon },
  { name: "Canvas API", desc: "Pixel manipulation", icon: Cpu },
  { name: "Web Crypto API", desc: "AES-GCM 256-bit", icon: KeyRound },
];

const highlights = [
  { icon: Shield, label: "100% Client-Side", desc: "Zero server uploads. Your images never leave your device." },
  { icon: Eye, label: "Visually Imperceptible", desc: "PSNR > 50 dB on most images — encoding is undetectable." },
  { icon: Zap, label: "Real-Time Performance", desc: "High-resolution images processed in milliseconds." },
];

const AppLanding = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              Digital Steganography Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1]">
              Hide Data in
              <span className="text-primary"> Plain Sight.</span>
            </h1>
            <p className="text-muted-foreground mt-5 max-w-xl text-lg leading-relaxed">
              StegoCrypt is a production-grade web application that conceals encrypted messages
              inside images using LSB steganography and AES-256 — entirely in your browser.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <Button asChild size="lg" className="gap-2 font-semibold h-12 px-6">
                <Link to="/app">
                  <Lock className="w-4 h-4" />
                  Try the Live Demo
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 h-12 px-6">
                <a href="#how-it-works">
                  How It Works <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> No sign-up</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> No data uploaded</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Open architecture</span>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50" />
            <img
              src={heroImage}
              alt="Glass image with hidden binary code and padlock representing digital steganography"
              width={1024}
              height={1024}
              className="relative rounded-2xl shadow-2xl border border-border w-full"
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid sm:grid-cols-3 gap-8">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-3">Core Capabilities</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Everything you need to hide and recover data
          </h2>
          <p className="text-muted-foreground mt-4">
            Four focused modules covering the complete steganography workflow — from secure embedding to forensic-grade analysis.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc, link, cta }) => (
            <Card key={title} className="group hover:shadow-xl hover:-translate-y-1 transition-all border-border/60">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-bold text-foreground text-base">{title}</h3>
                <p className="text-sm text-muted-foreground mt-2 flex-1 leading-relaxed">{desc}</p>
                <Button asChild variant="ghost" className="mt-4 justify-start px-0 gap-1.5 text-primary hover:bg-transparent hover:text-primary">
                  <Link to={link}>
                    {cta} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-border bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-3">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              The LSB Steganography Pipeline
            </h2>
            <p className="text-muted-foreground mt-4">
              A four-stage process that transforms plain text into invisible image data — and back again.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {howItWorks.map(({ step, title, desc }) => (
              <Card key={step} className="border-border/60">
                <CardContent className="p-6 flex gap-5">
                  <div className="text-3xl font-extrabold text-primary/30 leading-none shrink-0 w-12">
                    {step}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 max-w-3xl mx-auto bg-card border border-border rounded-xl p-6 font-mono text-xs sm:text-sm overflow-x-auto">
            <div className="text-muted-foreground mb-2">// Pixel transformation example</div>
            <div className="text-foreground">
              <span className="text-muted-foreground">Original RGB →</span> R: 1011010<span className="text-primary font-bold">1</span> &nbsp; G: 1100110<span className="text-primary font-bold">0</span> &nbsp; B: 0011101<span className="text-primary font-bold">1</span>
            </div>
            <div className="text-foreground mt-1">
              <span className="text-muted-foreground">Stego RGB →&nbsp;&nbsp;&nbsp;</span> R: 1011010<span className="text-primary font-bold">0</span> &nbsp; G: 1100110<span className="text-primary font-bold">1</span> &nbsp; B: 0011101<span className="text-primary font-bold">1</span>
            </div>
            <div className="text-muted-foreground mt-3">
              ↑ Only the LSB changes — color difference is ≤ 1/255, imperceptible to humans.
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-3">Tech Stack</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Built on a modern, type-safe foundation
          </h2>
          <p className="text-muted-foreground mt-4">
            Engineered with industry-standard tools for performance, maintainability, and security.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {techStack.map(({ name, desc, icon: Icon }) => (
            <div
              key={name}
              className="flex items-center gap-4 p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Ready to hide your first secret?
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Open the live demo and embed an encrypted message inside any image — no setup required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Button asChild size="lg" className="gap-2 font-semibold h-12 px-6">
              <Link to="/app">
                <Lock className="w-4 h-4" />
                Launch StegoCrypt
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 h-12 px-6">
              <Link to="/app/decode">
                <Unlock className="w-4 h-4" />
                Decode an Image
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-foreground">StegoCrypt</p>
              <p className="text-muted-foreground">Digital Steganography — Hiding Data in Images</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Built with React, TypeScript &amp; the Web Crypto API.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AppLanding;
