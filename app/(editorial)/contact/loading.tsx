import { ContactSkeleton } from "@/components/ui/Skeleton";

// Shown while this page loads during in-site navigation (the menu and footer
// from the editorial layout stay on screen). See components/ui/Skeleton.tsx.
export default function Loading() {
  return <ContactSkeleton />;
}
