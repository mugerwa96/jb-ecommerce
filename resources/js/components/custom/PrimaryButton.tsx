import React, { ReactNode } from 'react'
import { Button } from '../ui/button'
import { LoaderCircle } from 'lucide-react'

const PrimaryButton = ({ processing, children, tabIndex = 5 }: { processing: boolean, children?: ReactNode, tabIndex?: number }) => {
    return (
        <div>
            <Button type="submit" disabled={processing} className=" w-full" tabIndex={tabIndex}>
                {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                {children ??'Submit'}
            </Button>
        </div>
    )
}

export default PrimaryButton
