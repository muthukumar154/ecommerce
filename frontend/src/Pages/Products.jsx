import Rating from "../Components/Rating";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import { useGetProductsQuery } from "../slices/ProductSlice"

const Products = () => {
    const { data: products, error, isLoading } = useGetProductsQuery();
    console.log(products);
    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error:{error}</p>

    // pie chart//

    ChartJS.register(ArcElement, Tooltip, Legend);
   
    const categories = [...new Set(products.map(p => p.category))];
    const categoryCounts = categories.map(
        cat => products.filter(p => p.category === cat).length
    );

    const chartData = {
        labels: categories,
        datasets: [
            {
                label: "Products",
                data: categoryCounts,
                backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#34D399', '#A78BFA'
                ],
                borderWidth: 1,
            }
        ]
    }

    return (
        <div>
            <div className="grid grid-cols-3">
                <div className="col-span-1 p-2">
                    <div className="flex justify-end mt-4">
                        <button className="bg-amber-500 px-2 py-1 text-white font-semibold rounded cursor-pointer">Add product</button>
                    </div>
                    <div className="mt-15">
                        <Pie data={chartData} />
                    </div>
                </div>
                <div className="col-span-2 p-3 mt-5">
                    <div className="grid grid-cols-2 gap-4">
                        {products.map((product) => (
                            <div key={product._id} className="col-span-1 bg-white gap-2 shadow">
                                <div className="grid grid-cols-3">
                                    <div className="col-span-1">
                                        <img className="w-full h-[160px] object-cover p-3" src={product.image} alt={product.name} />
                                    </div>
                                    <div className="col-span-2 px-3 py-1.5">
                                        <h3 className="text-xl font-semibold">{product.name}</h3>
                                        <p className="text-sm font-semibold">Category : {product.category}</p>
                                        <p className="text-sm font-semibold">Stockcount : {product.countInStock}</p>
                                        <Rating value={product.rating} text={product.numReviews}/>
                                        <span className="bg-[#fb641b] text-center py-1 text-white text-sm block w-[55px] rounded-full">{product.price}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Products