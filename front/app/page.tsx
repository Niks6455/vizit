import { allSchemas } from "@/lib/jsonld";
import { HomeView } from "@/components/HomeView";

export default function Home() {
  return (
    <>
      {allSchemas().map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <HomeView />
    </>
  );
}
