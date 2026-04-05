import Loader from "./Loader";
import { useSelector } from "react-redux";
import { pipGetProfile, pipViewDate } from "../auth/Pip";

const MyProfileModel = ({ onClick, onEditProfile }) => {
  const profile = pipGetProfile();
  const { user_profile, isLoading } = useSelector((state) => state.authReducer);

  if (isLoading) {
    return <Loader />;
  };

  return (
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
                <a>
                  <img loading="lazy" src="assets/img/logo/logo.png" alt="" />
                </a>
              </div>
              <h2 className="ct_fs_28 text-center ct_fw_700 ct_ff_Quattrocento">
                Profildetaljer
              </h2>
              <div className="text-center mb-4 mt-5">
                <img loading="lazy"
                  src={profile?.profile_image ? profile?.profile_image : user_profile?.profile_image ? user_profile?.profile_image : "assets/img/user.png"}
                  alt="Profile"
                  className="rounded-circle"
                  width="100"
                  height="100"
                />
              </div>
              <div className="mb-3">
                <strong>Fullständigt namn:</strong>
                <p className="text-capitalize">
                  {profile?.full_name ? profile?.full_name : user_profile?.full_name ? user_profile?.full_name : "#N/A"}
                </p>
              </div>
              <div className="mb-3">
                <strong>Kön:</strong>
                <p className="text-capitalize">
                  {profile?.gender ? profile?.gender : user_profile?.gender ? user_profile?.gender : "#N/A"}
                </p>
              </div>
              <div className="mb-3">
                <strong>Födelsedatum:</strong>
                <p>{profile?.dob ? pipViewDate(profile?.dob) : user_profile?.dob ? pipViewDate(user_profile?.dob) : "#N/A"}</p>
              </div>
              <div className="mb-3">
                <strong>E-post:</strong>
                <p>{profile?.email ? profile?.email : user_profile?.email ? user_profile?.email : "#N/A"}</p>
              </div>
              <div className="mt-4 d-flex align-items-center gap-3">
                <button
                  type="button"
                  className="ct_black_btn ct_border_radius_10  w-100"
                  onClick={onEditProfile}
                >
                  Redigera profil
                </button>
                <button
                  type="button"
                  className="ct_black_btn ct_border_radius_10  w-100 ct_grey_btn"
                  onClick={onClick}
                >
                  Stäng
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfileModel;