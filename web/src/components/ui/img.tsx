/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";
import type { ComponentProps } from "react";

/** Plain <img> that respects the deploy base path. The site is a static export, so there is no image server. */
export function Img({ src, alt, loading = "lazy", ...rest }: ComponentProps<"img"> & { src: string; alt: string }) {
  return <img src={asset(src)} alt={alt} loading={loading} decoding="async" {...rest} />;
}
