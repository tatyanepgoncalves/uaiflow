import { Loader2 } from "lucide-react";

export default function ContextsLoading() {
  return (
    <div
      className="flex min-h-[60dvh] items-center justify-center gap-2 text-muted-foreground text-sm animate-pulse"
      role="status"
    >
      <Loader2 aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
      <span>Carregando seus contextos de estudo de idiomas...</span>
    </div>
  )
}
