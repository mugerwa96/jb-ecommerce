import React, { ReactNode } from 'react'
import { Button } from '../ui/button'

const DangerButton = ({resetAndClearErrors,children}:{resetAndClearErrors:any,children?:ReactNode}) => {
    return (
        <div>
            <Button type='button' variant="destructive" onClick={() => resetAndClearErrors()}>
                {children ?? 'Cancel'}
            </Button>
        </div>
    )
}

export default DangerButton
