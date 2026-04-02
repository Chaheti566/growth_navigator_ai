import { Suspense } from "react";
import DashboardClient from "@/app/dashboard/DashboardClient";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Suspense fallback={
        <div className="flex h-[60vh] items-center justify-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <DashboardClient />
      </Suspense>
    </div>
  );
}
