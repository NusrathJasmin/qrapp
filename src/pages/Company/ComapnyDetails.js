import TextField from "@mui/material/TextField";
import React from "react";
import { useForm, Controller } from "react-hook-form"; 
import { Form, Button } from "reactstrap";
import { textFieldStyle } from "../../assets/css/Authentication/textfieldStyle";
import "../../assets/css/Authentication/AuthButton.css";
import { industries } from "../../helpers/constants";
import { countries } from "../../helpers/constants"
import { MenuItem, Select, FormControl, InputLabel, FormHelperText } from "@mui/material"; 
import MultipleSelect from "./select";
const CompanyDetails = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control, 
  } = useForm({
    defaultValues: {
      companyName: "",
      companyAddress: "",
      industry: [],
      Country: [],
      timezone: [],
    },
    mode: "onBlur",
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div>
        <h3
          style={{ textAlign: "center", marginTop: "45px", color: "#00008B" }}
        >
          Welcome to QRApp
        </h3>
      </div>
      <Form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          padding: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <TextField
          id="companyName"
          label="Company Name"
          type="text"
          fullWidth
          sx={textFieldStyle}
          variant="outlined"
          {...register("companyName", { required: "Company name is required" })}
          error={!!errors.companyName}
          helperText={errors.companyName ? errors.companyName.message : ""}
        />

        <TextField
          id="companyAddress"
          label="Company Address"
          type="text"
          fullWidth
          variant="outlined"
          sx={textFieldStyle}
          {...register("companyAddress", {
            required: "Company address is required",
          })}
          error={!!errors.companyAddress}
          helperText={
            errors.companyAddress ? errors.companyAddress.message : ""
          }
        />
    <MultipleSelect control={control} name="industry" options={industries} errors={errors} />
      <MultipleSelect control={control} name="country" options={countries} errors={errors} />
      {/* <MultipleSelect control={control} name="Timezone" options={timezones} errors={errors} /> */}
       

        <button type="submit" className="buttonStyle">
          <a style={{ width: "120px", textAlign: "center" }}>Login</a>
        </button>
      </Form>
    </div>
  );
};

export default CompanyDetails;
