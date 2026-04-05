import Loader from "./Loader";
import { Formik } from "formik";
import { useState } from "react";
import ErrorMessage from "./ErrorMessage";
import { useNavigate } from "react-router";
import { pageRoutes } from "../routes/PageRoutes";
import { changePasswordSchema } from "../auth/Schema";
import { useDispatch, useSelector } from "react-redux";
import { userChangePassword } from "../redux/actions/authActions";

const ChangePasswordModel = ({ onClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state?.authReducer);

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const initialState = {
    current_password: "",
    new_password: "",
    confirm_password: "",
  };

  const handleChangePassword = async (values) => {

    const callback = (response) => {
      if (response.success) {
        onClick();
      }
    };
    dispatch(userChangePassword({ payload: values, callback }));
  };

  if (isLoading) {
    return <Loader />;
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
                onClick={onClick}
              ></button>
            </div>
            <div className="modal-body">
              <div className="ct_login_section">
                <div className="ct_login_logo">
                  <a onClick={() => navigate(pageRoutes.dashboard)}>
                    <img loading="lazy" src="assets/img/logo/logo.png" alt="" />
                  </a>
                </div>
                <h2 className="ct_fs_28 text-center ct_fw_700 ct_ff_Quattrocento">
                  Byt lösenord
                </h2>

                <Formik
                  initialValues={initialState}
                  validationSchema={changePasswordSchema}
                  onSubmit={(values, actions) => {
                    handleChangePassword(values);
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
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Nuvarande lösenord
                        </label>
                        <div className="position-relative">
                          <input
                            type={showCurrentPassword ? "text" : "password"}
                            placeholder="Nuvarande lösenord"
                            className="form-control ct_login_input"
                            value={values?.current_password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            id="current_password"
                          />
                          <i
                            className={`fa-solid ${showCurrentPassword ? "fa-eye" : "fa-eye-slash"
                              } ct_show_eye`}
                            onClick={() =>
                              setShowCurrentPassword(!showCurrentPassword)
                            }
                            style={{
                              cursor: "pointer",
                              position: "absolute",
                              top: "50%",
                              right: "10px",
                              transform: "translateY(-50%)",
                            }}
                          ></i>
                        </div>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="current_password"
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Nytt lösenord
                        </label>
                        <div className="position-relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            placeholder="Nytt lösenord"
                            className="form-control ct_login_input"
                            value={values?.new_password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            id="new_password"
                          />
                          <i
                            className={`fa-solid ${showNewPassword ? "fa-eye" : "fa-eye-slash"
                              } ct_show_eye`}
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            style={{
                              cursor: "pointer",
                              position: "absolute",
                              top: "50%",
                              right: "10px",
                              transform: "translateY(-50%)",
                            }}
                          ></i>
                        </div>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="new_password"
                        />
                      </div>

                      <div className="form-group mb-3">
                        <label className="ct_ff_QuattrocentoSans mb-2 ct_grey_text">
                          Bekräfta lösenord
                        </label>
                        <div className="position-relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Bekräfta lösenord"
                            className="form-control ct_login_input"
                            value={values?.confirm_password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            id="confirm_password"
                          />
                          <i
                            className={`fa-solid ${showConfirmPassword ? "fa-eye" : "fa-eye-slash"
                              } ct_show_eye`}
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                            style={{
                              cursor: "pointer",
                              position: "absolute",
                              top: "50%",
                              right: "10px",
                              transform: "translateY(-50%)",
                            }}
                          ></i>
                        </div>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="confirm_password"
                        />
                      </div>

                      <div className="mt-4">
                        <button
                          type="submit"
                          onClick={handleSubmit}
                          className="ct_black_btn w-100 ct_border_radius_100"
                        >
                          Uppdatera
                        </button>
                      </div>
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

export default ChangePasswordModel;
