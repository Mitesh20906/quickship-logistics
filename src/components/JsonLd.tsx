interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely serializes a Schema.org JSON-LD object into an inline script tag.
 * Escapes `<` to prevent accidental script-tag termination.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
