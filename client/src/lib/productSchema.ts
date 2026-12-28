/**
 * Product Schema (JSON-LD) utilities
 *
 * Generates schema.org Product structured data for Amazon alternatives.
 * This helps search engines understand product details and display
 * rich snippets (rating) in search results.
 *
 * Spec: https://schema.org/Product
 */

import type { Alternative } from "@/data/alternatives";

export interface ProductSchemaData {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  url: string;
  image?: string;
  aggregateRating?: {
    "@type": string;
    ratingValue: string;
    reviewCount: string;
    bestRating: string;
    worstRating: string;
  };
}

/**
 * Generate a schema.org Product JSON-LD object for an Amazon alternative.
 */
export function buildProductSchema(
  alt: Alternative,
  toyName: string
): ProductSchemaData {
  const schema: ProductSchemaData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: alt.name,
    description: alt.reasonEn || `Affordable alternative to Lovevery ${toyName}`,
    url: alt.amazonUrl,
  };

  if (alt.imageUrl) {
    schema.image = alt.imageUrl;
  }

  if (alt.rating != null && alt.rating > 0 && alt.reviewCount != null && alt.reviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: alt.rating.toFixed(1),
      reviewCount: String(alt.reviewCount),
      bestRating: "5",
      worstRating: "1",
    };
  }

  return schema;
}

/**
 * Serialize a schema object to a JSON-LD script tag string.
 */
export function schemaToScriptTag(schema: ProductSchemaData): string {
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

/**
 * Inject product schemas into the document head for a list of alternatives.
 * Removes any previously injected schemas first.
 */
export function injectProductSchemas(
  alternatives: Alternative[],
  toyName: string,
  containerId: string
): void {
  // Remove old schemas for this container
  const existing = document.querySelectorAll(
    `script[data-product-schema="${containerId}"]`
  );
  existing.forEach((el) => el.remove());

  // Inject new schemas
  for (const alt of alternatives) {
    if (!alt.rating) continue; // Skip if no useful data

    const schema = buildProductSchema(alt, toyName);
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-product-schema", containerId);
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

/**
 * Remove all product schemas injected by injectProductSchemas.
 */
export function removeProductSchemas(containerId: string): void {
  const existing = document.querySelectorAll(
    `script[data-product-schema="${containerId}"]`
  );
  existing.forEach((el) => el.remove());
}
