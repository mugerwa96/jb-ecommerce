import React, { ReactNode } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Label } from '../ui/label';
interface InputProps {
    label: string;
    type?: string;
    required?: boolean;
    tabIndex?: number;
    autoComplete?: string;
    name: string;
    placeholder?: string;
    defaultValue?: string;
    errors: string;
    data: any;

}

const SelectInput = ({
    label,
    type = "text",
    required = true,
    tabIndex = -1,
    data,
    name,
    placeholder,
    defaultValue,
    errors,

}: InputProps) => {
    return (
        <div>
            <Label htmlFor={name}>
                <div className="flex  space-x-1 ">
                    <div className="div">
                        {label}
                    </div>
                    {required &&
                        <div className='text-red-600 mt-1'>*</div>
                    }
                </div>
            </Label>
            <div className="my-2"></div>
        <Select name={name} defaultValue={defaultValue} required={required}  >
                <SelectTrigger  >
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent defaultValue={defaultValue}  >
                    {data.data.map((item: any, index: Number) =>
                        <SelectItem key={index.toString()} value={item.id.toString()}>{item.name}</SelectItem>
                    )}

                </SelectContent>
            </Select>
        </div>
    )
}

export default SelectInput
