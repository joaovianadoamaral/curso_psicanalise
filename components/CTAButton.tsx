"use client";

import { ArrowRight } from "lucide-react";
import { getCheckoutURL, pushDataLayerEvent, getStoredUTMs } from "@/lib/utils";
import Link from "next/link";

interface CTAButtonProps {
  text?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  href?: string;
  onClick?: () => void;
}

export function CTAButton({
  text = "Quero me inscrever",
  variant = "primary",
  className = "",
  href,
  onClick,
}: CTAButtonProps) {
  const checkoutURL = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#";

  const handleClick = () => {
    if (onClick) {
      onClick();
    }

    pushDataLayerEvent("cta_checkout_click", {
      button_text: text,
      ...getStoredUTMs(),
    });
  };

  const baseStyles =
    "inline-flex items-center gap-2 rounded-lg px-8 py-4 font-semibold text-lg transition-all hover:scale-105";

  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg",
    secondary: "bg-purple-600 text-white hover:bg-purple-700 shadow-lg",
    outline:
      "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 bg-white",
  };

  const finalHref = href || getCheckoutURL(checkoutURL);

  return (
    <Link
      href={finalHref}
      onClick={handleClick}
      target={href ? undefined : "_blank"}
      rel={href ? undefined : "noopener noreferrer"}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {text}
      <ArrowRight className="h-5 w-5" />
    </Link>
  );
}
