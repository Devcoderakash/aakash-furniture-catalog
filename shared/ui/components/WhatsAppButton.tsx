import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/products";

type Props = {
  productName?: string;
  productCode?: string;
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function buildWhatsAppUrl(productCode?: string, productName?: string) {
  const text =
    productCode && productName
      ? `Hello Aakash Furniture,\n\nI am interested in:\n\nProduct Code: ${productCode}\n\nProduct Name: ${productName}\n\nPlease share price and availability.\n\nThank You.`
      : `Hello Aakash Furniture,\n\nI would like to know more about your furniture collection. Please share details.\n\nThank You.`;
  return `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function WhatsAppButton({
  productName,
  productCode,
  label,
  className = "",
  size = "md",
}: Props) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-4 text-base",
  };
  return (
    <a
      href={buildWhatsAppUrl(productCode, productName)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp font-medium text-whatsapp-foreground shadow-sm transition-opacity hover:opacity-90 ${sizes[size]} ${className}`}
    >
      <MessageCircle className="h-5 w-5" />
      {label ?? "Enquire on WhatsApp"}
    </a>
  );
}
