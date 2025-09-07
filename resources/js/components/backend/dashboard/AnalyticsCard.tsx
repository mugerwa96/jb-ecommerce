import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, DollarSign, Package2, Users } from 'lucide-react'
import React from 'react'
export const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
    }).format(value);
};
const AnalyticsCard = ({ analyticsData }: any) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Products Card */}
            <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium text-gray-500">
                            Total Products
                        </CardTitle>
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <Package2 size={18} className="text-blue-600" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {analyticsData.totalProducts}
                    </div>
                </CardContent>
                <CardFooter className="pt-0">
                    <Button
                        variant="link"
                        className="p-0 h-auto text-blue-600 flex items-center"
                    >
                        View details <ArrowRight size={16} className="ml-1" />
                    </Button>
                </CardFooter>
            </Card>

            {/* Total Users Card */}
            <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium text-gray-500">
                            Total Users
                        </CardTitle>
                        <div className="p-2 bg-green-100 rounded-lg">
                            <Users size={18} className="text-green-600" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{analyticsData.totalUsers}</div>
                </CardContent>
                <CardFooter className="pt-0">
                    <Button
                        variant="link"
                        className="p-0 h-auto text-green-600 flex items-center"
                    >
                        View details <ArrowRight size={16} className="ml-1" />
                    </Button>
                </CardFooter>
            </Card>

            {/* Total Categories Card */}
            <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium text-gray-500">
                            Total Categories
                        </CardTitle>
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <BarChart3 size={18} className="text-purple-600" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {analyticsData.totalCategories}
                    </div>
                </CardContent>
                <CardFooter className="pt-0">
                    <Button
                        variant="link"
                        className="p-0 h-auto text-purple-600 flex items-center"
                    >
                        View details <ArrowRight size={16} className="ml-1" />
                    </Button>
                </CardFooter>
            </Card>

            {/* Total Inventory Value Card */}
            <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium text-gray-500">
                            Total Inventory Value
                        </CardTitle>
                        <div className="p-2 bg-amber-100 rounded-lg">
                            <DollarSign size={18} className="text-amber-600" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {formatCurrency(analyticsData.totalInventoryValue)}
                    </div>
                </CardContent>
                <CardFooter className="pt-0">
                    <Button
                        variant="link"
                        className="p-0 h-auto text-amber-600 flex items-center"
                    >
                        View details <ArrowRight size={16} className="ml-1" />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

export default AnalyticsCard
