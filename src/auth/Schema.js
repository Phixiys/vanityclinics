import * as Yup from "yup";

// Common File Validation Rule
const fileValidation = Yup.mixed()
  .test("fileOrUrl", "Vänligen ladda upp en giltig bild", (value) => {
    if (!value || typeof value === "string") return true; // Allow existing URL or no file
    const validFileTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
    ];
    return validFileTypes.includes(value.type);
  })
  .required("Vänligen ladda upp en bild");

export const signInSchema = Yup.object().shape({
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-post"
    ),
  password: Yup.string()
    .required("Vänligen ange ditt lösenord")
    .min(8, "Lösenordet får inte vara mindre än 8 tecken")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/,
      "Starka lösenord kräver minst 1 liten bokstav, 1 stor bokstav, 1 siffra och 1 specialtecken"
    ),
});

export const signUpSchema = Yup.object().shape({
  full_name: Yup.string().trim().required("Vänligen ange fullt namn"),
  gender: Yup.string().trim().required("Vänligen välj kön"),
  dob: Yup.date()
    .typeError("Vänligen välj ett giltigt datum")
    .max(new Date(), "Födelsedatum kan inte vara i framtiden")
    .required("Vänligen välj födelsedatum"),
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-post"
    ),
  password: Yup.string()
    .required("Vänligen ange ditt lösenord")
    .min(8, "Lösenordet får inte vara mindre än 8 tecken")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/,
      "Starka lösenord kräver minst 1 liten bokstav, 1 stor bokstav, 1 siffra och 1 specialtecken"
    ),
  confirm_password: Yup.string()
    .required("Vänligen ange bekräfta lösenord")
    .oneOf([Yup.ref("password"), null], "Lösenorden måste matcha"),
  ct_checkbox_cbx: Yup.boolean().oneOf([true], "Kryssrutan måste markeras"),
});

export const ForgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-post"
    ),
});

export const UpdateUserSchema = Yup.object().shape({
  full_name: Yup.string()
    .trim()
    .matches(
      /^[a-zA-Z]+(?:\s+[a-zA-Z]+)+$/,
      "Vänligen ange ditt fullständiga namn (för- och efternamn)."
    )
    .required("Vänligen ange fullt namn"),
  username: Yup.string().trim().required("Vänligen ange användarnamn"),
});

// Change Password Schema
export const changePasswordSchema = Yup.object().shape({
  current_password: Yup.string()
    .required("Vänligen ange ditt nuvarande lösenord")
    .min(8, "Nuvarande lösenord får inte vara mindre än 8 tecken")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/, "Vänligen ange ett giltigt lösenord"),
  new_password: Yup.string()
    .required("Vänligen ange nytt lösenord")
    .min(8, "Nytt lösenord får inte vara mindre än 8 tecken")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/,
      "Starka lösenord kräver minst 1 liten bokstav, 1 stor bokstav, 1 siffra och 1 specialtecken."
    ),
  confirm_password: Yup.string()
    .required("Vänligen ange bekräfta lösenord")
    .oneOf([Yup.ref("new_password"), null], "Lösenorden måste matcha"),
});

export const AddStaffSchema = Yup.object().shape({
  name: Yup.string().trim().required("Vänligen ange namn"),
  role: Yup.string().trim().required("Vänligen välj jobbtitel"),
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange giltig e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange giltig e-post"
    ),
  phone_no: Yup.string()
    .matches(/^[0-9]+$/, "Kontaktnumret måste vara siffror")
    .required("Vänligen ange kontaktnummer"),
  password: Yup.string()
    .required("Vänligen ange lösenord")
    .min(8, "Lösenordet får inte vara mindre än 8 tecken")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/,
      "Starka lösenord kräver minst 1 liten bokstav, 1 stor bokstav, 1 siffra och 1 specialtecken."
    ),
  home_address: Yup.string().trim().required("Vänligen ange hemadress"),
});


