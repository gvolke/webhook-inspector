import { useEffect, useState, type ComponentProps } from "react";
import { codeToHtml } from "shiki";
import { twMerge } from "tailwind-merge";
import { IconButton } from "./icon-button";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps extends ComponentProps<"div"> {
  code: string;
  language?: string;
}

export function CodeBlock({
  className,
  code,
  language = "json",
  ...props
}: CodeBlockProps) {
  const [parsedCode, setParsedCode] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (code) {
      codeToHtml(code, { lang: language, theme: "vesper" }).then((parsed) =>
        setParsedCode(parsed)
      );
    }
  }, [code, language]);

  async function handleCopyCode() {
    await navigator.clipboard.writeText(code);
    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }

  return (
    <div
      className={twMerge(
        "relative rounded-lg border border-zinc-700 overflow-auto",
        className
      )}
      {...props}
    >
      <IconButton
        onClick={handleCopyCode}
        className="absolute top-2 right-2"
        icon={
          isCopied ? (
            <Check className="size-3.5" />
          ) : (
            <Copy className="size-3.5" />
          )
        }
      />
      <div
        className="[&_pre]:p-4 [&_pre]:text-sm [&_pre]:font-mono [&_pre]:leading-relaxed [&_pre]:min-w-full [&_pre]:table"
        dangerouslySetInnerHTML={{ __html: parsedCode }}
      />
    </div>
  );
}
