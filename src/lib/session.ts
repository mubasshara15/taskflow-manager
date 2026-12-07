import { headers } from "next/headers"; import { auth } from "@/lib/auth"; import { redirect } from "next/navigation";
export async function getSession(){return auth.api.getSession({headers:await headers()});}
export async function requireSession(){const session=await getSession(); if(!session) redirect("/login"); return session;}
