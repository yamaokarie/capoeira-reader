import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WatchScreen } from "@/components/WatchScreen";
import { getVideoById } from "@/lib/airtable";
import { videoShareMetadata } from "@/lib/shareMetadata";
import { annotateUrlFor } from "@/lib/audience";

interface StudentVideoPageProps {
  params: Promise<{ videoId: string }>;
}

function videoIdFromParam(videoId: string): string {
  try {
    return decodeURIComponent(videoId);
  } catch {
    return videoId;
  }
}

export async function generateMetadata({
  params,
}: StudentVideoPageProps): Promise<Metadata> {
  const { videoId } = await params;
  const video = await getVideoById(videoIdFromParam(videoId), "student");
  if (!video) return { title: "Roda not found" };
  return videoShareMetadata(video);
}

export default async function StudentVideoPage({ params }: StudentVideoPageProps) {
  const { videoId } = await params;
  const video = await getVideoById(videoIdFromParam(videoId), "student");
  if (!video) notFound();
  return (
    <WatchScreen
      video={video}
      audience="student"
      annotateUrl={annotateUrlFor(video.videoId)}
    />
  );
}
