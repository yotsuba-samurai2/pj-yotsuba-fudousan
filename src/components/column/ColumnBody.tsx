"use client";

import { usePathname } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { InlineContactCta, type InlineContact } from "@/components/shared/ContactCta";
import { consultationCopy } from "@/lib/shared/consultation-copy";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactBasePath, columnBusinessFromPath } from "@/lib/shared/contact-cta";
import { CONTACT_CTA_SLOT_ID, remarkContactCta } from "@/lib/markdown/remark-contact-cta";
import type { ColumnLinkOverrides } from "@/lib/column-language-links";

type Props = {
  content: string;
  linkOverrides?: ColumnLinkOverrides;
  inlineContact?: InlineContact & { beforeHeading: string };
};

export default function ColumnBody({ content, linkOverrides = {}, inlineContact }: Props) {
  const path = usePathname();
  const businessKey = columnBusinessFromPath(path);
  const { locale } = useLanguage();
  const contact = inlineContact ?? (businessKey ? consultationCopy(contactBasePath(path) ?? "", locale) : undefined);
  return (
    <div className="prose prose-sm sm:prose-base max-w-none prose-headings:text-text prose-p:text-text-muted prose-p:leading-[2] prose-a:text-primary prose-strong:text-text prose-blockquote:text-text-muted prose-li:text-text-muted">
      <ReactMarkdown remarkPlugins={businessKey
        ? [remarkGfm, remarkBreaks, [remarkContactCta, { beforeHeading: contact?.beforeHeading }]]
        : [remarkGfm, remarkBreaks]} components={{
        table: ({ children }) => contact
          ? <div className="max-w-full overflow-x-auto"><table>{children}</table></div>
          : <table>{children}</table>,
        a: ({ href, children, title }) => {
          const replacement = href ? linkOverrides[href] : undefined;
          return <a href={replacement?.href ?? href} title={title}>{children}{replacement && ` (${replacement.language})`}</a>;
        },
        div: ({ node, children, ...props }) => {
          if (businessKey && node?.properties?.id === CONTACT_CTA_SLOT_ID) {
            return <InlineContactCta businessKey={businessKey} articleContact={contact} />;
          }
          return <div {...props}>{children}</div>;
        },
      }}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
