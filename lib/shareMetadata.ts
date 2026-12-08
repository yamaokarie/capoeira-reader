import type { Metadata } from "next";
import type { Video } from "@/lib/types";

const DESCRIPTION = "Watch annotated capoeira jogos with expert insights";

// Link-preview metadata for a video page: the video's own YouTube thumbnail
// replaces the site-wide pandeiro share image. openGraph/twitter are replaced
// whole (not merged) by a child segment, so title/description are repeated.
export function videoShareMetadata(video: Video): Metadata {
  const title = video.videoTitle;
  const images = video.thumbnailUrl
    ? [{ url: video.thumbnailUrl, width: 480, height: 360, alt: title }]
    : undefined;
  return {
    title,
    openGraph: { title, description: DESCRIPTION, type: "video.other", ...(images && { images }) },
    twitter: {
      card: "summary_large_image",
      title,
      description: DESCRIPTION,
      ...(images && { images }),
    },
  };
}
