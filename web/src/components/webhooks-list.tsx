import { Loader2, Wand2, X } from "lucide-react";
import { webhookListSchema } from "../http/schemas/webhooks";
import { WebhooksListItem } from "./webhooks-list-item";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CodeBlock } from "./ui/code-block";
import { IconButton } from "./ui/icon-button";

export function WebhooksList() {
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver>(null);

  const [checkedWebhooksIds, setCheckedWebhooksIds] = useState<string[]>([]);
  const [generatedHandlerCode, setGeneratedHandlerCode] = useState<
    string | null
  >(null);
  const [isCodeDialogOpen, setIsCodeDialogOpen] = useState(false);
  const [isLoadingHandler, setIsLoadingHandler] = useState(false);

  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useSuspenseInfiniteQuery({
      queryKey: ["webhooks"],
      queryFn: async ({ pageParam }) => {
        const url = new URL(`${import.meta.env.VITE_API_URL}/api/webhooks`);

        if (pageParam) {
          url.searchParams.set("cursor", pageParam);
        }

        const response = await fetch(url);
        const data = await response.json();

        return webhookListSchema.parse(data);
      },
      getNextPageParam: (lastPage) => {
        return lastPage.nextCursor ?? undefined;
      },
      initialPageParam: undefined as string | undefined,
    });

  const webhooks = data.pages.flatMap((page) => page.webhooks);

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  function handleCheckWebhook(checkedWebhookId: string) {
    if (checkedWebhooksIds.includes(checkedWebhookId)) {
      setCheckedWebhooksIds((state) => {
        return state.filter((webhookId) => webhookId !== checkedWebhookId);
      });
    } else {
      setCheckedWebhooksIds((state) => {
        return [...state, checkedWebhookId];
      });
    }
  }

  async function handleGenerateHandler() {
    setIsLoadingHandler(true);

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/generate`,
      {
        method: "POST",
        body: JSON.stringify({ webhookIds: checkedWebhooksIds }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    type GenerateResponse = { code: string };

    const data: GenerateResponse = await response.json();

    setGeneratedHandlerCode(data.code);
    setIsCodeDialogOpen(true);
    setIsLoadingHandler(false);
  }

  const hasAnyWebhookChecked = checkedWebhooksIds.length > 0;

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1 p-2">
          <button
            disabled={!hasAnyWebhookChecked}
            className="bg-indigo-400 text-white w-full rounded-lg cursor-pointer flex items-center justify-center gap-3 py-2 font-medium text-sm disabled:opacity-50"
            onClick={() => handleGenerateHandler()}
          >
            {isLoadingHandler ? (
              <Loader2 className="size-5 animate-spin text-zinc-500" />
            ) : (
              <>
                <Wand2 className="size-4" />
                Gerar handler
              </>
            )}
          </button>

          {webhooks.map((webhook) => {
            return (
              <WebhooksListItem
                key={webhook.id}
                webhook={webhook}
                onWebhookChecked={handleCheckWebhook}
                isWebhookChecked={checkedWebhooksIds.includes(webhook.id)}
              />
            );
          })}
        </div>

        {hasNextPage && (
          <div className="p-2" ref={loadMoreRef}>
            {isFetchingNextPage && (
              <div className="flex items-center justify-center py-2">
                <Loader2 className="size-5 animate-spin text-zinc-500" />
              </div>
            )}
          </div>
        )}
      </div>

      {!!generatedHandlerCode && (
        <Dialog.Root open={isCodeDialogOpen} onOpenChange={setIsCodeDialogOpen}>
          <Dialog.Overlay className="bg-black/60 inset-0 fixed z-20" />

          <Dialog.Content className="flex items-center justify-center fixed left-1/2 top-1/2 max-h-[85vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 z-40">
            <div className="bg-zinc-900 w-full max-w-[600px] rounded-lg border border-zinc-800 max-h-[620px] flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-zinc-800">
                <Dialog.Title className="font-semibold">
                  Handler gerado
                </Dialog.Title>
                <Dialog.Close asChild>
                  <IconButton icon={<X className="size-4" />} />
                </Dialog.Close>
              </div>
              <div className="p-4 overflow-auto">
                <CodeBlock language="typescript" code={generatedHandlerCode} />
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Root>
      )}
    </>
  );
}
