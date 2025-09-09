import AppLayout from '@/layouts/app-layout'
import { BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Package2,
    Users,
    BarChart3,
    DollarSign,
    ArrowRight,
    Search,
    ChevronDown,
    MoreHorizontal,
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
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { formatCurrency } from '@/components/backend/dashboard/AnalyticsCard';
import { useState } from 'react';
import { AddCategoryDialog, EditCategoryDialog } from './partials/category-partials';
import { CategoryProps } from '@/types/categories';
import { NumberFormatter } from '@/helpers';
const recentProducts = [
    {
        id: 1,
        name: "Ergonomic Chair",
        category: "Furniture",
        price: 199.99,
        stock: 24,
        status: "In Stock",
        image: "/https://images.unsplash.com/photo-1681418659069-eef28d44aeab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZXJnb25vbWljJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D",
    },
    {
        id: 2,
        name: "MacBook Pro M3",
        category: "Electronics",
        price: 1999.99,
        stock: 12,
        status: "Low Stock",
        image: "https://images.unsplash.com/photo-1724859234679-964acf07b126?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWFjQm9vayUyMFBybyUyME0zfGVufDB8fDB8fHww",
    },
    {
        id: 3,
        name: "Wireless Earbuds",
        category: "Audio",
        price: 129.99,
        stock: 45,
        status: "In Stock",
        image: "https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        id: 4,
        name: "Office Desk",
        category: "Furniture",
        price: 349.99,
        stock: 8,
        status: "Low Stock",
        image: "https://images.unsplash.com/photo-1571624436279-b272aff752b5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8T2ZmaWNlJTIwRGVza3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
        id: 5,
        name: "Smart Watch Series 8",
        category: "Wearables",
        price: 399.99,
        stock: 0,
        status: "Out of Stock",
        image: "https://images.unsplash.com/photo-1590924040805-cb6a8c105e65?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U21hcnQlMjBXYXRjaCUyMFNlcmllcyUyMDh8ZW58MHx8MHx8fDA%3D",
    },
];

const Index = ({ categories }: { categories: CategoryProps }) => {
    const {appUrl} =usePage().props;
    const [openDialog, setOpenDialog] = useState(false);
    const handleOpenDialog = () => {
        setOpenDialog(true);
    }
    const closeDialog = () => {
        setOpenDialog(false);
    }
    // Edit
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [category, setCategory] = useState<CategoryProps>({});
    const handleOpenEditDialog = (category: CategoryProps) => {
        setCategory(category);
        setOpenEditDialog(true);
    }
    const closeEditDialog = () => {
        setOpenEditDialog(false);
    }
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Categories',
            href: '/categories',
        },
    ];


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle>Categories</CardTitle>
                                <div className="flex gap-2">
                                    <div className="relative">
                                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                                        <Input
                                            placeholder="Search products..."
                                            className="pl-8 w-64"
                                        />
                                    </div>
                                    <Button onClick={handleOpenDialog}>Add Category</Button>
                                </div>
                            </div>
                            <CardDescription>A list of your recent categories</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>id</TableHead>
                                        <TableHead>Image</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Description</TableHead>
                                        <TableHead>Slug</TableHead>
                                        <TableHead>Added On </TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {/* <pre>{JSON.stringify(categories)}</pre> */}
                                    {categories.data.map((category, index) => (
                                        <TableRow key={category.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>
                                                 <img src={`${appUrl}/storage/${category.image}`} className='size-15 rounded shadow'/>
                                            </TableCell>
                                            <TableCell>{category.name}</TableCell>
                                            <TableCell>{NumberFormatter(category.description)}</TableCell>
                                            <TableCell>{category.slug}</TableCell>
                                            <TableCell>{category.created_at}</TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                        <DropdownMenuItem onClick={() => handleOpenEditDialog(category)}>Edit</DropdownMenuItem>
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

                </div>
            </div>
            {/* Partials */}
            <AddCategoryDialog open={openDialog} onOpenChange={closeDialog} />
            <EditCategoryDialog open={openEditDialog} onOpenChange={closeEditDialog} onClick={() => handleOpenEditDialog} category={category} />
        </AppLayout >
    )

}

export default Index
