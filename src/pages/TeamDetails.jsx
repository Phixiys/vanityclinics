import { useEffect } from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import Headers from "../components/Headers";
import { Navigation } from 'swiper/modules';
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";
import { Swiper, SwiperSlide } from 'swiper/react';
import { useNavigate, useLocation } from "react-router";
import { getMetaTagsData } from "../redux/actions/authActions";
import 'swiper/css';

const TeamDetails = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const organizedCertifications = {
        pdfs: [],
        images: [],
    };

    useEffect(() => {
        window.scroll(0, 0);
        dispatch(getMetaTagsData({ payload: "our-team-detail-met-tags" }));
    }, []);

    return (
        <div style={{ overflow: "unset" }}>
            <MetaHelmet />
            <Headers />
            <section
                className="ct_inner_bg"
                style={{ backgroundImage: `url(${"assets/img/inner_banner.jpg"})` }}
            >
                <div className="container">
                    <div className="row">
                        <div
                            className="col-md-12"
                            data-aos="fade-down"
                            data-aos-duration="1500"
                        >
                            <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
                                Teamdetaljer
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
                                <li className="ct_skin_clr_text">
                                    <a onClick={() => navigate(pageRoutes.ourTeam)}>
                                        Vårt team
                                    </a>
                                </li>
                                <li className="ct_skin_clr_text">
                                    <i className="fa-solid fa-angle-right"></i>
                                </li>
                                <li>Teamdetaljer</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <section
                className="pt-3 ct_pb_60 ct_px_80"
                data-aos="fade-down"
                data-aos-duration="1500"
            >
                <div className="row align-items-center">
                    <div className="col-md-12 mb-4 mb-md-0">
                        <div className="mt-5">
                            <div className="ct_our_team_details_main">
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <h5 className="mb-2 ct_fs_18 ct_fw_600">Namn</h5>
                                            <p className="ct_fs_18 ct_ff_QuattrocentoSans"> {state?.data?.member_name ?? ""}</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <h5 className="mb-2 ct_fs_18 ct_fw_600">Roll</h5>
                                            <p className="ct_fs_18 ct_ff_QuattrocentoSans">{state?.data?.designation ?? ''}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <h5 className="mb-2 ct_fs_18 ct_fw_600">Kvalifikationer</h5>
                                            <p className="ct_fs_18 ct_ff_QuattrocentoSans">{state?.data?.field_name ?? ""}</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <h5 className="mb-2 ct_fs_18 ct_fw_600">Erfarenhet</h5>
                                            <p className="ct_fs_18 ct_ff_QuattrocentoSans">{state?.data?.experience ? `${state?.data?.experience}+` : 0} År av erfarenhet</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-0">
                                    <h5 className="mb-2 ct_fs_18 ct_fw_600">Beskrivning</h5>
                                    <p className="ct_ff_QuattrocentoSans ct_fs_16 mb-0 ct_about_cont_scroll ct_custom_scroll">
                                        {state?.data?.quote ?? ''}
                                    </p>
                                </div>
                                <div className="mt-4">
                                    <h5 className="mb-4 ct_fs_18 ct_fw_600">Medlemsbilder</h5>
                                    {state?.data?.team_Member_photos?.length != 0 &&
                                        <Swiper
                                            navigation={true}
                                            className="ct_our_team_slider"
                                            slidesPerView={3}
                                            spaceBetween={10}
                                            loop={true}
                                            nav={true}
                                            modules={[Navigation]}
                                        >
                                            {state?.data?.team_Member_photos?.map((item) => (
                                                <SwiperSlide><img src={item?.photo_url} /></SwiperSlide>
                                            ))}
                                        </Swiper>
                                    }
                                </div>
                                {organizedCertifications?.images?.length != 0 &&
                                    <div className="mt-4">
                                        <h5 className="mb-4 ct_fs_18 ct_fw_600">Medlemscertifikat</h5>
                                        {organizedCertifications?.images?.length != 0 &&
                                            <Swiper
                                                navigation={true}
                                                className="ct_our_team_slider"
                                                slidesPerView={3}
                                                spaceBetween={10}
                                                loop={true}
                                                nav={true}
                                                modules={[Navigation]}
                                            >
                                                {organizedCertifications?.images?.length != 0 && organizedCertifications?.images?.map((item, i) => (
                                                    <SwiperSlide>
                                                        <img src={item?.photo_url} />
                                                    </SwiperSlide>
                                                ))}
                                            </Swiper>
                                        }

                                        {organizedCertifications?.pdfs?.length != 0 &&
                                            <div className="ct_multiple_img_div mt-5">
                                                {organizedCertifications?.pdfs?.length != 0 && organizedCertifications?.pdfs?.map((item, i) => (
                                                    <div
                                                        className="ct_certificates_title"
                                                        onClick={() =>
                                                            window.open(
                                                                item?.photo_url,
                                                                "_blank",
                                                                "noopener,noreferrer"
                                                            )
                                                        }
                                                    >
                                                        <p className="mb-0">
                                                            {item?.photo_url?.split("-")?.[1]}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        }
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                </div >
            </section >
            <Footer />
        </div >
    );
};

export default TeamDetails;