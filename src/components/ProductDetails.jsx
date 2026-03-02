import { useState } from 'react'
import './ProductDetails.css'

function ProductDetails({ onCalculate, onReset }) {
    const [productName, setProductName] = useState('')
    const [quantity, setQuantity] = useState('')
    const [unitPrice, setUnitPrice] = useState('')
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!productName.trim()) newErrors.productName = 'Product name is required'
        if (!quantity || Number(quantity) <= 0) newErrors.quantity = 'Enter a valid quantity'
        if (!unitPrice || Number(unitPrice) <= 0) newErrors.unitPrice = 'Enter a valid unit price'
        return newErrors
    }

    const handleCalculate = () => {
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            return
        }
        setErrors({})
        onCalculate({
            productName: productName.trim(),
            quantity: Number(quantity),
            unitPrice: Number(unitPrice),
            total: Number(quantity) * Number(unitPrice),
        })
    }

    const handleReset = () => {
        setProductName('')
        setQuantity('')
        setUnitPrice('')
        setErrors({})
        onReset()
    }

    return (
        <div className="product-details card">
            <h2>📦 Product Details</h2>

            <div className="form-group">
                <label>Product Name</label>
                <input
                    type="text"
                    placeholder="e.g. Laptop"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className={errors.productName ? 'input-error' : ''}
                />
                {errors.productName && <span className="error-msg">{errors.productName}</span>}
            </div>

            <div className="form-group">
                <label>Quantity</label>
                <input
                    type="number"
                    placeholder="e.g. 2"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className={errors.quantity ? 'input-error' : ''}
                />
                {errors.quantity && <span className="error-msg">{errors.quantity}</span>}
            </div>

            <div className="form-group">
                <label>Unit Price (₱)</label>
                <input
                    type="number"
                    placeholder="e.g. 1500.00"
                    min="0"
                    step="0.01"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    className={errors.unitPrice ? 'input-error' : ''}
                />
                {errors.unitPrice && <span className="error-msg">{errors.unitPrice}</span>}
            </div>

            <div className="btn-row">
                <button className="btn btn-primary" onClick={handleCalculate}>Calculate</button>
                <button className="btn btn-secondary" onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}

export default ProductDetails
