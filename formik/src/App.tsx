import "./App.css";
// import FormikWithZod from "./components/modern-form";
// import SimpleForm from "./components/traditional-form";
import SimpleForm from "./components/simple-form";
import NormalForm from "./components/normal-form";
import FormContainer from "./components/Dynamic Form/form-container";

function App() {
  return (
    <div>
      {/* <h1>Formik Tutorial</h1>
      <FormikWithZod /> */}
      {/* <SimpleForm/>
      <NormalForm/> */}
      <FormContainer />
    </div>
  );
}

export default App;
