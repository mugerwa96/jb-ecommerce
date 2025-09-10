import AppLayout from '@/layouts/app-layout'
import { BreadcrumbItem } from '@/types';
import { Form, Head, Link, router, usePage } from '@inertiajs/react'

import {
    Package2,
    Users,
    BarChart3,
    DollarSign,
    ArrowRight,
    Search,
    ChevronDown,
    MoreHorizontal,
    LoaderCircle,
    ArrowLeft,
    Plus,
    PlusCircle,
} from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from '@/components/backend/dashboard/AnalyticsCard';
import { CreateDialog, EditDialog } from './partials/product-partials';
import { Product, Products } from '@/types/products';
import { useEffect, useState } from 'react';
import { show } from '@/actions/App/Http/Controllers/ProductController';
import { index } from '@/routes/products';
import { CategoryProps } from '@/types/categories';
import PrimaryButton from '@/components/custom/PrimaryButton';

// Edit Product

const Index = ({ products, categories }: { products: Products, categories: CategoryProps[] }) => {
    const {appUrl} =usePage().props;
    const [openDialog, setOpenDialog] = useState(false);
    // Edit product
    const [product, setProduct] = useState<Product>();
    const [openEditDialog, setOpenEditDialog] = useState(false);

    // handle search
    const handleSearch = (e: any) => {
        ;
        router.get('/products', {
            query: e.target.value,
        });


    }
    const handleEditDialog = (product: Product) => {
        setProduct(product);
        setOpenEditDialog(true);
    }

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products',
            href: '/products',
        },
    ];
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle>Recent Products</CardTitle>
                            <div className="flex gap-2">
                                <div className="relative">
                                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                                    <Input
                                        placeholder="Search products..."
                                        className="pl-8 w-64"
                                        onChange={(e) => handleSearch(e)}
                                    />
                                </div>
                                <PrimaryButton onClick={() => setOpenDialog(true)} icon={<PlusCircle />}>Add Product</PrimaryButton>
                            </div>
                        </div>
                        <CardDescription>A list of your recent products</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Id</TableHead>
                                    <TableHead>Image</TableHead>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Added on</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>

                                {products.data?.map((product: Product, index: number) => (
                                    <TableRow key={product.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>
                                            {product.image && <img src={`${appUrl}/storage/${product.image}`} className='size-15 rounded shadow' />}
                                            {!product.image && <div className='size-4 flex justify-center items-center rounded-full bg-orange-800 p-4 text-white'>
                                                {product.name.slice(0, 1)}
                                            </div>}

                                        </TableCell>
                                        <TableCell>{product.name.slice(0, 10)}</TableCell>
                                        <TableCell>{product.price}</TableCell>
                                        <TableCell>{product.category.name}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={
                                                    product.in_stock >= 1
                                                        ? "bg-green-100 text-green-800 hover:bg-green-100"
                                                        : "bg-red-100 text-red-800 hover:bg-red-100"
                                                }
                                            >
                                                {product.in_stock ? 'In Stock' : 'Out of Stock'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{product.created_at}</TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem onClick={() => handleEditDialog(product)} >
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>View details</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-red-600">
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>

                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <div className="flex gap-2 justify-end w-full">
                            {/* <Link href={products.links.prev} disabled={!products.links.prev}>
                                <Button>Prev<ArrowLeft /></Button>
                            </Link>
                            <Link href={products.links.next}>
                                <Button  disabled={!products.links.next}>Next<ArrowRight /></Button>
                            </Link> */}
                        </div>
                    </CardFooter>
                </Card>
                {/* partials */}
                <CreateDialog onOpenChange={() => setOpenDialog(false)} open={openDialog} categories={categories} />
                <EditDialog onOpenChange={() => setOpenEditDialog(false)} open={openEditDialog} product={product} categories={categories} />
            </div>
        </AppLayout>
    )
}

export default Index

