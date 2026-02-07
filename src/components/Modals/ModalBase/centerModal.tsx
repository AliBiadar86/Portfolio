import type { ReactNode } from 'react'
import { CloseCircle } from 'iconsax-reactjs'

interface Props {
  title?: string | ReactNode
  width?: number
  height?: number | string
  onClose?: () => void
  children?: ReactNode
}

const ModalContainer = ({
  title,
  width = 600,
  height = 'auto',
  onClose,
  children,
}: Props) => {
  return (
    <div
      style={{ width, height }}
      className="flex absolute bg-white rounded-3xl p-4"
    >
      <div className="flex flex-row-reverse justify-between">
        <p className="font-semibold translate-x-130">{title}</p>
        {onClose && (
          <div onClick={onClose} className="cursor-pointer">
            <CloseCircle size="32" />
          </div>
        )}
      </div>


      <div className="mt-4">{children}</div>
    </div>
  )
}

export default ModalContainer
