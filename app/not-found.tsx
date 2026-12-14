"use client";

import { motion } from "framer-motion";
import Page from "@/components/ui/page";
import { ArrowLink } from "@/components/ui/link";
import { Separator } from "@/components/ui/separator";

export default function NotFound() {
  return (
    <Page className="md:w-7/12">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3, ease: "easeInOut" }}
        className="flex flex-grow flex-col justify-center px-4 py-20 md:min-h-screen md:px-0 md:py-0"
        aria-label="Page not found"
      >
        <p className="text-sm font-bold uppercase tracking-wide text-ff-green">
          Error 404
        </p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight lg:text-5xl">
          Page not found
        </h2>
        <p className="mt-4 max-w-md text-base">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Separator className="my-8 max-w-md bg-current opacity-20" />
        <ArrowLink href="/">Back to my projects</ArrowLink>
      </motion.section>
    </Page>
  );
}
