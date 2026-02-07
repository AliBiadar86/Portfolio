import ModalContainer from "./ModalBase/centerModal"
import { modalCreator } from "./ModalBase/modalCreator"

const FeedbackModal = modalCreator<{ onClose: () => void }>(({ onClose }) => {
  return (
    <ModalContainer
      width={645}
      height="auto"
      title="ثبت نظر"
      onClose={onClose}
    >
      <p>FeedbackModal</p>

      <button
        onClick={onClose}
        className="w-full bg-blue-500 mt-8"
      >
        متوجه شدم
      </button>
    </ModalContainer>
  )
})

export default FeedbackModal
