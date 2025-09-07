
import React from 'react'
import { NumericFormat } from 'react-number-format'
import { Label } from '../ui/label'
import InputError from '../input-error';
import { Input } from '../ui/input'
interface InputProps {
    label: string;
    required?: boolean;
    autoComplete?: string;
    name: string;
    placeholder?: string;
    defaultValue?: string | number;
    errors: string;
}
const NumericInputField = ({
    label,
    required = true,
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

            <NumericFormat
                name={name}
                required={required}
                defaultValue={defaultValue}
                placeholder={placeholder}
                customInput={Input}
                className={`my-2  ${errors ? 'border-red-500' : ''}`}
                thousandSeparator/>
            <InputError message={errors} className="mt-2" />
        </div>
    )
}

export default NumericInputField
