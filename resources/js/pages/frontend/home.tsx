import Banner from '@/components/frontend/Banner';
import Categories from '@/components/frontend/Categories';
import ProductListing from '@/components/frontend/ProductListing';
import FrontLayout from '@/layouts/front-layout'

import { CategoryProps } from '@/types/categories';
import { Products } from '@/types/products';

const home = ({ categories ,products}: { categories: CategoryProps[] ,products:Products}) => {

    return (
        <FrontLayout>
                <Banner />
            <div className="m-8 space-y-4">
                <Categories categories={categories} />
                <ProductListing products={products}/>
            </div>
        </FrontLayout>
    )
}

export default home
