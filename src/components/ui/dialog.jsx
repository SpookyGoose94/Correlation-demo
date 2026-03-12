import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

const Dialog = ({ open, onOpenChange, children, nested = false }) => {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!open) return null;

  // Adjust z-index for nested modals
  const backdropZIndex = nested ? 60 : 40;
  const containerZIndex = nested ? 70 : 50;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity duration-200"
        style={{ zIndex: backdropZIndex }}
        onClick={() => onOpenChange(false)}
      />
      {/* Modal Container */}
      <div className="fixed inset-0 flex justify-end pointer-events-none" style={{ zIndex: containerZIndex }}>
        {children}
      </div>
    </>
  );
};

const DialogContent = React.forwardRef(({ className, children, onClose, width = "80vw", nested = false, ...props }, ref) => {
  const [isAnimating, setIsAnimating] = React.useState(false);

  React.useEffect(() => {
    setIsAnimating(true);
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-auto fixed inset-y-0 right-0 bg-background-primary border-l border-border flex flex-col transition-transform duration-300",
        isAnimating ? "translate-x-0" : "translate-x-full",
        className
      )}
      style={{ width, zIndex: nested ? 70 : 50 }}
      {...props}
    >
      {children}
    </div>
  );
});
DialogContent.displayName = "DialogContent";

const DialogHeader = ({ className, children, onClose, ...props }) => (
  <div
    className={cn(
      "flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0",
      className
    )}
    {...props}
  >
    <div className="flex-1">{children}</div>
    <button
      onClick={onClose}
      className="ml-4 rounded-lg p-2 hover:bg-background-tertiary transition-colors text-text-muted hover:text-text-primary"
    >
      <X className="w-5 h-5" />
    </button>
  </div>
);

const DialogTitle = ({ className, ...props }) => (
  <h2
    className={cn("text-xl font-bold text-text-primary", className)}
    {...props}
  />
);

const DialogDescription = ({ className, ...props }) => (
  <p
    className={cn("text-sm text-text-secondary mt-1", className)}
    {...props}
  />
);

const DialogBody = ({ className, ...props }) => (
  <div
    className={cn("flex-1 overflow-y-auto px-6 py-6", className)}
    {...props}
  />
);

export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody };
