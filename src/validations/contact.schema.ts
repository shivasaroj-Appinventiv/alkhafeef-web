import * as Yup from "yup";

export const contactSchema = Yup.object({

  name: Yup.string()
    .required("Name is required")
    .min(3)
    .max(50),

  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/),

  email: Yup.string()
    .email("Invalid email")
    .nullable(),

  feedback: Yup.string()
    .trim()
    .required("Please enter your message"),

  queryType: Yup.string().required(),

});