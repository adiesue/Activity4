import { useState, useEffect } from 'react'
import ProductDetails from './ProductDetails'
import BillingDetails from './BillingDetails'
import './PriceChecker.css'

function PriceChecker() {
    const [billingData, setBillingData] = useState(null)

    useEffect(() => {
        document.title = 'Price Checker'
    }, [])

    const handleCalculate = (data) => {
        setBillingData(data)
    }

    const handleReset = () => {
        setBillingData(null)
    }

    return (
        <div className="price-checker">
            <div className="page-header">
                <h1>🏷️ Price Checker</h1>
                <p>Enter product details to calculate the total price</p>
            </div>
            <div className="checker-layout">
                <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
                {billingData && <BillingDetails data={billingData} />}
            </div>
        </div>
    )
}

export default PriceChecker
