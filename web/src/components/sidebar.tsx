import { CopyIcon, CheckIcon } from "lucide-react";
import { IconButton } from "./ui/icon-button";
import { WebhooksList } from "./webhooks-list";
import { Suspense, useState } from "react";

const url = `${import.meta.env.VITE_API_URL}/api/generate`;

export function Sidebar() {
  const [isCopied, setIsCopied] = useState(false);

  async function handleCopyCode() {
    await navigator.clipboard.writeText(url);
    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }

  return (
    <div className="flex h-screen flex-col">
      <div className="flex items-center justify-between border-b border-zinc-700 px-4 py-5">
        <div className="flex items-baseline">
          <span className="font-semibold text-zinc-100">webhook</span>
          <span className="font-normal text-zinc-400">.inspect</span>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-zinc-700 bg-zinc-800 px-4 py-2.5">
        <div className="flex-1 min-w-0 flex items-center gap-1 text-xs font-mono text-zinc-300">
          <span className="truncate">{url}</span>
        </div>
        <IconButton
          onClick={handleCopyCode}
          icon={
            isCopied ? (
              <CheckIcon className="size-4" />
            ) : (
              <CopyIcon className="size-4" />
            )
          }
        />
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <WebhooksList />
      </Suspense>
    </div>
  );
}
