import { createOgShareImageResponse, ogImageSize } from "@/lib/og-share-image"

export const alt = "Quickr Tools — fast, private browser tools"
export const size = ogImageSize
export const contentType = "image/png"

export default function OpenGraphImage() {
  return createOgShareImageResponse()
}
