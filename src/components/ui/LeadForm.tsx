import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { leadSchema, type LeadFormData } from "../../lib/validation";
import { buildLeadMessage, openWhatsApp } from "../../lib/whatsapp";
import { Button } from "./Button";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-surface/80 px-4 py-3 text-sm text-text placeholder:text-text-muted/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

export function LeadForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormData>({ resolver: zodResolver(leadSchema) });

  function onSubmit(data: LeadFormData) {
    // Honeypot: se preenchido, é bot — aborta silenciosamente.
    if (data.website) return;
    openWhatsApp(buildLeadMessage(data));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <input
          {...register("name")}
          placeholder="Seu nome"
          autoComplete="name"
          className={inputClass}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("contact")}
          placeholder="E-mail ou telefone"
          className={inputClass}
          aria-invalid={!!errors.contact}
        />
        {errors.contact && (
          <p className="mt-1 text-xs text-red-400">{errors.contact.message}</p>
        )}
      </div>

      <div>
        <textarea
          {...register("message")}
          placeholder="Como podemos ajudar sua marca a crescer?"
          rows={4}
          maxLength={500}
          className={`${inputClass} resize-none`}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Honeypot — invisível para humanos, atrai bots. */}
      <input
        {...register("website")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        <MessageCircle size={18} />
        Falar no WhatsApp
      </Button>
    </form>
  );
}
