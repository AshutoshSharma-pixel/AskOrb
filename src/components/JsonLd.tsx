export default function JsonLd({ data }: { data: object | object[] }) {
  // Rendered on the server so crawlers see structured data in the first HTML response.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
