import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Dashboard from "@/components/admin/Dashboard";
import { isAuthenticated } from "@/lib/request-auth";
import { getAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }
  const admin = getAdmin();
  return <Dashboard email={admin?.email ?? ""} />;
}
