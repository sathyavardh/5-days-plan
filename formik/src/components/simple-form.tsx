import React from "react";
import { useFormik } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";

// 📋 Step 1: Define what data looks like
interface FormData {
  name: string;
  email: string;
  age: number;
}

// 🛡️ Step 2: Create validation rules with Zod
const validationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  age: z.number().min(18, "Must be 18 or older"),
});

const SimpleForm: React.FC = () => {
  // 🎯 Step 3: Setup Formik hook
  const formik = useFormik<FormData>({
    // Initial values (empty form)
    initialValues: {
      name: "",
      email: "",
      age: 18,
    },

    // Convert Zod schema to Formik validation
    validationSchema: toFormikValidationSchema(validationSchema),

    // What happens when form is submitted
    onSubmit: async (values, { resetForm }) => {
      console.log("Form submitted:", values);
      alert(`Hello ${values.name}! Form submitted successfully!`);
      resetForm();
    },
  });

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>Simple Contact Form</h2>

      <form
        onSubmit={formik.handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        {/* Name Field */}
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {formik.touched.name && formik.errors.name && (
            <div style={{ color: "red", fontSize: "14px" }}>
              {formik.errors.name}
            </div>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {formik.touched.email && formik.errors.email && (
            <div style={{ color: "red", fontSize: "14px" }}>
              {formik.errors.email}
            </div>
          )}
        </div>

        {/* Age Field */}
        <div>
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formik.values.age}
            onChange={(e) =>
              formik.setFieldValue("age", parseInt(e.target.value) || 0)
            }
            onBlur={formik.handleBlur}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {formik.touched.age && formik.errors.age && (
            <div style={{ color: "red", fontSize: "14px" }}>
              {formik.errors.age}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={formik.isSubmitting}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          {formik.isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default SimpleForm;
