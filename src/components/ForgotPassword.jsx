import { Formik } from "formik";
import React, { useState } from "react";
import Loader from "../components/Loader";
import { useNavigate } from "react-router";
import { pageRoutes } from "../routes/PageRoutes";
import ErrorMessage from "./ErrorMessage";
import { ForgotPasswordSchema } from "../auth/Schema";
import { useDispatch, useSelector } from "react-redux";
import { userForgotPassword } from "../redux/actions/authActions";

const ForgotPassword = ({ onLogin }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(true);
  const { isLoading } = useSelector((state) => state?.authReducer);


  const initialState = {
    email: "",
  };

  const onHandleForgotPassword = async (values, { setSubmitting }) => {
    setSubmitting(false);
    const callback = (response) => {
      if (response.success) {
        onLogin();
      }
    };
    dispatch(userForgotPassword({ payload: values, callback }));
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!showModal) {
    return null;
  }
  return (
    <div>
      <div
        className="modal show d-block ct_congratulation_modal_fade"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0 pb-0">
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="ct_login_section">
                <div className="ct_login_logo">
                  <a href="">
                    <img loading="lazy" src="assets/img/logo/logo.png" alt="Logo" />
                  </a>
                </div>
                <h2 className="ct_fs_28 text-center ct_fw_700 ct_ff_Quattrocento">
                  Glömt lösenord
                </h2>

                <Formik
                  initialValues={initialState}
                  validationSchema={ForgotPasswordSchema}
                  onSubmit={(values, actions) => {
                    onHandleForgotPassword(values, actions);
                  }}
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
                      <div className="form-group mb-3">
                        <label
                          for=""
                          className=" ct_ff_QuattrocentoSans mb-2 ct_grey_text "
                        >
                          {" "}
                          E-post
                        </label>
                        <input
                          type="email"
                          placeholder="E-post"
                          className="form-control ct_login_input"
                          id="email"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values?.email}
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="email"
                        />
                      </div>
                      <div className="mt-4">
                        <button
                          type="submit"
                          onClick={handleSubmit}
                          className="ct_black_btn w-100 ct_border_radius_100"
                        >
                          Skicka
                        </button>
                      </div>
                      <p className="mb-0 text-center ct_ff_QuattrocentoSans mt-4">
                        Känner du redan till ditt lösenord?{" "}
                        <a
                          style={{ cursor: "pointer", textDecoration: "none" }}
                          onClick={onLogin}
                          className="ct_read_more_link text-dark ct_fw_700"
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
    </div>
  );
};

export default ForgotPassword;
