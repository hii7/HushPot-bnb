import { buildSearchIndex } from "@/features/docs/model/source";

export function GET() {
  return Response.json(buildSearchIndex());
}
