import type { Metadata } from "next";
import { PageLayout } from "@/components/page-layout";

export const metadata: Metadata = {
  title: "About | Resul Hazar",
  description: "Learn more about Resul Hazar, a Full-Stack developer focused on building clean, functional, and user-centric digital products.",
};

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="flex flex-1 flex-col justify-center items-center text-center mx-auto max-w-lg">
        <div>
          <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            About
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            A bit about me
          </h1>
        </div>

        <p className="mt-6 leading-relaxed text-zinc-600 dark:text-zinc-400">
          Full-stack developer focused on building clean, functional, and user-centric 
          digital products. I enjoy solving complex problems through simple and 
          effective code.
        </p>
      </div>
    </PageLayout>
  );
}
