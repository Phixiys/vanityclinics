const Eye = ({ isEye, onClick }) => {
    return (
        <div>
            <i className={`fa-regular ab_pointer ${!isEye ? 'fa-eye-slash' : 'fa-eye'} ct_show_eye`} onClick={onClick}></i>
        </div>
    )
}

export default Eye;
