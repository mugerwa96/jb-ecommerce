import DangerButton from "@/components/custom/DangerButton";
import InputField from "@/components/custom/InputField";
import PrimaryButton from "@/components/custom/PrimaryButton";
import { Form } from "@inertiajs/react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { store } from "@/routes/products";
import NumericInputField from "@/components/custom/NumericInputField";
import SelectInputField from "@/components/custom/SelectInput";
import { CategoryProps } from "@/types/categories";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import { Product } from "@/types/products";
import { toast } from "react-toastify";
// Add new product
export const CreateDialog = ({ open, onOpenChange, categories }: { onOpenChange: any, open: boolean, categories: CategoryProps[] }) => {

    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="md:max-w-4xl!">
                    <DialogTitle>Add New Product</DialogTitle>
                    <DialogDescription>Fill in the details to add a new product to your inventory</DialogDescription>
                    <Form
                        action={store()}
                        options={{
                            preserveScroll: true,
                        }}
                        showProgress={false}
                        resetOnSuccess
                        onSuccess={() => {
                            onOpenChange(false)
                            toast.success("Product saved");
                        }}
                        onError={(data)=>{
                            console.log(data);
                        }}
                        // onError={()=>{
                        //     onOpenChange(true)
                        // }}
                        className="space-y-6"
                    >
                        {({ resetAndClearErrors, processing, errors }) => (
                            <>
                                <div className="md:grid grid-cols-2 gap-x-2">
                                    <InputField errors={errors.name} name='name' label='Product' placeholder='Add new product' tabIndex={0} />
                                    <InputField errors={errors.color} name='color' label='Product Color' placeholder='product color' />
                                </div>
                                <div className="md:grid grid-cols-3 gap-x-2">
                                    <NumericInputField errors={errors.original_price} placeholder="Enter original price" name="original_price" label="Original price" />
                                    <NumericInputField errors={errors.price} placeholder="Enter price" name="price" label="Price" />
                                    <SelectInputField placeholder="======== SELECT CATEGORIES ========" errors={errors.category_id} label="Select category" name="category_id" data={categories} />
                                </div>
                                <div className="md:grid grid-cols-2 gap-x-2">
                                    <InputField errors={errors.features} name='features' label='Product Features (comma separated)' placeholder='product features' />
                                    <div className="flex items-center space-x-3">
                                        <Checkbox id="is_featured" name="is_featured" tabIndex={3} />
                                        <Label htmlFor="is_featured">Is Featured</Label>
                                    </div>
                                </div>
                                <div className="md:grid grid-cols-2 gap-x-2">

                                    <InputField errors={errors.description} name='description' label='Product Description' placeholder='Description' tabIndex={0} />
                                    <InputField type="file" errors={errors.image} name='image' label='Upload product image' required={false} />
                                </div>
                                <DialogFooter className="gap-2">
                                    <DangerButton onClick={() => onOpenChange(false)} />
                                    <PrimaryButton processing={processing} icon={<Save />}> Save</PrimaryButton>
                                </DialogFooter>
                            </>
                        )}
                    </Form>
                </DialogContent>
            </Dialog>
        </>
    )
}
// Edit new product
export const EditDialog = ({ open, onOpenChange, product, categories }: { onOpenChange: any, open: boolean, product?: Product, categories: CategoryProps[] }) => {
    if (!product) return null;
    {console.log(product)}
    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="md:max-w-4xl!">
                    <DialogTitle>Edit <span className="text-green-600">{product.name}</span> </DialogTitle>
                    <DialogDescription>Fill in the details to update your inventory</DialogDescription>
                    <Form
                        action={store()}
                        options={{
                            preserveScroll: true,
                        }}
                        showProgress={false}
                        resetOnSuccess
                        onSuccess={() => {
                            onOpenChange(false)
                            toast.success('Product saved');
                        }}
                        className="space-y-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="md:grid grid-cols-2 gap-x-2">
                                    <InputField errors={errors.name} name='name' label='Product' placeholder='Add new product'  defaultValue={product.name} tabIndex={0} />
                                    <InputField errors={errors.colors} name='color' label='Product Color' placeholder='product color' defaultValue={product.colors} />
                                </div>
                                <div className="md:grid grid-cols-3 gap-x-2">
                                    <NumericInputField errors={errors.original_price} placeholder="Enter original price" name="original_price" label="Original price" defaultValue={product.original_price} />
                                    <NumericInputField errors={errors.price} placeholder="Enter price" name="price" label="Price" defaultValue={product.price}/>
                                    <SelectInputField placeholder="======== SELECT CATEGORIES ========" errors={errors.category_id} label="Select category" name="category_id" data={categories} defaultValue={product.category.id.toString()} />
                                </div>
                                <div className="md:grid grid-cols-2 gap-x-2">
                                    <InputField errors={errors.features} name='features' label='Product Features (comma separated)' placeholder='product features' />
                                    <div className="flex items-center space-x-3">
                                        <Checkbox id="is_featured" name="is_featured"  defaultChecked={product.is_featured}/>
                                        <Label htmlFor="is_featured">Is Featured</Label>
                                    </div>
                                </div>
                                <div className="md:grid grid-cols-2 gap-x-2">

                                    <InputField errors={errors.description} name='description' label='Product Description' placeholder='Description'  defaultValue={product.description} />
                                    <InputField type="file" errors={errors.image} name='image' label='Upload product image' required={false} />
                                </div>
                                <DialogFooter className="gap-2">
                                    <DangerButton onClick={() => onOpenChange(false)} />
                                    <PrimaryButton processing={processing} icon={<Save />}> Update</PrimaryButton>
                                </DialogFooter>
                            </>
                        )}
                    </Form>
                </DialogContent>
            </Dialog>
        </>
    )
}

