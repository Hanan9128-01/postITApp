import * as yup from "yup"; //import all exports from the yup

export const userSchemaValidation = yup.object().shape({
    title: yup.string().required("Title is required"),
    location: yup.string().required("Location is required"),
    region: yup.string().required("Region is required"),
    eventDate: yup.string().required("Date is required"),
  });
  