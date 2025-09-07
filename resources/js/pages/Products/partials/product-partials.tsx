import DangerButton from "@/components/custom/DangerButton";
import InputField from "@/components/custom/InputField";
import PrimaryButton from "@/components/custom/PrimaryButton";
import { Form } from "@inertiajs/react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { store } from "@/routes/products";
import { Product } from "@/types/products";
import Select from 'react-select'
import NumericInputField from "@/components/custom/NumericInputField";
// Add new product
export const AddProductDialog = () => {
    const [openDialog, setOpenDialog] = useState(false);
    const options = [
  { value: 'chocolate', label: 'Chocolate' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'vanilla', label: 'Vanilla' }
]
    const handleOpenDialog = () => {
        setOpenDialog(true);
    }
    const closeDialog = () => {
        setOpenDialog(false);
    }
    return (
        <>
            <Button onClick={handleOpenDialog}>Add Product</Button>
            <Dialog open={openDialog} onOpenChange={closeDialog}>
                <DialogContent  >
                    <DialogTitle>Are you sure u want to add this product?</DialogTitle>
                    <Form
                        action={store()}
                        options={{
                            preserveScroll: true,
                        }}
                        showProgress={false}
                        resetOnSuccess
                        onSuccess={closeDialog}
                        className="space-y-6"
                    >
                        {({ resetAndClearErrors, processing, errors }) => (
                            <>
                                <InputField errors={errors.name} required={false} name='name' label='Product' placeholder='Add new product' />
                                <NumericInputField errors={errors.price} placeholder="Enter original price" required={false} name="price" label="Original price"/>
                               <Select options={options}
                               className="focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                               />


                                <DialogFooter className="gap-2">
                                    <DialogClose asChild>
                                        <DangerButton resetAndClearErrors={resetAndClearErrors} />
                                    </DialogClose>
                                    <PrimaryButton processing={processing} />
                                </DialogFooter>
                            </>
                        )}

                    </Form>
                </DialogContent>
            </Dialog>
        </>
    )
}
// Edit
export const EditProductDialog = ({ open, onOpenChange, onSuccess, product }: { open: boolean, onOpenChange: any, onSuccess: any, product: Product }) => {
    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent  >
                    <DialogTitle>Are you sure u want to Edit this product?</DialogTitle>
                    <Form
                        action={store()}

                        showProgress={false}
                        resetOnSuccess
                        onSuccess={onSuccess}
                        className="space-y-6"
                    >
                        {({ resetAndClearErrors, processing, errors }) => (
                            <>
                                {/* <InputField errors={errors.name} defaultValue={product.name} name='name' label='Product' placeholder='Add new product' /> */}
                                <InputField errors={errors.price} defaultValue={product.price} name='name' label='Product' placeholder='Add new product' />
                                <DialogFooter className="gap-2">
                                    <DialogClose asChild >
                                        <DangerButton resetAndClearErrors={resetAndClearErrors} />
                                    </DialogClose>
                                    <PrimaryButton processing={processing} />
                                </DialogFooter>
                            </>
                        )}

                    </Form>
                </DialogContent>
            </Dialog>
        </>
    )
}
