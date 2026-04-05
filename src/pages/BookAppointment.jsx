import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Headers from "../components/Headers";
import { pageRoutes } from "../routes/PageRoutes";
import { useDispatch, useSelector } from "react-redux";
import {
  getHeroBannerDetail,
  bookAppointment,
} from "../redux/actions/authActions";

const BookAppointment = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [state, setState] = useState("1");
  const { BannerDetails, isLoading } = useSelector(
    (state) => state.authReducer
  );

  // Form Fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    gender: "",
    mobileNumber: "",
    dob: "",
    appointmentDate: "",
  });

  // Update form data
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Appointment
  const handleSubmit = () => {
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.mobileNumber) {
      alert("Please fill all required fields.");
      return;
    }

    dispatch(
      bookAppointment({
        payload: formData,
        callback: (response, error) => {
          if (response) {
            alert("Appointment booked successfully!");
            navigate(pageRoutes.dashboard);
          } else {
            alert("Failed to book appointment. Try again.");
          }
        },
      })
    );
  };

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(getHeroBannerDetail({ payload: { banner_name: "Book Appointment" } }));
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div>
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
              data-aos-duration="1500"
            >
              <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3 ct_cursor_pointer">
                Boka tid
              </h2>
              <ul className="ct_breadcrumb">
                <li>
                  <a onClick={() => navigate(pageRoutes.dashboard)}>
                    Hem
                  </a>
                </li>
                <li className="ct_skin_clr_text">
                  <i className="fa-solid fa-angle-right"></i>
                </li>
                <li>Boka tid</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ct_px_80 my-5">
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
              className="col-xxl-7 col-xl-8 mx-auto"
              data-aos="fade-up"
              data-aos-duration="1500"
            >
              <div className="ct_book_appointment_bg">
                <h2 className="ct_fs_35 ct_fw_700 text-center ct_ff_QuattrocentoSans">
                  Bokningsformulär för behandling
                </h2>
                <form id="msform">
                  <ul id="ct_form_progressbar">
                    <li className="active" id="account">
                      <span>Personuppgifter</span>
                    </li>
                    <li className={state === "2" ? "active" : ""} id="confirm">
                      <span>Välj behandling</span>
                    </li>
                  </ul>

                  {state === "1" && (
                    <fieldset>
                      <div className="ct_form-card">
                        <div className="row">
                          <div className="col-md-6 mb-4">
                            <label className="ct_fw_700 mb-2">Fullständigt namn</label>
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              className="ct_outline_input form-control"
                              placeholder="Fullständigt namn"
                            />
                          </div>
                          <div className="col-md-6 mb-4">
                            <label className="ct_fw_700 mb-2">
                              E-postadress
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className="ct_outline_input form-control"
                              placeholder="E-postadress"
                            />
                          </div>
                          <div className="col-md-6 mb-4">
                            <label className="ct_fw_700 mb-2">Kön</label>
                            <select
                              name="gender"
                              value={formData.gender}
                              onChange={handleInputChange}
                              className="ct_outline_input form-control"
                            >
                              <option value="">Välj kön</option>
                              <option value="Male">Man</option>
                              <option value="Female">Kvinna</option>
                              <option value="Other">Annat</option>
                            </select>
                          </div>
                          <div className="col-md-6 mb-4">
                            <label className="ct_fw_700 mb-2">
                              Mobilnummer
                            </label>
                            <input
                              type="number"
                              name="mobileNumber"
                              value={formData.mobileNumber}
                              onChange={handleInputChange}
                              className="ct_outline_input form-control"
                              placeholder="Mobilnummer"
                            />
                          </div>
                          <div className="col-md-6 mb-4">
                            <label className="ct_fw_700 mb-2">Födelsedatum</label>
                            <input
                              type="date"
                              name="dob"
                              value={formData.dob}
                              onChange={handleInputChange}
                              className="ct_outline_input form-control"
                            />
                          </div>
                          <div className="col-md-6 mb-4">
                            <label className="ct_fw_700 mb-2">
                              Bokningsdatum
                            </label>
                            <input
                              type="date"
                              name="appointmentDate"
                              value={formData.appointmentDate}
                              onChange={handleInputChange}
                              className="ct_outline_input form-control"
                            />
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="ct_form_next ct_border_radius_5 w-100 mt-4 ct_black_btn action-button"
                        onClick={() => setState("2")}
                      >
                        Fortsätt
                      </button>
                    </fieldset>
                  )}
                  {state === "2" && (
                   
                    <fieldset>
                      <div className="ct_form-card">
                        <div className="row">

                          <div className="col-md-6">
                            <div className="form-group mb-4">
                              <label for="" className="ct_fw_700 mb-2">Behandlingskategori</label>
                              <select className="ct_outline_input form-control">
                                <option value="">Ansikte</option>
                                <option value="">Kropp</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-group mb-4">
                              <label for="" className="ct_fw_700 mb-2">Specifik behandling</label>
                              <select className="ct_outline_input form-control">
                                <option value="">Lase MD</option>
                                <option value="">Emsella</option>
                                <option value="">Carboxytherapy</option>
                                <option value="">Dermapen</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <h4 className="ct_fs_24 ct_fw_700 ct_ff_QuattrocentoSans mb-4">Dermapen</h4>
                            <ul>
                              <li
                                className="d-flex align-items-center justify-content-between gap-3 flex-wrap ct_flex_direction_col_767">
                                <div>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    Dermapen - Ansikte
                                  </p>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    45 minuter
                                  </p>
                                </div>
                                <h4 className="ct_fs_16 ct_fw_700 ct_ff_QuattrocentoSans mb-0">2,190 SEK
                                </h4>
                              </li>
                              <li
                                className="d-flex align-items-center justify-content-between gap-3 flex-wrap ct_flex_direction_col_767 mt-2">
                                <div>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    Dermapen - Ansikte & Hals
                                  </p>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    45 minuter
                                  </p>
                                </div>
                                <h4 className="ct_fs_16 ct_fw_700 ct_ff_QuattrocentoSans mb-0">2,390 SEK
                                </h4>
                              </li>
                              <li
                                className="d-flex align-items-center justify-content-between gap-3 flex-wrap ct_flex_direction_col_767 mt-2">
                                <div>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    Dermapen - Ansikte, Hals & Dekolletage
                                  </p>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    45 minuter
                                  </p>
                                </div>
                                <h4 className="ct_fs_16 ct_fw_700 ct_ff_QuattrocentoSans mb-0">2,990 SEK
                                </h4>
                              </li>
                              <li
                                className="d-flex align-items-center justify-content-between gap-3 flex-wrap ct_flex_direction_col_767 mt-2">
                                <div>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    Dermapen - Mer än bara ett vackert ansikte
                                  </p>
                                  <p className="mb-0 ct_fs_16 ct_text_op_05 ct_ff_QuattrocentoSans ">
                                    45 minuter
                                  </p>
                                </div>
                                <h4 className="ct_fs_16 ct_fw_700 ct_ff_QuattrocentoSans mb-0">4,495 SEK
                                </h4>
                              </li>
                            </ul>

                          </div>

                        </div>

                      </div>
                      <button type="button" name="next"
                        className="ct_form_next ct_border_radius_5 w-100 mt-4 ct_black_btn action-button"
                        value="Submit">Skicka</button>
                      {/* <!-- <input type="button" name="previous" className="previous action-button-previous"
                                    value="Previous" /> --> */}
                    </fieldset>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BookAppointment;
