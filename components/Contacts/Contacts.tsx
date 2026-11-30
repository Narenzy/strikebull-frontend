"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { InferType } from "yup";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { TailSpin } from "react-loader-spinner";

import { contactSchema } from "@/lib/validation/contactSchema";
import { pricingPlans } from "@/lib/data/pricing";
import { createContact } from "@/lib/api/contactsApi";
import { useContactRequestStore } from "@/lib/store/contactRequestStore";

import css from "./Contacts.module.css";

type ContactFormData = InferType<typeof contactSchema>;

export default function Contacts() {
  const shouldReduceMotion = useReducedMotion();

  const selectedPlanId = useContactRequestStore(
    (state) => state.selectedPlanId,
  );

  const requestType = useContactRequestStore((state) => state.requestType);

  const resetRequest = useContactRequestStore((state) => state.resetRequest);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: yupResolver(contactSchema),
  });

  const selectedPlan = pricingPlans.find((plan) => plan.id === selectedPlanId);

  const onSubmit = async (data: ContactFormData) => {
    try {
      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        message: data.message,
        requestType,
        planId: requestType === "membership" ? selectedPlanId : null,
      };

      await createContact(payload);

      toast.success("Ihre Anfrage wurde erfolgreich gesendet.");

      resetRequest();
      reset();
    } catch (error) {
      console.error("Error creating contact:", error);

      toast.error(
        "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
      );
    }
  };

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { y: 30 }}
      whileInView={{ y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: "easeInOut",
      }}
      viewport={{ once: true }}
      className={css.contacts_section}
      id="contacts"
      aria-labelledby="contacts-title"
    >
      <div className={`container ${css.contacts_container}`}>
        <div className={css.contacts_layout}>
          {/* Left side */}

          <div className={css.contacts_map}>
            <iframe
              src="https://www.google.com/maps?q=Masanserstrasse+205,+7000+Chur&output=embed"
              className={css.map_iframe}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Standort des Strikebull MMA Clubs in Chur"
            />
          </div>

          {/* Right side */}

          <div className={css.contacts_content}>
            <div className={css.contacts_info}>
              <p className={css.contacts_label}>KONTAKTIERE UNS</p>

              <h2 className={css.contacts_title} id="contacts-title">
                KONTAKT
              </h2>

              <address className={css.contacts_address}>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Masanserstrasse+205+7000+Chur"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Masanserstrasse 205, 7000 Chur
                </a>

                <a href="tel:+41799032532">+41 79 903 25 32</a>

                <a href="mailto:info@strikebull.ch">info@strikebull.ch</a>
              </address>
            </div>

            {selectedPlan && (
              <div className={css.selected_plan} role="status">
                <p className={css.selected_plan_label}>Ausgewählter Tarif</p>

                <p className={css.selected_plan_value}>
                  {selectedPlan.title} — {selectedPlan.price}
                </p>
              </div>
            )}

            <form
              className={css.contacts_form}
              onSubmit={handleSubmit(onSubmit)}
              aria-label="Kontaktformular des Strikebull MMA Clubs"
              aria-busy={isSubmitting}
              noValidate
            >
              <div className={css.form_field}>
                <label htmlFor="firstName">Vorname</label>

                <input
                  className={css.form_input}
                  id="firstName"
                  type="text"
                  autoComplete="given-name"
                  aria-invalid={!!errors.firstName}
                  aria-describedby={
                    errors.firstName ? "firstName-error" : undefined
                  }
                  {...register("firstName")}
                />

                {errors.firstName && (
                  <p className={css.form_error} id="firstName-error">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className={css.form_field}>
                <label htmlFor="lastName">Nachname</label>

                <input
                  className={css.form_input}
                  id="lastName"
                  type="text"
                  autoComplete="family-name"
                  aria-invalid={!!errors.lastName}
                  aria-describedby={
                    errors.lastName ? "lastName-error" : undefined
                  }
                  {...register("lastName")}
                />

                {errors.lastName && (
                  <p className={css.form_error} id="lastName-error">
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              <div className={css.form_field}>
                <label htmlFor="email">E-Mail</label>

                <input
                  className={css.form_input}
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
                />

                {errors.email && (
                  <p className={css.form_error} id="email-error">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className={css.form_field}>
                <label htmlFor="confirmEmail">E-Mail Bestätigung</label>

                <input
                  className={css.form_input}
                  id="confirmEmail"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.confirmEmail}
                  aria-describedby={
                    errors.confirmEmail ? "confirmEmail-error" : undefined
                  }
                  {...register("confirmEmail")}
                />

                {errors.confirmEmail && (
                  <p className={css.form_error} id="confirmEmail-error">
                    {errors.confirmEmail.message}
                  </p>
                )}
              </div>

              <div className={css.form_field}>
                <label htmlFor="message">Nachricht</label>

                <textarea
                  className={css.form_textarea}
                  id="message"
                  rows={8}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  {...register("message")}
                />

                {errors.message && (
                  <p className={css.form_error} id="message-error">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className={css.form_actions}>
                <button
                  className={css.form_button}
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      {!shouldReduceMotion && (
                        <span aria-hidden="true">
                          <TailSpin
                            height={18}
                            width={18}
                            color="currentColor"
                            ariaLabel="loading"
                            visible
                          />
                        </span>
                      )}
                      WIRD GESENDET...
                    </>
                  ) : (
                    "NACHRICHT SENDEN"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
