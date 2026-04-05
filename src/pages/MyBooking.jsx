import { useEffect } from 'react';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import { useNavigate } from 'react-router';
import Headers from '../components/Headers';
import { pipViewDateTime } from '../auth/Pip';
import MetaHelmet from '../components/MetaTags';
import { pageRoutes } from '../routes/PageRoutes';
import { useDispatch, useSelector } from 'react-redux';
import { getAllBookingData, getHeroBannerDetail, getMetaTagsData } from '../redux/actions/authActions';

const MyBooking = () => {
    const navigate = useNavigate();
    const dispath = useDispatch();
    const { isLoading, bookingData, BannerDetails } = useSelector((state) => state.authReducer);

    useEffect(() => {
        window.scroll(0, 0);
        dispath(getHeroBannerDetail({ payload: { banner_name: "mybooking-hero-banner" } }));
        handleGetAllBookingsData();
        dispath(getMetaTagsData({ payload: "mybooking-meta-tags" }));
    }, []);

    const handleGetAllBookingsData = () => {
        dispath(getAllBookingData());
    };

    if (isLoading) {
        return <Loader />;
    };
    return (
        <>
            <MetaHelmet />
            <div>
                <Headers />
                <section className="ct_inner_bg"
                    style={{ backgroundImage: `url(${BannerDetails?.banner_url || "./assets/img/inner_banner.jpg"})` }}
                >
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12" data-aos="fade-down" data-aos-duration="1500">
                                <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">{BannerDetails?.heading || "Min bokning"}</h2>
                                <ul className="ct_breadcrumb">
                                    <li>
                                        <a onClick={() => navigate(pageRoutes.dashboard)}>Home</a>
                                    </li>
                                    <li className="ct_skin_clr_text"><i className="fa-solid fa-angle-right"></i></li>
                                    <li>
                                        <a>Min bokning</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="ct_px_80 ct_pt_60">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-md-12">
                                <div
                                    className="mb-4 text-center"
                                    data-aos="fade-up"
                                    data-aos-duration="1500"
                                >
                                    <h3 className="ct_fs_45 ct_fw_700 mt-1 ct_ff_Quattrocento ct_skin_clr_text ">
                                        {BannerDetails?.sub_heading ?? ""}
                                    </h3>
                                    <p className="ct_ff_QuattrocentoSans ct_fs_20">
                                        {BannerDetails?.tag_line ?? ""}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row mt-2">
                            <div className="col-md-12">
                                <div className="ct_my_booking_tab">
                                    <div className="tab-content ct_pt_60" id="pills-tabContent">
                                        <div className="tab-pane fade show active" id="pills-Upcoming" role="tabpanel"
                                            aria-labelledby="pills-Upcoming-tab">
                                            <div className="row">
                                                {bookingData?.length != 0 &&
                                                    bookingData?.map((item) => (
                                                        <div className="col-xl-4 col-lg-6 col-md-6 mb-5" data-aos="fade-right"
                                                            data-aos-duration="1500">
                                                            <div className="ct_my_booking_card">
                                                                <figure>
                                                                    <div className="ct_blog_img">
                                                                        <img loading="lazy" src={item?.treatment?.offer_image} alt=""
                                                                            className="ct_img_h_170 ct_object_cover" />
                                                                    </div>
                                                                    <figcaption>
                                                                        <h4 className="ct_fs_28 ct_fw_700 ct_ff_Quattrocento mb-3 mt-4">                                                                   {item?.treatment?.heading ?? "#N/A"}
                                                                        </h4>
                                                                        <p className='ct_para_scroll ct_custom_scrollbar'>{item?.treatment?.description ?? "#N/A"}</p>
                                                                        <ul className="mt-4">
                                                                            <li>
                                                                                <img loading="lazy" src="https://51.21.137.155/assets/img/grey_calander.svg" alt="" />
                                                                                <div>
                                                                                    <p className='mb-0'>Starttid</p>
                                                                                    <span>{pipViewDateTime(item?.startTime)}</span>
                                                                                </div>
                                                                            </li>
                                                                            <li>
                                                                                <img loading="lazy" src="https://51.21.137.155/assets/img/grey_calander.svg" alt="" />
                                                                                <div>
                                                                                    <p className='mb-0'>Sluttid</p>
                                                                                    <span> {pipViewDateTime(item?.endTime)}</span>
                                                                                </div>
                                                                            </li>
                                                                            <li>
                                                                                <img loading="lazy" src="https://51.21.137.155/assets/img/grey_location.svg" alt="" />
                                                                                <span>{item?.locationName ?? "#N/A"}</span>
                                                                            </li>
                                                                        </ul>
                                                                    </figcaption>
                                                                </figure>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {bookingData?.length == 0 &&
                                                    <>
                                                        <h3 className="ct_fs_24 ct_fw_600 text-center mb-4">Ingen bokning hittades.</h3>
                                                    </>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section >
                <Footer />
            </div >
        </>
    )
}

export default MyBooking;