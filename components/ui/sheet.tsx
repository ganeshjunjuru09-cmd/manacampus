'use client';

import * as React from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { hapticMedium } from '@/lib/haptics';

const Sheet = SheetPrimitive.Root;

const SheetTrigger = SheetPrimitive.Trigger;

const SheetClose = SheetPrimitive.Close;

const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      'fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className
    )}
    {...props}
    ref={ref}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

const sheetVariants = cva(
  'fixed z-50 max-h-[100dvh] overflow-y-auto overscroll-contain gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
        bottom:
          'inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
        left: 'inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm',
        right:
          'inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  }
);

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {
  showDefaultClose?: boolean;
  showDragHandle?: boolean;
  onDismissDrag?: () => void;
}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = 'right', className, children, showDefaultClose = true, showDragHandle, onDismissDrag, ...props }, ref) => {
  const isBottom = side === 'bottom';
  const dragStartY = React.useRef(0);
  const pullYRef = React.useRef(0);
  const isDraggingRef = React.useRef(false);
  const [isDismissing, setIsDismissing] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  React.useImperativeHandle(ref, () => contentRef.current as HTMLDivElement);

  const getScrollable = React.useCallback(() => {
    return contentRef.current?.querySelector('[data-scroll-container], .ls-comment-sheet-list, [class*="overflow-y-auto"], [class*="overflow-auto"]') as HTMLElement | null;
  }, []);

  const handleTouchStart = React.useCallback((e: React.TouchEvent) => {
    if (!isBottom) return;
    const target = e.target as Element;
    if (target.closest('input, textarea, select, button[type="submit"], [role="slider"], [contenteditable], [data-no-drag]')) return;
    dragStartY.current = e.touches[0].clientY;
    pullYRef.current = 0;
    isDraggingRef.current = true;
  }, [isBottom]);

  const handleTouchMove = React.useCallback((e: React.TouchEvent) => {
    if (!isBottom || !isDraggingRef.current) return;
    const clientY = e.touches[0].clientY;
    const delta = clientY - dragStartY.current;
    const scrollable = getScrollable();
    const scrollTop = scrollable?.scrollTop ?? 0;

    if (delta > 0 && scrollTop <= 0) {
      pullYRef.current = delta;
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${delta}px)`;
        contentRef.current.style.transition = 'none';
      }
    } else if (delta > 0 && scrollTop > 0) {
      dragStartY.current = clientY;
    }
  }, [isBottom, getScrollable]);

  const handleTouchEnd = React.useCallback(() => {
    if (!isBottom || !isDraggingRef.current) return;
    isDraggingRef.current = false;

    if (pullYRef.current > 100) {
      hapticMedium();
      setIsDismissing(true);
      if (contentRef.current) {
        contentRef.current.style.transform = 'translateY(100vh)';
        contentRef.current.style.transition = 'transform 0.28s ease-in';
      }
      window.setTimeout(() => {
        if (onDismissDrag) {
          onDismissDrag();
        } else {
          contentRef.current?.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
          );
        }
        setIsDismissing(false);
        pullYRef.current = 0;
      }, 280);
    } else {
      if (contentRef.current) {
        contentRef.current.style.transform = 'translateY(0px)';
        contentRef.current.style.transition = 'transform 0.3s ease';
      }
      pullYRef.current = 0;
    }
  }, [isBottom, onDismissDrag]);

  const dragStyle: React.CSSProperties = isDismissing
    ? { transform: 'translateY(100vh)', transition: 'transform 0.28s ease-in' }
    : {};

  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        ref={contentRef}
        className={cn(sheetVariants({ side }), isBottom && 'ls-sheet-bottom', className)}
        style={dragStyle}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        {...props}
      >
        {isBottom && (showDragHandle !== false) && (
          <div className="ls-sheet-drag-handle" />
        )}
        {children}
        {showDefaultClose && (
          <SheetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
});
SheetContent.displayName = SheetPrimitive.Content.displayName;

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col space-y-2 text-center sm:text-left',
      className
    )}
    {...props}
  />
);
SheetHeader.displayName = 'SheetHeader';

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
      className
    )}
    {...props}
  />
);
SheetFooter.displayName = 'SheetFooter';

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-foreground', className)}
    {...props}
  />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
