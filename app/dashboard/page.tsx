// app/page.tsx
"use server";
import Layout from "@/components/Layout";
import { SessionData } from "@/types/type";
import { getSessionUser } from "@/lib/getUserSession";
import Section from "./_components/Section";

export default async function Dashboard() {
  const session: SessionData = await getSessionUser();
  return (
    <div className="w-full h-full snap-y snap-mandatory ">
      <Layout type="dashboard">
        <Section session={session} />
      </Layout>
    </div>
  );
}