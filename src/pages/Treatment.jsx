import { curSym } from "../auth/Pip";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import { useNavigate } from "react-router";
import Headers from "../components/Headers";
import { useEffect, useState } from "react";
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";
import MultiRangeSlider from "multi-range-slider-react";
import { useDispatch, useSelector } from "react-redux";
import { getHeroBannerDetail, getMetaTagsData } from "../redux/actions/authActions";
import { fetchTreatment, filterTreatmentData, getCategoriesAreaData, getCategoriesTypeData, getMainCategoriesData, getMainCategoriesTagsData } from "../redux/actions/treatmentAction";

const Treatment = () => {
  const { treatmentList, isLoading, main_category, categories_tags, categories_type, categories_area } = useSelector(
    (state) => state.treatmentReducer
  );
  const { BannerDetails } = useSelector((state) => state.authReducer);
  const [activeTab, setActiveTab] = useState('');
  const [activeTabId, setActiveTabId] = useState('');
  const [filterShow, setFilterShow] = useState(false);
  const [filterValue, setFilterValue] = useState({
    tags: [],
    treatmentType: "",
    treatmentArea: "",
    priceRange: {
      minValueSlider: 0,
      maxValueSlider: 10000
    },
    time_slot: ''
  });
  const [searchTreatment, setSearchTreatment] = useState('');
  const [sortTreatment, setSortTreatement] = useState('');

  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filterTages = categories_tags?.filter((item) => {
    return item?.mainCategory?.name == activeTab;
  });

  const filterData = treatmentList?.filter((item) => {
    const treatment_category = item?.treatment_type == activeTab;
    const search_tratment_data = item?.heading?.toLowerCase()?.includes(searchTreatment?.toLowerCase());
    return treatment_category && search_tratment_data;
  })?.sort((a, b) => {
    if (sortTreatment === "a-z") {
      return a?.heading?.localeCompare(b?.heading);
    } else if (sortTreatment === "z-a") {
      return b?.heading?.localeCompare(a?.heading);
    } else if (sortTreatment == "newest") {
      return new Date(b?.createdAt) - new Date(a?.createdAt);
    } else if (sortTreatment == "oldest") {
      return new Date(a?.createdAt) - new Date(b?.createdAt);
    } else if (sortTreatment == "low_to_high") {
      return a?.price - b?.price;
    } else if (sortTreatment == "high_to_low") {
      return b?.price - a?.price;
    };
    return 0;
  });

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(fetchTreatment());
    dispatch(getMainCategoriesData());
    dispatch(getMainCategoriesTagsData());
    dispatch(getCategoriesTypeData());
    dispatch(getCategoriesAreaData());
    dispatch(getHeroBannerDetail({ payload: { banner_name: "treatment-hero-banner" } }));
    dispatch(getMetaTagsData({ payload: "treatment-meta-tags" }));
  }, []);

  useEffect(() => {
    if (!isFilterApplied) {
      window.scroll(0, 350);
      dispatch(fetchTreatment());
    }
  }, [isFilterApplied]);

  useEffect(() => {
    setActiveTab(main_category?.length != 0 ? main_category[0]?.name : '');
    setActiveTabId(main_category?.length != 0 ? main_category[0]?.id : '')
  }, [main_category]);

  const handleFilterByTags = (type, val) => {
    if (type == 'tags') {
      if (!filterValue?.tags?.includes(val)) {
        setFilterValue({
          ...filterValue,
          tags: [...filterValue?.tags, val]
        });
      } else {
        const filterData = filterValue?.tags?.filter((item) => item != val);
        setFilterValue({
          ...filterValue,
          tags: filterData
        });
      };
    } else if (type == "type") {
      setFilterValue({
        ...filterValue,
        treatmentType: val
      });
    } else if (type == "time") {
      setFilterValue({
        ...filterValue,
        time_slot: val
      });
    } else if (type == "area") {
      setFilterValue({
        ...filterValue,
        treatmentArea: val
      });
    } else if (type == "price") {
      setFilterValue({
        ...filterValue,
        priceRange: {
          minValueSlider: val?.minValue ?? 0,
          maxValueSlider: val?.maxValue ?? 10000
        }
      });
    };
  };

  const resetFilterData = () => {
    setFilterValue({
      tags: [],
      treatmentType: "",
      treatmentArea: "",
      priceRange: {
        minValueSlider: 0,
        maxValueSlider: 10000
      },
      time_slot: ''
    });
    setSearchTreatment('');
    setSortTreatement('');
    if (isFilterApplied) {
      setIsFilterApplied(false);
    }
  };

  const handleFilterData = () => {
    const data = {
      tagIds: filterValue?.tags?.length != 0 ? filterValue?.tags?.join(',') : '',
      price: filterValue?.priceRange?.minValueSlider + "-" + filterValue?.priceRange?.maxValueSlider,
      treatmentAreaId: filterValue?.treatmentArea ?? '',
      treatmentTypeId: filterValue?.treatmentType ?? '',
      mainCategoryId: activeTabId ?? '',
      duration: filterValue?.time_slot ?? ''
    };
    dispatch(filterTreatmentData({ params: data }));
    setIsFilterApplied(true);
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
          backgroundImage: `url(${BannerDetails?.banner_url || "./assets/img/inner_banner.jpg"})`,
        }}
      >
        <div className="container">
          <div className="row">
            <div
              className="col-md-12"
              data-aos="fade-up"
              data-aos-duration="1500"
            >
              <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
                {BannerDetails?.heading || "Behandlingar"}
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
                <li>Behandlingar</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="ct_pt_100 ct_pb_100 ct_px_80" style={{ overflow: "unset !important" }}>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="mb-4 text-center">
                <span className="text-center ct_fw_700 d-block mb-2 ct_fs_18">
                  {BannerDetails?.heading ?? ''}
                </span>
                <h3 className="ct_fs_45 ct_fw_700 mt-1 ct_ff_Quattrocento ct_skin_clr_text ">
                  {BannerDetails?.sub_heading || ""}
                </h3>
                <p className="ct_ff_QuattrocentoSans ct_fs_20">
                  {BannerDetails?.tag_line || ""}
                </p>
              </div>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-12">
              <ul
                className="nav nav-pills mb-3 ct_treatment_tab"
                id="pills-tab"
                role="tablist"
              >
                {main_category?.map((item) => (
                  <li className="nav-item" role="presentation">
                    <button
                      className={`nav-link ${activeTab == item?.name ? "active" : ""}`}
                      onClick={() => {
                        setActiveTab(item?.name);
                        setActiveTabId(item?.id);
                        resetFilterData();
                      }}
                      type="button"
                    >
                      {item?.name ?? ''}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="row mt-5">
                <div className="col-lg-3 mb-4 mb-xl-0">
                  <div className="ct_mobile_filter_category position-sticky top-0">
                    <button className="ct_skin_btn ct_fw_600 ms-auto mb-4 d-block ct_ff_QuattrocentoSans d-block d-lg-none" onClick={() => setFilterShow(true)}>
                      <i className="fa-solid fa-filter"></i> Filter
                    </button>
                    <form className={`ct_white_bg px-0  ct_mobile_filter_category_content ${filterShow ? "active" : ""}`}>
                      <div className="ct_category_close_btn d-block d-lg-none" onClick={() => setFilterShow(false)}>
                        <i className="fa-solid fa-xmark"></i>
                      </div>
                      <div className="ct_filter_inner_scroll ct_custom_scroll">
                        <div className="form-group mb-3 px-3">
                          <label className="ct_fw_600 mb-2 ct_skin_clr_text">
                            Problem / Tagg
                          </label>
                          <div className="">
                            {filterTages && filterTages?.map((item) => (
                              <div className="form-check ct_custom_check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="flexCheckChecked"
                                  checked={filterValue?.tags?.includes(item?.id)}
                                  onChange={() => handleFilterByTags('tags', item?.id)}
                                />
                                <label
                                  className="form-check-label"
                                >
                                  {item?.name ?? ''}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="form-group mb-3 px-3">
                          <label className="ct_fw_600 mb-2 ct_skin_clr_text">
                            Behandlingstyp
                          </label>
                          <select className="form-control ct_input  bg-transparent" value={filterValue?.treatmentType} onChange={(event) => handleFilterByTags('type', event.target.value)}>
                            <option value="">-- Välj behandlingstyp --</option>
                            {categories_type?.map((item) => (
                              <option value={item?.id}>{item?.name ?? ''}</option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group mb-3 px-3">
                          <label className="ct_fw_600 mb-2 ct_skin_clr_text">
                            Behandlingsområde
                          </label>
                          <select className="form-control ct_input  bg-transparent" value={filterValue?.treatmentArea} onChange={(event) => handleFilterByTags('area', event.target.value)}>
                            <option value="">-- Välj behandlingsområde --</option>
                            {categories_area?.length != 0 && categories_area?.map((item) => (
                              <option value={item?.id}>{item?.name ?? ''}</option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group mb-3 px-3">
                          <label className="ct_fw_600 mb-0 ct_skin_clr_text">
                            Tid
                          </label>
                          <select className="form-control ct_input  bg-transparent" value={filterValue?.time_slot} onChange={(event) => handleFilterByTags('time', event.target.value)}>
                            <option value="">-- Välj tid --</option>
                            <option value="0-30">Under 30 minuter</option>
                            <option value="30-60">30 till 60 minuter</option>
                            <option value="60-1400">Över 60 minuter</option>
                          </select>
                        </div>
                        <div className="form-group mb-3 px-3">
                          <label className="ct_fw_600 mb-0 ct_skin_clr_text">
                            Prisklass ({curSym})
                          </label>
                          <MultiRangeSlider
                            min={0}
                            max={10000}
                            id="myRange"
                            style={{ border: "none", boxShadow: "none", padding: "15px 0" }}
                            minValue={filterValue?.priceRange?.minValueSlider}
                            maxValue={filterValue?.priceRange?.maxValueSlider}
                            onChange={(event) => handleFilterByTags('price', event)}
                            className="slider ct_ranger_slider12"
                          />
                        </div>
                      </div>
                      <div className="mt-5 d-flex align-items-center gap-2 px-3">
                        <button type="button" onClick={resetFilterData} className="ct_outlin_btn w-100 ct_white_nowrap ct_ff_QuattrocentoSans ct_fw_600 " style={{ paddingInline: "18px" }} >
                          Rensa
                        </button>
                        <button type="button" className="ct_skin_btn w-100 ct_white_nowrap ct_ff_QuattrocentoSans ct_fw_600" onClick={handleFilterData}>
                          Använd
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="col-lg-9 mb-4 mb-xl-0">
                  <div className="position-relative ct_sort_by_input_max_300">
                    <input type="text" className="form-control ct_input" placeholder="Sök efter behandlingsnamn" value={searchTreatment} onChange={(e) => setSearchTreatment(e.target.value)} />
                    <select className="form-control ct_input ct_sort_by_select_22" value={sortTreatment} onChange={(e) => setSortTreatement(e.target.value)}>
                      <option value="">Sortera efter</option>
                      <option value="low_to_high">Pris lågt till högt</option>
                      <option value="high_to_low">Pris högt till lågt</option>
                      <option value="newest">Nyaste</option>
                      <option value="oldest">Äldsta</option>
                      <option value="a-z">A-Ö</option>
                      <option value="z-a">Ö-A</option>
                    </select>
                  </div>
                  <div className="tab-content" id="pills-tabContent">
                    <div className="tab-pane fade show active">
                      <div className="row">
                        {filterData?.length > 0 ? (
                          <>
                            {filterData?.map((item, index) => (
                              <div className="col-xl-6 col-lg-6 col-md-6 mb-5 ct_cursor_pointer" onClick={() => { navigate(pageRoutes?.treatmentDetail, { state: item }) }}>
                                <a className="ct_provide_treatment_card">
                                  <figure>
                                    <div className="ct_treat_img">
                                      <img loading="lazy"
                                        src={item?.offer_image || ""}
                                        alt=""
                                        className="ct_img_h_381 ct_object_cover"
                                      />
                                    </div>
                                    <figcaption className="mt-4">
                                      <div>
                                        <h4 className="ct_fs_24 ct_fw_600 mb-2">
                                          {item?.heading || "#N/A"}
                                        </h4>

                                        <p className="mb-2 ct_scroll_200 ct_custom_scroll">
                                          {item?.description || "#N/A"}
                                        </p>

                                        <div className="d-flex align-items-center gap-3 justify-content-between">
                                          <p className="mb-0">
                                            <span className="ct_fw_600">
                                              Pris :
                                            </span>{" "}
                                            <br />
                                            {item?.price ?? 0} {curSym}{" "}
                                          </p>
                                          <p className="mb-0">
                                            <span className="ct_fw_600">
                                              {" "}
                                              Varaktighet :
                                            </span>{" "}
                                            <br />
                                            {item?.duration ?? 0} minuter
                                          </p>
                                        </div>
                                        <div className=" mt-2">
                                          <p className="mb-0">
                                            <span className="ct_fw_600">
                                              Taggar:{" "}
                                            </span>
                                          </p>
                                          <p className="mb-0 d-flex align-items-center gap-2 flex-wrap ct_custom_scroll ct_scroll_200" style={{ maxHeight: "80px" }}>
                                            {item?.tags
                                              ?.map(tagItem => tagItem?.tag?.name ?? "#N/A")
                                              .join(', ')}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="mt-auto">
                                        <button
                                          className="ct_black_btn w-100 ct_border_radius_10 mt-4"
                                          onClick={() => { navigate(pageRoutes?.treatmentDetail, { state: item }) }}
                                        >
                                          Visa behandling
                                        </button>
                                      </div>
                                    </figcaption>
                                  </figure>
                                </a>
                              </div>
                            ))}
                          </>
                        ) : (
                          <h4 className="text-center pt-5 ct_fs_20 ct_fw_600">Inga behandlingar hittades</h4>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div >
      </section >
      <Footer />
    </div >
  );
};

export default Treatment;
