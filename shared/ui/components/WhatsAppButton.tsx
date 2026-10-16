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
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base",
  };
  return (
    <a
      href={buildWhatsAppUrl(productCode, productName)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp font-medium text-whatsapp-foreground shadow-xs transition-all hover:opacity-95 hover:shadow-sm active:scale-[0.99] ${sizes[size]} ${className}`}
    >
      <MessageCircle className="h-4.5 w-4.5 shrink-0" />
      <span>{label ?? "Enquire on WhatsApp"}</span>
    </a>
  );
}
