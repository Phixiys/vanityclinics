import { Formik } from "formik";
import { useState } from "react";
import Eye from "../components/Eye";
import Loader from "../components/Loader";
import { useNavigate } from "react-router";
import { signUpSchema } from "../auth/Schema";
import { pageRoutes } from "../routes/PageRoutes";
import ErrorMessage from "./ErrorMessage";
import { useDispatch, useSelector } from "react-redux";
import { userSignUp } from "../redux/actions/authActions";

const SignUp = ({ onClick, setIsModelSignUp }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isEye, setIsEye] = useState(false);
  const [isEye1, setIsEye1] = useState(false);
  const { isLoading } = useSelector((state) => state?.authReducer);


  const initialState = {
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
    gender: "",
    dob: "",
    ct_checkbox_cbx: false,
  };

  const handleSignUp = async (values, { setSubmitting }) => {
    setSubmitting(false);
    delete values.ct_checkbox_cbx;
    delete values.confirm_password;
    const callback = (response) => {
      if (response.success) {
        onClick();
      }
    };
    const data = {
      full_name: values?.full_name.trim(),
      last_name: values?.last_name?.trim(),
      email: values?.email?.trim(),
      password: values?.password,
      gender: values?.gender,
      dob: values?.dob,
    };
    dispatch(userSignUp({ payload: data, callback }));
  };

  if (isLoading) {
    return <Loader />;
  };
  return (
    <div
      className="modal modal-lg show d-block ct_congratulation_modal_fade"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-0 pb-0">
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setIsModelSignUp(false)}
            ></button>
          </div>
          <div className="modal-body">
            <div className="ct_login_section">
              <div className="ct_login_logo text-center mb-3">
                <a onClick={() => navigate(pageRoutes.dashboard)}>
                  <img loading="lazy" src="assets/img/logo/logo.png" alt="Logo" />
                </a>
              </div>
              <h2 className="ct_fs_28 text-center ct_fw_700 ct_ff_Quattrocento">
                Skapa ett konto
              </h2>

              <Formik
                initialValues={initialState}
                validationSchema={signUpSchema}
                onSubmit={handleSignUp}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                }) => (
                  <form onSubmit={handleSubmit} className="mt-4">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Fullständigt namn
                        </label>
                        <input
                          name="full_name"
                          value={values.full_name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className="form-control ct_login_input"
                          placeholder="Fullständigt namn"
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="full_name"
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          E-post
                        </label>
                        <input
                          name="email"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className="form-control ct_login_input"
                          placeholder="E-post"
                          type="email"
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="email"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Kön
                        </label>
                        <select
                          name="gender"
                          value={values.gender}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className="form-control ct_login_input"
                        >
                          <option value="">Välj kön</option>
                          <option value="male">Man</option>
                          <option value="female">Kvinna</option>
                          <option value="other">Annat</option>
                        </select>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="gender"
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Födelsedatum
                        </label>
                        <input
                          name="dob"
                          max={new Date().toISOString().split("T")[0]}
                          onKeyDown={(e) => {
                            e.preventDefault();
                          }}
                          value={values.dob}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          type="date"
                          className="form-control ct_login_input"
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="dob"
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Lösenord
                        </label>
                        <div className="position-relative">
                          <input
                            name="password"
                            placeholder="Lösenord"
                            value={values.password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            type={isEye ? "text" : "password"}
                            className="form-control ct_login_input"
                          />
                          <Eye isEye={isEye} onClick={() => setIsEye(!isEye)} />
                        </div>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="password"
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Bekräfta lösenord
                        </label>
                        <div className="position-relative">
                          <input
                            name="confirm_password"
                            placeholder="Bekräfta lösenord"
                            value={values.confirm_password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            type={isEye1 ? "text" : "password"}
                            className="form-control ct_login_input"
                          />
                          <Eye
                            isEye={isEye1}
                            onClick={() => setIsEye1(!isEye1)}
                          />
                        </div>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="confirm_password"
                        />
                      </div>
                    </div>

                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="ct_checkbox_cbx"
                        name="ct_checkbox_cbx"
                        onChange={handleChange}
                        checked={values.ct_checkbox_cbx}
                      />
                      <label
                        className="form-check-label"
                        htmlFor="ct_checkbox_cbx"
                      >
                        Jag godkänner{" "}
                        <a
                          onClick={() => navigate(pageRoutes?.termsNdCondition)}
                        >
                          Villkor
                        </a>{" "}
                        &{" "}
                        <a
                          onClick={() => navigate(pageRoutes?.privacyPolicy)}
                        >
                          Integritetspolicy
                        </a>
                      </label>
                      <p>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="ct_checkbox_cbx"
                        />
                      </p>
                    </div>

                    <button
                      type="submit"
                      onClick={handleSubmit}
                      className="ct_black_btn w-100 ct_border_radius_100"
                    >
                      Registrera dig
                    </button>
                    <p className="mb-0 text-center mt-2">
                      Har du redan ett konto?{" "}
                      <a
                        onClick={onClick}
                        className="text-dark fw-bold"
                        style={{ cursor: "pointer" }}
                      >
                        Logga in
                      </a>
                    </p>
                  </form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
