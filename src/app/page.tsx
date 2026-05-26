import { PageLayout } from "@/components/page-layout";
import { IconCloud } from "@/components/ui/icon-cloud";
import Image from "next/image";

const techStackIcons = [
  "typescript",
  "javascript",
  "react",
  "nextdotjs",
  "tailwindcss",
  "nodedotjs",
  "postgresql",
  "docker",
  "git",
  "figma",
  "html5",
  "sass",
  "redux",
  "vite",
  "vercel",
  "graphql",
  "mongodb",
  "firebase",
  "jest",
  "storybook",
  "eslint",
  "prettier",
  "yarn",
  "pnpm",
  "webpack",
  "babel",
  "express",
  "prisma",
  "supabase",
  "linux",
  "ubuntu",
  "github",
  "gitlab",
  "bitbucket",
  "notion",
  "cypress",
  "mui",
  "chakraui",
  "antdesign",
  "bootstrap",
  "jquery",
  "python",
  "php",
  "go",
  "rust",
  "redis",
  "mysql",
  "sqlite",
  "socketdotio",
  "nginx",
  "digitalocean",
  "netlify",
  "googlecloud",
  "trello",
  "jira",
  "npm",
  "deno",
  "electron",
  "flutter",
  "dart",
  "android",
];

export default function Home() {
  return (
    <PageLayout>
      <div className="mt-2 flex flex-col items-center text-center">
        <Image
          src="https://avatars.githubusercontent.com/u/107350306?v=4"
          alt="Zers"
          width={80}
          height={80}
          priority
          className="rounded-full ring-2 ring-zinc-200 dark:ring-zinc-700"
        />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          Hi, I'm Resul
        </h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Full Stack Developer who does vibe coding
        </p>
      </div>

      <div className="mt-4 flex flex-col items-center justify-center">
        <IconCloud
          images={techStackIcons.map(
            (icon) => `https://cdn.simpleicons.org/${icon}`
          )}
        />
      </div>
    </PageLayout>
  );
}