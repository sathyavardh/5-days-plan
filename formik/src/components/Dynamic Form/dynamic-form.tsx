import React from "react";

export interface FormData {
  name: string;
  email: string;
  age: number;
}

interface DynamicFormProps {
  index: number;
  formData: FormData;
  onChange: (index: number, data: FormData) => void;
  onRemove: (index: number) => void;
}

const DynamicForm: React.FC<DynamicFormProps> = ({
  index,
  formData,
  onChange,
  onRemove,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange(index, {
      ...formData,
      [name]: name === "age" ? Number(value) : value,
    });
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <div>
        <label>Name:</label>
        <input
          name="name"
          value={formData.name}
          placeholder="Enter name"
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          name="email"
          value={formData.email}
          placeholder="Enter email"
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Age:</label>
        <input
          name="age"
          type="number"
          value={formData.age}
          placeholder="Enter age"
          onChange={handleChange}
        />
      </div>
      <button type="button" onClick={() => onRemove(index)}>
        Remove
      </button>
    </div>
  );
};

export default DynamicForm;
