import AppLayout from '@/layouts/app-layout'
import { BreadcrumbItem } from '@/types';
import { Form, Head, router } from '@inertiajs/react'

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
import { AddProductDialog, EditProductDialog } from './partials/product-partials';
import { Product } from '@/types/products';
import { useEffect, useState } from 'react';
import { show } from '@/actions/App/Http/Controllers/ProductController';
import { index } from '@/routes/products';

// Edit Product

const Index = ({ products }: { products: Product }) => {
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [fetchedProduct, setFetchedProduct] = useState<Product>()

    const handleOpenEditDialog = (productId: number) => {

        router.visit(show(productId), {
            preserveScroll: true,
            preserveState: true,

             only: ['product'],
            onSuccess: (page: any) => {
                setFetchedProduct(page.props.product);
                setOpenEditDialog(true);
            }
        });

    }


    const closeEditDialog = () => {
        setOpenEditDialog(false);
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
                                    />
                                </div>
                                <AddProductDialog />
                            </div>
                        </div>
                        <CardDescription>A list of your recent products</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Id</TableHead>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Added on</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>

                                {products.data.map((product:Product,index:number ) => (
                                    <TableRow key={product.id}>
                                         <TableCell>{index+1}</TableCell>
                                        <TableCell>{product.name}</TableCell>
                                        <TableCell>{product.price}</TableCell>
                                        <TableCell>{product.stock}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={
                                                    product.status === "In Stock"
                                                        ? "bg-green-100 text-green-800 hover:bg-green-100"
                                                        : product.status === "Low Stock"
                                                            ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                                            : "bg-red-100 text-red-800 hover:bg-red-100"
                                                }
                                            >
                                                {product.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem onClick={() => handleOpenEditDialog(product.id)}>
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
                                        <TableCell>{product.created_at}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <div className="text-sm text-gray-500">
                            Showing 5 of {12} products
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" disabled>
                                Previous
                            </Button>
                            <Button variant="outline" size="sm">
                                Next
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
                {/* partials */}
                <EditProductDialog product={fetchedProduct}   onOpenChange={closeEditDialog} onSuccess={closeEditDialog} open={openEditDialog} />
            </div>
        </AppLayout>
    )
}

export default Index

