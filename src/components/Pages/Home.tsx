import { useAppDispatch } from "../../store/hooks"
import { addModal } from "../../store/modalSlice"
import FeedbackModal from "../Modals/FeedbackModal"

const Home = () => {
    const dispatch = useAppDispatch()

    return (
        <div>
            <p>Home</p>

            <button
                onClick={() => {
                    dispatch(
                        addModal({
                        modal: FeedbackModal,
                        })
                    )
                }}
                className="border w-full border-blue-500 text-xs bg-transparent! text-blue-500!"
            >
                ثبت نظر
            </button>
        </div>
    )
}

export default Home
