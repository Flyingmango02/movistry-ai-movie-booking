import type { Customers } from "../../types/customers.types"
import { useEffect, useState } from "react";

interface CustomerFormProps {
    customer: Customers | null;
    onSubmit: (customer: Omit<Customers, "id">) => void;
    onClose: () => void;
}

const emptyForm = {
    name: "",
    email: "",
    phone_num: "",
};

function CustomerForm({ customer, onSubmit, onClose }: CustomerFormProps) {
    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        if (customer) {
            setFormData({
                name: customer.name,
                email: customer.email,
                phone_num: customer.phone_num
            });
        }
    }, [customer]);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="form-overlay">
            <div className="form-container">
                <button onClick={onClose}>X</button>
                <h2>{ customer ? "Edit" : "Create" } Customer</h2>
                <form onSubmit={handleSubmit}>
                    <label>Customer Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Customer name..." required />

                    <label>Customer Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Customer email..." required />

                    <label>Customer Phone Number:</label>
                    <input type="text" name="phone_num" value={formData.phone_num} onChange={handleChange} placeholder="Customer phone number..." required />

                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>


    )
}

export default CustomerForm;