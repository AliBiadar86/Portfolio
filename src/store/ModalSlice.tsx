import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface ModalSlice {
    visible: boolean,
    bodyText: string | null,
    cancelText: string | null,
    okText: string | null,
    onOkAction: string | null,
    onCancelAction?: string | null,
}

const initialState : ModalSlice = {
    visible: false,
    bodyText: null,
    cancelText: null,
    okText: null,
    onOkAction: null,
    onCancelAction: null,
}

const ModalSlice = createSlice({
    name: 'modalSlice',
    initialState, 
    reducers: {
        openModal: (state, action: PayloadAction<{bodyText: string, cancelText: string, okText: string, onOkAction: string, onCancelAction?: string}>) => {
            state.visible = true,
            state.bodyText = action.payload.bodyText,
            state.cancelText = action.payload.cancelText,
            state.okText = action.payload.okText,
            state.onOkAction = action.payload.onOkAction,
            state.onCancelAction = action.payload.onCancelAction
        },
        closeModal: (state) => {
            state.visible = false
            state.bodyText = null
            state.cancelText = null
            state.okText = null
            state.onOkAction = null
            state.onCancelAction = null
        }
    }
})

export const {openModal, closeModal} = ModalSlice.actions
export default ModalSlice.reducer