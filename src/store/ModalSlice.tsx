import { createSlice, type PayloadAction, nanoid } from '@reduxjs/toolkit'
import type { FC } from 'react'

export interface ModalInstance {
    id: string
    modal: FC<any>
    props?: any
    modalName?: string
}

interface ModalState {
    modals: ModalInstance[]
}

const initialState: ModalState = {
    modals: [],
}

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        addModal: (state, action: PayloadAction<Omit<ModalInstance, 'id'>>) => {
            state.modals.push({
                id: nanoid(),
                ...action.payload,
            })
        },

        removeNthModal: (state, action: PayloadAction<string>) => {
            state.modals = state.modals.filter(m => m.id !== action.payload)
        },

        removeAllModals: (state) => {
            state.modals = []
        },
    },
})

export const { addModal, removeNthModal, removeAllModals } = modalSlice.actions
export default modalSlice.reducer
