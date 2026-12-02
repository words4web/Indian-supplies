"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { useState } from "react";
import { ProductImage } from "@/components/common/ProductImage";
import type { Product } from "@/types/product/product.types";
import { formatPounds } from "@/lib/format";
import { ProductVisual } from "@/components/product-visual";
import { ProductGrid } from "@/components/product-card";
import { CartQuantityControl } from "@/components/common/CartQuantityControl";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const images =
    Array.isArray(product?.images) && product?.images?.length > 0
      ? product?.images
      : product?.imageUrl
        ? [product?.imageUrl]
        : [];

  const relatedProductsList = Array.isArray(product?.relatedProducts)
    ? product?.relatedProducts.map((rel: any) => ({
        id: rel?._id || rel?.id,
        name: rel?.name,
        slug: rel?.slug,
        description: rel?.description || "",
        pack: rel?.pack || null,
        price: rel?.price || null,
        images: Array.isArray(rel?.images) ? rel?.images : [],
        imageUrl:
          Array.isArray(rel?.images) && rel?.images?.length > 0
            ? rel?.images?.[0]
            : undefined,
        categoryId: product?.categoryId,
        categoryName: product?.categoryName,
      }))
    : [];

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/catalogue");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/15">
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-4 sm:mb-8 group cursor-pointer">
          <ArrowLeft className="size-3.5 sm:size-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="grid gap-6 sm:gap-8 md:gap-10 md:grid-cols-2 md:items-start">
          <div className="space-y-3.5 md:sticky md:top-24">
            <div className="w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-card shadow-sm flex flex-col justify-center min-h-[260px] sm:min-h-[380px]">
              <ProductVisual
                product={product}
                large
                imageIndex={selectedImageIndex}
              />
            </div>

            {images?.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">
                {images?.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative size-16 sm:size-20 shrink-0 rounded-xl sm:rounded-2xl border-2 overflow-hidden bg-muted/30 transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? "border-primary shadow-sm scale-102"
                        : "border-border/60 hover:border-primary/50 opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`View product image ${idx + 1}`}>
                    <ProductImage
                      src={imgUrl}
                      alt={`${product?.name} thumbnail ${idx + 1}`}
                      size="md"
                      containerClassName="size-full rounded-none border-0"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-5 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-primary/10 text-primary uppercase tracking-wider">
                  {product?.categoryName}
                </span>
                {product?.isVatApplicable && (
                  <span className="inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-amber-500/10 text-amber-700 border border-amber-500/20">
                    VAT Applicable
                  </span>
                )}
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-snug">
                {product?.name}
              </h1>

              <div className="pt-2 border-t border-border/40">
                <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5 sm:mb-2">
                  Description
                </h3>
                <div className="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-200 whitespace-pre-line font-normal max-h-48 sm:max-h-none overflow-y-auto scrollbar-thin">
                  {product?.description || (
                    <span className="italic text-muted-foreground/70">
                      No detailed description available for this product.
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-border/80 bg-card p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6">
              <div className="flex items-center justify-between gap-3">
                {product?.price != null ? (
                  <div>
                    <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                      <p className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                        {formatPounds(
                          product?.isVatApplicable
                            ? product.price * 1.2
                            : product.price,
                        )}
                      </p>
                      {product?.isVatApplicable && (
                        <span className="text-[10px] sm:text-xs font-semibold text-muted-foreground">
                          (Includes VAT)
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-foreground font-bold text-base sm:text-lg">
                    <Lock className="size-4 sm:size-5 text-primary shrink-0" />
                    <span>Wholesale Pricing</span>
                  </div>
                )}
                <div className="rounded-lg sm:rounded-xl bg-secondary px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-bold text-secondary-foreground shadow-sm shrink-0 flex items-center gap-1.5">
                  <span>{product?.pack ?? "Wholesale pack"}</span>
                  {product?.unit && (
                    <span className="capitalize px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] sm:text-[11px]">
                      Per {product.unit}
                    </span>
                  )}
                </div>
              </div>

              {product?.price != null ? (
                <div className="flex flex-row items-center gap-2.5 sm:gap-3">
                  <CartQuantityControl
                    product={product}
                    size="md"
                    showAddButtonWhenZero
                  />
                </div>
              ) : (
                <div className="space-y-3 pt-1 border-t border-border/40">
                  <Button asChild size="lg" className="w-full font-bold">
                    <Link href={ROUTES.LOGIN}>
                      Log In to View Price & Order
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {relatedProductsList?.length > 0 && (
          <section className="mt-10 sm:mt-16 pt-6 sm:pt-10 border-t border-border/60 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                  Related Products
                </h2>
                <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1">
                  Complementary items recommended for your store inventory
                </p>
              </div>
            </div>
            <ProductGrid products={relatedProductsList} />
          </section>
        )}
      </main>
    </div>
  );
}
