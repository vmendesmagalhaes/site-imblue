import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Mail, MapPin, Loader2, Instagram, Linkedin } from "lucide-react";
import { Reveal } from "./Reveal";

export const ContactForm = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactFormSchema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .trim()
          .min(1, t("contact.validation.nameRequired"))
          .max(100, t("contact.validation.nameMax")),
        email: z
          .string()
          .trim()
          .email(t("contact.validation.emailInvalid"))
          .max(255, t("contact.validation.emailMax")),
        phone: z
          .string()
          .trim()
          .max(50, t("contact.validation.phoneMax"))
          .optional(),
        message: z
          .string()
          .trim()
          .min(1, t("contact.validation.messageRequired"))
          .max(1000, t("contact.validation.messageMax")),
        consent: z.boolean().refine((val) => val === true, {
          message: t("contact.validation.consent"),
        }),
      }),
    [t]
  );

  type ContactFormValues = z.infer<typeof contactFormSchema>;

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/send-contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          message: data.message,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Falha ao enviar");
      }

      toast.success(t("contact.successTitle"), {
        description: t("contact.successDesc"),
      });

      form.reset();
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(t("contact.errorTitle"), {
        description: t("contact.errorDesc"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-14 md:py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-fluid-h2 font-nunito font-extrabold text-foreground mb-4">
              {t("contact.heading")}
            </h2>
            <p className="text-base md:text-lg font-montserrat font-medium text-muted-foreground max-w-2xl mx-auto mb-2">
              {t("contact.diagnosticSupport")}
            </p>
            <p className="text-base md:text-lg font-montserrat font-semibold text-primary">
              {t("contact.slogan")}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-card rounded-2xl border card-ocean p-6 sm:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contact.nameLabel")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("contact.namePlaceholder")} autoComplete="name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contact.emailLabel")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("contact.emailPlaceholder")} type="email" autoComplete="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contact.phoneLabel")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("contact.phonePlaceholder")} type="tel" autoComplete="tel" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("contact.messageLabel")}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t("contact.messagePlaceholder")}
                          className="min-h-32"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          {t("contact.consent")}
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("contact.sending")}
                    </>
                  ) : (
                    t("contact.submit")
                  )}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {t("contact.infoHeading")}
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t("contact.emailTitle")}</p>
                    <a
                      href="mailto:contato@imblue.com.br"
                      className="text-primary hover:underline"
                    >
                      contato@imblue.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t("contact.locationTitle")}</p>
                    <p className="text-muted-foreground">{t("contact.location")}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Instagram className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t("contact.instagramTitle")}</p>
                    <a
                      href="https://www.instagram.com/imbluetech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      @imbluetech
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Linkedin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t("contact.linkedinTitle")}</p>
                    <a
                      href="https://www.linkedin.com/company/4994764"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      imblue
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info Card */}
            <div className="bg-gradient-ocean text-primary-foreground rounded-2xl p-6 sm:p-8 shadow-elegant">
              <h3 className="text-xl font-bold mb-4">{t("contact.cardTitle")}</h3>
              <p className="leading-relaxed">
                {t("contact.cardDesc")}
              </p>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
