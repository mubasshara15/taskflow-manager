import { z } from "zod";
export const taskSchema=z.object({title:z.string().trim().min(1).max(120),description:z.string().max(2000).optional().nullable(),status:z.enum(["pending","in_progress","completed"]).default("pending"),priority:z.enum(["low","medium","high"]).default("medium"),startDate:z.string().optional().nullable(),dueDate:z.string().optional().nullable(),categoryId:z.string().uuid().optional().nullable()});
export const categorySchema=z.object({name:z.string().trim().min(1).max(40),color:z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#635bff")});
