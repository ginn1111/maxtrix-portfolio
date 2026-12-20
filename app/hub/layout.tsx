import { HubNav } from "@/components/hub/hub-nav";

export default function HubLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative w-full">
      <HubNav />
      {children}
    </div>
  );
}
