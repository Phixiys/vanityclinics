import { Modal } from "antd";

const DescriptionPreviewModal = ({ isModalVisible, handleModalClose, detail }) => {
  return (
    <>
      {detail && (
        <Modal
          className="ct_ant_modal_content_pe_0 et_image_preview_modal"
          title="Beskrivning"
          centered={true}
          visible={isModalVisible}
          onCancel={handleModalClose}
          footer={null}
        >
          <div className="modal-content">

            <div className="modal-body pt-0">
              <div className="ct_desciption_scroll ct_custom_scroll">
                <p className="mb-0">
                  {detail}
                </p>
              </div>
            </div>

          </div>
        </Modal>
      )}
    </>
  );
};

export default DescriptionPreviewModal;
