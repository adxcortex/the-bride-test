import { createFileRoute } from "@tanstack/react-router";

import { BrideTest } from "@/components/BrideTest";

const title = "Lachu vs. The Bride Test";
const description =
  "A very important assessment: 10 questions stand between Lachu and her happily ever after.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <BrideTest />;
}
