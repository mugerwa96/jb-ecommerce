import DangerButton from "@/components/custom/DangerButton";
import InputField from "@/components/custom/InputField";
import PrimaryButton from "@/components/custom/PrimaryButton";
import { Form } from "@inertiajs/react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Product } from "@/types/products";
import Select from 'react-select'
import NumericInputField from "@/components/custom/NumericInputField";
import { store } from "@/routes/categories";
import { reset } from "@/routes/password";
import { CategoryProps } from "@/types/categories";
import { toast } from "react-toastify";
// Add new product
export const AddCategoryDialog = ({ open, onOpenChange }: { onOpenChange: any, open: boolean }) => {


    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange} >
                <DialogContent >
                    <DialogTitle>Add New Category</DialogTitle>
                    <DialogDescription>Fill in the details to add a new category to your inventory</DialogDescription>
                    <Form
                        action={store()}
                        options={{
                            preserveScroll: true,
                        }}
                        showProgress={false}
                        resetOnSuccess
                        onSuccess={() => {
                            onOpenChange(false)
                            toast.success('Category saved');
                        }}
                        className="space-y-6"
                    >
                        {({ resetAndClearErrors, processing, errors }) => (
                            <>
                                <InputField errors={errors.name} name='name' label='Category' placeholder='Add new category' />
                                <InputField errors={errors.color} name='color' label='Category Tailwind Color' placeholder='category color' />
                                <InputField errors={errors.description} name='description' label='Description' placeholder='description .....' />
                                <InputField type="file" errors={errors.image} required={false} name='image' label='Category Image' />

                                <DialogFooter className="gap-2">
                                    <DialogClose asChild>
                                        <DangerButton resetAndClearErrors={resetAndClearErrors} />
                                    </DialogClose>
                                    <PrimaryButton processing={processing} >Add Category</PrimaryButton>
                                </DialogFooter>
                            </>
                        )}

                    </Form>
                </DialogContent>
            </Dialog>
        </>
    )
}
// Add new product
export const EditCategoryDialog = ({ onClick, open, onOpenChange, category }: { onClick: React.MouseEventHandler, onOpenChange: any, open: boolean, category: CategoryProps }) => {


    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent >
                    <DialogTitle>Edit <span className="text-green-800"> {category.name} </span>Category</DialogTitle>
                    <DialogDescription>Fill in the details to update your category</DialogDescription>
                    <Form
                        action={store()}
                        options={{
                            preserveScroll: true,

                        }}
                        showProgress={false}
                        resetOnSuccess
                        onSuccess={() => console.log('ok')}
                        className="space-y-6"
                    >
                        {({ resetAndClearErrors, processing, errors }) => (
                            <>
                                <InputField errors={errors.name} name='name' label='Category' placeholder='Add new category' defaultValue={category.name} />
                                <InputField errors={errors.color} name='color' label='Category Tailwind Color' placeholder='category color' defaultValue={category.color} />
                                <InputField errors={errors.description} name='description' label='Description' placeholder='description .....' defaultValue={category.description} />
                                <InputField type="file" errors={errors.image} required={false} name='image' label='Category Image' />
                                <DialogFooter className="gap-2">
                                    <DialogClose asChild>
                                        <DangerButton resetAndClearErrors={resetAndClearErrors} />
                                    </DialogClose>
                                    <PrimaryButton processing={processing} >Add Category</PrimaryButton>
                                </DialogFooter>
                            </>
                        )}

                    </Form>
                </DialogContent>
            </Dialog>
        </>
    )
}

