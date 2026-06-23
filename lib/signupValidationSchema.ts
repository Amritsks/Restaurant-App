import * as Yup from "yup";

const signupValidationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().required("Email is required").email("Invalid format"),

  password: Yup.string()
    .required("Password Required")
    .min(6, "Password must be at least 6 characters only."),
});

export default signupValidationSchema;
