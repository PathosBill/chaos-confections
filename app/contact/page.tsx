import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Chaos Confections",
  description: "Get in touch with Chaos Confections for orders and questions.",
};

const PHONE = "(614) 448-6191";
const PHONE_LINK = "tel:+16144486191";
const EMAIL = "chaosconfectionsatx@gmail.com";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="sfx -rotate-1 font-display text-5xl text-red sm:text-7xl">
        Get in Touch
      </h1>
      <p className="balloon mt-6 max-w-xl text-lg">
        Questions, custom cake orders, and all other requests - just call or
        send a message below.
      </p>

      <div className="panel mt-14">
        <div className="grid gap-x-10 gap-y-8 p-8 sm:grid-cols-2 sm:p-10">
          <div>
            <h2 className="caption font-display text-xl normal-case">Contact details</h2>
            <dl className="mt-5 space-y-3 text-lg font-normal">
              <div>
                <dt className="font-bold">Phone</dt>
                <dd>
                  <a href={PHONE_LINK} className="underline decoration-2 underline-offset-4 hover:text-red">
                    {PHONE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold">Email</dt>
                <dd className="text-[0.95rem] [overflow-wrap:anywhere] sm:text-lg">
                  <a href={`mailto:${EMAIL}`} className="underline decoration-2 underline-offset-4 hover:text-red">
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold">Address</dt>
                <dd>
                  Crestview
                  <br />
                  Austin, TX
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="caption font-display text-xl normal-case">Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
