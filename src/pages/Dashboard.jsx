import ReactPlayer from "react-player";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Headers from "../components/Headers";
import MetaHelmet from "../components/MetaTags";
import { Rating } from "react-simple-star-rating";
import { pageRoutes } from "../routes/PageRoutes";
import { useDispatch, useSelector } from "react-redux";
import { getSubstring, pipViewDate7 } from "../auth/Pip";
import { fetchTreatment } from "../redux/actions/treatmentAction";
import { getBeforeAfterDetail } from "../redux/actions/blogAction";
import DescriptionPreviewModal from "../components/DescriptionPreviewModal";
import {
  fetchBlogs,
  fetchAboutUs,
  fetchHeadingName,
  fetchWhyBookWithUs,
  fetchInsightsSkinCare,
} from "../redux/actions/blogsActions";
import {
  getMetaTagsData,
  getHeroBannerDetail,
  fetchTreatmentReview,
  fetchDashboardTreatmentData,
} from "../redux/actions/authActions";

const Dashboard = () => {
  const navigate = useNavigate();

  const {
    isLoading,
    book_with_us,
    about_us,
    insights_skin_care,
    heading_name,
  } = useSelector((state) => state.blogsReducer);

  const { before_and_after_deatils } = useSelector(
    (state) => state.blogReducer,
  );

  const { BannerDetails, treatmentReviews, dashboardTreatmentList } =
    useSelector((state) => state.authReducer);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [detail, setDetail] = useState(false);

  const [tratmentHeadingData, setTreatmentHeadingData] = useState();
  const [beforeAfterHeadingData, setBeforeAfterHeadingData] = useState();
  const [customerSayHeadingData, setCustomerSayHeadingData] = useState();

  const dispatch = useDispatch();

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(fetchBlogs());
    dispatch(fetchAboutUs());
    dispatch(fetchWhyBookWithUs());
    dispatch(fetchTreatment());
    dispatch(fetchInsightsSkinCare());
    dispatch(getBeforeAfterDetail());
    dispatch(fetchTreatmentReview());
    dispatch(getHeroBannerDetail({ payload: { banner_name: "home" } }));
    dispatch(fetchHeadingName());
    dispatch(fetchDashboardTreatmentData());
    dispatch(getMetaTagsData({ payload: "home-meta-tags" }));
  }, []);

  useEffect(() => {
    heading_name?.map((item) => {
      if (item?.heading_name == "Treatments") {
        setTreatmentHeadingData(item);
      } else if (item?.heading_name == "Before-After") {
        setBeforeAfterHeadingData(item);
      } else if (item?.heading_name == "Customers-Say") {
        setCustomerSayHeadingData(item);
      }
    });
    // setTreatmentHeadingData()
  }, [heading_name]);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      <MetaHelmet />
      <Headers />
      {BannerDetails && (
        <section className="">
          <figure className="">
            <>
              <div className="position-relative">
                <ReactPlayer
                  src={BannerDetails?.banner_url}
                  // controls
                  playing={true}
                  muted={true}
                  loop={true}
                  width=""
                  height=""
                  className="h-screen w-full position-relative object-cover"
                />
                <div className="absolute top-[50%] left-[50%] translate-y-[-50%] translate-x-[-50%] text-center">
                  <h2 className="font-great-vibes px-4 md:pb-4 md:text-8xl text-6xl text-white">
                    {BannerDetails?.heading}
                  </h2>
                  <h3 className=" text-white font-great-vibes text-3xl">
                    {BannerDetails?.sub_heading}
                  </h3>
                </div>
              </div>
            </>
          </figure>
        </section>
      )}

      <section className="mx:my-50 my-40 about-section">
        <div className="container mx-auto md:flex flex-row items-center gap-10">
          <div className="" data-aos="fade-right" data-aos-duration="1500">
            <img
              loading="lazy"
              src={about_us?.banner_url ?? "assets/img/home/about.jpg"}
              alt="home"
              className=""
            />
          </div>
          <div className="" data-aos="fade-left" data-aos-duration="1500">
            <h2 className="text-4xl font-semibold mb-6">
              {about_us?.heading ?? ""}
            </h2>
            <div className="ct_about_cont_scroll ct_custom_scroll">
              <p className="ct_fs_20 ct_ff_QuattrocentoSans">
                {about_us?.description ?? ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-almond why-us-section">
        <div className="container mx-auto">
          <div className="row">
            <div
              className="col-lg-7 mb-4 mb-lg-0"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              <div className="ct_pt_100 ct_pb_100">
                <div className="mb-5">
                  <h2 className="ct_fs_45 ct_skin_clr_text ct_fw_600 ct_mb_35 ct_ff_Quattrocento mb-4">
                    {book_with_us?.heading ?? ""}
                  </h2>
                  <p className="ct_fs_20 ct_skin_clr_text ct_ff_Quattrocento">
                    {book_with_us?.sub_heading ?? ""}
                  </p>
                </div>
                <div className="row justify-content-between">
                  <div className="col-md-5 mb-4">
                    <div className="ct_scroll_200 ct_custom_scroll">
                      <h4 className="ct_fs_24 ct_fw_700 ct_ff_Quattrocento mb-4">
                        {book_with_us?.title1 ?? ""}
                      </h4>
                      <p className="ct_fs_20 mb-0">
                        {book_with_us?.description1 ?? ""}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-5 mb-4">
                    <div className="ct_scroll_200 ct_custom_scroll">
                      <h4 className="ct_fs_24 ct_fw_700 ct_ff_Quattrocento mb-4">
                        {book_with_us?.title2 ?? ""}
                      </h4>
                      <p className="ct_fs_20 mb-0">
                        {book_with_us?.description2 ?? ""}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-5 mb-4">
                    <div className="ct_scroll_200 ct_custom_scroll">
                      <h4 className="ct_fs_24 ct_fw_700 ct_ff_Quattrocento mb-4">
                        {book_with_us?.title3 ?? ""}
                      </h4>
                      <p className="ct_fs_20 mb-0">
                        {book_with_us?.description3 ?? ""}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-5 mb-4">
                    <div className="ct_scroll_200 ct_custom_scroll">
                      <h4 className="ct_fs_24 ct_fw_700 ct_ff_Quattrocento mb-4">
                        {book_with_us?.title4 ?? ""}
                      </h4>
                      <p className="ct_fs_20 mb-0">
                        {book_with_us?.description4 ?? ""}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="mt-4"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate(pageRoutes?.support);
                  }}
                >
                  <a className="ct_outlin_btn">Konsultera med oss</a>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 mb-4 mb-lg-0 offset-lg-1"
              data-aos="fade-left"
              data-aos-duration="1500"
            >
              <div className="ct_why_book_img">
                <img
                  loading="lazy"
                  src={
                    book_with_us?.banner_url ?? "assets/img/home/why_book.jpg"
                  }
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ct_px_80 ct_treatment_section ct_pt_100 ct_pb_100">
        <div className="container-fluid">
          <div className="row">
            <div
              className="col-md-12"
              data-aos="fade-down"
              data-aos-duration="1500"
            >
              <div className="text-center ct_treatment_head_circle">
                <h2 className="ct_fs_45 ct_skin_clr_text ct_fw_600 mb-4 ct_ff_Quattrocento">
                  {tratmentHeadingData?.heading ?? ""}
                </h2>
                <p className="ct_fs_20 ct_skin_clr_text ct_ff_Quattrocento">
                  {tratmentHeadingData?.sub_heading ?? ""}
                </p>
              </div>
            </div>
          </div>
          {dashboardTreatmentList?.length > 0 ? (
            <div className="ct_pt_100 row">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <div className="row">
                  {dashboardTreatmentList?.slice(0, 2)?.map((item, index) => (
                    <div
                      className={`col-md-6 ${
                        index == 0 ? "mb-4 mb-md-0" : ""
                      } ct_cursor_pointer`}
                      data-aos="fade-up"
                      data-aos-duration="1500"
                      onClick={() => {
                        navigate(pageRoutes?.treatmentDetail, { state: item });
                      }}
                      key={index}
                    >
                      <div
                        className="ct_treatment_card"
                        style={{
                          backgroundImage: `url(${item?.offer_image || ""})`,
                        }}
                      >
                        <p className="ct_ff_Quattrocento ct_fs_20 text-white">
                          {item?.heading || "#N/A"}
                        </p>
                        <div className="mt-auto">
                          <p className="text-white ct_custom_scroll">
                            {item?.description || "#N/A"}
                          </p>
                          <div className="d-flex align-items-center justify-content-between gap-3">
                            <p className="mb-0 ct_fw_700 text-white">
                              ${item?.price ?? 0}
                            </p>
                            <a
                              onClick={() => {
                                navigate(pageRoutes?.treatmentDetail, {
                                  state: item,
                                });
                              }}
                              className="mb-0 ct_read_more_link"
                            >
                              Läs mer
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {dashboardTreatmentList.length > 2 && (
                <div
                  className="col-lg-6 mb-4 mb-lg-0"
                  data-aos="fade-left"
                  data-aos-duration="1500"
                >
                  {dashboardTreatmentList?.slice(2, 4)?.map((item, index) => (
                    <div
                      className={`ct_treatment_card ct_img_h_267 ${
                        index == 0 ? "mb-4" : ""
                      } `}
                      style={{
                        backgroundImage: `url(${item?.offer_image || ""})`,
                      }}
                      key={index}
                    >
                      <p className="ct_ff_Quattrocento ct_fs_20 text-white">
                        {item?.heading || "#N/A"}
                      </p>
                      <div className="mt-auto">
                        <p className="text-white ct_custom_scroll">
                          {item?.description || "#N/A"}
                        </p>
                        <div className="d-flex align-items-center justify-content-between gap-3">
                          <p className="mb-0 ct_fw_700 text-white">
                            ${item?.price}
                          </p>
                          <a
                            onClick={() => {
                              navigate(pageRoutes?.treatmentDetail, {
                                state: item,
                              });
                            }}
                            className="mb-0 ct_read_more_link ct_cursor_pointer"
                          >
                            Läs mer
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <h4 className="text-center">Inga behandlingar hittades</h4>
          )}
        </div>
      </section>

      <section className="ct_px_80 ct_why_book_bg ct_pt_60 ct_pb_60">
        <div className="container-fluid">
          <div
            className="col-md-12 text-center"
            data-aos="fade-down"
            data-aos-duration="1500"
          >
            <h2 className="ct_fs_45 ct_skin_clr_text ct_fw_600 ct_ff_Quattrocento mb-4">
              {beforeAfterHeadingData?.heading ?? ""}
            </h2>
            <p className="ct_fs_20 ct_skin_clr_text ct_ff_Quattrocento">
              {beforeAfterHeadingData?.sub_heading ?? ""}
            </p>
          </div>
        </div>
        <div className="row mt-5 pt-3">
          {before_and_after_deatils?.length > 0 ? (
            <div className="row">
              <>
                {before_and_after_deatils?.slice(0, 3)?.map((item, index) => (
                  <div
                    className="col-xl-4 col-lg-6 col-md-6 mb-4 mb-xl-0"
                    data-aos="fade-right"
                    data-aos-duration="1500"
                    key={index}
                  >
                    <div className="ct_before_after_card">
                      <figure>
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
                        </div>
                        <figcaption className="ct_scroll_200 ct_custom_scroll">
                          <h5 className="ct_fs_24 mb-2 ct_word_break">
                            {item?.heading ?? ""}
                          </h5>
                          <p className="ct_fs_18 mb-0 ">
                            {item?.sub_heading ?? ""}
                          </p>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                ))}
              </>
            </div>
          ) : (
            <h4 className="text-center">
              Ingen före- och eftergalleri kunde hittas
            </h4>
          )}
        </div>
      </section>

      <section className=" ct_pt_100 ct_pb_100">
        <div className="ct_px_80">
          <div className="container-fluid">
            <div className="row">
              <div
                className="col-md-12"
                data-aos="fade-up"
                data-aos-duration="1500"
              >
                <div className="d-flex justify-content-between gap-2 flex-wrap">
                  <div>
                    <h2 className="ct_fs_45 ct_skin_clr_text ct_fw_600 ct_ff_Quattrocento mb-4">
                      {/* {customerSayHeadingData?.heading ?? ""} */}
                      Vad säger våra kunder om oss?
                    </h2>
                    <p className="ct_fs_20 ct_skin_clr_text ct_ff_Quattrocento">
                      {/* {customerSayHeadingData?.sub_heading ?? ""} */}
                      Upplevelser delade av våra nöjda kunder
                    </p>
                  </div>
                  <div>
                    <a
                      onClick={() => navigate(pageRoutes.testimonial)}
                      className="ct_read_more_link"
                      style={{ color: "#000", cursor: "pointer" }}
                    >
                      Visa mer
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="row ct_pt_60">
              {treatmentReviews?.length != 0 &&
                treatmentReviews?.slice(0, 3)?.map((item) => (
                  <div className="col-lg-4 mb-4 mb-lg-0" key={item?.id}>
                    <div
                      className=""
                      data-aos="fade-up"
                      data-aos-duration="1500"
                    >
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
                            {item?.createdAt
                              ? pipViewDate7(item?.createdAt)
                              : ""}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>
      {insights_skin_care?.length != 0 && (
        <section className=" ct_pb_100 ct_px_80">
          <div className="container-fluid">
            <div className="row">
              <div
                className="col-md-12"
                data-aos="fade-down"
                data-aos-duration="1500"
              >
                <div>
                  <h2 className="ct_fs_45 ct_skin_clr_text ct_fw_600 ct_ff_Quattrocento mb-4">
                    Insikter & hudvårdshemligheter
                  </h2>
                  <p className="ct_fs_20 ct_skin_clr_text ct_ff_Quattrocento">
                    Experttips för en frisk och strålande hud
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="row ct_pt_60">
                {insights_skin_care?.length > 0 ? (
                  <>
                    {insights_skin_care?.slice(0, 3)?.map((item, index) => (
                      <div key={index}>
                        <div
                          className="col-lg-4 col-md-6 mb-4 mb-lg-0"
                          data-aos="fade-up"
                          data-aos-duration="1500"
                        >
                          <div className="ct_insight_card">
                            <figure>
                              <div className="ct_insight_img">
                                <img
                                  loading="lazy"
                                  src={item?.banner_url || ""}
                                  alt=""
                                  className="ct_img_h_405 ct_border_radius_10 ct_object_cover"
                                />
                              </div>
                              <figcaption className="ct_scroll_200 ct_custom_scroll">
                                <h4 className="ct_fs_24 ct_ff_Quattrocento ct_fw_700 mb-3">
                                  {item?.heading ?? "#N/A"}
                                </h4>
                                <p className="mb-0 ct_minimise_cnt ct_max_w_100">
                                  {getSubstring(item?.description) ?? "#N/A"}
                                </p>
                                {item?.description?.length > 100 && (
                                  <div className="mt-3">
                                    <a
                                      style={{ cursor: "pointer" }}
                                      className="ct_read_more_link text-dark"
                                      onClick={() => {
                                        setDetail(item?.description);
                                        setIsModalVisible(true);
                                      }}
                                    >
                                      {" "}
                                      Se detaljer
                                    </a>
                                  </div>
                                )}
                              </figcaption>
                            </figure>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <h3>Inga poster hittades</h3>
                )}
              </div>

              <DescriptionPreviewModal
                handleModalClose={() => {
                  setIsModalVisible(false);
                }}
                isModalVisible={isModalVisible}
                detail={detail}
              />
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Dashboard;
