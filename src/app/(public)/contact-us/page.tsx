import ContactCard from "@/components/contact-us/ContactCard";
import ContactForm from "@/components/contact-us/ContactForm";
import FAQAccordion from "@/components/contact-us/FAQAccordion";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with our support team.",
};

export default function ContactUsPage() {
  return (
    <main className="bg-[#f5ede0] py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Contact Us
          </h1>

          <p className="mt-2 text-gray-500">
            We'd love to hear from you. Please fill out the form below.
          </p>
        </div>

        {/* Contact Section */}

        <section className="rounded-3xl bg-white shadow-sm">
          <div className="grid lg:grid-cols-[350px_1fr]">
            {/* Left */}

            <div className="border-b lg:border-b-0 lg:border-r">
              <ContactCard />
            </div>

            {/* Right */}

            <div className="p-8 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* FAQ */}

        <FAQAccordion />
      </div>
    </main>
  );
}