import Banner from '@/components/frontend/Banner';
import Categories from '@/components/frontend/Categories';
import ProductListing from '@/components/frontend/ProductListing';
import FrontLayout from '@/layouts/front-layout'

import { CategoryProps } from '@/types/categories';

const home = ({ categories }: { categories: CategoryProps[] }) => {

    return (
        <FrontLayout>
                <Banner />
            <div className="m-8 space-y-4">
                <Categories categories={categories} />
                <ProductListing/>
            </div>
        </FrontLayout>
    )
}

export default home
