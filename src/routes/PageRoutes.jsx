import Blog from "../pages/Blog"
import BlogsDetails from "../pages/BlogsDetails"
import BookAppointment from "../pages/BookAppointment"
import Dashboard from "../pages/Dashboard"
import MyBooking from "../pages/MyBooking"
import OurTeam from "../pages/OurTeam"
// import PrivacyPolicy from "../pages/PrivacyPolicy"
import Support from "../pages/Support"
import TeamDetails from "../pages/TeamDetails"
import TermsNdCondition from "../pages/TermsNdCondition"
import Testimonial from "../pages/Testimonial"
import Treatment from "../pages/Treatment"
import TreatmentDetail from "../pages/TreatmentDetail"

export const pageRoutes = {
    blog: "/blog",
    blogDetails: "/blog-details",
    bookAppointment: "/book-appointment",
    dashboard: "/",
    myBooking: "/my-booking",
    ourTeam: "/our-team",
    ourTeamDetails: "/team-details",
    support: "/support",
    testimonial: "/testimonial",
    treatment: "/treatment",
    treatmentDetail: "/treatment-details",
    termsNdCondition: "/terms-and-conditions",
    // privacyPolicy: "/privacy-policy",
}

export const AllRoutes = [
    {
        name: "Blog",
        route: pageRoutes.blog,
        element: <Blog />,
        private: true
    },
    {
        name: "Blog Details",
        route: pageRoutes.blogDetails,
        element: <BlogsDetails />,
        private: true
    },
    {
        name: "Book Appointment",
        route: pageRoutes.bookAppointment,
        element: <BookAppointment />,
        private: true
    },
    {
        name: "MyBooking",
        route: pageRoutes.myBooking,
        element: <MyBooking />,
        private: true
    },
    {
        name: "Our Team",
        route: pageRoutes.ourTeam,
        element: <OurTeam />,
        private: true
    },
    {
        name: "Team Details",
        route: pageRoutes?.ourTeamDetails,
        element: <TeamDetails />,
        private: true
    },
    {
        name: "Team Detail",
        route: pageRoutes.ourTeam,
        element: <OurTeam />,
        private: true
    },
    {
        name: "Support",
        route: pageRoutes.support,
        element: <Support />,
        private: true
    },
    {
        name: "Testimonial",
        route: pageRoutes.testimonial,
        element: <Testimonial />,
        private: true
    },
    {
        name: "Treatment",
        route: pageRoutes.treatment,
        element: <Treatment />,
        private: true
    },
    {
        name: "Treatment Detail",
        route: pageRoutes.treatmentDetail,
        element: <TreatmentDetail />,
        private: true
    },
    {
        name: "Dashboard",
        route: pageRoutes.dashboard,
        element: <Dashboard />,
        private: true
    },
    {
        name: "TermsNdCondition",
        route: pageRoutes.termsNdCondition,
        element: <TermsNdCondition />,
        private: true
    }
];
