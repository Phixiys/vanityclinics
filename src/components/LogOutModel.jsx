const LogOutModel = ({ onClick, handleLogout }) => {
  return (
    <div>
      <div
        className="modal show d-block ct_congratulation_modal_fade"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content pb-4">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClick}
              ></button>
            </div>
            <div className="modal-body border-0 pt-0">
              <div className="ct_delete_modal_cnt">
                <div className="text-center mb-4 ">
                  <svg
                    width="48"
                    height="54"
                    viewBox="0 0 48 54"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_55_3953"
                      style={{ maskType: "luminance" }}
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="2"
                      width="48"
                      height="49"
                    >
                      <path d="M48 2.66602H0V50.666H48V2.66602Z" fill="white" />
                    </mask>
                    <g mask="url(#mask0_55_3953)">
                      <path
                        d="M23.9972 6.69727C25.4072 6.7598 26.48 7.3848 27.2156 8.57227L47.0777 43.0723C47.6907 44.3223 47.6907 45.5723 47.0777 46.8223C46.3421 48.0098 45.2693 48.6348 43.8593 48.6973H4.13519C2.72523 48.6348 1.65243 48.0098 0.916801 46.8223C0.303775 45.5723 0.303775 44.3223 0.916801 43.0723L20.8708 8.57227C21.6064 7.3848 22.6486 6.7598 23.9972 6.69727ZM23.9972 18.6973C22.6486 18.8223 21.9129 19.5723 21.7903 20.9473V31.4473C21.9129 32.8223 22.6486 33.5723 23.9972 33.6973C25.3459 33.5723 26.0815 32.8223 26.2041 31.4473V20.9473C26.0815 19.5723 25.3459 18.8223 23.9972 18.6973ZM26.9398 39.6973C26.9398 38.8223 26.664 38.1035 26.1122 37.5411C25.5605 36.9785 24.8555 36.6973 23.9972 36.6973C23.139 36.6973 22.4341 36.9785 21.8823 37.5411C21.3306 38.1035 21.0547 38.8223 21.0547 39.6973C21.0547 40.5723 21.3306 41.291 21.8823 41.8535C22.4341 42.416 23.139 42.6973 23.9972 42.6973C24.8555 42.6973 25.5605 42.416 26.1122 41.8535C26.664 41.291 26.9398 40.5723 26.9398 39.6973Z"
                        fill="#EF4444"
                      />
                    </g>
                  </svg>
                </div>
                <h4 className="ct_fs_28 mb-3 ct_fw_600 text-center">
                  Är du säker på att du vill logga ut?
                </h4>
              </div>
            </div>
            <div className="modal-footer border-0 justify-content-center">
              <button
                type="button"
                className="ct_black_btn ct_border_radius_10 px-5"
                onClick={handleLogout}
              >
                Ja
              </button>
              <button
                type="button"
                className="ct_outlin_btn  ct_border_radius_10 px-5"
                onClick={onClick}
              >
                Nej
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogOutModel;
