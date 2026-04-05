import { Formik } from "formik";
import { useEffect } from "react";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import { useNavigate } from "react-router";
import Headers from "../components/Headers";
import { supportSchema } from "../auth/Schema";
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";
import ErrorMessage from "../components/ErrorMessage";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchAdminData,
  getHeroBannerDetail,
  getMetaTagsData,
  supportSendData,
} from "../redux/actions/authActions";

const Support = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { BannerDetails, adminDetail, isLoading } = useSelector((state) => state.authReducer);
  const { phone_no, location } = adminDetail || {};
  const initialValues = {
    email: "",
    name: "",
    message: "",
  };

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(fetchAdminData());
    dispatch(getHeroBannerDetail({ payload: { banner_name: "support" } }));
    dispatch(getMetaTagsData({ payload: "support-meta-tags" }));
  }, [dispatch]);

  const handleFormSubmit = (values) => {
    const callback = (response) => {
      if (response.success) {
      }
    };
    dispatch(supportSendData({ payload: values, callback }));
  };

  if (isLoading) {
    return <Loader />;
  };
  return (
    <div>
      <MetaHelmet />
      <Headers />
      <section
        className="ct_inner_bg"
        style={{
          backgroundImage: `url(${BannerDetails?.banner_url || "./assets/img/inner_banner.jpg"
            })`,
        }}
      >
        <div className="container">
          <div className="row">
            <div
              className="col-md-12"
              data-aos="fade-down"
              data-aos-duration="3000"
            >
              <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
                Stöd
              </h2>
              <ul className="ct_breadcrumb">
                <li className="ct_skin_clr_text">
                  <a onClick={() => navigate(pageRoutes.dashboard)}>
                    Hem
                  </a>
                </li>
                <li className="ct_skin_clr_text">
                  <i className="fa-solid fa-angle-right"></i>
                </li>
                <li>Stöd</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ct_pt_100 ct_pb_100 ct_px_80">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div
                className="mb-4 text-center"
                data-aos="fade-down"
                data-aos-duration="1500"
              >
                <h3 className="ct_fs_45 ct_fw_700 mt-1 ct_ff_Quattrocento ct_skin_clr_text ">
                  {BannerDetails?.sub_heading || ""}
                </h3>
                <p className="ct_ff_QuattrocentoSans ct_fs_20">
                  {BannerDetails?.tag_line || ""}
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-lg-5 mb-4 mb-lg-0"
              data-aos="fade-right"
              data-aos-duration="3000"
            >
              <div className="ct_book_slot_bg">
                <div className="d-flex gap-3 ct_flex_direction_col_767">
                  <div className="ct_calander_icon">
                    <img loading="lazy" src="assets/img/calander_icon.svg" alt="" />
                  </div>
                  <div>
                    <h4 className="ct_fs_28 ct_ff_QuattrocentoSans ct_fw_700 mb-3 text-white">
                      BOKA DIN TID
                    </h4>
                    <p className="ct_fs_16 mb-0 text-white">
                      Att hitta tid för egenvård har aldrig varit enklare! Boka din tid hos våra expertspcialister och upplev personliga behandlingar designade just för dig.{" "}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="ct_fs_28 ct_fw_700 ct_mb_30">
                  Vanity Clinic center
                </h3>
                <ul className="ct_address_list">
                  <li className="d-flex align-items-center gap-3">
                    <img loading="lazy" src="assets/img/location_icon.svg" alt="" />
                    <p className="mb-0 ct_ff_QuattrocentoSans ct_fs_18">
                      {location || ""}
                    </p>
                  </li>
                  <li className="d-flex align-items-center gap-3">
                    <img loading="lazy" src="assets/img/call_icon.svg" alt="" />
                    <a
                      href="tel:087509922"
                      className="mb-0 ct_ff_QuattrocentoSans ct_fs_18"
                    >
                      {phone_no || ""}
                    </a>
                  </li>
                  <li className="d-flex align-items-center gap-3">
                    <img loading="lazy" src="assets/img/mail_icon.svg" alt="" />
                    <a
                      href={`mailto:${adminDetail?.email || ""}`}
                      className="mb-0 ct_ff_QuattrocentoSans ct_fs_18"
                    >
                      {adminDetail?.email || ""}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className="col-lg-7 mb-4 mb-lg-0"
              data-aos="fade-left"
              data-aos-duration="3000"
            >
              <Formik
                initialValues={initialValues}
                validationSchema={supportSchema}
                onSubmit={handleFormSubmit}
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
                  <form onSubmit={handleSubmit}>
                    <div className="ct_support_form_main">
                      <div className="mb-4">
                        <span className="ct_skin_clr_text">KONTAKTA OSS</span>
                        <h3 className="ct_fs_28 ct_fw_700 mt-1">
                          KONTAKTFORMULÄR
                        </h3>
                        <p className="ct_ff_QuattrocentoSans">
                          Skicka oss ett meddelande – vi återkommer till dig!
                        </p>
                      </div>
                      <div>
                        <div className="mb-4">
                          <div className="ct_form__group field ">
                            <input
                              className="ct_form__field"
                              placeholder="Namn"
                              type="text"
                              id="name"
                              value={values.name}
                              onBlur={handleBlur}
                              onChange={handleChange}
                            />
                            <label className="ct_form__label">Namn</label>
                          </div>
                          <ErrorMessage
                            errors={errors}
                            touched={touched}
                            fieldName="name"
                          />
                        </div>
                        <div className="mb-4">
                          <div className="ct_form__group field">
                            <input
                              type="text"
                              className="ct_form__field"
                              placeholder="E-postadress"
                              id="email"
                              value={values.email}
                              onBlur={handleBlur}
                              onChange={handleChange}
                            />
                            <label className="ct_form__label">
                              E-postadress
                            </label>
                          </div>
                          <ErrorMessage
                            errors={errors}
                            touched={touched}
                            fieldName="email"
                          />
                        </div>
                        <div className="mb-4">
                          <div className="ct_form__group field">
                            <textarea
                              className="ct_form__field"
                              rows="3"
                              placeholder="Meddelande"
                              type="text"
                              id="message"
                              value={values.message}
                              onBlur={handleBlur}
                              onChange={handleChange}
                            />
                            <label className="ct_form__label">Meddelande</label>
                          </div>
                          <ErrorMessage
                            errors={errors}
                            touched={touched}
                            fieldName="message"
                          />
                        </div>
                      </div>
                      <div className="mt-5">
                        <button
                          typr="submit"
                          className="ct_black_btn ct_border_radius_10 w-100"
                          onClick={handleSubmit}
                        >
                          SKICKA
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Support;
