import React, { useState } from "react";
import DynamicForm from "./dynamic-form";
import type { FormData } from "./dynamic-form";

const FormContainer: React.FC = () => {
  const [forms, setForms] = useState<FormData[]>([
    { name: "", email: "", age: 0 },
  ]);

  const handleChange = (index: number, data: FormData) => {
    const updatedForms = [...forms];
    updatedForms[index] = data;
    setForms(updatedForms);
  };

  const handleAddForm = () => {
    setForms([...forms, { name: "", email: "", age: 0 }]);
    console.log(forms);
  };

  const handleRemoveForm = (index: number) => {
    setForms(forms.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(forms);
  };

  return (
    <form onSubmit={handleSubmit}>
      {forms.map((formData, index) => (
        <DynamicForm
          key={index}
          index={index}
          formData={formData}
          onChange={handleChange}
          onRemove={handleRemoveForm}
        />
      ))}

      <button type="button" onClick={handleAddForm}>
        + Add Another Form
      </button>
      <button type="submit">Submit All</button>
    </form>
  );
};

export default FormContainer;
