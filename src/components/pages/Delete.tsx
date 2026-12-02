import { useState } from "react";

import { Trash2, X } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { IconTooltip } from "@/components/IconTooltip";

type DeleteProps<T extends string | number> = {
  id: T;
  description: string;
  name: string;
  isDeleting: boolean;
  onDelete: (request: { id: T }) => void;
};

export function Delete<T extends string | number>({
  id,
  description,
  name,
  isDeleting,
  onDelete,
}: DeleteProps<T>) {
  const [open, setOpen] = useState(false);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <IconTooltip label="Delete">
        <AlertDialogTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${name}`}
              disabled={isDeleting}
              focusableWhenDisabled
              className="rounded-md text-red-500 hover:bg-red-500/10 hover:text-red-600 hover:ring hover:ring-red-500 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent aria-disabled:hover:ring-0"
            />
          }
        >
          <Trash2 aria-hidden="true" />
        </AlertDialogTrigger>
      </IconTooltip>
      <AlertDialogContent className="rounded-lg border border-red-500 bg-neutral-950">
        <AlertDialogHeader>
          <AlertDialogTitle>
            How <span className="font-medium text-emerald-500/50">high</span>{" "}
            are you?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description}{" "}
            <span
              title={name}
              className="line-clamp-3 font-medium wrap-anywhere text-red-500"
            >
              {name}
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="flex items-center gap-1.5 rounded-md">
            <X className="size-4" aria-hidden="true" />
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="flex items-center gap-1.5 rounded-md bg-neutral-950 text-red-500 hover:bg-red-500/10 hover:text-red-600 hover:ring hover:ring-red-500"
            onClick={() => {
              onDelete({ id });
              setOpen(false);
            }}
            disabled={isDeleting}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