export const UpdateStaffSchema = Yup.object().shape({
  full_name: Yup.string().trim().required("Vänligen ange namn"),
  role: Yup.string().required("Vänligen välj jobbtitel"),
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange en giltig e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-post"
    ),
  phone_no: Yup.string()
    .matches(/^[0-9]+$/, "Kontaktnumret måste vara siffror")
    .required("Vänligen ange ditt kontaktnummer"),
  password: Yup.string()
    .required("Vänligen ange ditt lösenord")
    .min(8, "Lösenordet får inte vara mindre än 8 tecken")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%&'*+-.,:;<=>?^_`{|}~])/,
      "Starka lösenord kräver minst 1 liten bokstav, 1 stor bokstav, 1 siffra och 1 specialtecken"
    ),
  home_address: Yup.string().trim().required("Vänligen ange hemadress"),
  status: Yup.string().required("Vänligen lägg till status"),
});

export const AddSupplierSchema = Yup.object().shape({
  name: Yup.string().trim().required("Vänligen ange leverantörens namn"),
  email: Yup.string()
    .email("Vänligen ange en giltig e-postadress")
    .required("Vänligen ange e-postadress")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-postadress"
    ),
});

export const AddBoatSchema = Yup.object().shape({
  name: Yup.string().trim().required("Vänligen ange båtens namn"),
  owners_name: Yup.string().trim().required("Vänligen ange ägarens namn"),
  boat_type: Yup.string().trim().required("Vänligen välj båttyp"),
  rego: Yup.string().trim().required("Vänligen ange registreringsnummer"),
  vin: Yup.string()
    .trim()
    .required("Vänligen ange HIN"),
  make: Yup.string().trim().required("Vänligen ange märke"),
  model: Yup.string().trim().required("Vänligen ange modell"),
  engine_no: Yup.number()
    .required("Vänligen ange motorns antal")
    .positive("Motorns längd måste vara större än 0")
    .typeError("Motorns längd måste vara ett nummer"),
  engine_make: Yup.string().trim().required("Vänligen ange motormärke"),
  engine_model: Yup.string()
    .trim()
    .optional(),
  email: Yup.string()
    .email("Vänligen ange giltig e-post")
    .required("Vänligen ange giltig e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange giltig e-post"
    ),
  phone_no: Yup.string()
    .matches(/^[0-9]+$/, "Telefonnummer måste vara siffror")
    .required("Vänligen ange ditt telefonnummer"),
  length: Yup.number()
    .required("Vänligen ange båtens längd")
    .positive("Båtlängden måste vara större än 0")
    .typeError("Båtlängden måste vara ett nummer"),
  book_from: Yup.date().typeError("Vänligen välj giltigt datum").optional(),
  book_to: Yup.date()
    .min(
      Yup.ref("book_from"),
      "Slutdatum måste vara samma som eller senare än startdatum för bokningen"
    )
    .typeError("Vänligen välj giltigt datum")
    .optional(),
  app_date: Yup.date()
    .typeError("Vänligen välj giltigt datum")
    .optional(),
  docking_date: Yup.date()
    .typeError("Vänligen välj giltigt datum")
    .optional(),
});

export const AddDockSchema = Yup.object().shape({
  name: Yup.string().trim().required("Vänligen ange docknamn"),
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-post"
    ),
  phone_no: Yup.string()
    .matches(/^[0-9]+$/, "Kontaktnumret måste vara siffror")
    .required("Vänligen ange kontaktnummer"),
  address: Yup.string().trim().required("Vänligen ange lagringsadress"),
  booking_cost: Yup.string()
    .matches(/^(?!0\.00$)(?!0$)\d+(\.\d{1,6})?$/, "Bokningskostnaden måste vara större än 0")
    .test(
      "is-valid-number",
      "Vänligen ange ett giltigt nummer",
      (value) => !isNaN(parseFloat(value))
    )
    .required("Vänligen ange bokningskostnad")
    .min(1, "Bokningskostnaden måste vara större än 0"),
  booking_cost_per_day: Yup.string()
    .required("Vänligen ange kostnad per dag")
    .matches(/^(?!0\.00$)(?!0$)\d+(\.\d{1,6})?$/, "Kostnaden måste vara större än 0")
    .test(
      "is-valid-number",
      "Vänligen ange ett giltigt nummer",
      (value) => !isNaN(parseFloat(value))
    )
    .min(1, "Kostnaden måste vara större än 0"),
});

