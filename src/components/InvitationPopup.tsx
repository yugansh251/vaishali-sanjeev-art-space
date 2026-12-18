import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import invitationAsset from "@/assets/more-fossils-invitation.jpeg.asset.json";
import { cn } from "@/lib/utils";

const invitationAlt =
  "Invitation to More Fossils on My Sandwich, an exhibition of paintings and marble-inlay works by Vaishali Narkar and Sanjeev Khandekar. Preview Friday, 18 December 2026 from 6 pm. On view 19 to 24 December 2026, 11 am to 7 pm, at Main Art Gallery, Bikaner House, Pandara Road, near India Gate, New Delhi.";

// The external domain is hosted on Netlify, which cannot serve Lovable asset paths.
const invitationUrl = new URL(
  invitationAsset.url,
  "https://vaishali-sanjeev-art-space.lovable.app",
).href;

const InvitationPopup = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <DialogPrimitive.Root defaultOpen>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 focus:outline-none sm:p-8">
          <div className="relative flex max-h-full w-full min-w-0 max-w-[540px] flex-col overflow-hidden rounded-lg bg-background shadow-2xl">
            <DialogPrimitive.Title className="sr-only">
              More Fossils on My Sandwich exhibition invitation
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">
              Exhibition preview on Friday, 18 December 2026 from 6 pm at Main Art Gallery, Bikaner House, New Delhi.
            </DialogPrimitive.Description>

            <div className="relative min-h-0 min-w-0 overflow-y-auto">
              {!imageLoaded && (
                <div
                  className="absolute inset-0 animate-pulse bg-muted"
                  aria-hidden="true"
                />
              )}
              <img
                src={invitationUrl}
                alt={invitationAlt}
                width={938}
                height={1280}
                loading="lazy"
                decoding="async"
                onLoad={() => setImageLoaded(true)}
                className={cn(
                  "block h-auto w-full object-contain transition-opacity duration-300",
                  imageLoaded ? "opacity-100" : "opacity-0",
                )}
              />
            </div>

            <DialogPrimitive.Close
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-md transition-colors hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              aria-label="Close exhibition invitation"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default InvitationPopup;
