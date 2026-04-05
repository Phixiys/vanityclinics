import { message } from 'antd';
import moment from 'moment';
import { pageRoutes } from '../routes/PageRoutes';

export const curSym = 'kr';

export const pipRedirectUrl = "https://www.bokadirekt.se/";

export const pipSetAccessToken = (token) => {
    if (!token) return;
    else localStorage.setItem('eg_token', JSON.stringify(token));
};

export const pipGetAccessToken = () => {
    const token = localStorage.getItem('eg_token')
    return token ? JSON.parse(token) : null;
};

export const pipViewDate = (date) => {
    return moment.utc(date).format("DD-MM-YYYY");
};

export const pipViewDateTime = (date) => {
    return moment.utc(date).format("DD-MM-YYYY hh:mm A");
};

// Date View Format
export const pipViewDateDetail = (date) => {
    if (!date) return;
    return moment(date, "YYYY-MM-DD").format("MMM DD, YYYY");
};

export const pipViewDate3 = (date) => {
    return moment.utc(date).format("MM/DD/YYYY");
};

export const pipViewDate2 = (date) => {
    return moment.utc(date).format("MM-DD-YYYY");
};

export const pipViewDate4 = (date) => {
    return moment.utc(date).format("YYYY-MM-DD");
};

export const pipViewDate5 = (date) => {
    return moment.utc(date).format("YYYY,MM,DD");
};
export const pipViewDate6 = (date) => {
    if (!date)
        return
    return moment(date, "MM-DD-YYYY").format("YYYY/MM/DD");
};

export const pipDeleteToken = () => {
    localStorage.clear();
    message.success("Utloggning lyckades");
    window.location.href = pageRoutes?.dashboard
};

export const pipDeleteTokenAuth = () => {
    localStorage.clear();
};

export const pipSuccessMessage = (message) => {
    return message.success(message)
};

export const pipErrorMessage = (message) => {
    return message.error(message)
};

export const pipSaveProfile = (profile) => {
    if (!profile) return;
    return localStorage.setItem('m_user_data', JSON.stringify(profile));
};

export const pipGetProfile = () => {
    const profile = localStorage.getItem('m_user_data');
    return profile ? JSON.parse(profile) : {}
};

export const getSubstring = (str, len = "100", appendStr = "...") => {
    if (!str) return "";
    if (str?.length <= len) return str;
    return str?.substring(0, len) + appendStr;
};

export const pipViewDate7 = (date) => {
    return moment.utc(date).format("MMM DD, YYYY - h:mm A");
};