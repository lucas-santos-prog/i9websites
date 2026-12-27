"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const projectTypes = [
  { value: "landing page", label: "Landing page" },
  { value: "design", label: "Design" },
  { value: "manutenção", label: "Manutenção" },
  { value: "website", label: "Website" },
  { value: "outros", label: "Outros" },
] as const;

const formSchema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  company: z.string().trim().min(1, "Informe sua empresa").max(150),
  email: z.string().trim().email("Informe um e-mail válido").max(255),
  projectType: z.enum([
    "landing page",
    "design",
    "manutenção",
    "website",
    "outros",
  ]),
  message: z.string().trim().min(1, "Conte um pouco sobre sua ideia").max(3000),
  trap: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      company: "",
      email: "",
      projectType: "outros",
      message: "",
      trap: "",
    },
  });

  async function onSubmit(values: FormValues) {
    if (values.trap) return;

    setSubmitError(null);
    setIsPending(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch(`/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name,
          enterprise: values.company,
          mail: values.email,
          projectType: values.projectType,
          description: values.message,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "Não foi possível enviar sua ideia agora.",
        );
      }

      toast.success("Ideia enviada! Entraremos em contato em breve.");
      reset();
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === "AbortError";
      const msg = isAbort
        ? "O envio demorou mais que o esperado. Tente novamente."
        : err instanceof Error
          ? err.message
          : "Erro inesperado ao enviar.";
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      window.clearTimeout(timeoutId);
      setIsPending(false);
    }
  }

  const firstError =
    errors.name?.message ||
    errors.company?.message ||
    errors.email?.message ||
    errors.projectType?.message ||
    errors.message?.message ||
    submitError;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Vamos falar do seu projeto?</h3>
      <p>O primeiro passo é conhecer sua ideia.</p>

      <div className="form-row">
        <label>
          Seu nome
          <input
            {...register("name")}
            placeholder="Como podemos te chamar?"
            maxLength={100}
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
        </label>

        <label>
          Empresa
          <input
            {...register("company")}
            placeholder="Nome do seu negócio"
            maxLength={150}
            required
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
          />
        </label>
      </div>

      <label>
        Seu e-mail
        <input
          {...register("email")}
          type="email"
          placeholder="voce@empresa.com.br"
          maxLength={255}
          required
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
        />
      </label>

      <label htmlFor="project-type">O que você precisa?</label>
      <Controller
        name="projectType"
        control={control}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger
              id="project-type"
              className="project-select"
              aria-invalid={Boolean(errors.projectType)}
            >
              <SelectValue placeholder="Selecione o tipo de projeto" />
            </SelectTrigger>
            <SelectContent>
              {projectTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      <label className="message-label">
        Conte um pouco sobre sua ideia
        <textarea
          {...register("message")}
          placeholder="O que você imagina para o seu projeto?"
          rows={4}
          maxLength={3000}
          required
          aria-invalid={Boolean(errors.message)}
        />
      </label>

      <div className="honeypot" aria-hidden="true">
        <label>
          Deixe vazio
          <input {...register("trap")} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {firstError && (
        <p className="form-error" role="alert">
          {firstError}
        </p>
      )}

      <button
        className="button submit-button"
        type="submit"
        disabled={!isValid || isPending}
      >
        {isPending ? "Enviando sua ideia…" : "Enviar minha ideia"}
        <ArrowUpRight size={19} />
      </button>

      <span className="form-footnote">
        Seus dados serão usados apenas para conversar sobre o projeto.
      </span>
    </form>
  );
}
