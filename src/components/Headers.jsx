import Login from "./Login";
import SignUp from "./SignUp";
import LogOutModel from "./LogOutModel";
import { useEffect, useState } from "react";
import ForgotPassword from "./ForgotPassword";
import MyProfileModel from "./MyProfileModel";
import EditProfileModel from "./EditProfileModel";
import { pageRoutes } from "../routes/PageRoutes";
import { useLocation, useNavigate } from "react-router";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import ChangePasswordModel from "./ChangePasswordModel";
import { getProfileData } from "../redux/actions/authActions";
import { pipDeleteToken, pipGetProfile, pipGetAccessToken } from "../auth/Pip";

const Headers = () => {
  const dispatch = useNavigate();
  const navigate = useNavigate();
  const token = pipGetAccessToken();
  const { pathname } = useLocation();
  const [isToggle, setIsToggle] = useState(false);
  const [isModelShow, setIsModelShow] = useState(false);
  const [isModelEdit, setIsModelEdit] = useState(false);
  const [isModalLogin, setIsModelLogin] = useState(false);
  const [isModalChange, setIsModelChange] = useState(false);
  const [isModalLogOut, setIsModelLogOut] = useState(false);
  const [isModalSignUp, setIsModelSignUp] = useState(false);
  const [isModelMyProfile, setIsModelMyProfie] = useState(false);
  const [isModalForgetPassword, setIsModelForgetPassword] = useState(false);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const token1 = pipGetAccessToken();
    if (token1) {
      if (!Object.keys(pipGetProfile()).length) {
        dispatch(getProfileData());
      }
    }
  }, []);

  const onHandleLogout = () => {
    pipDeleteToken();
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    latest > previous && latest > 150 ? setHidden(true) : setHidden(false);
  });

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="top-0 w-full sticky z-40 bg-white"
      >
        <nav className="flex flex-row container mx-auto text-black items-center justify-between">
          <div className="logo">
            <a
              style={{ cursor: "pointer" }}
              onClick={() => navigate(pageRoutes.dashboard)}
            >
              <img
                loading="lazy"
                src="assets/img/logo/logo.png"
                alt="Vanity Clinics Logo"
              />
            </a>
          </div>
          <div className={`ct_nav_menu ${isToggle ? "ct_menu_show" : ""}`}>
            <ul className="flex justify-between items-center gap-8 cursor-pointer uppercase">
              <div className="ct_close_bar" onClick={() => setIsToggle(false)}>
                <i className="fa-solid fa-xmark"></i>
              </div>

              <li>
                <a
                  className={`ct_cursor_pointer ${
                    pathname == pageRoutes?.dashboard ? "active" : ""
                  }`}
                  onClick={() => navigate(pageRoutes.dashboard)}
                >
                  Hem
                </a>
              </li>
              <li>
                <a
                  className={`ct_cursor_pointer ${
                    pathname == pageRoutes?.treatment ? "active" : ""
                  }`}
                  onClick={() => navigate(pageRoutes.treatment)}
                >
                  Behandlingar
                </a>
              </li>
              <li>
                <a
                  className={`ct_cursor_pointer ${
                    pathname == pageRoutes?.ourTeam ? "active" : ""
                  }`}
                  onClick={() => navigate(pageRoutes.ourTeam)}
                >
                  Vårt team
                </a>
              </li>
              <li>
                <a
                  className={`ct_cursor_pointer ${
                    pathname == pageRoutes?.testimonial ? "active" : ""
                  }`}
                  onClick={() => navigate(pageRoutes.testimonial)}
                >
                  Omdömen
                </a>
              </li>
              <li>
                <a
                  className={`ct_cursor_pointer ${
                    pathname == pageRoutes?.blog ? "active" : ""
                  }`}
                  onClick={() => navigate(pageRoutes.blog)}
                >
                  Bloggar
                </a>
              </li>
              <li>
                <a
                  className={`ct_cursor_pointer ${
                    pathname == pageRoutes?.support ? "active" : ""
                  }`}
                  onClick={() => navigate(pageRoutes.support)}
                >
                  Stöd
                </a>
              </li>
            </ul>
          </div>
          <div className="ct_right_menu">
            <ul>
              {!token && (
                <li className="bg-black-olive text-white hover:bg-axoltl py-2 px-4 rounded cursor-pointer">
                  <a onClick={() => setIsModelLogin(true)} className="">
                    Logga in
                  </a>
                </li>
              )}
              {token && (
                <li className="dropdown d-block">
                  <div
                    className="ct_user_logged"
                    id="dropdownMenuButton1"
                    aria-expanded="false"
                    data-bs-toggle="dropdown"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1.59619 26.5342C1.59619 24.6378 2.34956 22.8189 3.69058 21.4779C5.03159 20.1369 6.8504 19.3835 8.74688 19.3835H23.0482C24.9447 19.3835 26.7635 20.1369 28.1045 21.4779C29.4456 22.8189 30.1989 24.6378 30.1989 26.5342C30.1989 27.4825 29.8222 28.3919 29.1517 29.0624C28.4812 29.7329 27.5718 30.1096 26.6236 30.1096H5.17153C4.22329 30.1096 3.31389 29.7329 2.64338 29.0624C1.97288 28.3919 1.59619 27.4825 1.59619 26.5342Z"
                        stroke="#1E201E"
                        strokeWidth="2.68151"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15.8972 12.2331C18.8591 12.2331 21.2602 9.832 21.2602 6.87009C21.2602 3.90818 18.8591 1.50708 15.8972 1.50708C12.9353 1.50708 10.5342 3.90818 10.5342 6.87009C10.5342 9.832 12.9353 12.2331 15.8972 12.2331Z"
                        stroke="#1E201E"
                        strokeWidth="2.68151"
                      />
                    </svg>
                  </div>
                  <ul
                    className="dropdown-menu ct_custom_dropdown"
                    aria-labelledby="dropdownMenuButton1"
                  >
                    <li>
                      <a
                        className="dropdown-item ct_cursor_pointer"
                        onClick={() => navigate(pageRoutes.myBooking)}
                      >
                        Mina bokningar
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item ct_cursor_pointer"
                        onClick={() => setIsModelMyProfie(true)}
                      >
                        Min profil
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item ct_cursor_pointer"
                        onClick={() => setIsModelChange(true)}
                      >
                        Byt lösenord
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item ct_cursor_pointer"
                        onClick={() => setIsModelLogOut(true)}
                      >
                        Logga ut
                      </a>
                    </li>
                  </ul>
                </li>
              )}
              <li
                onClick={() => {
                  setIsToggle(!isToggle);
                }}
                className="ct_menu_bar ct_cursor_pointer"
              >
                <i className="fa-solid fa-bars-staggered"></i>
              </li>
            </ul>
          </div>
        </nav>
      </motion.header>
      {isModelShow && <LogOutModel onClick={() => setIsModelShow(false)} />}
      {isModalLogOut && (
        <LogOutModel
          onClick={() => setIsModelLogOut(false)}
          handleLogout={() => {
            setIsModelLogOut(false);
            onHandleLogout();
          }}
        />
      )}
      {isModelEdit && (
        <EditProfileModel
          onClick={() => setIsModelEdit(false)}
          onProfileSubmit={() => {
            setIsModelEdit(false);
            setIsModelMyProfie(true);
          }}
        />
      )}
      {isModelMyProfile && (
        <MyProfileModel
          onClick={() => setIsModelMyProfie(false)}
          onEditProfile={() => {
            setIsModelMyProfie(false);
            setIsModelEdit(true);
          }}
        />
      )}
      {isModalChange && (
        <ChangePasswordModel onClick={() => setIsModelChange(false)} />
      )}
      {isModalLogin && (
        <Login
          onClick={() => setIsModelLogin(false)}
          onSubmit={() => {
            setIsModelSignUp(true);
            setIsModelLogin(false);
          }}
          onForgotPassword={() => {
            setIsModelLogin(false);
            setIsModelForgetPassword(true);
          }}
          setIsModelLogin={setIsModelLogin}
        />
      )}
      {isModalSignUp && (
        <SignUp
          onClick={() => {
            setIsModelSignUp(false);
            setIsModelLogin(true);
          }}
          setIsModelSignUp={setIsModelSignUp}
        />
      )}
      {isModalForgetPassword && (
        <ForgotPassword
          onClick={() => setIsModelForgetPassword(false)}
          onLogin={() => {
            setIsModelForgetPassword(false);
            setIsModelLogin(true);
          }}
        />
      )}
    </>
  );
};

export default Headers;
