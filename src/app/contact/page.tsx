import type { Metadata } from "next";
import { PageLayout } from "@/components/page-layout";

export const metadata: Metadata = {
  title: "Contact | Resul Hazar",
  description: "Get in touch with Resul Hazar. Let's work together or collaborate on a project.",
};

const contactMethods = [
  { label: "Email", value: "hello@zers.dev", href: "mailto:zersxae@gmail.com" },
  { label: "GitHub", value: "@zers", href: "https://github.com/zersjs" },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Contact
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Let's work together
        </h1>
        <p className="mt-4 max-w-sm text-zinc-600 dark:text-zinc-400">
          Have a project in mind? Drop me a message.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {contactMethods.map((method) => (
            <a
              key={method.label}
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="rounded-full bg-zinc-100 px-4 py-2 text-sm text-zinc-700 ring-1 ring-zinc-200 transition-all hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-700"
            >
              {method.label}
            </a>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
