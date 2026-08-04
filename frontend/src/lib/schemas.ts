import { z } from "zod";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export function getLeadFormSchema(locale: Locale = "ru") {
  const v = getMessages(locale).form.validation;
  return z.object({
    name: z.string().min(2, v.nameMin).max(100, v.nameMax),
    phone: z
      .string()
      .min(10, v.phoneMin)
      .max(20, v.phoneMax)
      .regex(/^[\d\s\+\-\(\)]+$/, v.phoneFormat),
    email: z.string().email(v.email),
    service: z.string().min(1, v.service),
    message: z.string().min(10, v.messageMin).max(2000, v.messageMax),
    honeypot: z.string().max(0, "Bot detected").optional(),
  });
}

export type LeadFormData = z.infer<ReturnType<typeof getLeadFormSchema>>;

export const leadFormSchema = getLeadFormSchema("ru");

export function getCallbackFormSchema(locale: Locale = "ru") {
  const v = getMessages(locale).form.validation;
  return z.object({
    name: z.string().min(2, v.nameMin).max(100, v.nameMax),
    phone: z
      .string()
      .min(10, v.phoneMin)
      .max(20, v.phoneMax)
      .regex(/^[\d\s\+\-\(\)]+$/, v.phoneFormat),
    preferredTime: z.enum(["now", "30min", "evening", "tomorrow"]).optional(),
    honeypot: z.string().max(0).optional(),
  });
}

export type CallbackFormData = z.infer<ReturnType<typeof getCallbackFormSchema>>;

export const callbackFormSchema = getCallbackFormSchema("ru");
