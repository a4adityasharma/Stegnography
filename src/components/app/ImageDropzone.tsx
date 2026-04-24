import { useCallback, useState } from "react";
import { Upload, ImageIcon } from "lucide-react";

interface ImageDropzoneProps {
  onImageSelect: (file: File) => void;
  accept?: string;
  label?: string;
}

export const ImageDropzone = ({
  onImageSelect,
  accept = "image/png,image/bmp,image/jpeg",
  label = "Drop your cover image here",
}: ImageDropzoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleFile = useCallback(
    (file: File) => {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
      onImageSelect(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer overflow-hidden ${
        isDragging
          ? "border-primary bg-primary/5 scale-[1.01]"
          : preview
          ? "border-border"
          : "border-border hover:border-primary/50 hover:bg-secondary/50"
      }`}
    >
      <input
        type="file"
        accept={accept}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      {preview ? (
        <div className="p-3">
          <img
            src={preview}
            alt="Preview"
            className="w-full max-h-64 object-contain rounded-lg"
          />
          <p className="text-xs text-muted-foreground mt-2 text-center truncate">
            {fileName}
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 px-6 gap-3">
          <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
            {isDragging ? (
              <Upload className="w-6 h-6 text-primary animate-bounce" />
            ) : (
              <ImageIcon className="w-6 h-6 text-muted-foreground" />
            )}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG, BMP, or JPEG • Max 25MB
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
