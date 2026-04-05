import { useEffect } from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { Navigation } from "swiper/modules";
import Headers from "../components/Headers";
import MetaHelmet from "../components/MetaTags";
import { Rating } from "react-simple-star-rating";
import { pageRoutes } from "../routes/PageRoutes";
import { Swiper, SwiperSlide } from "swiper/react";
import HeroSection from "../components/HeroSection";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router";
import { getMetaTagsData } from "../redux/actions/authActions";
import { curSym, pipRedirectUrl, pipViewDate7 } from "../auth/Pip";
import {
  Step1IconSVG,
  Step2IconSVG,
  Step3IconSVG,
  Step4IconSVG,
} from "../components/svg";
import {
  fetchTreatment,
  fetchExploreCategory,
  fetchTreatmentFAQData,
  fetchTreatmentKeyData,
} from "../redux/actions/treatmentAction";
import "swiper/css";

function TreatmentDetail() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const detail = useLocation().state;

  const {
    all_explore_data,
    treatment_key,
    treatment_faq,
    isLoading,
    treatmentList,
  } = useSelector((state) => state.treatmentReducer);

  useEffect(() => {
    dispatch(fetchExploreCategory());
    dispatch(fetchTreatmentKeyData());
    dispatch(fetchTreatmentFAQData());
    dispatch(fetchTreatment());
    dispatch(getMetaTagsData({ payload: "treatment-detail-meta-tags" }));
  }, []);

  const filterCategory = all_explore_data?.filter(
    (item) => item?.treatment_id == detail?.id
  );

  const filterKey = treatment_key?.filter(
    (item) => item?.treatment_id == detail?.id
  );

  const filterFaq = treatment_faq?.filter(
    (item) => item?.treatment_id == detail?.id
  );

  const filterTreatment = treatmentList?.filter((item) => {
    return (
      item?.treatment_type == detail?.treatment_type && item?.id != detail?.id
    );
  });

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      <MetaHelmet />
      <Headers />
      <HeroSection
        heading={detail?.heading}
        breadcrumbItems={[
          { name: "Hem", path: `${pageRoutes?.dashboard}` },
          { name: "Behandlingar", path: `${pageRoutes.treatment}` },
          { name: "Behandlingsdetaljer" },
        ]}
      />
      <section className="ct_px_80 ct_pt_100 ct_pb_100">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div
              className="col-md-4 mb-4 mb-md-0"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              <div className="">
                <img
                  loading="lazy"
                  src={detail?.offer_image || ""}
                  alt=""
                  className="ct_img_h_400 ct_object_cover ct_border_radius_10"
                />
              </div>
            </div>
            <div
              className="col-md-8 mb-4 mb-md-0"
              data-aos="fade-left"
              data-aos-duration="1500"
            >
              <div>
                <div className="d-flex align-items-center gap-3 flex-wrap mb-4">
                  {detail?.tags?.map((item) => (
                    <span className="ct_custom_badge">
                      {item?.tag?.name ?? ""}
                    </span>
                  ))}
                </div>
                <h4 className=" ct_fs_35 ct_ff_QuattrocentoSans ct_fw_700 mb-2 ">
                  {detail?.heading ?? "#N/A"}
                </h4>
                <p className="ct_fs_18 ct_ff_QuattrocentoSans ct_scroll_200 ct_custom_scroll">
                  {detail?.description || "#N/A"}
                </p>
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <p className="mb-0">
                    <span className="ct_fw_600">Pris :</span> <br />{" "}
                    {detail?.price || "0"} {curSym}{" "}
                  </p>
                  <p className="mb-0">
                    <span className="ct_fw_600"> Varaktighet :</span> <br />
                    {detail?.duration ?? 0} minuter{" "}
                  </p>
                </div>
                <div className="mt-4 d-flex align-items-center gap-3 ct_flex_direction_col_575  ">
                  <a
                    href={`${pipRedirectUrl + detail?.bookadirectUrl}`}
                    target="_blank"
                    className="ct_black_btn w-50 ct_border_radius_10 d-block ct_fw_700"
                  >
                    Boka en tid
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {detail?.aboutTheTreatment && (
        <section
          className="ct_pb_100 ct_px_80"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="ct_dark_skin_bg py-5 text-start">
                  <h2 className="ct_fs_35 ct_fw_700 mb-3  ct_ff_QuattrocentoSans">
                    Om behandlingen
                  </h2>
                  <p className="mb-0 ct_scroll_200 ct_custom_scroll ct_ff_QuattrocentoSans ">
                    {detail?.aboutTheTreatment ?? ""}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      ;
      {filterCategory?.length != 0 ? (
        <section
          className="ct_px_80 ct_pb_100"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <h2 className="ct_fs_35 ct_fw_700 text-center  ct_ff_QuattrocentoSans">
                  Utforska kategorier
                </h2>
              </div>
            </div>
            <div className="row mt-5">
              {filterCategory?.map((item) => (
                <div className="col-lg-6 mb-5">
                  <div className="d-flex align-items-center justify-content-between gap-3 ct_flex_direction_col_767">
                    <div>
                      <p className="mb-0 ct_ff_QuattrocentoSans">
                        {detail?.heading ?? "#N/A"} -{" "}
                        {item?.category_name ?? "#N/A"}
                      </p>
                      <p className="mb-0 ct_ff_QuattrocentoSans">
                        <span className="ct_text_op_05">
                          {item?.duration ?? 0} minuter, {item?.price ?? 0}{" "}
                          {curSym}
                        </span>
                      </p>
                    </div>
                    <div>
                      <button className="ct_black_btn ct_border_radius_10 ct_white_nowrap">
                        BOKA NU
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <></>
      )}
      {detail?.TreatmentStep?.length != 0 && (
        <section className="ct_px_80 ct_pb_100">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-12">
                <h2 className="ct_fs_35 ct_fw_700 text-center ct_ff_QuattrocentoSans">
                  Hur det fungerar
                </h2>
              </div>
            </div>
            <div className="row mt-5">
              {detail?.TreatmentStep?.length != 0 &&
                detail?.TreatmentStep?.map((item) =>
                  item?.stepId == 1 ? (
                    <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                      <div className="ct_how_work_card">
                        <div className="ct_how_work_icon">
                          <Step1IconSVG />
                        </div>
                        <div>
                          <h4 className="ct_fs_24 ct_fw_600 ct_skin_clr_text">
                            Konsultation
                          </h4>
                          <p>{item?.description ?? ""}</p>
                        </div>
                      </div>
                    </div>
                  ) : item?.stepId == 2 ? (
                    <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                      <div className="ct_how_work_card">
                        <div className="ct_how_work_icon">
                          <Step2IconSVG />
                        </div>
                        <div>
                          <h4 className="ct_fs_24 ct_fw_600 ct_skin_clr_text">
                            Behandling
                          </h4>
                          <p>{item?.description ?? ""}</p>
                        </div>
                      </div>
                    </div>
                  ) : item?.stepId == 3 ? (
                    <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                      <div className="ct_how_work_card">
                        <div className="ct_how_work_icon">
                          <Step3IconSVG />
                        </div>
                        <div>
                          <h4 className="ct_fs_24 ct_fw_600 ct_skin_clr_text">
                            Återhämtning
                          </h4>
                          <p>{item?.description ?? ""}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    item?.stepId == 4 && (
                      <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                        <div className="ct_how_work_card">
                          <div className="ct_how_work_icon">
                            <Step4IconSVG />
                          </div>
                          <div>
                            <h4 className="ct_fs_24 ct_fw_600 ct_skin_clr_text">
                              Resultat
                            </h4>
                            <p>{item?.description ?? ""}</p>
                          </div>
                        </div>
                      </div>
                    )
                  )
                )}
            </div>
          </div>
        </section>
      )}
      {detail?.AftercareTips?.length != 0 && (
        <section className="ct_px_80 ct_pb_100">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-12">
                <h2 className="ct_fs_35 ct_fw_700 text-center  ct_ff_QuattrocentoSans">
                  Eftervårdstips
                </h2>
              </div>
            </div>
            <div className="row mt-5">
              {detail?.AftercareTips?.map((item) => (
                <div className="col-md-6 mb-4">
                  <div className="ct_after_care_card_bg">
                    <i className="fa-solid fa-circle-check"></i>
                    <div>
                      <h4 className="ct_fs_24 ct_fw_600">
                        {item?.title ?? ""}
                      </h4>
                      <p className="ct_ff_QuattrocentoSans mb-0">
                        {item?.description ?? ""}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="ct_px_80 ct_pb_100">
        <div className="container-fluid">
          <div className="row">
            {filterKey?.length != 0 && (
              <div
                className="col-md-6 mb-4 mb-md-0"
                data-aos="fade-right"
                data-aos-duration="1500"
              >
                <h2 className="ct_fs_35 ct_fw_700 mb-4   ct_ff_QuattrocentoSans">
                  Fördelar du kommer att älska
                </h2>
                <ul className="ct_benefits_list ct_custom_scroll">
                  {filterKey?.map((item) => (
                    <li>
                      <i className="fa-solid fa-circle-check ct_skin_clr_text"></i>
                      {item?.description ?? ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {filterFaq?.length != 0 && (
              <div
                className="col-md-6 mb-4 mb-md-0 "
                data-aos="fade-left"
                data-aos-duration="1500"
              >
                <div className="ct_faq_question_main">
                  <h2 className="ct_fs_35 ct_fw_700 mb-4   ct_ff_QuattrocentoSans">
                    Vanliga frågor
                  </h2>
                  <div
                    className="accordion ct_custom_scroll "
                    id="faq_accordionExample"
                  >
                    {filterFaq?.map((item, i) => (
                      <div className="accordion-item">
                        <h2 className="accordion-header" id={`faq_${i + 1}`}>
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapsefaq_${i + 1}`}
                            aria-expanded="false"
                            aria-controls={`collapsefaq_${i + 1}`}
                          >
                            {item?.question ?? ""}
                          </button>
                        </h2>
                        <div
                          id={`collapsefaq_${i + 1}`}
                          className="accordion-collapse collapse"
                          aria-labelledby={`faq_${i + 1}`}
                          data-bs-parent="#faq_accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="ct_fs_16 mb-0 ct_line_h_30">
                              {item?.answer ?? ""}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      {detail?.before_after_result?.length != 0 && (
        <section className="ct_px_80 ct_pb_100">
          <div className="container-fluid">
            <h4 className="ct_fs_35 ct_ff_QuattrocentoSans ct_fw_700 mb-4 text-center">
              Före- och efterresultat
            </h4>
            <div className="row mt-5">
              <div className="col-lg-12">
                <div className="row">
                  {detail?.before_after_result?.map((item) => (
                    <div className="col-lg-4 col-md-6 mb-4 md-lg-0">
                      <div className="ct_before_after_img">
                        <div className="position-relative">
                          <img
                            loading="lazy"
                            src={
                              item?.before_image ??
                              "assets/img/home/before_1.png"
                            }
                            alt=""
                          />
                          <span className="ct_before_after_overlay_text">
                            Före
                          </span>
                          <span className="ct_before_after_overlay_text ct_before_after_overlay_text_right">
                            Efter
                          </span>
                        </div>
                        <figcaption className="ct_scroll_200 ct_custom_scroll">
                          <h5 className="ct_fs_24 mb-2 ct_word_break">
                            {item?.heading ?? ""}
                          </h5>
                          <p className="ct_fs_18 mb-0 ">
                            {item?.sub_heading ?? ""}
                          </p>
                        </figcaption>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {detail?.Review?.length != 0 && (
        <div className="ct_px_80">
          <div
            className="row ct_pb_100"
            data-aos="fade-up"
            data-aos-duration="1500"
          >
            <h4 className="ct_fs_35 ct_ff_QuattrocentoSans ct_fw_700 mb-4 text-center">
              Recensioner från våra kunder
            </h4>
            <Swiper
              navigation={true}
              className="ct_our_team_slider"
              slidesPerView={3}
              spaceBetween={10}
              loop={true}
              nav={true}
              modules={[Navigation]}
            >
              {detail?.Review?.map((item, index) => (
                <SwiperSlide>
                  <div className="" data-aos="fade-up" data-aos-duration="1500">
                    <div className="ct_testimonial_cnt22">
                      <div className="d-flex align-items-center gap-3 mb-4 ct_flex_direction_col_767">
                        <h4 className="ct_fs_24 ct_ff_Quattrocento mb-0">
                          {item?.name ?? ""}
                        </h4>
                        <div className="d-flex align-items-center gap-2">
                          <Rating
                            initialValue={item?.rating ?? 0}
                            allowFraction
                            readonly
                          />
                        </div>
                      </div>
                      <p className="ct_ff_QuattrocentoSans ct_scroll_200 ct_custom_scroll">
                        {item?.review ?? ""}
                      </p>
                      <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                        <span className="ct_fs_16 ct_fw_700  ct_text_op_0_3">
                          {item?.createdAt ? pipViewDate7(item?.createdAt) : ""}
                        </span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
      {filterTreatment?.length != 0 && (
        <section
          className="ct_px_80 ct_pb_100"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-12">
                <h4 className="ct_fs_28 ct_fw_700 mb-4">
                  Du kanske också gillar…
                </h4>
              </div>
            </div>
            <div className="row">
              {filterTreatment?.slice(0, 3)?.map((item) => (
                <div
                  className="col-lg-4 col-md-6 mb-4 mb-lg-0 ct_cursor_pointer"
                  onClick={() => {
                    window.scroll(0, 0);
                    navigate(pageRoutes?.treatmentDetail, { state: item });
                  }}
                >
                  <div className="ct_recomended_treatment_card">
                    <figure>
                      <div className="ct_recomended_img ">
                        <img
                          loading="lazy"
                          src={
                            item?.offer_image ??
                            "assets/img/treatment/treatment_3.jpg"
                          }
                          alt=""
                          className="ct_img_h_400 ct_object_cover"
                        />
                      </div>
                      <figcaption className="mt-4 ct_scroll_200 ct_custom_scroll">
                        <h4 className="ct_fs_24 ct_fw_700 mb-0 ct_ff_QuattrocentoSans">
                          {item?.heading ?? ""}
                        </h4>
                        <p className="ct_ff_QuattrocentoSans mb-0">
                          {item?.description ?? ""}
                        </p>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}

export default TreatmentDetail;
