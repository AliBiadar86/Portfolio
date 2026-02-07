import { type FC } from 'react'

export const modalCreator = <P extends object>(
  Component: FC<P>
) => {
  return (props: P & { onClose: () => void }) => {
    return <Component {...props} />
  }
}
