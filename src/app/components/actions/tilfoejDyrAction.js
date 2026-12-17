"use server"

import { redirect } from "next/navigation"

export async function TilfoejDyrAction() {
    redirect("/admin/tilfoejDyr")
}