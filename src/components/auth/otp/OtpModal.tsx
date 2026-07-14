"use client";

import OTPInput from "react-otp-input";
import { Formik } from "formik";
import { otpSchema } from "@/validations/auth.validation";
import { useOtpModal } from "./useOtpModal";

export default function OTPModal() {
  const {
    verifyOtp,
    resendOtp,
    seconds,
    otpDestination,
    isPhoneVerification,
    countryCode,
    handleEditDetails,
    isProfileFlow,
  } = useOtpModal();

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <Formik
      key={`${isProfileFlow}-${isPhoneVerification}-${otpDestination}`}
      initialValues={{ otp: "" }}
      validationSchema={otpSchema}
      onSubmit={(values, { setSubmitting }) =>
        verifyOtp(
          {
            mobileNo: otpDestination,
            mobileOtp: values.otp,
          },
          setSubmitting,
        )
      }
    >
      {({
        values,
        errors,
        touched,
        setFieldValue,
        handleSubmit,
        isSubmitting,
      }) => (
        <form onSubmit={handleSubmit} className="w-full">
          <div className="border-b py-5 text-center">
            <h2 className="text-2xl font-bold">OTP CODE VERIFICATION</h2>
          </div>

          <div className="p-5 sm:p-8">
            <p className="text-center text-sm leading-7 text-gray-700 sm:text-base">
              {isPhoneVerification
                ? "We have sent a one-time password (OTP) to your phone number"
                : "We have sent a one-time password (OTP) to your email address"}
            </p>

            <div className="mt-3 text-center">
              <span className="text-xl font-semibold">
                {isPhoneVerification
                  ? `+${countryCode}-${otpDestination}`
                  : otpDestination}
              </span>

              <button
                type="button"
                onClick={handleEditDetails}
                className="ml-2 cursor-pointer text-sm text-orange-500 hover:underline"
              >
                Edit
              </button>
            </div>

            <div className="mt-8 flex justify-center">
              <OTPInput
                value={values.otp}
                onChange={(otp) => setFieldValue("otp", otp)}
                numInputs={6}
                shouldAutoFocus
                renderInput={(props) => (
                  <input
                    {...props}
                    style={{ width: "3rem", height: "3rem" }}
                    className="h-10 w-10 rounded-[13px] border border-black/30 bg-white text-center text-lg outline-none sm:h-12 sm:w-12 sm:text-2xl"
                  />
                )}
                containerStyle={{ gap: "6px" }}
              />
            </div>

            {touched.otp && errors.otp && (
              <p className="mt-3 text-center text-sm text-red-500">
                {errors.otp}
              </p>
            )}

            <button
              type="submit"
              disabled={values.otp.length !== 6 || isSubmitting}
              className="mt-8 h-14 w-full rounded-full bg-[#f17022] font-semibold text-white transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Verifying..." : "Verify"}
            </button>

            <div className="mt-8 text-center">
              {seconds > 0 ? (
                <p className="text-gray-700">
                  Resend code in{" "}
                  <span className="font-semibold text-orange-500">
                    {minutes}:{remainingSeconds.toString().padStart(2, "0")}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={resendOtp}
                  className="cursor-pointer font-semibold text-orange-500 hover:underline"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        </form>
      )}
    </Formik>
  );
}