export const UpdateSupplierSchema = Yup.object().shape({
  company_name: Yup.string().trim().required("Vänligen ange företagsnamn"),
  company_description: Yup.string()
    .trim()
    .required("Vänligen ange företagsbeskrivning"),
  city: Yup.string().trim().required("Vänligen ange stad"),
  phone_no: Yup.string()
    .matches(/^[0-9]+$/, "Kontaktnumret måste vara siffror")
    .required("Vänligen ange kontaktnummer"),
});

export const AddLeadSchema = Yup.object().shape({
  client_name: Yup.string().trim().required("Vänligen ange kundnamn"),
  client_contact_number: Yup.string()
    .matches(/^[0-9]+$/, "Kontaktnumret måste vara siffror")
    .required("Vänligen ange kontaktnummer"),
});

export const CreateTaskSchema = Yup.object().shape({
  description: Yup.string()
    .trim()
    .required("Vänligen ange underhållsbeskrivning"),
  time_alloted: Yup.string()
    .trim()
    .min(1, "Tilldelad tid måste vara minst 1 siffra lång")
    .max(5, "Tilldelad tid får vara högst 5 siffror lång")
    .required("Vänligen ange tilldelad tid")
    .test(
      "not-zero",
      "Tilldelad tid kan inte vara noll",
      (value) => value !== "0"
    ),
  quoted_value: Yup.string()
    .trim()
    .min(1, "Offerat värde måste vara minst 1 siffra lång")
    .max(5, "Offerat värde får vara högst 5 siffror långt")
    .required("Vänligen ange offertvärde")
    .test("not-zero", "Offerat värde kan inte vara noll", (value) => value !== "0"),
  boatId: Yup.string().trim().required("Vänligen välj båtregistrering"),
  assignStaffId: Yup.string().trim().required("Vänligen välj personal"),
  supplierId: Yup.string().trim().required("Vänligen välj tekniker / personal"),
  date_scheduled_from: Yup.date()
    .required("Vänligen välj startdatum för schemat")
    .typeError("Vänligen välj giltigt datum"),
  date_scheduled_to: Yup.date()
    .required("Vänligen välj slutdatum för schemat")
    .min(
      Yup.ref("date_scheduled_from"),
      "Slutdatum måste vara samma som eller senare än startdatumet"
    )
    .typeError("Vänligen välj giltigt datum"),
  completed_at: Yup.date()
    .min(
      Yup.ref("date_scheduled_from"),
      "Slutfört datum måste vara samma som eller senare än startdatumet"
    )
    .max(
      Yup.ref("date_scheduled_to"),
      "Slutfört datum måste vara samma som eller före slutdatumet"
    )
    .typeError("Vänligen välj giltigt datum"),
});

export const AssignBoatSchema = Yup.object().shape({
  boatId: Yup.string().required("Vänligen välj båt"),
});

// Update-profile
export const updateProfileSchema = Yup.object().shape({
  profile_image: fileValidation,
  full_name: Yup.string()
    .required("Vänligen ange fullständigt namn")
    .min(3, "Fullständigt namn måste vara minst 3 tecken långt")
    .trim(),
  gender: Yup.string().required("Vänligen välj kön"),
  dob: Yup.date()
    .required("Vänligen välj födelsedatum")
    .max(new Date(), "Födelsedatum kan inte vara i framtiden"),
});

export const supportSchema = Yup.object().shape({
  email: Yup.string()
    .email("Vänligen ange en giltig e-post")
    .required("Vänligen ange e-post")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/,
      "Vänligen ange en giltig e-post"
    ),
  name: Yup.string()
    .required("Vänligen ange namn")
    .min(3, "Namnet måste vara minst 3 tecken långt")
    .trim(),
  message: Yup.string()
    .trim()
    .max(255, "Meddelandet får vara högst 255 tecken långt")
    .required("Vänligen ange meddelande"),
});