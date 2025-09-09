import React, { ReactNode } from 'react'
import { Button } from '../ui/button'
import { LoaderCircle, Save } from 'lucide-react'
import { VariantProps } from 'class-variance-authority'
interface ButtonProps {
    type?: 'button' | 'submit' | 'reset',
    variant?: any,
    onClick?: React.MouseEventHandler,
    processing?: boolean,
    children?: ReactNode,
    tabIndex?: number
    icon?: any
}
const PrimaryButton = ({ processing, icon, children, tabIndex = 5, onClick, variant }: ButtonProps) => {
    return (
        <div>
            <Button
                disabled={processing}
                className=" w-full"
                tabIndex={tabIndex}
                onClick={onClick}
                variant={variant}
            >
                {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                {/* icons */}
                <div className="flex items-center space-x-1 ">
                    <div>
                        {children ?? 'Submit'}
                    </div>
                    <div >
                        {icon ?? icon}
                    </div>
                </div>
            </Button>
        </div>
    )
}

export default PrimaryButton
