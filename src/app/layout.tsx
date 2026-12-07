import type {Metadata} from "next";import "./globals.css";import {ThemeProvider} from "@/components/theme-provider";import {Toaster} from "sonner";
export const metadata:Metadata={title:"TaskFlow — Work, organized",description:"A focused workspace for your tasks and priorities."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><ThemeProvider attribute="class" defaultTheme="system" enableSystem><>{children}<Toaster richColors position="top-right"/></></ThemeProvider></body></html>}
