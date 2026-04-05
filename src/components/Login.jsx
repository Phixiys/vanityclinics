import Cookies from "js-cookie";
import { useState } from "react";
import Loader from "../components/Loader";
import ForgotPassword from "./ForgotPassword";
import { signInSchema } from "../auth/Schema";
import { useNavigate } from "react-router-dom";
import { pageRoutes } from "../routes/PageRoutes";
import { useDispatch, useSelector } from "react-redux";
import ErrorMessage from "./ErrorMessage";
import { userLogin } from "../redux/actions/authActions";
import { Formik, ErrorMessage as FormikError } from "formik";

const Login = ({ onClick, onSubmit, setIsModelLogin, onForgotPassword }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isEye, setIsEye] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const { isLoading } = useSelector((state) => state?.authReducer);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const initialValues = {
    email: Cookies.get("admin_user_email") ?? "",
    password: Cookies.get("admin_user_password") ?? "",
  };

  const onHandleLogin = (values, { setSubmitting }) => {
    setSubmitting(false);
    if (isChecked) {
      Cookies.set("admin_user_email", values.email, { expires: 365 });
      Cookies.set("admin_user_password", values.password, { expires: 365 });
    }
    const callback = (response) => {
      if (response.success) {
        const data = {
          name: response?.data?.userData?.first_name ?? "",
          company_name: response?.data?.userData?.company_name ?? "",
        };
        setIsModelLogin(false);
        navigate(pageRoutes.dashboard);
      }
    };
    const data = {
      email: values.email,
      password: values.password,
    };
    dispatch(userLogin({ payload: data, callback }));
  };

  if (isLoading) {
    return <Loader />;
  }
  return (
    <>
      <div className="modal  show d-block ct_congratulation_modal_fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0 pb-0">
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClick}
              ></button>
            </div>
            <div className="modal-body">
              <div className="ct_login_section">
                <div className="ct_login_logo">
                  <a onClick={() => navigate(pageRoutes.dashboard)}>
                    <img
                      loading="lazy"
                      src="assets/img/logo/logo.png"
                      alt="Logo"
                    />
                  </a>
                </div>
                <h2 className="ct_fs_28 text-center ct_fw_700 ct_ff_Quattrocento">
                  Logga in
                </h2>
                <Formik
                  initialValues={initialValues}
                  validationSchema={signInSchema}
                  onSubmit={onHandleLogin}
                >
                  {({
                    isSubmitting,
                    values,
                    errors,
                    touched,
                    handleBlur,
                    handleChange,
                    handleSubmit,
                  }) => (
                    <form onSubmit={handleSubmit} className="mt-4">
                      <div className="form-group mb-3">
                        <label className="mb-2">E-post</label>
                        <input
                          placeholder="E-post"
                          className="form-control ct_login_input"
                          id="email"
                          type="email"
                          value={values.email}
                          onBlur={handleBlur}
                          onChange={handleChange}
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="email"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label className="mb-2">Lösenord</label>
                        <div className="position-relative">
                          <input
                            id="password"
                            type={isEye ? "text" : "password"}
                            name="password"
                            placeholder="Lösenord"
                            className="form-control ct_login_input"
                            value={values.password}
                            onBlur={handleBlur}
                            onChange={handleChange}
                          />
                          <i
                            className={`fa-solid ${
                              isEye ? "fa-eye" : "fa-eye-slash"
                            } ct_show_eye`}
                            onClick={() => setIsEye(!isEye)}
                          />
                        </div>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="password"
                        />
                      </div>

                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                          <input
                            type="checkbox"
                            id="remember"
                            checked={isChecked}
                            onChange={() => setIsChecked(!isChecked)}
                          />{" "}
                          <label htmlFor="remember">Kom ihåg mig</label>
                        </div>
                        <div className="text-end">
                          <a
                            style={{ cursor: "pointer" }}
                            className="ct_read_more_link text-dark"
                            onClick={onForgotPassword}
                          >
                            Glömt lösenord?
                          </a>
                        </div>
                      </div>

                      <button
                        type="submit"
                        onClick={handleSubmit}
                        className="ct_black_btn w-100 ct_border_radius_100"
                      >
                        Logga in
                      </button>
                      <p className="mb-0 text-center mt-2">
                        Har du inget konto?{" "}
                        <a
                          onClick={onSubmit}
                          className="text-dark fw-bold"
                          style={{ cursor: "pointer" }}
                        >
                          Registrera dig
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
      {showForgotPassword && (
        <ForgotPassword onClose={() => setShowForgotPassword(false)} />
      )}
    </>
  );
};

export default Login;
