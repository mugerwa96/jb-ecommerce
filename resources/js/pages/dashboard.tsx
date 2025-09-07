
import { Head } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import AnalyticsCard from "@/components/backend/dashboard/AnalyticsCard";
import RecentProducts from "@/components/backend/dashboard/RecentProducts";
import RecentSales from "@/components/backend/dashboard/RecentSales";

// Dummy data
const analyticsData = {
    totalProducts: 254,
    totalUsers: 1823,
    totalCategories: 32,
    totalInventoryValue: 543920,
};



const recentSales = [
    {
        id: 1,
        customer: "John Doe",
        email: "john@example.com",
        product: "Ergonomic Chair",
        date: "2025-04-24",
        amount: 199.99,
        status: "Completed",
    },
    {
        id: 2,
        customer: "Jane Smith",
        email: "jane@example.com",
        product: "MacBook Pro M3",
        date: "2025-04-23",
        amount: 1999.99,
        status: "Processing",
    },
    {
        id: 3,
        customer: "Robert Johnson",
        email: "robert@example.com",
        product: "Wireless Earbuds",
        date: "2025-04-22",
        amount: 129.99,
        status: "Completed",
    },
    {
        id: 4,
        customer: "Emily Davis",
        email: "emily@example.com",
        product: "Office Desk",
        date: "2025-04-21",
        amount: 349.99,
        status: "Completed",
    },
    {
        id: 5,
        customer: "Michael Wilson",
        email: "michael@example.com",
        product: "Smart Watch Series 8",
        date: "2025-04-20",
        amount: 399.99,
        status: "Cancelled",
    },
];


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];
const Dashboard = () => {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="p-6  min-h-screen">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
                    <p className="text-gray-500">
                        Welcome back! Here's an overview of your store.
                    </p>
                </div>

                {/* Analytics Cards */}
                <AnalyticsCard analyticsData={analyticsData} />
                {/* Recent Sales Table */}
                <RecentSales recentSales={recentSales} />
            </div>
        </AppLayout>
    );
};

export default Dashboard;
