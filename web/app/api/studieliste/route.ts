import { STUDY_ITEMS } from "@/lib/catalog";

// The whole list for the explore page, cached with the build.
export function GET() {
  return Response.json(STUDY_ITEMS);
}
