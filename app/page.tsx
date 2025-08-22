// app/dashboard/page.tsx
import Layout from "@/components/Layout";
import { SessionData } from "@/types/type";
import { getSessionUser } from "@/lib/getUserSession";
import Section from "./_components/Section";

export default async function DashboardPage() {
  return (
    <div className="w-full h-full snap-y snap-mandatory">
      <Layout type="mainpage">
        <Section/>
      </Layout>
    </div>
  );
}