// LSB Steganography Engine — pure client-side

const DELIMITER = "<<END>>";

export function getMaxMessageLength(width: number, height: number): number {
  const totalPixels = width * height;
  // 3 channels per pixel, 1 bit per channel, 8 bits per char
  const maxChars = Math.floor((totalPixels * 3) / 8) - DELIMITER.length;
  return Math.max(0, maxChars);
}

export function encodeMessage(
  imageData: ImageData,
  message: string
): ImageData {
  const data = new Uint8ClampedArray(imageData.data);
  const fullMessage = message + DELIMITER;
  const binaryMessage = textToBinary(fullMessage);

  if (binaryMessage.length > (imageData.width * imageData.height * 3)) {
    throw new Error("Message is too large for this image.");
  }

  let bitIndex = 0;
  for (let i = 0; i < data.length; i++) {
    // Skip alpha channel (every 4th byte)
    if ((i + 1) % 4 === 0) continue;
    if (bitIndex < binaryMessage.length) {
      // Clear LSB and set message bit
      data[i] = (data[i] & 0xfe) | parseInt(binaryMessage[bitIndex], 10);
      bitIndex++;
    } else {
      break;
    }
  }

  return new ImageData(data, imageData.width, imageData.height);
}

export function decodeMessage(imageData: ImageData): string {
  const data = imageData.data;
  let binaryString = "";
  let result = "";

  for (let i = 0; i < data.length; i++) {
    if ((i + 1) % 4 === 0) continue;
    binaryString += (data[i] & 1).toString();

    if (binaryString.length === 8) {
      const char = String.fromCharCode(parseInt(binaryString, 2));
      result += char;
      binaryString = "";

      if (result.endsWith(DELIMITER)) {
        return result.slice(0, -DELIMITER.length);
      }
    }
  }

  throw new Error("No hidden message found in this image.");
}

export function calculatePSNR(
  original: ImageData,
  modified: ImageData
): number {
  const orig = original.data;
  const mod = modified.data;
  let mse = 0;
  let count = 0;

  for (let i = 0; i < orig.length; i++) {
    if ((i + 1) % 4 === 0) continue; // skip alpha
    const diff = orig[i] - mod[i];
    mse += diff * diff;
    count++;
  }

  mse /= count;
  if (mse === 0) return Infinity;
  return 10 * Math.log10((255 * 255) / mse);
}

function textToBinary(text: string): string {
  return text
    .split("")
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
    .join("");
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function imageToCanvas(
  img: HTMLImageElement
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  return { canvas, ctx };
}
