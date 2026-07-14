"use client";

import { useState } from "react";
import { useFormik } from "formik";
import {
    User,
    Mail,
    Phone,
    Loader2,
} from "lucide-react";

import QueryType from "./QueryType";
import { contactService } from "@/services/contact-us.service";
import { ContactUsPayload } from "@/types/contact-us";
import { contactSchema } from "@/validations/contact.schema";
import { toastService } from "@/utils/toast.service";
import useContactUs from "@/hooks/useContactUs";

const initialValues: ContactUsPayload = {
    name: "",
    phoneNumber: "",
    countryCode: "966",
    email: "",
    feedback: "",
    queryType: "feedback",
};

export default function ContactForm() {
    const { handleFormSubmit, submitLoading} = useContactUs();

    const {
        values,
        errors,
        touched,
        handleBlur,
        handleChange,
        setFieldValue,
        handleSubmit,
    } = useFormik<ContactUsPayload>({
        initialValues,
        validationSchema: contactSchema,
        onSubmit: handleFormSubmit,
    });
   
    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-8"
        >
            {/* Query Type */}

            <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-700">
                    Query Type
                </h3>

                <QueryType
                    value={values.queryType}
                    onChange={(value) =>
                        setFieldValue("queryType", value)
                    }
                />
            </div>

            {/* Row */}

            <div className="grid gap-6 md:grid-cols-2">
                {/* Name */}

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Name
                    </label>

                    <div className="relative">
                        <User
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            name="name"
                            type="text"
                            placeholder="Enter your name"
                            value={values.name}
                            onBlur={handleBlur}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-gray-300 pl-11 pr-4 outline-none transition focus:border-primary"
                        />
                    </div>

                    {touched.name && errors.name && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Phone */}

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Phone Number
                    </label>

                    <div className="relative flex items-center">
                        <Phone
                            size={18}
                            className="absolute left-4 text-gray-400"
                        />

                        <span className="absolute left-11 text-sm font-medium text-gray-600">
                            +966
                        </span>

                        <input
                            name="phoneNumber"
                            type="tel"
                            maxLength={10}
                            placeholder="XXXXXXXXX"
                            value={values.phoneNumber}
                            onBlur={handleBlur}
                            onChange={(e) => {
                                const value = e.target.value.replace(
                                    /\D/g,
                                    ""
                                );

                                setFieldValue("phoneNumber", value);
                            }}
                            className="h-12 w-full rounded-xl border border-gray-300 pl-24 pr-4 outline-none transition focus:border-primary"
                        />
                    </div>

                    {touched.phoneNumber &&
                        errors.phoneNumber && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.phoneNumber}
                            </p>
                        )}
                </div>

                {/* Email */}

                <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium">
                        Email (Optional)
                    </label>

                    <div className="relative">
                        <Mail
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={values.email}
                            onBlur={handleBlur}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-gray-300 pl-11 pr-4 outline-none transition focus:border-primary"
                        />
                    </div>

                    {touched.email && errors.email && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Feedback */}

                <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium">
                        Write your {values.queryType}
                    </label>

                    <textarea
                        name="feedback"
                        rows={5}
                        value={values.feedback}
                        onBlur={handleBlur}
                        onChange={handleChange}
                        placeholder={`Write your ${values.queryType}`}
                        className="w-full rounded-xl border border-gray-300 p-4 outline-none transition focus:border-primary resize-none"
                    />

                    {touched.feedback && errors.feedback && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.feedback}
                        </p>
                    )}
                </div>
                {/* Submit */}
                <div className="flex justify-center pt-2 md:col-span-2">
                    <button
                        type="submit"
                        disabled={submitLoading}

                        className="mt-6 inline-flex rounded-full bg-[#F26A21] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"

                    >
                        {submitLoading ? (
                            <>
                                <Loader2
                                    size={20}
                                    className="mr-2 animate-spin"
                                />
                                Submitting...
                            </>
                        ) : (
                            "Submit"
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}