"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div className="absolute inset-0 -z-10 mesh-bg" />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-apple-lg">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="text-[80px] font-semibold leading-none tracking-tight text-text-1">
          404
        </p>
        <h1 className="mt-4 text-[28px] font-semibold tracking-tight text-text-1">
          Page not found
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-[14px] text-text-2">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
          <Link href="/">
            <Button icon={<Home className="h-3.5 w-3.5" />}>
              Go home
            </Button>
          </Link>
          <Link href="/app/overview">
            <Button variant="secondary" icon={<ArrowLeft className="h-3.5 w-3.5" />}>
              Open dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
