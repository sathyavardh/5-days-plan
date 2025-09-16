import React, { useState } from "react";

interface FromData {
  name: string;
  email: string;
  age: number;
}

const NormalForm: React.FC = () => {
  const [formData, setFormData] = useState<FromData>({
    name: "",
    email: "",
    age: 0,
  });

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (!name) return;
    setFormData({
      ...formData,
      [name]: name === "age" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    setFormData({
      name: "",
      email: "",
      age: 0,
    });
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label>
            <input
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleOnChange}
            />
          </div>
          <div>
            <label>Email:</label>
            <input
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleOnChange}
            />
          </div>

          <div>
            <label>Age:</label>
            <input
              name="age"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleOnChange}
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default NormalForm;
