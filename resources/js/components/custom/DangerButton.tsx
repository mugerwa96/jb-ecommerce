import React, { ReactNode } from 'react'
import { Button } from '../ui/button'
import { LucideX, LucideXCircle, TicketMinus, TimerReset, Trash } from 'lucide-react'

const DangerButton = ({children, onClick}:{children?:ReactNode,onClick:any}) => {
    return (
        <div>
            <Button type='button' variant="destructive" onClick={onClick}>
                  <div className="flex items-center space-x-1 ">
                    <div>
                        {children ?? 'Cancel'}
                    </div>
                    <div >
                      <LucideXCircle/>
                    </div>
                </div>
            </Button>
        </div>
    )
}

export default DangerButton
