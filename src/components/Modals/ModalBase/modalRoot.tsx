import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../../../store/store'
import { removeNthModal } from '../../../store/modalSlice'
import ModalBase from './modalBase'

const ModalRoot = () => {
  const dispatch = useDispatch<AppDispatch>()
  const modals = useSelector((state: RootState) => state.modal.modals)

  const handleClose = (id: string) => {
    dispatch(removeNthModal(id))
  }

  return (
    <>
      {modals.map(({ id, modal: Component, props }) => (
        <ModalBase
          key={id}
          isOpen = {true}
          onClose={() => handleClose(id)}
        >
          <Component
            {...props}
            onClose={() => handleClose(id)}
          />
        </ModalBase>
      ))}
    </>
  )
}

export default ModalRoot
