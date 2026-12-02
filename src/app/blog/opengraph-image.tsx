import { ogImage, size, contentType } from "@/lib/og";

export { size, contentType };
export const alt = "The LES NRG Blog";

export default function Image() {
  return ogImage("Notes From the Field", "The LES NRG Blog");
}
