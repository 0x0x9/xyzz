
'use client';

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

import { notFound } from 'next/navigation';
import { products, type Product } from '@/lib/products';

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import ProductClient from "../[productId]/client";


function getProduct(id: string): Product | undefined {
  return products.find(p => p.id.toString() === id);
}

const ProductPage = ({ params }: { params: { productId: string } }) => {
  const product = getProduct(params.productId);

  if (!product) {
    notFound();
  }
  
  return (
    <>
      <Header />
      <ProductClient product={product} />
      <Footer />
    </>
  );
};

export default function OmegaProductPage() {
    return <ProductPage params={{ productId: '9' }} />
}
