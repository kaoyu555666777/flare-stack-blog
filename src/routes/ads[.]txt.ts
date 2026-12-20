import { createFileRoute } from "@tanstack/react-router";
import {
  buildAdsTxt,
  SITE_DOCUMENT_CACHE_CONTROL,
} from "@/features/site-documents/service/site-documents.service";
import { siteDocumentResponse } from "@/lib/http/site-document-response";

export const Route = createFileRoute("/ads.txt")({
  server: {
    handlers: {
      GET: async ({ request }) =>
        siteDocumentResponse(
          buildAdsTxt(),
          "text/plain; charset=utf-8",
          SITE_DOCUMENT_CACHE_CONTROL.ads,
          request.method,
        ),
      HEAD: async ({ request }) =>
        siteDocumentResponse(
          null,
          "text/plain; charset=utf-8",
          SITE_DOCUMENT_CACHE_CONTROL.ads,
          request.method,
        ),
    },
  },
});
