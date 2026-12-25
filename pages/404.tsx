import DefaultLayout from "../layouts/default";
import NotFound from "../components/not-found/not-found";

/**
 * zfb emits a top-level `404.tsx` as a flat `dist/404.html`, the file that
 * `notFoundHandling: "404-page"` in cloudflare.config.ts serves for unknown paths.
 */
export default function NotFoundPage() {
  return (
    <DefaultLayout title="Page not found · Northwind Studio">
      <NotFound />
    </DefaultLayout>
  );
}
