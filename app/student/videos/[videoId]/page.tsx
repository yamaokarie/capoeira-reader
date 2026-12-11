import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WatchScreen } from "@/components/WatchScreen";
import { getVideoById } from "@/lib/airtable";
import { videoShareMetadata } from "@/lib/shareMetadata";
import { parseTimeParam } from "@/lib/time";
import { annotateUrlFor } from "@/lib/audience";

interface StudentVideoPageProps {
  params: Promise<{ videoId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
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

export default async function StudentVideoPage({ params, searchParams }: StudentVideoPageProps) {
  const { videoId } = await params;
  const startAt = parseTimeParam((await searchParams).t);
  const video = await getVideoById(videoIdFromParam(videoId), "student");
  if (!video) notFound();
  return (
    <WatchScreen
      video={video}
      audience="student"
      startAt={startAt}
      annotateUrl={annotateUrlFor(video.videoId)}
    />
  );
}
