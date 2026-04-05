import { useState } from "react";
import { Formik } from "formik";
import Loader from "../components/Loader";
import ErrorMessage from "./ErrorMessage";
import { pipGetProfile } from "../auth/Pip";
import { updateProfileSchema } from "../auth/Schema";
import { useDispatch, useSelector } from "react-redux";
import { getProfileData, updateUserData } from "../redux/actions/authActions";

const EditProfileModel = ({ onClick, onProfileSubmit }) => {
  const { isLoading } = useSelector((state) => state?.authReducer);

  const dispatch = useDispatch();
  const profile = pipGetProfile();

  const [initialState, setInitialState] = useState({
    profile_image: profile?.profile_image ?? "",
    full_name: profile?.full_name ?? "",
    gender: profile?.gender ?? "",
    dob: profile?.dob,
    email: profile?.email ?? "",
  });


  const handleUpdateProfile = (values) => {
    const callback = (response) => {
      if (response.success) {
        dispatch(getProfileData());

        onProfileSubmit();
      }
    };
    const formdata = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (key === "profile_image") {
        if (value instanceof File) {
          formdata.append(key, value);
        }
      } else {
        formdata.append(key, value?.trim() ?? "");
      }
    });

    dispatch(updateUserData({ payload: formdata, callback }));
  };

  if (isLoading) {
    return <Loader />;
  };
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
              >
              </button>
            </div>
            <div className="modal-body">
              <div className="ct_login_section">
                <div className="ct_login_logo">
                  <a>
                    <img loading="lazy" src="assets/img/logo/logo.png" alt="" />
                  </a>
                </div>
                <h2 className="ct_fs_28 text-center ct_fw_700 ct_ff_Quattrocento">
                  Redigera profil
                </h2>
                <Formik
                  initialValues={initialState}
                  validationSchema={updateProfileSchema}
                  enableReinitialize
                  onSubmit={(values, actions) => {
                    handleUpdateProfile(values);
                  }}
                >
                  {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    setTouched,
                    setFieldValue,
                    isSubmitting,
                  }) => (
                    <form onSubmit={handleSubmit} action="" className="mt-5">
                      <div className="ct_edit_profile_img">
                        <img loading="lazy"
                          src={
                            values?.profile_image
                              ? typeof values.profile_image === "string"
                                ? values.profile_image
                                : URL.createObjectURL(values.profile_image)
                              : "assets/img/user.png"
                          }
                          alt=""
                        />
                        <label htmlFor="ct_upload_img">
                          <input
                            type="file"
                            id="ct_upload_img"
                            className="d-none"
                            onChange={(event) => {
                              const file = event.currentTarget.files[0];
                              setTouched({ file: true });
                              setFieldValue("profile_image", file);
                            }}
                            onBlur={handleBlur}
                            accept="image/*"
                          />
                          <div className="ct_upload_icon">
                            <i className="fa-solid fa-pen-to-square"></i>
                          </div>
                        </label>
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="profile_image"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label
                          htmlFor=""
                          className="ct_ff_QuattrocentoSans mb-2 ct_grey_text"
                        >
                          Fullständigt namn
                        </label>
                        <input
                          type="text"
                          name="full_name"
                          placeholder="Fullständigt namn"
                          id="full_name"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values?.full_name}
                          className="form-control ct_login_input"
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="full_name"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label
                          htmlFor=""
                          className="ct_ff_QuattrocentoSans mb-2 ct_grey_text"
                        >
                          Kön
                        </label>
                        <select
                          id="gender"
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
                      <div className="form-group mb-3">
                        <label
                          htmlFor=""
                          className="ct_ff_QuattrocentoSans mb-2 ct_grey_text"
                        >
                          Födelsedatum
                        </label>
                        <input
                          type="date"
                          name="dob"
                          max={new Date().toISOString().split("T")[0]}
                          id="dob"
                          onKeyDown={(e) => e.preventDefault()}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values?.dob}
                          className="form-control ct_login_input"
                        />
                        <ErrorMessage
                          errors={errors}
                          touched={touched}
                          fieldName="dob"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label
                          htmlFor=""
                          className="ct_ff_QuattrocentoSans mb-2 ct_grey_text"
                        >
                          E-post
                        </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="E-post"
                          id="email"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values?.email}
                          disabled
                          className="form-control ct_login_input"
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
                          className="ct_black_btn w-100 ct_border_radius_100"
                          onClick={handleSubmit}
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

export default EditProfileModel;