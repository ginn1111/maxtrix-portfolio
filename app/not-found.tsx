import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative w-full px-5">
      <div className="max-w-container-max mx-auto w-full">
        <div className="border border-outline-variant p-8 bg-surface-container-low text-center">
          <h1 className="font-heading text-headline-lg text-primary-fixed-dim animate-flicker">
            NODE_NOT_FOUND.sys
          </h1>
          <p className="text-on-surface-variant mt-4 font-mono">
            STATUS: 404 | The requested node does not exist or has moved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-6 text-primary-fixed-dim hover:text-primary transition-colors font-mono"
          >
            <ArrowLeft size={16} />
            RETURN_TO_ROOT
          </Link>
        </div>
      </div>
    </div>
  );
}
