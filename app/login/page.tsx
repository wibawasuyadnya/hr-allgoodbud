"use server";
import React from "react";
import Layout from "@/components/Layout";
import Section from "./_components/Section";
import { getSessionUser } from "@/lib/getUserSession";
import { SessionData } from "@/types/type";

export default async function Login() {
    return (
        <Layout type="login">
            <Section/>
        </Layout>
    )
}