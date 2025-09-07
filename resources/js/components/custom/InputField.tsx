import React from 'react'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import InputError from '../input-error'
interface InputProps {
    label: string;
    type?: string;
    required?: boolean;
    autoFocus?: boolean;
    tabIndex?: number;
    autoComplete?: string;
    name: string;
    placeholder?: string;
    defaultValue?: string |number;
    errors: string;
}
const InputField = ({
    label,
    type = "text",
    required = true,
    autoFocus=false,
    tabIndex,
    autoComplete,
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
            <Input
                id={name}
                type={type}
                required={required}
                autoFocus={autoFocus}
                tabIndex={tabIndex}
                autoComplete={autoComplete}
                name={name}
                placeholder={placeholder}
                defaultValue={defaultValue}
                className={`my-2  ${errors ? 'border-red-500' : ''}`}
            />
            <InputError message={errors} className="mt-2" />
        </div>
    )
}

export default InputField
